import { createServer } from 'node:http';
import { readFile, mkdir } from 'node:fs/promises';
import { createHash, randomBytes, pbkdf2Sync, timingSafeEqual } from 'node:crypto';
import { DatabaseSync } from 'node:sqlite';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.dirname(fileURLToPath(import.meta.url));
const dataDir = path.join(root, 'data');
await mkdir(dataDir, { recursive: true });
const db = new DatabaseSync(path.join(dataDir, 'fun-world.sqlite3'));
db.exec(`PRAGMA foreign_keys=ON;
CREATE TABLE IF NOT EXISTS students (id INTEGER PRIMARY KEY, email TEXT NOT NULL UNIQUE, name TEXT NOT NULL, salt TEXT NOT NULL, password_hash TEXT NOT NULL, created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP);
CREATE TABLE IF NOT EXISTS sessions (token_hash TEXT PRIMARY KEY, student_id INTEGER NOT NULL REFERENCES students(id) ON DELETE CASCADE, expires_at INTEGER NOT NULL);
CREATE TABLE IF NOT EXISTS progress (student_id INTEGER PRIMARY KEY REFERENCES students(id) ON DELETE CASCADE, data TEXT NOT NULL DEFAULT '{}', updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP);
CREATE TABLE IF NOT EXISTS topics (topic_key TEXT PRIMARY KEY, title TEXT NOT NULL);
CREATE TABLE IF NOT EXISTS levels (topic_key TEXT NOT NULL REFERENCES topics(topic_key) ON DELETE CASCADE, level_number INTEGER NOT NULL, PRIMARY KEY(topic_key,level_number));
CREATE TABLE IF NOT EXISTS questions (topic_key TEXT NOT NULL, level_number INTEGER NOT NULL, question_index INTEGER NOT NULL, PRIMARY KEY(topic_key,level_number,question_index), FOREIGN KEY(topic_key,level_number) REFERENCES levels(topic_key,level_number) ON DELETE CASCADE);
CREATE TABLE IF NOT EXISTS answered_questions (student_id INTEGER NOT NULL REFERENCES students(id) ON DELETE CASCADE, activity TEXT NOT NULL, level INTEGER NOT NULL, question_index INTEGER NOT NULL, correct INTEGER NOT NULL, attempts INTEGER NOT NULL DEFAULT 1, answered_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP, PRIMARY KEY(student_id, activity, level, question_index), FOREIGN KEY(activity,level,question_index) REFERENCES questions(topic_key,level_number,question_index));`);

for (const [column, definition] of [['answer_text', "TEXT NOT NULL DEFAULT ''"], ['points_earned', 'INTEGER NOT NULL DEFAULT 0']]) {
  const columns=db.prepare('PRAGMA table_info(answered_questions)').all().map(row=>row.name);
  if(!columns.includes(column)) db.exec(`ALTER TABLE answered_questions ADD COLUMN ${column} ${definition}`);
}
db.exec('UPDATE answered_questions SET points_earned=1 WHERE correct=1 AND points_earned=0');
db.exec(`CREATE TABLE IF NOT EXISTS answer_history (
  id INTEGER PRIMARY KEY,
  student_id INTEGER NOT NULL REFERENCES students(id) ON DELETE CASCADE,
  activity TEXT NOT NULL,
  level INTEGER NOT NULL,
  question_index INTEGER NOT NULL,
  attempt_number INTEGER NOT NULL,
  answer_text TEXT NOT NULL,
  correct INTEGER NOT NULL,
  points_earned INTEGER NOT NULL DEFAULT 0,
  answered_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY(activity,level,question_index) REFERENCES questions(topic_key,level_number,question_index)
);`);

const topics=[['alphabet','Alphabet Learning'],['animal','Animal Friends'],['fruit','Basic Mathematics'],['shapes','Shapes & Colors'],['feelings','Feelings & Friendship'],['routine','Daily Routine'],['safety','Traffic Safety'],['kindness','Kindness Corner']];
const addTopic=db.prepare('INSERT OR IGNORE INTO topics(topic_key,title) VALUES(?,?)');
const addLevel=db.prepare('INSERT OR IGNORE INTO levels(topic_key,level_number) VALUES(?,?)');
const addQuestion=db.prepare('INSERT OR IGNORE INTO questions(topic_key,level_number,question_index) VALUES(?,?,?)');
for(const [key,title] of topics){addTopic.run(key,title);for(let level=0;level<10;level++){addLevel.run(key,level);for(let index=0;index<5;index++)addQuestion.run(key,level,index);}}

const mime = { '.html':'text/html; charset=utf-8', '.css':'text/css; charset=utf-8', '.js':'text/javascript; charset=utf-8', '.json':'application/json; charset=utf-8', '.svg':'image/svg+xml', '.png':'image/png', '.jpg':'image/jpeg', '.jpeg':'image/jpeg', '.webp':'image/webp', '.ico':'image/x-icon' };
const hashToken = token => createHash('sha256').update(token).digest('hex');
const hashPassword = (password, salt) => pbkdf2Sync(password, salt, 150000, 32, 'sha256').toString('hex');
const same = (a,b) => { const aa=Buffer.from(a,'hex'), bb=Buffer.from(b,'hex'); return aa.length===bb.length && timingSafeEqual(aa,bb); };
function json(res, status, body) { res.writeHead(status, { 'Content-Type':'application/json; charset=utf-8', 'Cache-Control':'no-store' }); res.end(JSON.stringify(body)); }
async function body(req) { let text=''; for await (const chunk of req) { text += chunk; if(text.length>1_000_000) throw new Error('Request is too large.'); } return JSON.parse(text || '{}'); }
function auth(req) { const token = req.headers.authorization?.replace(/^Bearer\s+/i,''); if(!token) return null; return db.prepare('SELECT students.id, students.email, students.name FROM sessions JOIN students ON students.id=sessions.student_id WHERE token_hash=? AND expires_at>?').get(hashToken(token), Date.now()) || null; }
function issueSession(studentId) { const token=randomBytes(32).toString('base64url'); db.prepare('INSERT INTO sessions(token_hash,student_id,expires_at) VALUES(?,?,?)').run(hashToken(token),studentId,Date.now()+1000*60*60*24*30); return token; }
async function api(req,res,url) {
  try {
    if(req.method==='POST' && url.pathname==='/api/register') {
      const {email,name,password}=await body(req); const normalized=String(email||'').trim().toLowerCase();
      if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalized)||String(name||'').trim().length<1||String(password||'').length<6) return json(res,400,{error:'Add your name, a valid email, and a password with at least 6 characters.'});
      const salt=randomBytes(16).toString('hex');
      try { const result=db.prepare('INSERT INTO students(email,name,salt,password_hash) VALUES(?,?,?,?)').run(normalized,String(name).trim().slice(0,32),salt,hashPassword(password,salt)); db.prepare('INSERT INTO progress(student_id,data) VALUES(?,?)').run(result.lastInsertRowid,'{}'); return json(res,201,{token:issueSession(result.lastInsertRowid)}); }
      catch(error) { if(String(error.message).includes('UNIQUE')) return json(res,409,{error:'There is already an account with that email. Try logging in.'}); throw error; }
    }
    if(req.method==='POST' && url.pathname==='/api/login') {
      const {email,password}=await body(req); const student=db.prepare('SELECT * FROM students WHERE email=?').get(String(email||'').trim().toLowerCase());
      if(!student||!same(hashPassword(String(password||''),student.salt),student.password_hash)) return json(res,401,{error:'That email and password do not match. Try again.'});
      return json(res,200,{token:issueSession(student.id)});
    }
    const student=auth(req);
    if(req.method==='POST' && url.pathname==='/api/logout') { if(student) db.prepare('DELETE FROM sessions WHERE token_hash=?').run(hashToken(req.headers.authorization.replace(/^Bearer\s+/i,''))); return json(res,200,{ok:true}); }
    if(!student) return json(res,401,{error:'Please log in to continue.'});
    if(req.method==='GET' && url.pathname==='/api/me') return json(res,200,{id:student.id,email:student.email,name:student.name});
    if(req.method==='PATCH' && url.pathname==='/api/me') { const {name}=await body(req); if(!String(name||'').trim()) return json(res,400,{error:'Please enter your name.'}); db.prepare('UPDATE students SET name=? WHERE id=?').run(String(name).trim().slice(0,32),student.id); return json(res,200,{ok:true}); }
    if(req.method==='DELETE' && url.pathname==='/api/me') { db.prepare('DELETE FROM students WHERE id=?').run(student.id); return json(res,200,{ok:true}); }
    if(url.pathname==='/api/progress' && req.method==='GET') {
      const row=db.prepare('SELECT data FROM progress WHERE student_id=?').get(student.id);
      const answers=db.prepare('SELECT activity,level,question_index,correct,attempts,answered_at,answer_text AS answerText,points_earned AS pointsEarned FROM answered_questions WHERE student_id=?').all(student.id);
      const history=db.prepare('SELECT activity,level,question_index,attempt_number AS attemptNumber,answer_text AS answerText,correct,points_earned AS pointsEarned,answered_at AS answeredAt FROM answer_history WHERE student_id=? ORDER BY id').all(student.id);
      return json(res,200,{progress:JSON.parse(row?.data||'{}'),answers,history});
    }
    if(url.pathname==='/api/progress' && req.method==='PUT') {
      const {progress,answer,answers:answerList=[]}=await body(req);
      if(progress && typeof progress==='object' && !Array.isArray(progress)) db.prepare("INSERT INTO progress(student_id,data,updated_at) VALUES(?,?,CURRENT_TIMESTAMP) ON CONFLICT(student_id) DO UPDATE SET data=excluded.data,updated_at=CURRENT_TIMESTAMP").run(student.id,JSON.stringify(progress));
      const attemptsToSave=[...(Array.isArray(answerList)?answerList:[]),...(answer?[answer]:[])];
      for(const item of attemptsToSave){
        if(!item||! /^[a-z]+$/.test(item.activity)||!Number.isInteger(item.level)||!Number.isInteger(item.questionIndex)||item.level<0||item.level>9||item.questionIndex<0||item.questionIndex>4)continue;
        const correct=item.correct?1:0;const answerText=String(item.answerText||'').trim().slice(0,200);const points=correct?Math.max(0,Math.min(10,Number(item.pointsEarned)||1)):0;
        const previous=db.prepare('SELECT attempts FROM answered_questions WHERE student_id=? AND activity=? AND level=? AND question_index=?').get(student.id,item.activity,item.level,item.questionIndex);
        const attemptNumber=(previous?.attempts||0)+1;
        db.prepare(`INSERT INTO answered_questions(student_id,activity,level,question_index,correct,attempts,answer_text,points_earned)
          VALUES(?,?,?,?,?,?,?,?) ON CONFLICT(student_id,activity,level,question_index) DO UPDATE SET
          correct=MAX(answered_questions.correct,excluded.correct),attempts=answered_questions.attempts+1,
          answer_text=CASE WHEN excluded.correct=1 THEN excluded.answer_text ELSE answered_questions.answer_text END,
          points_earned=MAX(answered_questions.points_earned,excluded.points_earned),answered_at=CURRENT_TIMESTAMP`)
          .run(student.id,item.activity,item.level,item.questionIndex,correct,1,answerText,points);
        db.prepare('INSERT INTO answer_history(student_id,activity,level,question_index,attempt_number,answer_text,correct,points_earned) VALUES(?,?,?,?,?,?,?,?)')
          .run(student.id,item.activity,item.level,item.questionIndex,attemptNumber,answerText,correct,points);
      }
      return json(res,200,{ok:true});
    }
    return json(res,404,{error:'Not found.'});
  } catch(error) { console.error('API error:',error.message); return json(res,400,{error:'We could not save that just now. Please try again.'}); }
}

createServer(async(req,res)=>{
  const url=new URL(req.url,'http://localhost');
  if(url.pathname.startsWith('/api/')) return api(req,res,url);
  let pathname = decodeURIComponent(url.pathname);
if (pathname === '/') pathname = '/index.html';

const files = [
  path.resolve(root, `.${pathname}`),
  path.resolve(root, 'special_learning_website', `.${pathname}`)
];

let contents;
let file;

for (const candidate of files) {
  if (!candidate.startsWith(root + path.sep)) continue;
  try {
    contents = await readFile(candidate);
    file = candidate;
    break;
  } catch {}
}

if (!file) return res.end('Not found');

res.writeHead(200, {
  'Content-Type': mime[path.extname(file)] || 'application/octet-stream'
});
res.end(contents);

}).listen(process.env.PORT||3000,()=>console.log(`Fun World is ready at http://localhost:${process.env.PORT||3000}`));
