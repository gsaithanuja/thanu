"use strict";

const activities = {
  alphabet: { name: "Alphabet Learning", questions: [
    { q: "Which letter comes first in the alphabet?", v: "A  ·  B  ·  C", options: ["A", "B", "C"], a: "A" },
    { q: "Which letter does Apple start with?", v: "🍎", options: ["A", "B", "C"], a: "A" },
    { q: "Which letter does Ball start with?", v: "⚽", options: ["A", "B", "C"], a: "B" },
    { q: "Which letter comes after C?", v: "B  ·  C  ·  D", options: ["A", "D", "E"], a: "D" },
    { q: "Which letter does Cat start with?", v: "🐱", options: ["C", "D", "E"], a: "C" },
    { q: "Starting at A, move forward two letters. Which letter do you reach?", v: "A  ·  B  ·  C", options: ["A", "B", "C"], a: "C" }
  ] },
  animal: { name: "Animal Fun World", questions: [
    { q: "Which animal says meow?", v: "🐱　🐶　🐘", options: ["Cat", "Dog", "Elephant"], a: "Cat", sound: "meow" },
    { q: "Which animal lives in water?", v: "🐟　🦁　🐰", options: ["Lion", "Fish", "Rabbit"], a: "Fish", sound: "blub blub" },
    { q: "Which animal has a long neck?", v: "🦒　🐸　🐱", options: ["Cat", "Frog", "Giraffe"], a: "Giraffe", sound: "roar" }
  ] },
  shapes: { name: "Picture Recognition", questions: [
    { q: "Which shape has 3 sides?", v: "🔴　🔺　🟦", options: ["Circle", "Triangle", "Square"], a: "Triangle" },
    { q: "What color is a banana?", v: "🍌", options: ["Blue", "Yellow", "Red"], a: "Yellow" },
    { q: "Which shape is round?", v: "⚪　🔺　🟪", options: ["Circle", "Triangle", "Square"], a: "Circle" },
    { q: "Which color is the grass?", v: "🌱", options: ["Green", "Pink", "Orange"], a: "Green" }
  ] },
  feelings: { name: "Feelings & Friendship", questions: [
    { q: "What feeling does this face show?", v: "😊", options: ["Happy", "Sad", "Angry"], a: "Happy" },
    { q: "Your friend is crying. What can you do?", v: "😢　🫂", options: ["Help them", "Laugh", "Ignore them"], a: "Help them" },
    { q: "What can you say when someone helps you?", v: "🤝", options: ["Thank you", "Go away", "Nothing"], a: "Thank you" }
  ] },
  routine: { name: "Superhero Daily Routine", questions: [
    { q: "What is a good thing to do after waking up?", v: "🌞🪥", options: ["Brush teeth", "Go back to sleep", "Skip breakfast"], a: "Brush teeth" },
    { q: "What can you do before sleeping?", v: "🌙🪥", options: ["Brush teeth", "Run outside", "Eat lots of sweets"], a: "Brush teeth" },
    { q: "Which is a healthy habit?", v: "🍎💧", options: ["Eat fruit", "Skip meals", "Never wash"], a: "Eat fruit" },
    { q: "What helps keep hands clean?", v: "🧼🙌", options: ["Wash with soap", "Wipe on clothes", "Do nothing"], a: "Wash with soap" }
  ] },
  safety: { name: "Traffic Signal Learning", questions: [
    { q: "The light is RED. What should you do?", v: "🔴", options: ["Stop", "Go", "Run"], a: "Stop" },
    { q: "The light is GREEN. What should you do?", v: "🟢", options: ["Go with a grown-up", "Stop forever", "Close your eyes"], a: "Go with a grown-up" },
    { q: "Before crossing, who should you hold hands with?", v: "🚸🤝", options: ["A grown-up", "A stranger", "Nobody"], a: "A grown-up" },
    { q: "The light is YELLOW. What does it mean?", v: "🟡", options: ["Wait", "Go fast", "Play"], a: "Wait" }
  ] },
  kindness: { name: "Kindness Corner", questions: [
    { q: "A friend shares a toy. What can you say?", v: "🧸💛", options: ["Thank you", "That's mine", "Go away"], a: "Thank you" },
    { q: "Someone is left out of a game. What is kind?", v: "🎲🫶", options: ["Invite them", "Laugh", "Walk away"], a: "Invite them" },
    { q: "You want to use a toy. What can you ask?", v: "🪀🙂", options: ["May I have a turn?", "Give it now!", "Grab it"], a: "May I have a turn?" }
  ] },
  fruit: { name: "Basic Mathematics", questions: [
    { q: "Can you count the apples?", v: "🍎　🍎　🍎", options: ["2", "3", "4"], a: "3" },
    { q: "Can you count the bananas?", v: "🍌　🍌　🍌　🍌　🍌", options: ["3", "5", "6"], a: "5" },
    { q: "Which basket has MORE fruit?", v: "A: 🍎🍎　　B: 🍎🍎🍎🍎", options: ["Basket A", "Basket B"], a: "Basket B" },
    { q: "Which basket has FEWER oranges?", v: "A: 🍊🍊🍊　　B: 🍊", options: ["Basket A", "Basket B"], a: "Basket B" },
    { q: "2 apples + 3 apples = ?", v: "🍎🍎 + 🍎🍎🍎", options: ["4", "5", "6"], a: "5" },
    { q: "1 orange + 2 oranges = ?", v: "🍊 + 🍊🍊", options: ["2", "3", "4"], a: "3" }
  ] }
};

// Each activity has ten short rounds with fresh questions at every level.
const levelNames = ["Level 1 · Easy", "Level 2 · Growing", "Level 3 · Practising", "Level 4 · Confident", "Level 5 · Super Star", "Level 6 · Explorer", "Level 7 · Adventurer", "Level 8 · Champion", "Level 9 · Expert", "Level 10 · Legend"];
const levelEmojis = ["🌱", "🌼", "🦋", "🚀", "🏆", "🧭", "🌈", "🦄", "💎", "👑"];
function makeQuestion(q, v, a, options, sound) { return { q, v, a, options, sound }; }
const animalFacts = [
  ["Cat", "likes to say meow", "🐱", "meow"], ["Dog", "likes to say woof", "🐶", "woof"], ["Cow", "gives us milk", "🐮", "moo"], ["Duck", "paddles and says quack", "🦆", "quack"], ["Lion", "has a big mane", "🦁", "roar"],
  ["Elephant", "has a long trunk", "🐘", "trumpet"], ["Giraffe", "has a very long neck", "🦒", "hum"], ["Frog", "jumps and says ribbit", "🐸", "ribbit"], ["Fish", "swims under the water", "🐟", "blub blub"], ["Turtle", "carries a shell on its back", "🐢", "hiss"],
  ["Bee", "makes sweet honey", "🐝", "buzz"], ["Penguin", "waddles and likes the cold", "🐧", "squawk"], ["Kangaroo", "hops with a baby in its pouch", "🦘", "chuff"], ["Owl", "has big eyes and hoots at night", "🦉", "hoot"], ["Rabbit", "has long ears and likes carrots", "🐰", "squeak"],
  ["Dolphin", "leaps in the sea and clicks", "🐬", "click"], ["Camel", "walks across the dry desert", "🐫", "grunt"], ["Parrot", "has colorful feathers and can copy sounds", "🦜", "squawk"], ["Sheep", "has a fluffy coat and says baa", "🐑", "baa"], ["Horse", "gallops and says neigh", "🐴", "neigh"],
  ["Monkey", "climbs trees and likes bananas", "🐒", "chatter"], ["Snake", "slithers along the ground", "🐍", "hiss"], ["Chicken", "lays eggs and says cluck", "🐔", "cluck"], ["Whale", "is a very large animal in the ocean", "🐋", "song"], ["Butterfly", "starts as a caterpillar and has colorful wings", "🦋", "flutter"]
];
const colorShapes = [
  ["red ball", "round", "Circle", "🔴"], ["blue window tile", "four equal sides", "Square", "🟦"], ["yellow road sign", "three sides", "Triangle", "🔺"], ["green book cover", "four long sides", "Rectangle", "🟩"], ["orange wheel", "no corners", "Circle", "🟠"],
  ["purple cushion", "four equal sides", "Square", "🟪"], ["pink party flag", "three sides", "Triangle", "🔺"], ["blue door", "two long and two short sides", "Rectangle", "🟦"], ["yellow plate", "round with no corners", "Circle", "🟡"], ["green floor tile", "four equal sides", "Square", "🟩"],
  ["red slice of pizza", "three sides", "Triangle", "🔺"], ["orange screen", "four sides with opposite sides equal", "Rectangle", "🟧"], ["pink button", "round", "Circle", "🩷"], ["blue gift box face", "four equal sides", "Square", "🟦"], ["yellow banner", "four sides and longer top and bottom", "Rectangle", "🟨"],
  ["purple roof", "three sides", "Triangle", "🔺"], ["green clock face", "round", "Circle", "🟢"], ["red napkin", "four equal sides", "Square", "🟥"], ["orange picture frame", "four sides, two long and two short", "Rectangle", "🟧"], ["pink kite", "has three corners", "Triangle", "🔺"],
  ["blue coin", "round and has no corners", "Circle", "🔵"], ["yellow chessboard space", "four equal sides", "Square", "🟨"], ["green notebook", "a long four-sided shape", "Rectangle", "🟩"], ["red pennant", "three straight sides", "Triangle", "🔺"], ["purple ring", "round like a circle", "Circle", "🟣"]
];
const feelingsScenes = [
  ["you get a warm hug", "Happy", "😊"], ["your favorite toy breaks", "Sad", "😢"], ["a loud bang surprises you", "Scared", "😨"], ["someone takes your turn", "Angry", "😠"], ["you finish a tricky puzzle", "Proud", "🥰"],
  ["you are waiting for a new friend", "Nervous", "😬"], ["your friend shares a snack", "Happy", "😄"], ["you miss someone you love", "Sad", "😔"], ["you hear a story about a brave hero", "Excited", "🤩"], ["you cannot find your favorite book", "Worried", "😟"],
  ["you help a friend feel better", "Kind", "🙂"], ["you get to play your favorite game", "Excited", "😃"], ["you make a small mistake", "Embarrassed", "😳"], ["you take a slow, calm breath", "Calm", "😌"], ["a friend says something unkind", "Hurt", "😟"],
  ["you learn to do something new", "Proud", "😊"], ["your family plans a fun day", "Happy", "😁"], ["you have to speak in front of a group", "Nervous", "😬"], ["you see someone being treated unfairly", "Concerned", "😟"], ["you get a kind note", "Loved", "🥰"],
  ["you are too tired to keep playing", "Tired", "🥱"], ["your friend moves away", "Sad", "😢"], ["you hear a funny joke", "Amused", "😆"], ["you are not sure what will happen next", "Worried", "😟"], ["you finish a long day and rest", "Relaxed", "😌"]
];
const routineTasks = [
  ["When you wake up, what can you do first?", "🌅", "Get dressed", "Stay in bed all day", "Brush your teeth"], ["What helps clean your teeth in the morning?", "🪥", "Toothbrush", "Paintbrush", "Spoon"], ["What can you eat before school for energy?", "🥣", "Breakfast", "Only candy", "Nothing"], ["What should you do after using the toilet?", "🚽", "Wash your hands", "Touch your face", "Run away"], ["What can you wear on your feet outside?", "👟", "Shoes", "Gloves", "A hat"],
  ["What helps wash dirt off your hands?", "🧼", "Soap and water", "Sand", "Juice"], ["What can you do before crossing a room with toys on the floor?", "🧸", "Pick up toys", "Kick them", "Close your eyes"], ["What can you pack for a healthy snack?", "🍎", "An apple", "A paper clip", "A crayon"], ["When should you brush your teeth?", "🪥", "Morning and bedtime", "Only on birthdays", "Never"], ["What helps you remember your school things?", "🎒", "Pack your bag", "Hide your bag", "Leave everything"],
  ["What can you do when your hands feel sticky?", "👐", "Wash them", "Wipe them on a friend", "Ignore them"], ["What is a helpful thing to do after playing?", "🧺", "Put toys away", "Leave a mess", "Throw toys"], ["What helps keep your body clean?", "🛁", "Take a bath or shower", "Wear muddy clothes", "Skip washing"], ["What can help you get ready for bed?", "🌙", "Put on pajamas", "Put on a swimsuit", "Run outside"], ["What should you do when you feel thirsty?", "💧", "Drink water", "Eat paper", "Keep running"],
  ["What can you do before you eat lunch?", "🍽️", "Wash your hands", "Play in mud", "Touch the floor"], ["How can you stay safe when using scissors?", "✂️", "Ask an adult to help", "Run with them", "Wave them around"], ["What can you do when it is time to leave for school?", "🚌", "Go with your grown-up", "Hide at home", "Walk alone"], ["What helps you stay warm on a cold day?", "🧥", "Wear a coat", "Wear sandals", "Wear a swimsuit"], ["What can you do after brushing your teeth at night?", "🛏️", "Go to bed", "Eat sweets", "Run outside"],
  ["How can you help your body feel rested?", "😴", "Get enough sleep", "Stay awake all night", "Skip rest"], ["What can you do when your shoes are on the wrong feet?", "👞", "Ask for help to switch them", "Keep tripping", "Take someone else's shoes"], ["What should you do with a used tissue?", "🗑️", "Put it in the bin", "Leave it on the table", "Put it in your pocket forever"], ["What is a good way to start getting ready on time?", "⏰", "Follow your routine", "Wait until the last minute", "Hide the clock"], ["What can you do when a task feels hard?", "🙋", "Ask a trusted grown-up for help", "Give up without asking", "Throw things"]
];
const trafficScenes = [
  ["You see a red light at the crossing.", "🔴", "Stop and wait", "Run across", "Keep walking"], ["The walk signal shows a red hand.", "✋", "Wait with your grown-up", "Cross quickly", "Play in the road"], ["You reach the curb with your adult.", "🚸", "Stop and look", "Run ahead", "Turn your back"], ["A ball rolls into the street.", "⚽", "Ask an adult for help", "Chase it", "Run after it"], ["You are walking near a busy road.", "🚶", "Stay beside your grown-up", "Walk far ahead", "Play near cars"],
  ["The crossing light turns green and your adult is beside you.", "🟢", "Cross together carefully", "Run alone", "Look at your phone"], ["You hear a car coming while crossing.", "🚗", "Keep looking and walk carefully", "Stop in the road", "Dance"], ["You want to cross between parked cars.", "🚙", "Find a crossing with your adult", "Go between them", "Close your eyes"], ["The traffic light is yellow.", "🟡", "Wait", "Speed up", "Start a game"], ["You are in a parking lot.", "🅿️", "Hold your grown-up's hand", "Run between cars", "Hide behind a car"],
  ["Your grown-up says to wait at the curb.", "🛑", "Wait beside them", "Step into the road", "Run away"], ["You are walking in a car park at night.", "🌙", "Stay close and wear bright clothes", "Walk alone", "Hide from your adult"], ["A driver waves but your signal says wait.", "✋", "Wait for the safe signal with your adult", "Run across", "Race a car"], ["You are riding in a car.", "🚘", "Wear your seat belt", "Stand up", "Open the door"], ["You are riding your bicycle near the road.", "🚲", "Wear a helmet and stay with an adult", "Ride into traffic", "Close your eyes"],
  ["You reach a crossing with no traffic light.", "🚶‍♀️", "Ask your adult and look both ways", "Cross without looking", "Follow a stranger"], ["A car is reversing nearby.", "↩️", "Stand back with your adult", "Walk behind it", "Touch the car"], ["You see a zebra crossing.", "🦓", "Use it with your grown-up", "Play on it", "Run without looking"], ["Your friends start running toward the road.", "👫", "Stay with your adult", "Run after them", "Push them"], ["The sidewalk is blocked by work equipment.", "🚧", "Ask your adult for a safe way around", "Climb into the road", "Touch the equipment"],
  ["You are getting out of a parked car.", "🚗", "Wait for your adult and use the safe side", "Jump into traffic", "Run away"], ["You are walking across a driveway.", "🏠", "Watch for cars with your adult", "Play in the driveway", "Look only at the sky"], ["The crossing signal starts flashing.", "🚦", "Wait for the next safe turn with your adult", "Run faster", "Ignore the signal"], ["You are waiting for the school bus.", "🚌", "Stand back with your grown-up", "Stand in the road", "Run beside the bus"], ["You see a road you do not know.", "🗺️", "Stop and ask your trusted adult", "Cross alone", "Follow a stranger"]
];
const kindnessScenes = [
  ["A friend shares a crayon with you. What can you say?", "🖍️", "Thank you", "Give it back angrily", "Grab more"], ["A new child is sitting alone. What could you do?", "🧒", "Say hello and invite them", "Laugh at them", "Hide their things"], ["You want to play with a toy someone has. What can you ask?", "🧸", "May I have a turn?", "Give it now!", "Grab it"], ["Your friend drops their books. What could you do?", "📚", "Help pick them up", "Step on them", "Walk away laughing"], ["Someone says thank you to you. What can you say?", "🙂", "You’re welcome", "Be quiet", "Go away"],
  ["A friend is sad after losing a game. What can you say?", "🎲", "It’s okay, let’s try again", "You are bad", "I will not play"], ["You and a friend both want the same swing. What is fair?", "🛝", "Take turns", "Push your friend", "Keep it all day"], ["Someone is speaking and you want to share an idea. What can you do?", "💬", "Wait, then take a turn", "Shout over them", "Walk away"], ["Your friend makes a mistake in a drawing. What is kind?", "🎨", "Encourage them", "Rip the paper", "Laugh at them"], ["You bump into someone by accident. What can you say?", "🙇", "I’m sorry", "Move!", "Nothing ever"],
  ["A classmate uses a communication device to speak. What should you do?", "🗣️", "Listen and give them time", "Take the device", "Talk over them"], ["A friend asks to join your game. What could you say?", "🧩", "Sure, come play", "No, go away", "You cannot play"], ["You notice someone needs help carrying a light box. What can you do?", "📦", "Ask if they would like help", "Push them", "Ignore them"], ["Your friend tells you a secret that makes them feel unsafe. What should you do?", "🤫", "Tell a trusted grown-up", "Promise to hide it", "Laugh"], ["Someone has a different favorite game from you. What is kind?", "🎮", "Respect what they like", "Tell them it is silly", "Take their game"],
  ["A friend is still learning a skill. What can you do?", "🌱", "Be patient and cheer them on", "Rush them", "Do it for them without asking"], ["You accidentally break a shared toy. What should you do?", "🧱", "Tell an adult and say sorry", "Hide the pieces", "Blame a friend"], ["A friend wants quiet time. What should you do?", "🤫", "Give them space", "Keep shouting", "Touch their things"], ["Someone invites you to play, but you need a break. What can you say?", "💛", "No thank you, I need a rest", "Push them", "Run away without telling"], ["Your friend is proud of their work. What can you say?", "🌟", "You worked hard!", "That is not good", "Hide it"],
  ["Two friends disagree about a game rule. What could help?", "📋", "Take turns explaining and ask an adult", "Yell louder", "Stop being friends"], ["You see someone being left out. What is a kind next step?", "🫶", "Invite them or ask how to help", "Point and laugh", "Tell them to go away"], ["A friend says they do not like a hug. What should you do?", "👐", "Respect their choice and ask what feels okay", "Hug them anyway", "Get angry"], ["You feel upset with a friend. What can you try?", "🌈", "Use calm words to explain", "Hit them", "Break their things"], ["A classmate helps tidy up. How can you show appreciation?", "🧹", "Say thank you", "Make a bigger mess", "Ignore them"]
];
const animalQuizQuestions = [
  ["Which animal says Woof Woof?", "🐶", ["Cat", "Dog", "Cow", "Duck"], "Dog", "woof"],
  ["Which animal gives us milk?", "🐄", ["Lion", "Tiger", "Cow", "Monkey"], "Cow", "moo"],
  ["Which animal has a long trunk?", "🐘", ["Elephant", "Dog", "Cat", "Rabbit"], "Elephant", "trumpet"],
  ["Which animal says Meow?", "🐱", ["Cow", "Horse", "Duck", "Cat"], "Cat", "meow"],
  ["Which animal lives in water?", "🐟", ["Goat", "Fish", "Dog", "Hen"], "Fish", "blub blub"],
  ["Which animal has a very long neck?", "🦒", ["Lion", "Bear", "Giraffe", "Cat"], "Giraffe", "hum"],
  ["Which animal gives us wool?", "🐑", ["Sheep", "Dog", "Tiger", "Fish"], "Sheep", "baa"],
  ["Which animal is called the king of the jungle?", "🦁", ["Cow", "Rabbit", "Horse", "Lion"], "Lion", "roar"],
  ["Where does a bird live?", "🪺", ["Water", "Nest", "Shoe", "Box"], "Nest"],
  ["Which animal can hop?", "🐰", ["Elephant", "Cow", "Rabbit", "Whale"], "Rabbit", "squeak"]
].map(([q, v, options, a, sound]) => makeQuestion(q, v, a, options, sound));
const feelingsQuizQuestions = [
  ["Which face shows happiness?", "😊 😢 😠 😨", ["Smiling face", "Crying face", "Angry face", "Scared face"], "Smiling face"],
  ["What do we feel when we lose our favourite toy?", "🧸", ["Happy", "Excited", "Sad", "Sleepy"], "Sad"],
  ["Which face shows anger?", "😠 😄 😴", ["Smiling", "Frowning", "Laughing", "Sleeping"], "Frowning"],
  ["What can you do when you feel sad?", "😢 🧑‍🤝‍🧑", ["Hide always", "Hit someone", "Break things", "Talk to someone you trust"], "Talk to someone you trust"],
  ["What do you feel when someone gives you a gift?", "🎁", ["Happy", "Angry", "Scared", "Tired"], "Happy"],
  ["What can help you feel calm when you are upset?", "😤 🌬️", ["Shouting", "Hitting", "Taking slow breaths", "Throwing things"], "Taking slow breaths"],
  ["What can you say when you need help?", "🙋", ["Go away", "Please help me", "Be quiet", "Nothing"], "Please help me"],
  ["What should you do when you feel scared?", "😨 🧑", ["Run into the road", "Hide from everyone", "Hit someone", "Tell a trusted adult"], "Tell a trusted adult"],
  ["Your friend is crying. What can you do?", "😢 🫂", ["Laugh at them", "Ask if they are okay", "Ignore them always", "Push them"], "Ask if they are okay"],
  ["Is it okay to feel sad sometimes?", "😢 💛", ["Yes", "No", "Never", "Only at night"], "Yes"]
].map(([q, v, options, a]) => makeQuestion(q, v, a, options));
const fruitQuizQuestions = [
  makeQuestion("How many apples are in the picture?", "🍎 🍎 🍎", "3", ["2", "3", "4"]),
  makeQuestion("What number comes after 5?", "5 ➜ ?", "6", ["4", "6", "7"]),
  makeQuestion("What is 2 + 1?", "🟠 🟠 + 🟠", "3", ["2", "3", "4"]),
  makeQuestion("What is 5 − 2?", "5 take away 2", "3", ["2", "3", "4"]),
  makeQuestion("Which number is bigger?", "3 or 7", "7", ["3", "7"]),
  makeQuestion("Count the fingers on one hand.", "✋", "5", ["4", "5", "6"]),
  ...Array.from({ length: 20 }, (_, i) => {
    const n = i + 1, count = (i % 10) + 1;
    const makeChoices = (answer, candidates) => [String(answer), ...candidates.map(String).filter(value => value !== String(answer))].slice(0, 3);
    const addA = (i % 5) + 1, addB = ((i * 2) % 5) + 1, sum = addA + addB;
    const subtractFrom = n + 5, takeAway = Math.min(n, 4), difference = subtractFrom - takeAway;
    const other = n <= 9 ? n + 3 : n - 3;
    return [
      makeQuestion(`How many apples are in the picture?`, "🍎 ".repeat(count).trim(), String(count), makeChoices(count, [count - 1, count + 1, count + 2])),
      makeQuestion(`What number comes after ${n}?`, `${n} ➜ ?`, String(n + 1), makeChoices(n + 1, [n, n + 2, n + 3])),
      makeQuestion(`What is ${addA} + ${addB}?`, `${"🟠 ".repeat(addA)}+ ${"🟠 ".repeat(addB)}`, String(sum), makeChoices(sum, [sum - 1, sum + 1, sum + 2])),
      makeQuestion(`What is ${subtractFrom} − ${takeAway}?`, `${subtractFrom} take away ${takeAway}`, String(difference), makeChoices(difference, [difference - 1, difference + 1, difference + 2])),
      makeQuestion(`Which number is bigger?`, `${n} or ${other}`, String(Math.max(n, other)), makeChoices(Math.max(n, other), [Math.min(n, other), Math.max(n, other) + 1, Math.max(n, other) + 2]))
    ];
  }).flat()
];
const kindnessQuizQuestions = [
  ["What do you say when someone helps you?", "🤝 💛", ["Go away", "Thank you", "Stop", "No"], "Thank you"],
  ["Your friend has no pencil. What can you do?", "✏️ 🧒", ["Hide yours", "Laugh", "Break yours", "Share a pencil"], "Share a pencil"],
  ["What do you say when you want something?", "🙂 💬", ["Please", "Shout", "Push", "Grab"], "Please"],
  ["Your friend falls down. What should you do?", "🧒 🩹", ["Laugh", "Run away", "Help them and call an adult", "Push them"], "Help them and call an adult"],
  ["What should you do when someone is speaking?", "👂 💬", ["Shout", "Listen", "Push", "Throw things"], "Listen"],
  ["Your friend is playing with a ball. You want to play too. What should you do?", "⚽ 🧒", ["Take it away", "Cry", "Push your friend", "Ask to join"], "Ask to join"],
  ["What should you do when you make a mistake?", "🙋 💛", ["Say sorry if someone is hurt", "Blame others", "Shout", "Hide"], "Say sorry if someone is hurt"],
  ["Your friend shares food with you. What should you say?", "🍎 🤝", ["No", "Go away", "Thank you", "Give me more"], "Thank you"],
  ["Two friends want the same toy. What can they do?", "🧸 🧒 🧒", ["Fight", "Take turns", "Break it", "Throw it"], "Take turns"],
  ["What makes a good friend?", "🫂 💛", ["Hitting", "Bullying", "Taking things", "Caring and helping"], "Caring and helping"]
].map(([q, v, options, a]) => makeQuestion(q, v, a, options));
const routineQuizQuestions = [
  ["What do we do after waking up?", "🌞 🪥", ["Brush our teeth", "Go to bed", "Sleep", "Close our eyes"], "Brush our teeth"],
  ["What do we use to brush our teeth?", "🦷", ["Toothbrush", "Spoon", "Toy"], "Toothbrush"],
  ["When should we wash our hands?", "🧼", ["Before eating", "Never", "Only on Sunday"], "Before eating"],
  ["What do we wear on our feet?", "👟", ["Gloves", "Shoes", "Hat"], "Shoes"],
  ["What should we do after using the toilet?", "🚽 🧼", ["Wash our hands", "Eat food", "Play with water", "Sleep"], "Wash our hands"],
  ["What do we use to comb our hair?", "🪮", ["Comb", "Plate", "Pencil"], "Comb"],
  ["Where do we sleep?", "🌙", ["Bed", "Chair", "Table"], "Bed"],
  ["What do we use to eat soup?", "🥣", ["Spoon", "Sock", "Ruler"], "Spoon"],
  ["What should we eat in the morning?", "🌞 🍽️", ["Stones", "Breakfast", "Soap", "Paper"], "Breakfast"],
  ["What should we do before sleeping?", "🌙 🪥", ["Run on the road", "Play all night", "Skip brushing forever", "Brush our teeth and get ready for bed"], "Brush our teeth and get ready for bed"],
  ["What should we do when our clothes are dirty?", "👕 🧺", ["Wash them", "Throw them on the floor", "Eat them", "Hide them"], "Wash them"],
  ["Why do we take a bath?", "🛁 🧼", ["To become dirty", "To waste food", "To keep our body clean", "To make noise"], "To keep our body clean"]
].map(([q, v, options, a]) => makeQuestion(q, v, a, options));
const alphabetQuizQuestions = [
  makeQuestion("Which letter is this? A", "🔠", "A", ["A", "B", "C"]),
  makeQuestion("A is for which fruit?", "🍎 🍌", "Apple", ["Apple", "Banana"]),
  makeQuestion("What comes after B?", "A B ?", "C", ["A", "C", "D"]),
  makeQuestion("Which letter does the word Cat start with?", "🐱", "C", ["M", "C", "S"]),
  makeQuestion("Find the small letter b.", "🔡", "b", ["d", "b", "p"]),
  makeQuestion("Which letter comes before D?", "? D", "C", ["C", "E", "F"]),
  ...Array.from({ length: 26 }, (_, i) => {
    const letter = String.fromCharCode(65 + i), lower = letter.toLowerCase();
    const previous = String.fromCharCode(64 + i), next = String.fromCharCode(66 + i);
    const choices = (correct, wrong) => [correct, ...wrong.filter(item => item !== correct).slice(0, 2)];
    const words = ["Apple", "Ball", "Cat", "Dog", "Elephant", "Fish", "Grapes", "Hat", "Ice cream", "Jam", "Kite", "Lion", "Moon", "Nest", "Orange", "Penguin", "Queen", "Rainbow", "Sun", "Tree", "Umbrella", "Van", "Water", "Xylophone", "Yoyo", "Zebra"];
    const tasks = [
      [`Which letter is this? ${letter}`, "🔠", choices(letter, [String.fromCharCode(65 + ((i + 1) % 26)), String.fromCharCode(65 + ((i + 2) % 26))]), letter],
      [`${letter} is for which word?`, words[i], choices(words[i], [words[(i + 1) % 26], words[(i + 2) % 26]]), words[i]],
      i < 25 ? [`What comes after ${letter}?`, `${letter} ?`, choices(next, [letter, String.fromCharCode(65 + ((i + 2) % 26))]), next] : ["Which letter comes at the end of the alphabet?", "... W X ?", ["W", "X", "Z"], "Z"],
      [`Find the small letter ${lower}.`, "🔡", choices(lower, [String.fromCharCode(97 + ((i + 1) % 26)), String.fromCharCode(97 + ((i + 2) % 26))]), lower]
    ];
    if (i > 0) tasks.push([`Which letter comes before ${letter}?`, `? ${letter}`, choices(previous, [letter, next]), previous]);
    return tasks.map(([q, v, options, a]) => makeQuestion(q, v, a, options));
  }).flat()
];
const pictureRecognitionQuestions = [
  makeQuestion("Which animal says Meow?", "🐱 🐶 🐮", "Cat", ["Cat", "Dog", "Cow"]),
  makeQuestion("Which fruit is yellow?", "🍌 🍇 🍓", "Banana", ["Banana", "Grapes", "Strawberry"]),
  makeQuestion("Which animal has a long trunk?", "🦁 🐘 🐰", "Elephant", ["Lion", "Elephant", "Rabbit"]),
  makeQuestion("Find the circle.", "⬜ 🔺 ⚪", "Circle", ["Square", "Triangle", "Circle"]),
  makeQuestion("Which vegetable is red?", "🥕 🍅 🥒", "Tomato", ["Carrot", "Tomato", "Cucumber"]),
  makeQuestion("Which object do we use for writing?", "✏️ 🥄 🧦", "Pencil", ["Pencil", "Spoon", "Sock"]),
  ...[
    ["Which animal says Woof?", "🐶", "Dog", "Cat", "Duck"], ["Which animal gives us milk?", "🐄", "Cow", "Lion", "Fish"], ["Which animal has a long neck?", "🦒", "Giraffe", "Rabbit", "Cat"], ["Which animal hops?", "🐰", "Rabbit", "Elephant", "Whale"], ["Which animal swims in water?", "🐟", "Fish", "Horse", "Chicken"], ["Which animal has a shell?", "🐢", "Turtle", "Tiger", "Dog"], ["Which animal has a mane?", "🦁", "Lion", "Frog", "Duck"], ["Which animal says Moo?", "🐮", "Cow", "Cat", "Owl"], ["Which animal can fly and has feathers?", "🦜", "Bird", "Snake", "Elephant"], ["Which animal has black and white stripes?", "🦓", "Zebra", "Bear", "Fish"],
    ["Which fruit is red?", "🍎 🍋 🍇", "Apple", "Lemon", "Grapes"], ["Which fruit is orange?", "🍊 🍐 🍉", "Orange", "Pear", "Watermelon"], ["Which fruit is long and yellow?", "🍌 🍓 🍒", "Banana", "Strawberry", "Cherry"], ["Which fruit has a crown on top?", "🍍", "Pineapple", "Peach", "Plum"], ["Which fruit is green outside and red inside?", "🍉", "Watermelon", "Lemon", "Pear"], ["Which fruit grows in a bunch?", "🍇", "Grapes", "Apple", "Mango"], ["Which fruit is sour and yellow?", "🍋", "Lemon", "Banana", "Cherry"], ["Which fruit is small and red?", "🍓", "Strawberry", "Papaya", "Coconut"], ["Which fruit has a large seed and orange flesh?", "🥭", "Mango", "Grapes", "Lemon"], ["Which fruit is brown outside and green inside?", "🥝", "Kiwi", "Orange", "Pear"],
    ["Find the triangle.", "🔺 ⚪ ⬜", "Triangle", "Circle", "Square"], ["Find the square.", "⚪ ⭐ ⬜", "Square", "Circle", "Star"], ["Which shape is round?", "🔷 ⚪ 🔺", "Circle", "Diamond", "Triangle"], ["Which shape has three sides?", "⬜ 🔺 ⭐", "Triangle", "Square", "Star"], ["Which shape has four equal sides?", "⬜ ⚪ 🔺", "Square", "Circle", "Triangle"],
    ["Which vegetable is orange?", "🥕 🥒 🍅", "Carrot", "Cucumber", "Tomato"], ["Which vegetable is green?", "🥒 🍆 🥕", "Cucumber", "Eggplant", "Carrot"], ["Which vegetable has leafy green parts?", "🥬 🥔 🧅", "Lettuce", "Potato", "Onion"], ["Which vegetable grows underground?", "🥔 🍅 🥒", "Potato", "Tomato", "Cucumber"], ["Which vegetable can make you cry when cut?", "🧅 🥕 🌽", "Onion", "Carrot", "Corn"], ["Which vegetable looks like a small tree?", "🥦 🍅 🥒", "Broccoli", "Tomato", "Cucumber"], ["Which vegetable is often red and round?", "🍅 🥕 🥬", "Tomato", "Carrot", "Lettuce"], ["Which vegetable is long and green?", "🥒 🥔 🧅", "Cucumber", "Potato", "Onion"], ["Which vegetable is yellow and grows on a cob?", "🌽 🥬 🥕", "Corn", "Lettuce", "Carrot"], ["Which vegetable is purple?", "🍆 🥒 🥔", "Eggplant", "Cucumber", "Potato"],
    ["Which object do we use to cut paper?", "✂️ 📘 🧦", "Scissors", "Book", "Sock"], ["Which object tells the time?", "🕒 🥄 ⚽", "Clock", "Spoon", "Ball"], ["Which object do we read?", "📚 🧦 🍽️", "Book", "Sock", "Plate"], ["Which object do we use to brush our teeth?", "🪥 🖍️ 🥄", "Toothbrush", "Crayon", "Spoon"], ["Which object do we use to eat soup?", "🥄 🧦 ✏️", "Spoon", "Sock", "Pencil"], ["Which object keeps our feet warm?", "🧦 🥣 📏", "Socks", "Bowl", "Ruler"], ["Which object do we use to unlock a door?", "🔑 🍎 🧤", "Key", "Apple", "Glove"], ["Which object can we write with?", "✏️ 🥣 👟", "Pencil", "Bowl", "Shoe"], ["Which object do we sit on?", "🪑 🍌 📖", "Chair", "Banana", "Book"], ["Which object protects us from rain?", "☂️ 🥄 🧦", "Umbrella", "Spoon", "Sock"]
  ].map(([q, v, answer, wrong1, wrong2]) => makeQuestion(q, v, answer, [answer, wrong1, wrong2]))
].flat();
const safetyQuizQuestions = [
  ["What does a red traffic light mean?", "🚦", ["Stop", "Go", "Run"], "Stop"],
  ["Who can help you cross the road safely?", "🚸", ["A trusted grown-up", "A stranger", "Nobody"], "A trusted grown-up"],
  ["What should you do if you get lost?", "🙋", ["Ask a safe helper", "Go with anyone", "Hide"], "Ask a safe helper"],
  ["Should you touch a hot stove?", "🔥", ["Yes", "No"], "No"],
  ["Who should you tell if something makes you feel unsafe?", "🧑‍🏫", ["A trusted adult", "A stranger online", "Nobody"], "A trusted adult"],
  ["What number can you call for emergency help in India?", "📞", ["100", "112", "123"], "112"],
  ["What does the green traffic light mean?", "🟢", ["Stop", "Go when it is safe", "Close your eyes"], "Go when it is safe"],
  ["Where should we cross the road?", "🚸", ["At a zebra crossing", "In the middle of traffic", "Anywhere"], "At a zebra crossing"],
  ["What should you wear when riding a bicycle?", "🚲", ["A helmet", "Slippers", "Nothing"], "A helmet"],
  ["Before crossing the road, what should you do?", "👀", ["Look both ways", "Run quickly", "Close your eyes"], "Look both ways"],
  ["Where should children walk?", "🚶", ["On the footpath", "In the middle of the road", "Behind moving vehicles"], "On the footpath"],
  ["What should you do when you hear a vehicle horn?", "🚗", ["Stay alert and check for vehicles", "Ignore traffic", "Run blindly"], "Stay alert and check for vehicles"],
  ["Where is a safe place to play?", "🛝", ["In a playground", "On a busy road", "In traffic"], "In a playground"],
  ["Should you use a mobile phone while crossing the road?", "📱", ["No", "Yes", "Always"], "No"]
].map(([q, v, options, a]) => makeQuestion(q, v, a, options));

function buildQuestions(key) {
  if (key === "animal") return animalFacts.map(([a, clue, icon, sound], i) => {
    const wrong = animalFacts.filter((_, j) => j !== i).slice((i * 3) % 22, (i * 3) % 22 + 2).map(f => f[0]);
    return makeQuestion(`During an animal discovery visit, you spot one that ${clue}. Which animal is it?`, icon, a, [a, ...wrong], sound);
  });
  if (key === "shapes") return colorShapes.map(([object, clue, answer, icon], i) => {
    const distractors = ["Circle", "Triangle", "Square", "Rectangle"].filter(shape => shape !== answer);
    return makeQuestion(`During a home shape hunt, you find a ${object}. It has ${clue}. What shape should you name?`, icon, answer, [answer, distractors[i % 3], distractors[(i + 1) % 3], distractors[(i + 2) % 3]]);
  });
  if (key === "feelings") return feelingsScenes.map(([scene, answer, icon], i) => {
    const emotions = ["Happy", "Sad", "Scared", "Angry", "Proud", "Nervous", "Excited", "Worried", "Calm", "Tired", "Kind", "Embarrassed", "Hurt", "Loved", "Amused", "Relaxed", "Concerned"];
    const wrong = emotions.filter(item => item !== answer).slice(i % 14, i % 14 + 3);
    return makeQuestion(`How might you feel when ${scene}?`, icon, answer, [answer, ...wrong]);
  });
  if (key === "routine") return routineTasks.map(([q, icon, answer, wrong1, wrong2]) => makeQuestion(q, icon, answer, [answer, wrong1, wrong2]));
  if (key === "safety") return trafficScenes.map(([scene, icon, answer, wrong1, wrong2]) => makeQuestion(`${scene} What is the safest choice?`, icon, answer, [answer, wrong1, wrong2]));
  if (key === "kindness") return kindnessScenes.map(([q, icon, answer, wrong1, wrong2]) => makeQuestion(q, icon, answer, [answer, wrong1, wrong2]));
  if (key === "fruit") {
    const fruits = ["🍎", "🍌", "🍊", "🍐", "🍓"];
    return Array.from({ length: 50 }, (_, i) => {
      const level = Math.floor(i / 5), n = i % 5;
      const fruit = ["apples", "bananas", "oranges", "pears", "berries"][n];
      let a, b, answer, symbol, q;
      if (level < 2) {
        a = level * 3 + n + 1; b = level + n + 1; answer = a + b; symbol = "+";
        q = `A basket has ${a} ${fruit}. Add ${b} more. How many are there?`;
      } else if (level < 4) {
        b = level + n + 1; a = b + level + 2; answer = a - b; symbol = "−";
        q = `There are ${a} ${fruit}. ${b} are sold. How many remain?`;
      } else if (level < 7) {
        a = level - 2 + n; b = Math.max(2, level - 3); answer = a * b; symbol = "×";
        q = `There are ${a} baskets with ${b} ${fruit} in each. How many altogether?`;
      } else {
        b = level - 5 + (n % 3); answer = level + n + 2; a = answer * b; symbol = "÷";
        q = `${a} ${fruit} are shared equally among ${b} baskets. How many go in each?`;
      }
      const choices = [...new Set([answer, answer + 1, Math.max(0, answer - 1), answer + 2])].map(String);
      return makeQuestion(q, `${fruits[n]} ${a} ${symbol} ${b} = ?`, String(answer), choices);
    });
  }
  return [];
}
const extraScenarioRows = {
  alphabet: [["Which letter comes first?", "A  ·  B  ·  C", "A", "B", "C"], ["Which letter does Dog start with?", "🐶", "D", "B", "C"], ["Which letter comes after B?", "A  ·  B  ·  C", "C", "A", "D"], ["Which letter does Egg start with?", "🥚", "E", "A", "D"], ["Which letter comes before D?", "C  ·  D  ·  E", "C", "B", "E"]],
  shapes: [
    ["At breakfast, you look at a round plate. What shape is it?", "🍽️", "Circle", "Triangle", "Square"], ["You see a square sticky note on your desk. What shape is it?", "🗒️", "Square", "Circle", "Rectangle"], ["A slice of toast has four corners and two long sides. What shape is it?", "🍞", "Rectangle", "Circle", "Triangle"], ["A triangular road sign has three sides. What shape should you name?", "🚸", "Triangle", "Square", "Circle"], ["Your wall clock has a round face. What shape is it?", "🕒", "Circle", "Rectangle", "Triangle"],
    ["A book cover has four equal sides. What shape is it?", "📕", "Square", "Circle", "Triangle"], ["A phone screen has four sides, with two long sides. What shape is it?", "📱", "Rectangle", "Square", "Circle"], ["You find a coin with no corners. What shape is it?", "🪙", "Circle", "Triangle", "Rectangle"], ["A roof picture has three straight sides. What shape is it?", "🏠", "Triangle", "Circle", "Square"], ["A floor tile has four equal sides. What shape is it?", "🟦", "Square", "Rectangle", "Circle"],
    ["A birthday banner has two long sides and two short sides. What shape is it?", "🎏", "Rectangle", "Triangle", "Circle"], ["A button is round with no corners. What shape is it?", "🔘", "Circle", "Square", "Rectangle"], ["A sandwich cut into three corners looks like what shape?", "🥪", "Triangle", "Circle", "Rectangle"], ["A picture frame has four sides, two long and two short. What shape is it?", "🖼️", "Rectangle", "Square", "Triangle"], ["A square cushion has four equal sides. What shape is it?", "🛋️", "Square", "Circle", "Rectangle"],
    ["A wheel rolls smoothly and has no corners. What shape is it?", "🛞", "Circle", "Triangle", "Square"], ["A tent front has three straight sides. What shape is it?", "⛺", "Triangle", "Circle", "Rectangle"], ["A lunchbox lid has four sides and is longer than it is wide. What shape is it?", "🍱", "Rectangle", "Square", "Circle"], ["A round cookie has no corners. What shape is it?", "🍪", "Circle", "Rectangle", "Triangle"], ["A chessboard tile has four equal sides. What shape is it?", "♟️", "Square", "Triangle", "Circle"],
    ["A long window pane has four sides. What shape is it?", "🪟", "Rectangle", "Circle", "Triangle"], ["A kite has three straight sides in this picture. What shape is it?", "🪁", "Triangle", "Square", "Circle"], ["A bowl viewed from above looks round. What shape is it?", "🥣", "Circle", "Rectangle", "Triangle"], ["A rectangular tray has two long sides and two short sides. What shape is it?", "🍽️", "Rectangle", "Circle", "Square"], ["A square gift tag has four matching sides. What shape is it?", "🎁", "Square", "Triangle", "Circle"]
  ],
  feelings: [
    ["You build a tall block tower and it stays up. How might you feel?", "🧱", "Proud", "Sleepy", "Angry"], ["Your friend invites you to join a game. How might you feel?", "🎲", "Happy", "Worried", "Tired"], ["You cannot find your lunch box before school. How might you feel?", "🎒", "Worried", "Relaxed", "Amused"], ["A sudden thunderclap surprises you at home. How might you feel?", "⛈️", "Scared", "Proud", "Calm"], ["You finish playing and your body needs a rest. How might you feel?", "😴", "Tired", "Excited", "Angry"],
    ["You learn to ride your scooter with help. How might you feel?", "🛴", "Proud", "Embarrassed", "Sad"], ["A friend shares the last orange with you. How might you feel?", "🍊", "Happy", "Scared", "Angry"], ["You are waiting to meet a new classmate. How might you feel?", "👋", "Nervous", "Amused", "Relaxed"], ["Your favorite toy breaks by accident. How might you feel?", "🧸", "Sad", "Excited", "Proud"], ["You hear a funny story with your family. How might you feel?", "📖", "Amused", "Worried", "Hurt"],
    ["You take a slow breath after feeling upset. How might you feel?", "🌬️", "Calm", "Angry", "Excited"], ["A friend says something unkind about your drawing. How might you feel?", "🎨", "Hurt", "Relaxed", "Proud"], ["You see a friend sitting alone at lunch. How might you feel about helping?", "🍎", "Kind", "Sleepy", "Amused"], ["Your family plans a picnic for the weekend. How might you feel?", "🧺", "Excited", "Scared", "Tired"], ["You are asked to speak in front of your group. How might you feel?", "🗣️", "Nervous", "Relaxed", "Amused"],
    ["You miss a friend who moved to another town. How might you feel?", "🏡", "Sad", "Proud", "Excited"], ["You finish a puzzle after trying many times. How might you feel?", "🧩", "Proud", "Worried", "Angry"], ["Someone gives you a kind note. How might you feel?", "💌", "Loved", "Scared", "Tired"], ["You are unsure what will happen at a new club. How might you feel?", "🎭", "Worried", "Amused", "Relaxed"], ["You notice someone is treated unfairly. How might you feel?", "⚖️", "Concerned", "Sleepy", "Excited"],
    ["You finish a busy day and curl up with a book. How might you feel?", "📚", "Relaxed", "Angry", "Nervous"], ["A friend accidentally bumps your arm and says sorry. How might you feel?", "🤝", "Surprised", "Proud", "Tired"], ["You are chosen to help care for a class plant. How might you feel?", "🪴", "Happy", "Scared", "Hurt"], ["A loud dog barks while you walk with your grown-up. How might you feel?", "🐕", "Scared", "Amused", "Relaxed"], ["You try a new activity and enjoy it. How might you feel?", "🌟", "Excited", "Sad", "Worried"]
  ],
  routine: [
    ["You wake up for school and see your clothes ready. What is a helpful next step?", "👕", "Get dressed", "Hide under the blanket", "Put on pajamas again"], ["Before breakfast, you notice your hands are dirty. What should you do?", "🧼", "Wash with soap and water", "Wipe them on the table", "Touch the food"], ["Your school bag is open the night before school. What can you do?", "🎒", "Pack the things you need", "Fill it with toys only", "Leave it empty"], ["You finish drawing at the kitchen table. What can you do next?", "🖍️", "Put the crayons away", "Drop them on the floor", "Draw on the wall"], ["It is bedtime and your teeth need cleaning. What should you use?", "🪥", "Toothbrush and toothpaste", "A spoon", "A paintbrush"],
    ["You feel thirsty after playing outside. What is a good choice?", "💧", "Drink water", "Drink from a puddle", "Keep playing without a break"], ["You spill water while helping set the table. What should you do?", "🧻", "Tell a grown-up and help wipe it", "Leave the floor wet", "Run through it"], ["Your shoes are on the wrong feet and feel uncomfortable. What can you do?", "👟", "Ask for help to switch them", "Keep walking and trip", "Wear a friend's shoes"], ["You finish a snack and have a wrapper. Where does it go?", "🗑️", "In the bin", "On the floor", "Under the bed"], ["You are getting ready to leave with your grown-up. What helps you be ready?", "🧥", "Put on your coat if it is cold", "Wear a swimsuit", "Hide your shoes"],
    ["Before eating lunch at school, what is a healthy routine?", "🍱", "Wash your hands", "Play in the dirt", "Touch the floor"], ["You have played with toys and it is time for dinner. What can you do?", "🧸", "Put the toys away", "Leave them across the walkway", "Throw them"], ["You feel tired during a busy day. What can you do?", "🛋️", "Tell a grown-up and take a rest", "Stay awake all night", "Skip water"], ["You need to use scissors for a craft. What is the safe routine?", "✂️", "Sit down and ask an adult if you need help", "Run with the scissors", "Wave them near a friend"], ["You come inside after playing in the garden. What can you do with muddy shoes?", "🥾", "Take them off at the usual spot", "Walk mud through the house", "Put them on the bed"],
    ["Your hair is tangled before school. What could help?", "🪮", "Ask for help to brush it gently", "Pull it hard", "Cut it yourself"], ["You have a cough and need to sneeze. What is a helpful habit?", "🤧", "Cover with your elbow and wash hands", "Sneeze toward a friend", "Touch shared food"], ["It is sunny outside and you are going out with family. What can help protect you?", "☀️", "Wear a hat and follow your grown-up's advice", "Look directly at the sun", "Stay thirsty"], ["You finish brushing your teeth. What should you do with the toothbrush?", "🪥", "Rinse it and put it back", "Leave it on the floor", "Use it to paint"], ["Your grown-up says it is time to leave. What should you do?", "🚪", "Get your things and go with them", "Run outside alone", "Hide your shoes"],
    ["You wake up late and feel rushed. What can help tomorrow morning?", "⏰", "Prepare your bag the night before", "Hide the clock", "Stay up later"], ["You notice the floor is slippery after a spill. What should you do?", "⚠️", "Tell a grown-up right away", "Run across it", "Ignore it"], ["You are going to ride in the car with your family. What should you do?", "🚗", "Sit in your seat and buckle up with help", "Stand while the car moves", "Open the door"], ["You finish an outdoor game and feel hot. What can you do?", "🏃", "Rest in a safe place and drink water", "Keep running without a break", "Wear more heavy clothes"], ["A task feels too hard to do alone. What is a good routine?", "🙋", "Ask a trusted grown-up for help", "Throw the task", "Never tell anyone"]
  ],
  safety: [
    ["You arrive at a crossing with your grown-up. What should you do first?", "🚸", "Stop together at the curb", "Run ahead", "Step between cars"], ["A ball rolls toward the road while you play. What is safest?", "⚽", "Stay back and ask a grown-up", "Chase it into the road", "Ask a stranger to get it"], ["You are walking through a parking lot. What should you do?", "🅿️", "Hold your grown-up's hand and watch for cars", "Run between parked cars", "Hide behind a car"], ["The crossing signal shows a red hand. What should you do?", "✋", "Wait with your grown-up", "Cross quickly", "Play by the curb"], ["You are getting out of a car near traffic. What should you do?", "🚙", "Wait for your grown-up and use the safe side", "Open the door into traffic", "Jump out and run"],
    ["You reach a road you have never crossed before. What is safest?", "🗺️", "Stop and ask your trusted grown-up", "Cross alone", "Follow someone you do not know"], ["Your friends start racing near the driveway. What should you do?", "🏠", "Stay with your grown-up away from cars", "Join the race", "Hide behind a reversing car"], ["A car is backing out of a driveway. Where should you wait?", "↩️", "Back with your adult in a safe spot", "Behind the car", "Right beside its wheels"], ["You are waiting for the school bus. Where is a safe place?", "🚌", "Stand back with your grown-up", "Stand in the road", "Run beside the bus"], ["The walking signal starts flashing before you cross. What should you do?", "🚦", "Wait with your grown-up for the next safe turn", "Run as fast as you can", "Ignore your adult"],
    ["You are riding your bike on a family outing. What helps keep you safer?", "🚲", "Wear a helmet and stay with your adult", "Ride into the road alone", "Close your eyes"], ["You see roadwork blocking the sidewalk. What should you do?", "🚧", "Ask your grown-up to find a safe way around", "Walk into traffic", "Climb on the equipment"], ["You drop a toy near a busy street. What should you do?", "🧸", "Tell your grown-up and wait", "Pick it up by yourself", "Run after it"], ["You are crossing a driveway with your adult. What should you do?", "🚘", "Watch and listen together", "Look only at the sky", "Play in the driveway"], ["A grown-up tells you to wait for the signal. What should you do?", "🚥", "Wait beside them", "Go without looking", "Race the cars"],
    ["You are walking near a busy road at dusk. What can help drivers see you?", "🌆", "Stay with your adult and wear bright clothing", "Walk alone in dark clothes", "Hide behind a parked car"], ["A stranger asks you to cross the street with them. What should you do?", "🙋", "Stay with your trusted adult", "Go with the stranger", "Run across alone"], ["You hear a siren while waiting to cross. What should you do?", "🚑", "Wait with your grown-up and follow their directions", "Run into the road", "Chase the sound"], ["The traffic light changes, but your grown-up says wait. What should you do?", "🚦", "Stay with your grown-up and wait", "Cross alone", "Pull away"], ["You are walking from the car to a shop. What is safest?", "🏬", "Hold your grown-up's hand in the parking lot", "Run between cars", "Look at a toy while walking"],
    ["You see a bicycle coming along the path. What should you do?", "🚴", "Stay beside your adult and make room", "Jump into its path", "Push a friend"], ["You are standing on the sidewalk and want to cross. What should you do?", "👀", "Wait for your grown-up and look together", "Step out without looking", "Follow a running child"], ["A car stops at a crossing. What should you do?", "🚗", "Wait for your adult to check it is safe", "Assume every car will stop", "Run out alone"], ["You cannot see clearly around a parked van. What is safest?", "🚐", "Stay with your grown-up and use a clear crossing", "Peek into the road alone", "Climb on the van"], ["You feel unsure about where to walk near a road. What should you do?", "❓", "Stop and ask your trusted grown-up", "Guess and run", "Follow a stranger"]
  ],
  kindness: [
    ["A classmate drops their pencils. What could you do?", "✏️", "Ask if they want help picking them up", "Kick the pencils away", "Laugh at them"], ["A new student joins your class. What is welcoming?", "👋", "Say hello and show them where to sit", "Tell them to leave", "Hide their bag"], ["Your friend is talking while you have an idea. What can you do?", "💬", "Wait, listen, then take a turn", "Shout over them", "Walk away angrily"], ["Two friends want the same board game. What is fair?", "🎲", "Take turns choosing", "Grab it first", "Hide the game"], ["Your friend makes a mistake in a puzzle. What is kind?", "🧩", "Encourage them to keep trying", "Call them silly", "Take the puzzle away"],
    ["A friend says they do not want a hug. What should you do?", "🫂", "Respect their choice and ask what feels okay", "Hug them anyway", "Get angry"], ["You want to borrow a crayon from a classmate. What can you ask?", "🖍️", "May I borrow it, please?", "Give it to me", "Take it quietly"], ["A classmate uses a device to communicate. What is kind?", "🗣️", "Listen and give them time", "Take the device", "Talk over them"], ["Your friend is sad after losing a game. What could you say?", "🎮", "It is okay; want to try again?", "You are bad at this", "I will never play with you"], ["You accidentally bump into someone in line. What can you say?", "🚶", "I am sorry", "Move!", "Nothing"],
    ["A child is left out of a playground game. What can you do?", "🛝", "Invite them or ask how they would like to join", "Point and laugh", "Tell them to go away"], ["Your friend needs quiet time. What should you do?", "🤫", "Give them space", "Keep shouting", "Touch their things"], ["You break a shared toy by accident. What is a kind next step?", "🧸", "Tell a grown-up and say what happened", "Hide the pieces", "Blame another child"], ["Someone has a different favorite food from you. What can you do?", "🍽️", "Respect what they like", "Say their choice is silly", "Take their food"], ["A friend tells you something that makes them feel unsafe. What should you do?", "🛡️", "Tell a trusted grown-up", "Promise to keep it secret", "Laugh about it"],
    ["You want to join a game already in progress. What can you ask?", "⚽", "May I join when there is room?", "Move, I am playing", "Push into the game"], ["A classmate helps you tidy up. What can you say?", "🧹", "Thank you for helping", "Make another mess", "Ignore them"], ["You feel upset with a friend. What can you try?", "🌦️", "Use calm words to explain", "Hit them", "Break their things"], ["Your friend is proud of a drawing. What could you say?", "🖼️", "You worked hard on it!", "That is awful", "Hide the picture"], ["Someone asks for a turn with your toy. What is fair?", "🧸", "Agree on turns if you are ready", "Grab it away", "Never share any toys"],
    ["A friend says thank you for your help. What can you reply?", "😊", "You are welcome", "Be quiet", "Go away"], ["Two friends disagree about a game rule. What can help?", "📋", "Take turns explaining and ask an adult if needed", "Yell louder", "Stop being friends"], ["You need a break when a friend asks to play. What can you say?", "💛", "No thank you, I need a rest", "Push them away", "Shout at them"], ["A friend is learning to tie their shoes slowly. What can you do?", "👟", "Be patient and cheer them on", "Rush them", "Laugh at them"], ["You notice someone looks lonely during recess. What could you do?", "🌳", "Say hello and ask if they want company", "Point at them", "Take their things"]
  ]
};
function buildExtraQuestions(key) {
  if (key === "animal") return animalFacts.map(([animal, clue, icon, sound], i) => {
    const wrong = animalFacts.filter((_, j) => j !== i).slice((i + 7) % 22, (i + 7) % 22 + 2).map(fact => fact[0]);
    return makeQuestion(`At an animal park, you spot one that ${clue}. Which animal are you watching?`, icon, animal, [animal, ...wrong], sound);
  });
  if (key === "shapes") {
    const solids = [
      ["a dice", "6 equal square faces", "Cube", "📦"], ["a football", "one curved surface and no corners", "Sphere", "⚽"],
      ["a soup can", "two flat circles and one curved side", "Cylinder", "🥫"], ["a party hat", "one circular base and a point", "Cone", "🎉"],
      ["a cereal box", "6 rectangular faces", "Cuboid", "🧃"]
    ];
    const choices = ["Cube", "Sphere", "Cylinder", "Cone", "Cuboid"];
    return Array.from({ length: 25 }, (_, i) => {
      const [object, clue, answer, icon] = solids[i % solids.length];
      const prompt = i < 10 ? `This 3D solid looks like ${object}. What is its name?` : i < 20 ? `A solid has ${clue}. Which 3D shape is it?` : `At the shape museum, you inspect ${object}. It has ${clue}. Name the solid.`;
      const wrong = choices.filter(shape => shape !== answer);
      return makeQuestion(prompt, icon, answer, [answer, ...wrong.slice(i % wrong.length), ...wrong.slice(0, i % wrong.length)] .slice(0, 4));
    });
  }
  if (key === "fruit") return Array.from({ length: 25 }, (_, i) => {
    const levelTier = Math.floor(i / 5) + 5, n = i % 5;
    const left = levelTier + n + 2, right = levelTier + (n * 2) + 1, kind = i % 4;
    const names = ["apples", "bananas", "oranges", "pears", "berries"];
    const scenarios = [
      [`At the school snack table, ${left} ${names[i % 5]} are ready. A friend brings ${right} more. How many are there now?`, left + right, `${left} + ${right}`],
      [`You pick ${left + right} ${names[i % 5]} for a picnic and share ${right}. How many stay in your basket?`, left, `${left + right} − ${right}`],
      [`For lunch boxes, ${left} children each get ${right} ${names[i % 5]}. How many pieces are needed?`, left * right, `${left} × ${right}`],
      [`At home, ${(n + 2) * (levelTier + 1)} ${names[i % 5]} are split equally between ${n + 2} bowls. How many go in each bowl?`, levelTier + 1, `${(n + 2) * (levelTier + 1)} ÷ ${n + 2}`]
    ][kind];
    const [q, answer, expression] = scenarios;
    const choices = [String(answer), String(answer + 1), String(Math.max(0, answer - 1)), String(answer + 2)];
    return makeQuestion(q, `🍎 ${expression} = ?`, String(answer), [...new Set(choices)]);
  });
  return (extraScenarioRows[key] || []).map(([q, icon, answer, wrong1, wrong2]) => makeQuestion(q, icon, answer, [answer, wrong1, wrong2]));
}
const allLevelQuestions = Object.fromEntries(Object.keys(activities).map(key => {
  const replacementQuestions = { alphabet: alphabetQuizQuestions, shapes: pictureRecognitionQuestions, animal: animalQuizQuestions, feelings: feelingsQuizQuestions, fruit: fruitQuizQuestions, kindness: kindnessQuizQuestions, routine: routineQuizQuestions, safety: safetyQuizQuestions }[key];
  if (replacementQuestions) {
    return [key, levelNames.map((_, level) => Array.from({ length: 5 }, (_, index) => replacementQuestions[(level * 5 + index) % replacementQuestions.length]))];
  }
  const bank = [...buildQuestions(key), ...buildExtraQuestions(key)];
  while (bank.length < levelNames.length * 5) {
    const base = bank.slice(0, 5);
    if (!base.length) break;
    bank.push(...base.map(item => ({ ...item, q: `${item.q} (practice round)` })));
  }
  return [key, levelNames.map((_, level) => bank.slice(level * 5, level * 5 + 5))];
}));
const $ = id => document.getElementById(id);
const starsKey = "funWorldStars";
function scopedKey(key) {
  try {
    const email = localStorage.getItem("funWorldCurrentUser");
    return email ? `${key}:${email}` : key;
  } catch { return key; }
}
let current = null;
let index = 0;
let score = 0;
let answered = false;
let coins = 0;
let basket = [];
let level = 0;
let levelQuestions = [];
let transitionTimer = null;
let completedScreenKey = "";
const levelStarsKey = "funWorldLevelStars";
const unlockedLevelsKey = "funWorldUnlockedLevels";
const currentLevelsKey = "funWorldCurrentLevels";
const answeredQuestionsKey = "funWorldAnsweredQuestions";
const completedLevelsKey = "funWorldCompletedLevels";
const lastCompletedLevelsKey = "funWorldLastCompletedLevels";
const questionAttempts = {};
let voiceMode = false;
let selectedAnswerMode = null;
let activeRecognition = null;
let questionVoiceToken = 0;
let questionRepeatCount = 0;
const questionAnswerRecords = {};
const questionAnswerHistory = {};
function answerModeStorageKey(){return scopedKey("funWorldAnswerMode");}
let speechToken = 0;

function savedAnswers() { try { return JSON.parse(localStorage.getItem(scopedKey(answeredQuestionsKey)) || "{}"); } catch { return {}; } }
function activityAnswers(key, levelNumber) { const data=savedAnswers(); return data[`${key}:${levelNumber}`] || {}; }
function answerRecordKey(activity,levelNumber,questionIndex){return `${activity}:${levelNumber}:${questionIndex}`;}
function persistQuestionAnswer(correct, answerText) {
  const data=savedAnswers(), key=`${current}:${level}`, answers=data[key]||{};
  if(correct) answers[index]=true;
  data[key]=answers;
  try { localStorage.setItem(scopedKey(answeredQuestionsKey),JSON.stringify(data)); } catch {}
  const record={activity:current,level,questionIndex:index,correct,attempts:(questionAnswerRecords[answerRecordKey(current,level,index)]?.attempts||0)+1,answerText:answerText||"",pointsEarned:correct?1:0};
  const recordKey=answerRecordKey(current,level,index);questionAnswerRecords[recordKey]=record;(questionAnswerHistory[recordKey]||=[]).push(record);
  if(window.FunWorldAPI) window.FunWorldAPI.queueProgressSave(record);
}

function starCount() { try { return Number(localStorage.getItem(scopedKey(starsKey))) || 0; } catch { return 0; } }
function updateStars() { $("stars").textContent = starCount(); }
function getLevelStars() { try { return JSON.parse(localStorage.getItem(scopedKey(levelStarsKey)) || "{}"); } catch { return {}; } }
function getUnlockedLevel(key) {
  try {
    const data = JSON.parse(localStorage.getItem(scopedKey(unlockedLevelsKey)) || "{}");
    return Math.max(0, Math.min(levelNames.length - 1, Number(data[key]) || 0));
  } catch { return 0; }
}
function saveCurrentLevel(key, levelNumber) {
  try {
    const storageKey = scopedKey(currentLevelsKey);
    const data = JSON.parse(localStorage.getItem(storageKey) || "{}");
    data[key] = Math.max(0, Math.min(levelNames.length - 1, Number(levelNumber) || 0));
    localStorage.setItem(storageKey, JSON.stringify(data));
  } catch { /* Keep the selected level for this session if storage is unavailable. */ }
}
function getSavedLevel(key) {
  try {
    const data = JSON.parse(localStorage.getItem(scopedKey(currentLevelsKey)) || "{}");
    const saved = Number(data[key]);
    if (Number.isInteger(saved) && saved >= 0) return Math.min(saved, getUnlockedLevel(key));
  } catch { /* Fall back to the highest level already unlocked. */ }
  return getUnlockedLevel(key);
}
function unlockNextLevel(key, completedLevel) {
  const data = (() => { try { return JSON.parse(localStorage.getItem(scopedKey(unlockedLevelsKey)) || "{}"); } catch { return {}; } })();
  data[key] = Math.max(getUnlockedLevel(key), Math.min(levelNames.length - 1, completedLevel + 1));
  try { localStorage.setItem(scopedKey(unlockedLevelsKey), JSON.stringify(data)); } catch { /* Keep this session playable if storage is unavailable. */ }
  saveCurrentLevel(key, data[key]);
}
function questionsForLevel(key, levelNumber) {
  return allLevelQuestions[key][levelNumber];
}
function paintLevelProgress() {
  const data = getLevelStars();
  const highestUnlocked = getUnlockedLevel(current);
  const completed=(()=>{try{return JSON.parse(localStorage.getItem(scopedKey(completedLevelsKey))||"{}")[current]||[];}catch{return [];}})();
  const picker = $("level-picker"); picker.replaceChildren();
  levelNames.forEach((name, i) => {
    const button = document.createElement("button");
    button.type = "button"; button.className = `level-button${level === i ? " active" : ""}`;
    button.dataset.level = String(i);
    button.textContent = `${levelEmojis[i]} ${name} · ⭐ ${data[`${current}:${i}`] || 0}`;
    if(completed.includes(i))button.textContent+= " · ✓ Completed";
    button.disabled = i > highestUnlocked;
    if (button.disabled) button.textContent = `🔒 ${name}`;
    button.setAttribute("aria-pressed", String(level === i));
    button.addEventListener("click", () => {
      if (i > getUnlockedLevel(current)) return;
      clearTimeout(transitionTimer); transitionTimer = null; completedScreenKey = "";
      level = i; score = 0; index = 0; levelQuestions = questionsForLevel(current, level);
      const isCompleted=levelQuestions.every((_,questionIndex)=>activityAnswers(current,level)[questionIndex]);
      if(!isCompleted)saveCurrentLevel(current, level);
      paintLevelProgress();
      if(isCompleted){score=levelQuestions.length;const completedMap=(()=>{try{return JSON.parse(localStorage.getItem(scopedKey(completedLevelsKey))||"{}");}catch{return {};}})();if((completedMap[current]||[]).includes(level))showCompletedLevelReview();else finishActivity();}
      else showQuestion();
    });
    picker.append(button);
  });
  $("level-stars").textContent = `${levelNames[level]} stars: ⭐ ${data[`${current}:${level}`] || 0}`;
  document.querySelectorAll("[data-game]").forEach(card => {
    const key = card.dataset.game;
    let progress = card.querySelector(".card-progress");
    if (!progress) { progress = document.createElement("span"); progress.className = "card-progress"; card.append(progress); }
    const earned = levelNames.map((_, i) => data[`${key}:${i}`] || 0);
    progress.textContent = `⭐ ${earned.reduce((a, b) => a + b, 0)} stars  ·  ${earned.map((count, i) => `L${i + 1} ${count}`).join("  ")}`;
  });
}
function earnStar(amount = 1) {
  try { localStorage.setItem(scopedKey(starsKey), String(starCount() + amount)); } catch { /* Storage may be unavailable. */ }
  updateStars();
}
function earnLevelStar(amount = 1) {
  const data = getLevelStars();
  const key = `${current}:${level}`;
  data[key] = (data[key] || 0) + amount;
  try { localStorage.setItem(scopedKey(levelStarsKey), JSON.stringify(data)); } catch { /* Storage may be unavailable. */ }
  paintLevelProgress();
}
function stopSpeech() {
  speechToken++;
  if ("speechSynthesis" in window) window.speechSynthesis.cancel();
}
function stopVoiceRecognition(){if(activeRecognition){try{activeRecognition.abort();}catch{}activeRecognition=null;}}
function setVoiceStatus(text){const node=$("voice-status");if(node)node.textContent=text;}
const voiceProfiles = [
  { id: "female-1", label: "THANUJA", gender: "female", pitch: 1.16, rate: 0.78, match: /female|woman|samantha|karen|victoria|zira|aria|jenny|susan|moira|tessa|ava|sonia|hazel|heera/i },
  { id: "female-2", label: "ASHA", gender: "female", pitch: 1.04, rate: 0.82, match: /female|woman|samantha|karen|victoria|zira|aria|jenny|susan|moira|tessa|ava|sonia|hazel|heera/i },
  { id: "female-3", label: "KALA", gender: "female", pitch: 1.28, rate: 0.76, match: /female|woman|samantha|karen|victoria|zira|aria|jenny|susan|moira|tessa|ava|sonia|hazel|heera/i },
  { id: "male-1", label: "FINY", gender: "male", pitch: 0.91, rate: 0.79, match: /\bmale\b|\bman\b|david|mark|guy|ryan|daniel|james|george|fred|thomas|arthur|liam|jorge/i },
  { id: "male-2", label: "ROBE", gender: "male", pitch: 0.78, rate: 0.82, match: /\bmale\b|\bman\b|david|mark|guy|ryan|daniel|james|george|fred|thomas|arthur|liam|jorge/i }
];
function voiceChoiceKey() {
  try { const email = localStorage.getItem("funWorldCurrentUser"); return email ? `funWorldVoiceChoice:${email}` : "funWorldVoiceChoice"; }
  catch { return "funWorldVoiceChoice"; }
}
function selectedVoiceProfile() {
  let saved = "female-1";
  try { saved = localStorage.getItem(voiceChoiceKey()) || saved; } catch { /* Keep the default voice. */ }
  return voiceProfiles.find(profile => profile.id === saved) || voiceProfiles[0];
}
function voicesForProfiles(voices) {
  const english = voices.filter(voice => /^en(-|$)/i.test(voice.lang));
  const pool = english.length ? english : voices;
  const used = new Set();
  return voiceProfiles.map((profile, index) => {
    const voice = pool.find(item => profile.match.test(item.name) && !used.has(item))
      || pool.find(item => !used.has(item))
      || pool[index % Math.max(1, pool.length)] || null;
    if (voice) used.add(voice);
    return { profile, voice };
  });
}
function populateVoicePicker(select) {
  if (!select) return;
  const selected = selectedVoiceProfile().id;
  const voices = "speechSynthesis" in window ? window.speechSynthesis.getVoices() : [];
  const options = voicesForProfiles(voices);
  select.replaceChildren();
  options.forEach(({ profile, voice }) => {
    const option = document.createElement("option"); option.value = profile.id;
    option.textContent = profile.label;
    select.append(option);
  });
  select.value = selected;
}
function speak(text, rateOverride = null, onEnd = null) {
  stopSpeech();
  if (!("speechSynthesis" in window)) { if(onEnd)onEnd(); else $("feedback").textContent = "Voice is not available on this device. You can ask a grown-up to read it."; return; }
  const thisSpeech = speechToken;
  const utterance = new SpeechSynthesisUtterance(text);
  const profile = selectedVoiceProfile();
  let endCalled=false;const finishSpeaking=()=>{if(endCalled)return;endCalled=true;if(onEnd)onEnd();};
  utterance.rate = rateOverride || profile.rate;
  utterance.pitch = profile.pitch;
  utterance.volume = 0.88;
  if(onEnd) utterance.onend=finishSpeaking;
  if(onEnd) utterance.onerror=finishSpeaking;
  let started = false;
  const chooseVoice = () => {
    if (started || thisSpeech !== speechToken) return;
    started = true;
    const voices = window.speechSynthesis.getVoices();
    const english = voices.filter(voice => /^en(-|$)/i.test(voice.lang));
    utterance.voice = voicesForProfiles(voices).find(option => option.profile.id === profile.id)?.voice || english[0] || null;
    window.speechSynthesis.speak(utterance);
  };
  const voices = window.speechSynthesis.getVoices();
  if (voices.length) chooseVoice();
  else {
    window.speechSynthesis.addEventListener("voiceschanged", chooseVoice, { once: true });
    // Use the system voice if this browser does not provide its voice list promptly.
    window.setTimeout(chooseVoice, 600);
  }
}
function openActivity(key, selectedLevel) {
  clearTimeout(transitionTimer); transitionTimer=null; completedScreenKey="";
  const requestedLevel = Number.isInteger(selectedLevel) ? selectedLevel : getSavedLevel(key);
  current = key; index = 0; score = 0; level = Math.max(0, Math.min(requestedLevel, getUnlockedLevel(key))); answered = false;
  saveCurrentLevel(key, level);
  $("activity").hidden = false;
  $("activity-label").textContent = activities[key].name;
  $("shopping").hidden = true;
  levelQuestions = questionsForLevel(key, level);
  const done=activityAnswers(key,level);
  index=levelQuestions.findIndex((_,questionIndex)=>!done[questionIndex]);
  if(index<0) index=levelQuestions.length;
  score=Object.values(done).filter(Boolean).length;
  paintLevelProgress();
  $("activity").scrollIntoView({ behavior: "smooth", block: "start" });
  if(levelQuestions.every((_,questionIndex)=>done[questionIndex])){score=levelQuestions.length;const completedMap=(()=>{try{return JSON.parse(localStorage.getItem(scopedKey(completedLevelsKey))||"{}");}catch{return {};}})();if((completedMap[current]||[]).includes(level))showCompletedLevelReview();else finishActivity();}
  else showQuestion();
}
function shuffledOptions(options) {
  const shuffled = [...options];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}
function pictureForAnswer(answer) {
  const value = answer.toLowerCase();
  const exactPictures = {
    cat: "🐱", dog: "🐶", cow: "🐄", duck: "🦆", lion: "🦁", elephant: "🐘", giraffe: "🦒", frog: "🐸", fish: "🐟", rabbit: "🐰", sheep: "🐑", horse: "🐴", bird: "🐦", nest: "🪺", whale: "🐳", monkey: "🐒", tiger: "🐅", hen: "🐔", goat: "🐐", apple: "🍎", grapes: "🍇", grape: "🍇", banana: "🍌", strawberry: "🍓", lemon: "🍋", coconut: "🥥", cherry: "🍒", orange: "🍊", watermelon: "🍉", mango: "🥭", papaya: "🥭", guava: "🍈", pineapple: "🍍", "fresh fruit": "🍎🍓", toothbrush: "🪥", spoon: "🥄", comb: "🪮", plate: "🍽️", gloves: "🧤", hat: "🧢", shirt: "👕", shoes: "👟", paper: "📄", stones: "🪨", soap: "🧼", "brush for painting": "🖌️", helmet: "🪖", "zebra crossing": "🚸", "on the footpath": "🚶‍♀️🛣️", "in a playground": "🛝", "on railway tracks": "🚆🚫", "stay alert and check for vehicles": "👀🚗", "look both ways": "👀↔️", "go when it is safe": "🚶✅", "nobody": "🚫", "a trusted adult": "🧑‍🤝‍🧒", "a toy": "🧸", "mobile phone": "📱", "sometimes": "🤔", "always": "🔁", "close your eyes": "🙈",
    circle: "🔵", triangle: "🔺", square: "🟦", rectangle: "▭", red: "🔴", blue: "🔵", green: "🟢", yellow: "🟡", pink: "🩷", orange: "🟠", purple: "🟣",
    happy: "😊", sad: "😢", angry: "😠", "smiling face": "😊", "crying face": "😢", "angry face": "😠", "scared face": "😨", smiling: "😊", frowning: "😠", laughing: "😂", sleeping: "😴", excited: "🤩", sleepy: "😴", scared: "😨", tired: "🥱", yes: "✅", no: "❌", please: "🙏", listen: "👂", "thank you": "🙏", "you’re welcome": "😊", "taking slow breaths": "🌬️", "take turns": "🔄", "caring and helping": "🫂", "share a pencil": "✏️🤝",
    "basket a": "🧺🍎🍎", "basket b": "🧺🍎🍎🍎🍎", "go with a grown-up": "🚶🧑", stop: "🛑", wait: "⏳", go: "🚶",
    "brush teeth": "🪥", "wash with soap": "🧼", "wash your hands": "🧼🙌", "soap and water": "🧼💧", breakfast: "🍳", "eat fruit": "🍎", "drink water": "💧",
    "help them": "🫂", "invite them": "🫶", "may i have a turn?": "🪀🙂", "ask for help": "🙋", "ask a grown-up": "🧑‍🤝‍🧑", "stay with your grown-up": "🧑‍🤝‍🧑",
    "pick up toys": "🧸", shoes: "👟", "wear a coat": "🧥", "take a bath or shower": "🛁", "get enough sleep": "😴", "pack your bag": "🎒",
    "1": "1️⃣", "2": "2️⃣", "3": "3️⃣", "4": "4️⃣", "5": "5️⃣", "6": "6️⃣", "7": "7️⃣", "8": "8️⃣", "9": "9️⃣", "10": "🔟", one: "1️⃣", two: "2️⃣", three: "3️⃣", four: "4️⃣"
  };
  if (exactPictures[value]) return exactPictures[value];
  if (value.includes("run") || value.includes("race")) return "🏃";
  if (value.includes("water") || value.includes("drink")) return "💧";
  if (value.includes("fruit") || value.includes("apple")) return "🍎";
  if (value.includes("wash") || value.includes("clean")) return "🧼";
  if (value.includes("brush") || value.includes("teeth")) return "🪥";
  if (value.includes("grown-up") || value.includes("adult") || value.includes("help")) return "🧑‍🤝‍🧑";
  if (value.includes("thank")) return "🙏";
  if (value.includes("sleep") || value.includes("bed")) return "😴";
  if (value.includes("close our eyes")) return "😌";
  if (value.includes("night")) return "🌙";
  if (value.includes("month")) return "🗓️";
  if (value.includes("food") || value.includes("breakfast") || value.includes("eating")) return "🍽️";
  if (value.includes("toilet")) return "🚽";
  if (value.includes("clothes") || value.includes("shirt")) return "👕";
  if (value.includes("bath")) return "🛁";
  if (value.includes("noise")) return "🔊";
  if (value.includes("dirty")) return "🧹";
  if (value.includes("floor")) return "🧹";
  if (value.includes("waste")) return "🗑️";
  if (value.includes("water")) return "💧";
  if (value.includes("play")) return "🎲";
  if (value.includes("eat") || value.includes("breakfast")) return "🍽️";
  if (value.includes("stop") || value.includes("wait")) return "🛑";
  if (value.includes("laugh")) return "😂";
  if (value.includes("sorry")) return "🙏";
  if (value.includes("fight") || value.includes("bully")) return "✋";
  if (value.includes("ignore") || value.includes("walk away")) return "🙈";
  if (value.includes("hide")) return "🙈";
  if (value.includes("hit") || value.includes("push")) return "👊";
  if (value.includes("break") || value.includes("throw")) return "💥";
  if (value.includes("talk") || value.includes("say") || value.includes("please help")) return "🗣️";
  if (value.includes("shout") || value.includes("quiet")) return "🤫";
  if (value.includes("nothing") || value.includes("do nothing")) return "🤐";
  if (value.includes("stranger")) return "🕵️";
  if (value.includes("nobody") || value.includes("never") || value.startsWith("no ")) return "🚫";
  if (value.includes("play") || value.includes("game")) return "🎲";
  if (value.includes("sweet")) return "🍬";
  if (value.includes("road") || value.includes("traffic") || value.includes("vehicle")) return "🚗🚫";
  if (value.includes("cross") || value.includes("zebra")) return "🚸";
  if (value.includes("helmet")) return "🪖";
  if (value.includes("alert") || value.includes("check for")) return "👀🚗";
  if (value.includes("playground")) return "🛝";
  if (value.includes("phone")) return "📱";
  if (value.includes("anywhere")) return "❓";
  if (value.includes("dirty") || value.includes("spoiled") || value.includes("plastic")) return "🚯";
  if (value.includes("paint")) return "🎨";
  if (value.includes("walk")) return "🚶";
  if (value.includes("share") || value.includes("invite")) return "🫶";
  if (value.includes("turns") || value.includes("join")) return "🔄";
  const animal = animalFacts.find(([name]) => value === name.toLowerCase());
  if (animal) return animal[2];
  return "✨";
}
function pictureAssetForAnswer(answer) {
  const value = answer.toLowerCase().trim();
  const pictures = {
    animal: { dog: "dog.png", cat: "cat.png", cow: "cow.png", elephant: "elephant.png", lion: "lion.png", monkey: "monkey.png", rabbit: "rabbit.png", bear: "bear.png" },
    feelings: { happy: "happy.png", "smiling face": "happy.png", smiling: "happy.png", sad: "sad.png", "crying face": "sad.png", angry: "angry.png", "angry face": "angry.png", frowning: "angry.png", scared: "scared.png", "scared face": "scared.png", surprised: "surprised.png", excited: "surprised.png", calm: "calm.png" },
    fruit: { apple: "apple.png", lemon: "lemon.png", watermelon: "watermelon.png", papaya: "papaya.png", strawberry: "strawberry.png", pear: "pear.png", orange: "orange.png", pineapple: "pineapple.png", "dragon fruit": "dragon-fruit.png", mango: "mango.png", lychee: "lychee.png", fig: "fig.png", pomegranate: "pomegranate.png", plum: "plum.png", banana: "banana.png", cherry: "cherry.png", kiwi: "kiwi.png", peach: "peach.png", "fresh fruit": "apple.png" },
    shapes: { triangle: "triangle.png", square: "square.png", diamond: "diamond.png", star: "star.png", circle: "circle.png", oval: "oval.png", heart: "heart.png", rectangle: "rectangle.png" },
    routine: { "brush our teeth": "brush-teeth.png", "brush teeth": "brush-teeth.png", toothbrush: "brush-teeth.png", breakfast: "breakfast.png", "get dressed": "get-dressed.png", "make the bed": "make-bed.png", "brush our hair": "brush-hair.png", comb: "brush-hair.png", shower: "shower.png", "take a bath or shower": "shower.png", "go to school": "go-to-school.png", "wake up": "wake-up.png", "get up": "get-up.png" }
  };
  const category = pictures[current] || {};
  if (category[value]) return category[value];
  if (current === "routine") {
    if (value.includes("brush") || value.includes("tooth")) return "brush-teeth.png";
    if (value.includes("breakfast") || value.includes("morning")) return "breakfast.png";
    if (value.includes("hair") || value.includes("comb")) return "brush-hair.png";
    if (value.includes("bath") || value.includes("shower")) return "shower.png";
    if (value.includes("dress") || value.includes("clothes")) return "get-dressed.png";
    if (value.includes("school")) return "go-to-school.png";
  }
  if (current === "feelings") {
    if (value.includes("happy") || value.includes("smil")) return "happy.png";
    if (value.includes("sad") || value.includes("cry")) return "sad.png";
    if (value.includes("angry") || value.includes("frown")) return "angry.png";
    if (value.includes("scared")) return "scared.png";
    if (value.includes("surpris") || value.includes("excited")) return "surprised.png";
    if (value.includes("calm")) return "calm.png";
  }
  return null;
}
function playSuccessSound() {
  try {
    const AudioContextType = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextType) return;
    const context = new AudioContextType();
    [660, 880].forEach((frequency, index) => {
      const oscillator = context.createOscillator();
      const gain = context.createGain();
      oscillator.type = "sine";
      oscillator.frequency.value = frequency;
      gain.gain.setValueAtTime(0.0001, context.currentTime + index * 0.12);
      gain.gain.exponentialRampToValueAtTime(0.14, context.currentTime + index * 0.12 + 0.025);
      gain.gain.exponentialRampToValueAtTime(0.0001, context.currentTime + index * 0.12 + 0.18);
      oscillator.connect(gain); gain.connect(context.destination);
      oscillator.start(context.currentTime + index * 0.12);
      oscillator.stop(context.currentTime + index * 0.12 + 0.19);
    });
    window.setTimeout(() => context.close(), 500);
  } catch { /* Visual feedback still works when audio is unavailable. */ }
}
function showCompletedLevelReview(){
  stopVoiceRecognition();stopSpeech();clearTimeout(transitionTimer);transitionTimer=null;answered=true;
  const controls=document.querySelector(".activity-controls");if(controls)controls.hidden=true;
  $("question").hidden=false;$("question").textContent=levelNames[level]+" review";
  $("hint").textContent="You finished this level. Here are your answers.";
  $("feedback").textContent=`You earned ${getLevelStars()[`${current}:${level}`]||0} stars in this level.`;
  $("count").textContent=`${levelQuestions.length} questions completed`;
  const list=document.createElement("div");list.className="review-list";
  levelQuestions.forEach((item,questionIndex)=>{
    const key=answerRecordKey(current,level,questionIndex);const record=questionAnswerRecords[key]||{};const history=questionAnswerHistory[key]||[];
    const card=document.createElement("article");card.className="review-card";
    const title=document.createElement("h3");title.textContent=`Question ${questionIndex+1}: ${item.q}`;
    const answer=document.createElement("p");answer.textContent=`Your answer: ${record.answerText||item.a}`;
    const points=record.pointsEarned??1;const attempts=record.attempts||1;
    const result=document.createElement("p");result.className="review-correct";result.textContent=`✅ Correct · ${points} point${points===1?"":"s"} · ${attempts} attempt${attempts===1?"":"s"}`;
    card.append(title,answer,result);
    history.forEach((submission,attemptIndex)=>{const attempt=document.createElement("p");attempt.className=submission.correct?"review-correct":"review-try";attempt.textContent=`Try ${submission.attemptNumber||attemptIndex+1}: ${submission.answerText||"No answer recorded"} · ${submission.correct?"Correct":"Try again"}`;card.append(attempt);});
    list.append(card);
  });
  $("options").replaceChildren(list);$("options").hidden=false;
  $("visual").hidden=true;
}
function showQuestion() {
  stopVoiceRecognition();
  stopSpeech();
  const controls=document.querySelector(".activity-controls");if(controls)controls.hidden=false;
  const voiceToken=++questionVoiceToken;
  questionRepeatCount=0;
  const questions = levelQuestions;
  while(index<questions.length && activityAnswers(current,level)[index]) index++;
  if(index>=questions.length) { finishActivity(); return; }
  const item = questions[index];
  answered = false;
  $("visual").hidden=false;
  document.querySelectorAll(".level-picker button").forEach(button => { button.disabled = Number(button.dataset.level) > getUnlockedLevel(current); });
  $("question").textContent = item.q;
  $("question").hidden = false;
  $("visual").classList.remove("completion-celebration");
  $("visual").textContent = item.v;
  $("visual").setAttribute("aria-label", item.q);
  $("visual").setAttribute("role", "presentation");
  $("visual").setAttribute("aria-hidden", "true");
  $("hint").textContent = selectedAnswerMode === "voice" ? "Listen, say your answer, or tap an answer." : "Choose a picture or answer.";
  $("feedback").textContent = "";
  setVoiceStatus("");
  $("count").textContent = `${levelNames[level]} · Question ${index + 1} of ${questions.length}`;
  const options = $("options"); options.replaceChildren();
  shuffledOptions(item.options).forEach(option => {
    const button = document.createElement("button");
    button.type = "button"; button.className = "answer-option";
    button.setAttribute("aria-label", option);
    const asset = pictureAssetForAnswer(option);
    let picture;
    if (asset) {
      picture = document.createElement("img"); picture.className = "answer-picture answer-picture-image"; picture.src = new URL(`assets/quiz/${asset}`, document.baseURI).href; picture.alt = ""; picture.loading = "lazy";
      picture.addEventListener("error", () => {
        const fallback = document.createElement("span"); fallback.className = "answer-picture answer-picture-emoji"; fallback.setAttribute("aria-hidden", "true"); fallback.textContent = pictureForAnswer(option); picture.replaceWith(fallback);
      }, { once: true });
    } else {
      picture = document.createElement("span"); picture.className = "answer-picture answer-picture-emoji"; picture.setAttribute("aria-hidden", "true"); picture.textContent = pictureForAnswer(option);
    }
    const label = document.createElement("span"); label.className = "answer-label"; label.textContent = option;
    button.append(picture, label);
    button.dataset.correct = String(option === item.a);
    button.addEventListener("click", () => {
      if(voiceMode)stopVoiceRecognition();
      const correct=button.dataset.correct==="true";
      answerQuestion(correct,button,label.textContent);
      if(voiceMode&&!correct)readQuestionAndListen(voiceToken,true);
    });
    options.append(button);
  });
  options.hidden=false;
  if(voiceMode&&!(window.SpeechRecognition||window.webkitSpeechRecognition))setVoiceStatus("Voice answering is not available here. Tap an answer instead.");
  if(voiceMode) window.setTimeout(()=>readQuestionAndListen(voiceToken,false),150);
}
function answerQuestion(isCorrect, selectedButton, submittedAnswer="") {
  if (answered) return;
  if (!isCorrect) {
    const attemptKey=`${current}:${level}:${index}`;questionAttempts[attemptKey]=(questionAttempts[attemptKey]||0)+1;
    const failedRecord={activity:current,level,questionIndex:index,correct:false,attempts:(questionAnswerRecords[answerRecordKey(current,level,index)]?.attempts||0)+1,answerText:submittedAnswer,pointsEarned:0};
    const key=answerRecordKey(current,level,index);questionAnswerRecords[key]=failedRecord;(questionAnswerHistory[key]||=[]).push(failedRecord);
    if(window.FunWorldAPI) window.FunWorldAPI.queueProgressSave(failedRecord);
    if(selectedButton){selectedButton.classList.remove("try-again");void selectedButton.offsetWidth;selectedButton.classList.add("try-again");}
    $("feedback").textContent = "Oops! Try again! You can do it!";
    return;
  }
  answered = true;
  stopVoiceRecognition();
  persistQuestionAnswer(true,submittedAnswer);
  $("activity").classList.remove("correct-celebration");
  void $("activity").offsetWidth;
  $("activity").classList.add("correct-celebration");
  [...$("options").querySelectorAll("button")].forEach(button => { button.disabled = true; if (button.dataset.correct === "true") button.classList.add("correct-option"); });
  score++; earnStar(); earnLevelStar(); $("feedback").textContent = "Correct! Well done!";
  playSuccessSound();
  const item = levelQuestions[index];
  if (current === "animal" && item.sound) speak(`${item.a} says ${item.sound}.`);  document.querySelectorAll(".level-picker button").forEach(button => { button.disabled = true; });
  const answeredActivity=current, answeredLevel=level, answeredIndex=index;
  clearTimeout(transitionTimer);
  transitionTimer=window.setTimeout(()=>{if(current!==answeredActivity||level!==answeredLevel||index!==answeredIndex)return;index++;if(index<levelQuestions.length)showQuestion();else finishActivity();},1000);
}
function finishActivity() {
  stopVoiceRecognition();
  const screenKey=current+":"+level;
  if(completedScreenKey===screenKey)return;
  completedScreenKey=screenKey;
  const progressData=(()=>{try{return JSON.parse(localStorage.getItem(scopedKey("funWorldCompletedLevels"))||"{}");}catch{return {};}})();
  const completed=progressData[current]||[];if(!completed.includes(level))completed.push(level);progressData[current]=completed;
  try{localStorage.setItem(scopedKey("funWorldCompletedLevels"),JSON.stringify(progressData));}catch{}
  const last=(()=>{try{return JSON.parse(localStorage.getItem(scopedKey(lastCompletedLevelsKey))||"{}");}catch{return {};}})();last[current]=level;
  try{localStorage.setItem(scopedKey(lastCompletedLevelsKey),JSON.stringify(last));}catch{}
  stopSpeech();
  if(level<levelNames.length-1)unlockNextLevel(current,level);
  paintLevelProgress();
  $("question").textContent="Amazing work!";$("question").hidden=false;$("visual").hidden=false;
  const celebration=$("visual");celebration.classList.add("completion-celebration");celebration.replaceChildren();
  ["⭐","🏆","🎉","🎊","🌟"].forEach((emoji,i)=>{const icon=document.createElement("span");icon.className="celebration-icon";icon.textContent=emoji;icon.style.setProperty("--celebration-index",i);celebration.append(icon);});
  $("hint").textContent="Amazing! You completed this level!";$("count").textContent=levelNames[level]+" complete";
  $("feedback").textContent="You got "+score+" out of "+levelQuestions.length+". Your stars are saved for this level!";
  $("options").replaceChildren();$("options").hidden=false;
  if(current==="fruit"&&level===4){const shop=document.createElement("button");shop.type="button";shop.className="action-button";shop.textContent="Visit Fruit Shop 🛒";shop.addEventListener("click",openShop);$("options").append(shop);}
  if(level<levelNames.length-1){const finishedActivity=current,finishedLevel=level;transitionTimer=window.setTimeout(()=>{if(current!==finishedActivity||level!==finishedLevel)return;level++;index=0;score=0;answered=false;completedScreenKey="";levelQuestions=questionsForLevel(current,level);saveCurrentLevel(current,level);paintLevelProgress();showQuestion();},2500);}
}
const products = [
  { name: "Apple", emoji: "🍎", price: 2 }, { name: "Banana", emoji: "🍌", price: 1 },
  { name: "Orange", emoji: "🍊", price: 3 }, { name: "Strawberry", emoji: "🍓", price: 2 },
  { name: "Pear", emoji: "🍐", price: 2 }, { name: "Watermelon", emoji: "🍉", price: 4 }
];
function openShop() {
  $("shopping").hidden = false;
  $("shopping").scrollIntoView({ behavior: "smooth", block: "nearest" });
  if (!$("fruit-shop-scene")) {
    const scene = document.createElement("img");
    scene.id = "fruit-shop-scene";
    scene.className = "fruit-shop-scene";
    scene.src = new URL("assets/quiz/fruit-shop-scene.png", document.baseURI).href;
    scene.alt = "A colorful fruit shop filled with fresh fruit";
    scene.loading = "lazy";
    $("shopping").insertBefore(scene, $("shopping").querySelector("h3"));
  }
  const productsNode = $("products"); productsNode.replaceChildren();
  products.forEach(product => {
    const card = document.createElement("div"); card.className = "shop-item";
    const icon = document.createElement("img"); icon.src = `assets/quiz/${pictureAssetForAnswer(product.name)}`; icon.alt = product.name; icon.className = "shop-emoji"; icon.loading = "lazy";
    const name = document.createElement("strong"); name.textContent = product.name;
    const price = document.createElement("span"); price.textContent = `${product.price} coins`;
    const add = document.createElement("button"); add.type = "button"; add.className = "action-button"; add.textContent = "Add to basket";
    add.addEventListener("click", () => { basket.push(product); drawBasket(); $("shop-feedback").textContent = `${product.name} added!`; });
    card.append(icon, name, price, add); productsNode.append(card);
  });
  drawBasket();
}
function drawBasket() {
  const total = basket.reduce((sum, fruit) => sum + fruit.price, 0);
  $("cart").textContent = basket.length ? basket.map(fruit => `${fruit.emoji} ${fruit.name} · ${fruit.price} coins`).join("  |  ") : "Your basket is empty. Choose some fruit!";
  $("total").textContent = total; $("coins").textContent = coins;
}
function buyFruit() {
  const total = basket.reduce((sum, fruit) => sum + fruit.price, 0);
  if (!basket.length) { $("shop-feedback").textContent = "Choose some fruit first!"; return; }
  if (coins < total) { $("shop-feedback").textContent = `Collect ${total - coins} more coins to pay.`; return; }
  coins -= total; basket = []; earnStar(3); earnLevelStar(3); drawBasket();
  $("shop-feedback").textContent = "🎉 You bought the fruit! Three bonus stars for you!";
}

function readQuestionAndListen(token, repeated=false){
  if(!voiceMode||token!==questionVoiceToken||answered)return;
  stopVoiceRecognition();
  if(repeated&&questionRepeatCount>=2){setVoiceStatus("I am listening. Say one of the answers when you are ready.");startVoiceAnswer(token);return;}
  const item=levelQuestions[index];if(!item)return;
  if(repeated)questionRepeatCount++;
  setVoiceStatus("Listen to the question, then say your answer.");
  if(!("speechSynthesis" in window)){startVoiceAnswer(token);return;}
  speak(item.q,null,()=>{if(token===questionVoiceToken&&!answered)startVoiceAnswer(token);});
}
function retryVoiceQuestion(token,message="I did not hear an answer clearly."){
  if(token!==questionVoiceToken||answered)return;
  setVoiceStatus(message);
  if(questionRepeatCount<2){questionRepeatCount++;const item=levelQuestions[index];speak(item.q,null,()=>{if(token===questionVoiceToken&&!answered)startVoiceAnswer(token);});}
  else window.setTimeout(()=>{if(token===questionVoiceToken&&!answered){setVoiceStatus("I am listening. Say one of the answers when you are ready.");startVoiceAnswer(token);}},400);
}
function startVoiceAnswer(token=questionVoiceToken){
  const Recognition=window.SpeechRecognition||window.webkitSpeechRecognition;
  if(!Recognition){setVoiceStatus("Voice answering is not available on this device. You can tap an answer instead.");const options=$("options");if(options)options.hidden=false;return;}
  if(!voiceMode||!current||answered||token!==questionVoiceToken)return;
  const item=levelQuestions[index];if(!item)return;
  const recognition=new Recognition();activeRecognition=recognition;let handled=false;
  recognition.lang="en-US";recognition.interimResults=false;recognition.maxAlternatives=4;
  setVoiceStatus("I am listening. Say one of the answers.");
  recognition.onresult=event=>{
    if(token!==questionVoiceToken||answered){handled=true;return;}
    handled=true;activeRecognition=null;
    const transcripts=[...event.results[0]].map(result=>result.transcript);
    const normalize=value=>value.toLowerCase().replace(/[^a-z0-9]+/g," ").trim();
    const numberMap={zero:0,one:1,two:2,three:3,four:4,five:5,six:6,seven:7,eight:8,nine:9,ten:10,eleven:11,twelve:12,thirteen:13,fourteen:14,fifteen:15,sixteen:16,seventeen:17,eighteen:18,nineteen:19,twenty:20,thirty:30,forty:40,fifty:50,sixty:60,seventy:70,eighty:80,ninety:90};
    const canonical=value=>{const clean=normalize(value);if(/^\d+$/.test(clean))return String(Number(clean));const words=clean.split(" ");if(words.length&&words.every(word=>numberMap[word]!==undefined))return String(words.reduce((sum,word)=>sum+numberMap[word],0));return clean;};
    let match=null;
    for(const transcript of transcripts){const spoken=canonical(transcript);match=item.options.find(option=>{const candidate=canonical(option);return spoken===candidate||spoken===`the ${candidate}`||spoken===`${candidate} please`||spoken===`it is ${candidate}`;});if(match)break;}
    if(!match){retryVoiceQuestion(token,"I did not hear one of those answers. I will say the question again.");return;}
    const option=[...$("options").querySelectorAll("button")].find(button=>normalize(button.textContent)===normalize(match));
    answerQuestion(match===item.a,option,transcripts[0]||match);
    if(match===item.a){setVoiceStatus("Excellent! Well done!");speak("Excellent!");}
    else{
      setVoiceStatus("Try again! I will repeat the question.");
      const repeat=questionRepeatCount<2;
      if(repeat){questionRepeatCount++;speak("Try again. "+item.q,null,()=>{if(token===questionVoiceToken&&!answered)startVoiceAnswer(token);});}
      else speak("Try again. I am listening.",null,()=>{if(token===questionVoiceToken&&!answered)startVoiceAnswer(token);});
    }
  };
  recognition.onerror=event=>{
    if(event.error==="aborted"){handled=true;if(activeRecognition===recognition)activeRecognition=null;return;}
    if(handled||token!==questionVoiceToken)return;handled=true;if(activeRecognition===recognition)activeRecognition=null;
    if(event.error==="not-allowed"||event.error==="service-not-allowed"){
      setVoiceStatus("Microphone access is off. You can allow it in browser settings, or tap an answer instead.");$("options").hidden=false;return;
    }
    if(event.error==="no-speech")retryVoiceQuestion(token,"I did not hear you. I will repeat the question.");
    else {setVoiceStatus("I could not use the microphone. You can tap an answer instead.");$("options").hidden=false;}
  };
  recognition.onend=()=>{if(handled||token!==questionVoiceToken||answered)return;handled=true;if(activeRecognition===recognition)activeRecognition=null;retryVoiceQuestion(token);};
  try{recognition.start();}catch{activeRecognition=null;setVoiceStatus("Please allow microphone access, or tap an answer instead.");$("options").hidden=false;}
}

document.addEventListener("DOMContentLoaded", async () => {
  if (!document.body.dataset.gamePage) return;
  if(!localStorage.getItem("funWorldApiToken")){location.href="account.html";return;}
  let remote={};
  try {
    remote=await window.FunWorldAPI.request("/progress");
    const email=localStorage.getItem("funWorldCurrentUser");
    if(email)Object.entries(remote.progress||{}).forEach(([key,value])=>localStorage.setItem(`${key}:${email}`,typeof value==="string"?value:JSON.stringify(value)));
    const restoredAnswers=savedAnswers();
    for(const row of (remote.answers||[])){
      const key=answerRecordKey(row.activity,row.level,row.question_index);questionAnswerRecords[key]={activity:row.activity,level:row.level,questionIndex:row.question_index,correct:!!row.correct,attempts:row.attempts,answerText:row.answerText,pointsEarned:row.pointsEarned};
      if(row.correct){const levelKey=`${row.activity}:${row.level}`;restoredAnswers[levelKey]=restoredAnswers[levelKey]||{};restoredAnswers[levelKey][row.question_index]=true;}
    }
    localStorage.setItem(scopedKey(answeredQuestionsKey),JSON.stringify(restoredAnswers));
    for(const row of (remote.history||[])){const key=answerRecordKey(row.activity,row.level,row.question_index);(questionAnswerHistory[key]||=[]).push(row);}
  }
  catch {location.href="account.html";return;}
  const controls=document.querySelector(".activity-controls");if(controls)controls.hidden=true;
  const modeSetting=document.createElement("button");modeSetting.type="button";modeSetting.id="answer-mode-setting";modeSetting.className="answer-mode-setting";modeSetting.hidden=true;modeSetting.setAttribute("aria-label","Change voice answering on or off");
  document.querySelector(".activity-top")?.append(modeSetting);
  modeSetting.addEventListener("click",()=>{selectedAnswerMode=voiceMode?"tap":"voice";voiceMode=selectedAnswerMode==="voice";modeSetting.textContent=voiceMode?"🎤 Voice: ON":"🎤 Voice: OFF";modeSetting.setAttribute("aria-pressed",String(voiceMode));localStorage.setItem(answerModeStorageKey(),selectedAnswerMode);if(window.FunWorldAPI)window.FunWorldAPI.flushProgress().catch(()=>{});if(current&&!answered&&index<levelQuestions.length)showQuestion();});
  const modePanel=document.createElement("section");modePanel.id="answer-mode-picker";modePanel.className="answer-mode-picker";modePanel.setAttribute("aria-labelledby","answer-mode-title");
  const modeTitle=document.createElement("h2");modeTitle.id="answer-mode-title";modeTitle.textContent="Choose voice answering";
  const modeButtons=document.createElement("div");modeButtons.className="answer-mode-buttons";
  [["voice","🎤 Voice ON · speak or tap"],["tap","👆 Voice OFF · tap answers"]].forEach(([mode,label])=>{const button=document.createElement("button");button.type="button";button.className="answer-mode-button";button.textContent=label;button.addEventListener("click",()=>{selectedAnswerMode=mode;voiceMode=mode==="voice";localStorage.setItem(answerModeStorageKey(),mode);if(window.FunWorldAPI)window.FunWorldAPI.flushProgress().catch(()=>{});modePanel.hidden=true;modeSetting.hidden=false;modeSetting.textContent=voiceMode?"🎤 Voice: ON":"🎤 Voice: OFF";modeSetting.setAttribute("aria-pressed",String(voiceMode));["level-picker","level-stars","question","visual","hint","options","feedback"].forEach(id=>$(id).hidden=false);const controls=document.querySelector(".activity-controls");if(controls)controls.hidden=false;openActivity(document.body.dataset.gamePage);});modeButtons.append(button);});
  modePanel.append(modeTitle,modeButtons);$("activity").prepend(modePanel);
  const voiceStatus=document.createElement("p");voiceStatus.id="voice-status";voiceStatus.className="voice-status";voiceStatus.setAttribute("role","status");$("feedback").after(voiceStatus);
  const feelingsNote=document.createElement("p");feelingsNote.className="teaching-note";feelingsNote.textContent="Feelings can be different for different people. Use pictures and everyday situations, and remember that no emotion is wrong.";feelingsNote.hidden=document.body.dataset.gamePage!=="feelings";$("hint").after(feelingsNote);
  const readButton=$("speak-question");readButton.textContent="🔊 Listen to question again";readButton.setAttribute("aria-label","Listen to the question again");
  readButton.addEventListener("click",()=>{if(index>=levelQuestions.length)return;if(voiceMode)readQuestionAndListen(questionVoiceToken,true);else speak(levelQuestions[index].q);});
  const progress=remote.progress||{};const storedMode=progress.funWorldAnswerMode;
  if(storedMode==="voice"||storedMode==="tap")selectedAnswerMode=storedMode;
  if(!selectedAnswerMode){const localMode=localStorage.getItem(answerModeStorageKey());if(localMode==="voice"||localMode==="tap")selectedAnswerMode=localMode;}
  if(!selectedAnswerMode){const email=localStorage.getItem("funWorldCurrentUser");const old=localStorage.getItem(email?`funWorldVoiceMode:${email}`:"funWorldVoiceMode");if(old==="on")selectedAnswerMode="voice";}
  if(selectedAnswerMode){voiceMode=selectedAnswerMode==="voice";modePanel.hidden=true;modeSetting.hidden=false;modeSetting.textContent=voiceMode?"🎤 Voice: ON":"🎤 Voice: OFF";modeSetting.setAttribute("aria-pressed",String(voiceMode));if(controls)controls.hidden=false;openActivity(document.body.dataset.gamePage);}
  else {modePanel.hidden=false;if(controls)controls.hidden=true;["level-picker","level-stars","question","visual","hint","options","feedback"].forEach(id=>$(id).hidden=true);}  if (document.body.dataset.gamePage === "animal") {
    const parade = document.createElement("div"); parade.className = "animal-parade"; parade.setAttribute("aria-hidden", "true");
    ["🐘", "🐒", "🐇", "🦋", "🦒", "🐸"].forEach((animal, i) => {
      const pal = document.createElement("span");
      const driftX = Math.round((Math.random() * 56 + 22) * (Math.random() < 0.5 ? -1 : 1));
      const driftY = Math.round((Math.random() * 38 + 16) * (Math.random() < 0.5 ? -1 : 1));
      pal.textContent = animal; pal.className = "parade-pal";
      pal.style.setProperty("--pal-index", i);
      pal.style.setProperty("--start-x", `${Math.random() * 84 + 8}vw`);
      pal.style.setProperty("--start-y", `${Math.random() * 78 + 10}vh`);
      pal.style.setProperty("--drift-x", `${driftX}vw`);
      pal.style.setProperty("--drift-y", `${driftY}vh`);
      pal.style.setProperty("--pal-size", `${Math.random() * 2.2 + 5.5}rem`);
      pal.style.setProperty("--pal-duration", `${Math.random() * 12 + 14}s`);
      pal.style.setProperty("--pal-delay", `${Math.random() * -12}s`);
      parade.append(pal);
    });
    document.body.append(parade);
  }
  updateStars();
  $("collect-coin").addEventListener("click", () => { coins++; drawBasket(); $("shop-feedback").textContent = `You collected a coin! You have ${coins} coins.`; });
  $("buy-fruit").addEventListener("click", buyFruit);
});
