"use strict";
const API_TOKEN_KEY = "funWorldApiToken";
async function apiRequest(path, options = {}) {
  const token = localStorage.getItem(API_TOKEN_KEY);
  const response = await fetch(`/api${path}`, { ...options, headers: { "Content-Type": "application/json", ...(token ? { Authorization: `Bearer ${token}` } : {}), ...(options.headers || {}) } });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) { if (response.status === 401 && path !== "/login" && path !== "/register") localStorage.removeItem(API_TOKEN_KEY); throw new Error(data.error || "We could not reach Fun World. Please try again."); }
  return data;
}
function activeStudentEmail() { try { return localStorage.getItem("funWorldCurrentUser"); } catch { return null; } }
function scopedProgressSnapshot() {
  const email = activeStudentEmail(); if (!email) return {};
  const result = {};
  ["funWorldStars", "funWorldLevelStars", "funWorldUnlockedLevels", "funWorldCurrentLevels", "funWorldAnsweredQuestions", "funWorldCompletedLevels", "funWorldLastCompletedLevels", "funWorldAchievements", "funWorldAnswerMode"].forEach(key => {
    const value = localStorage.getItem(`${key}:${email}`); if (value !== null) { try { result[key] = JSON.parse(value); } catch { result[key] = value; } }
  });
  return result;
}
let saveTimer;
let pendingAnswers = [];
async function flushProgress() {
  if (!localStorage.getItem(API_TOKEN_KEY)) return;
  clearTimeout(saveTimer); const answers=pendingAnswers.splice(0);
  try { await apiRequest("/progress",{method:"PUT",keepalive:true,body:JSON.stringify({progress:scopedProgressSnapshot(),answers})}); }
  catch(error) { pendingAnswers.unshift(...answers); throw error; }
}
function queueProgressSave(answer) {
  if (!localStorage.getItem(API_TOKEN_KEY)) return;
  if(answer) pendingAnswers.push(answer);
  clearTimeout(saveTimer);
  saveTimer = setTimeout(() => { const answers=pendingAnswers.splice(0);apiRequest("/progress", { method: "PUT", keepalive:true, body: JSON.stringify({ progress: scopedProgressSnapshot(), answers }) }).catch(error => { pendingAnswers.unshift(...answers); const node=document.getElementById("feedback"); if(node) node.textContent = "We could not sync just now. Your answer will stay here until you are back online."; console.warn(error); }); }, 0);
}
const nativeSetItem = Storage.prototype.setItem;
Storage.prototype.setItem = function(key,value) { nativeSetItem.call(this,key,value); if(this===localStorage&&/^(funWorldStars|funWorldLevelStars|funWorldUnlockedLevels|funWorldCurrentLevels|funWorldAnsweredQuestions|funWorldCompletedLevels|funWorldLastCompletedLevels|funWorldAchievements|funWorldAnswerMode):/.test(key)) queueProgressSave(); };
window.FunWorldAPI = { request: apiRequest, queueProgressSave, flushProgress, tokenKey: API_TOKEN_KEY, activeStudentEmail };
