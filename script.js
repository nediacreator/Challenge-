// --- 1. DATA BANK (25 Teen Questions across 5 Vibes) ---
const AVATARS = ["🤩", "🦋", "🔥", "💅", "👾", "🧸", "🎧", "⚡", "🌸", "🏀", "🧋", "👑"];

const QUESTION_BANK = [
  // Vibe & Aesthetic
  { id: 1, cat: "✨ Vibe", q: "What's my ideal Friday night?", opts: ["Late night drive + music", "Gaming till 3 AM", "Binge-watching Netflix", "Hanging out at a party"] },
  { id: 2, cat: "✨ Vibe", q: "What's my biggest green flag?", opts: ["Always replies fast", "Elite music taste", "Loyal no matter what", "Makes everyone laugh"] },
  { id: 3, cat: "✨ Vibe", q: "Which app am I addicted to most?", opts: ["TikTok", "Instagram", "Snapchat", "YouTube"] },
  { id: 4, cat: "✨ Vibe", q: "What's my biggest ick?", opts: ["Dry texting ('k')", "Being rude to waiters", "Loud chewing", "Fake flexing"] },
  { id: 5, cat: "✨ Vibe", q: "My dream vacation spot?", opts: ["Tokyo neon streets", "Tropical beach resort", "Paris shopping trip", "New York City"] },

  // Food & Cravings
  { id: 6, cat: "🍕 Food", q: "Go-to late night snack?", opts: ["Spicy noodles", "Ice cream / Boba", "Pizza slices", "Chips & dip"] },
  { id: 7, cat: "🍕 Food", q: "My ultimate drink order?", opts: ["Iced coffee / Matcha", "Boba milk tea", "Soda / Energy drink", "Fresh fruit smoothie"] },
  { id: 8, cat: "🍕 Food", q: "Pineapple on pizza: yes or no?", opts: ["100% YES", "Criminal offense, NO", "Only if I'm starving", "Pick it off & eat"] },
  { id: 9, cat: "🍕 Food", q: "Sweet or savory snacks?", opts: ["Sweet tooth forever", "Salty & spicy all day", "Both at the same time", "Depends on my mood"] },
  { id: 10, cat: "🍕 Food", q: "Fast food GOAT?", opts: ["McDonald's", "KFC / Chick-fil-A", "Taco Bell", "Local street food"] },

  // School & Hangouts
  { id: 11, cat: "🎒 School", q: "What am I doing in a boring class?", opts: ["Doodling in my notebook", "Secretly on my phone", "Half asleep", "Passing notes / whispering"] },
  { id: 12, cat: "🎒 School", q: "My worst school subject?", opts: ["Math", "Science / Chemistry", "History", "Literature / Essays"] },
  { id: 13, cat: "🎒 School", q: "How early do I show up to hangouts?", opts: ["15 mins early", "Right on time", "10 mins late", "'On my way' (still in bed)"] },
  { id: 14, cat: "🎒 School", q: "What's always in my bag/pocket?", opts: ["Lip balm & gum", "Earbuds / AirPods", "Portable charger", "Random receipts"] },
  { id: 15, cat: "🎒 School", q: "Group project role?", opts: ["Carries the whole team", "Makes the slides pretty", "Just presents it", "Forgets until the night before"] },

  // Pop Culture & Music
  { id: 16, cat: "🎧 Music", q: "Music volume in my headphones?", opts: ["Max volume (rip ears)", "Medium chill", "Depends on the beat", "One earbud in, one out"] },
  { id: 17, cat: "🎧 Music", q: "Favorite movie genre?", opts: ["Horror / Thriller", "Comedy", "Action / Sci-Fi", "Rom-Com / Drama"] },
  { id: 18, cat: "🎧 Music", q: "If I won $1,000,000 today?", opts: ["Buy a dream car", "Travel the world", "Shopping spree + spoil friends", "Save & invest it"] },
  { id: 19, cat: "🎧 Music", q: "Superpower I'd pick instantly?", opts: ["Invisibility", "Teleportation", "Reading minds", "Time travel"] },
  { id: 20, cat: "🎧 Music", q: "Dream pet?", opts: ["Golden Retriever", "Fluffy cat", "Something exotic (snake/lizard)", "No pets, too messy"] },

  // Chaos & Habits
  { id: 21, cat: "🔥 Chaos", q: "My phone battery percentage right now?", opts: ["Above 80%", "Around 50%", "Living on 5% danger", "Plugged into the wall"] },
  { id: 22, cat: "🔥 Chaos", q: "How many alarms do I set?", opts: ["Just 1", "3 to 5 alarms", "10 alarms 2 mins apart", "I wake up naturally"] },
  { id: 23, cat: "🔥 Chaos", q: "In a zombie apocalypse, I would...", opts: ["Be the fearless leader", "Hide until it's over", "Trip and die first", "Befriend the zombies"] },
  { id: 24, cat: "🔥 Chaos", q: "Texting style?", opts: ["Voice notes only", "20 short texts in a row", "One giant paragraph", "Memes & stickers only"] },
  { id: 25, cat: "🔥 Chaos", q: "Biggest fear?", opts: ["Spiders / Bugs", "Heights", "Being ignored", "Public speaking"] }
];

// --- 2. APP STATE ---
let selectedAvatar = "🤩";
let selectedTheme = "theme-sunset";
let activeCategory = "All";
let userAnswers = {}; // { questionId: optionIndex }
let generatedQuizPayload = null;

// Active Play State
let playingQuiz = null;
let currentQIndex = 0;
let score = 0;
let streak = 0;

// --- 3. INITIALIZATION ---
window.onload = () => {
  renderAvatars();
  renderCategories();
  renderQuestionBank();
  renderLeaderboard();

  // Check if URL already has a shared quiz code (?q=...)
  const params = new URLSearchParams(window.location.search);
  const encodedQuiz = params.get("q");
  if (encodedQuiz) {
    decodeAndStartQuiz(encodedQuiz);
  }
};

function switchTab(tab) {
  document.querySelectorAll(".container").forEach(el => el.classList.remove("active-view"));
  document.querySelectorAll(".nav-btn").forEach(btn => btn.classList.remove("active"));

  document.getElementById(`view-${tab}`).classList.add("active-view");
  const navBtn = document.getElementById(`nav-${tab}`);
  if (navBtn) navBtn.classList.add("active");
}

function goHome() {
  switchTab("create");
}

// --- 4. CREATOR STUDIO LOGIC ---
function renderAvatars() {
  const grid = document.getElementById("avatar-grid");
  grid.innerHTML = AVATARS.map(av => `
    <div class="avatar-item ${av === selectedAvatar ? 'selected' : ''}" onclick="pickAvatar('${av}')">${av}</div>
  `).join("");
}

function pickAvatar(av) {
  selectedAvatar = av;
  renderAvatars();
}

function setTheme(themeClass, btnEl) {
  selectedTheme = themeClass;
  document.body.className = themeClass;
  document.querySelectorAll(".theme-chip").forEach(c => c.classList.remove("active"));
  btnEl.classList.add("active");
}

function renderCategories() {
  const cats = ["All", ...new Set(QUESTION_BANK.map(q => q.cat))];
  const container = document.getElementById("category-tabs");
  container.innerHTML = cats.map(c => `
    <button class="cat-pill ${c === activeCategory ? 'active' : ''}" onclick="filterCategory('${c}')">${c}</button>
  `).join("");
}

function filterCategory(cat) {
  activeCategory = cat;
  renderCategories();
  renderQuestionBank();
}

function renderQuestionBank() {
  const list = document.getElementById("question-bank");
  const filtered = activeCategory === "All"
    ? QUESTION_BANK
    : QUESTION_BANK.filter(q => q.cat === activeCategory);

  list.innerHTML = filtered.map(item => {
    const pickedIdx = userAnswers[item.id];
    const isAnswered = pickedIdx !== undefined;
    return `
      <div class="q-item ${isAnswered ? 'answered' : ''}">
        <div class="q-title">${item.q}</div>
        <div class="opt-grid">
          ${item.opts.map((opt, idx) => `
            <button class="opt-choice ${pickedIdx === idx ? 'picked' : ''}"
              onclick="selectAnswer(${item.id}, ${idx})">${opt}</button>
          `).join("")}
        </div>
      </div>
    `;
  }).join("");

  document.getElementById("selected-count").innerText = Object.keys(userAnswers).length;
}

function selectAnswer(qId, optIdx) {
  if (userAnswers[qId] === optIdx) {
    delete userAnswers[qId]; // Unselect if tapped again
  } else {
    if (Object.keys(userAnswers).length >= 10 && userAnswers[qId] === undefined) {
      showToast("Max 10 questions! Unselect one first.");
      return;
    }
    userAnswers[qId] = optIdx;
  }
  renderQuestionBank();
}

// Custom Question Modal
function openCustomModal() {
  document.getElementById("custom-modal").classList.remove("hidden");
}
function closeCustomModal() {
  document.getElementById("custom-modal").classList.add("hidden");
}
function addCustomQuestion() {
  const qText = document.getElementById("custom-q-text").value.trim();
  const o1 = document.getElementById("custom-opt-1").value.trim();
  const o2 = document.getElementById("custom-opt-2").value.trim();
  const o3 = document.getElementById("custom-opt-3").value.trim() || "None of these";
  const o4 = document.getElementById("custom-opt-4").value.trim() || "Secret 👀";

  if (!qText || !o1 || !o2) {
    showToast("Enter a question and at least 2 options!");
    return;
  }

  const newId = Date.now();
  QUESTION_BANK.unshift({
    id: newId,
    cat: "✍️ Custom",
    q: qText,
    opts: [o1, o2, o3, o4]
  });

  if (Object.keys(userAnswers).length < 10) {
    userAnswers[newId] = 0; // Automatically selects Option 1 as their real answer
  }

  closeCustomModal();
  renderCategories();
  renderQuestionBank();
  showToast("Custom question added! ✅");
}

// --- 5. GENERATE SHAREABLE CODE & VIRAL MESSAGE ---
function generateQuizLink() {
  const name = document.getElementById("creator-name").value.trim();
  const chosenIds = Object.keys(userAnswers).map(Number);

  if (!name) {
    showToast("Enter your nickname first! ✍️");
    return;
  }
  if (chosenIds.length < 3) {
    showToast("Answer at least 3 questions! 🔥");
    return;
  }

  const questionsData = chosenIds.map(id => {
    const qObj = QUESTION_BANK.find(q => q.id === id);
    return {
      q: qObj.q,
      opts: qObj.opts,
      ans: userAnswers[id]
    };
  });

  generatedQuizPayload = {
    name,
    avatar: selectedAvatar,
    theme: selectedTheme,
    questions: questionsData
  };

  // Encode quiz data into a compact string
  const jsonStr = JSON.stringify(generatedQuizPayload);
  const encoded = btoa(unescape(encodeURIComponent(jsonStr)));

  const viralText = `🤩 Friendship Challenge 😍\n*${name}* ${selectedAvatar} has sent you a Dare! 😍\n\nThink you actually know me? Prove it! 👇👇👇\n\nDare Code:\n${encoded}`;

  document.getElementById("share-avatar").innerText = selectedAvatar;
  document.getElementById("share-name").innerText = name;
  document.getElementById("viral-message-box").innerText = viralText;

  switchTab("share");
}

function copyShareMessage() {
  const text = document.getElementById("viral-message-box").innerText;
  navigator.clipboard.writeText(text).then(() => {
    showToast("Copied! Paste it in WhatsApp or Snap 🚀");
  });
}

function previewOwnQuiz() {
  if (!generatedQuizPayload) return;
  startQuizSession(generatedQuizPayload);
}

// --- 6. PLAY QUIZ ENGINE ---
function loadFromPastedCode() {
  let raw = document.getElementById("paste-code-input").value.trim();
  // Extract base64 string if user pasted the entire WhatsApp message
  if (raw.includes("Dare Code:")) {
    raw = raw.split("Dare Code:")[1].trim();
  }
  decodeAndStartQuiz(raw);
}

function decodeAndStartQuiz(encodedStr) {
  try {
    const jsonStr = decodeURIComponent(escape(atob(encodedStr)));
    const data = JSON.parse(jsonStr);
    if (!data.questions || !data.name) throw new Error("Invalid");
    startQuizSession(data);
  } catch (e) {
    showToast("Invalid Dare Code! Make sure you copied the whole code.");
  }
}

function startQuizSession(quizData) {
  playingQuiz = quizData;
  currentQIndex = 0;
  score = 0;
  streak = 0;

  if (quizData.theme) {
    document.body.className = quizData.theme;
  }

  switchTab("play");
  document.getElementById("code-entry-box").classList.add("hidden");
  document.getElementById("quiz-result-box").classList.add("hidden");
  document.getElementById("quiz-player-box").classList.remove("hidden");

  document.getElementById("quiz-creator-avatar").innerText = quizData.avatar || "🤩";
  document.getElementById("quiz-creator-name").innerText = quizData.name;

  renderActiveQuestion();
}

function renderActiveQuestion() {
  const total = playingQuiz.questions.length;
  const qObj = playingQuiz.questions[currentQIndex];

  document.getElementById("player-progress").innerText = `Question ${currentQIndex + 1} of ${total}`;
  document.getElementById("streak-badge").innerText = `🔥 ${streak} Streak`;
  document.getElementById("progress-fill").style.width = `${((currentQIndex + 1) / total) * 100}%`;
  document.getElementById("active-question-text").innerText = qObj.q;

  const optionsDiv = document.getElementById("active-options");
  optionsDiv.innerHTML = qObj.opts.map((opt, idx) => `
    <button class="play-opt-btn" onclick="submitGuess(${idx}, this)">${opt}</button>
  `).join("");
}

function submitGuess(chosenIdx, btnEl) {
  const qObj = playingQuiz.questions[currentQIndex];
  const allBtns = document.querySelectorAll(".play-opt-btn");
  allBtns.forEach(b => b.disabled = true);

  if (chosenIdx === qObj.ans) {
    btnEl.classList.add("correct");
    score++;
    streak++;
  } else {
    btnEl.classList.add("wrong");
    allBtns[qObj.ans].classList.add("correct");
    streak = 0;
  }

  setTimeout(() => {
    currentQIndex++;
    if (currentQIndex < playingQuiz.questions.length) {
      renderActiveQuestion();
    } else {
      showQuizResults();
    }
  }, 900);
}

function showQuizResults() {
  document.getElementById("quiz-player-box").classList.add("hidden");
  document.getElementById("quiz-result-box").classList.remove("hidden");

  const total = playingQuiz.questions.length;
  const pct = Math.round((score / total) * 100);

  document.getElementById("final-score").innerText = score;
  document.getElementById("final-total").innerText = total;

  let rank = "Fake Friend Alert 🚨";
  let emoji = "💀";
  let comment = `Do you even talk to ${playingQuiz.name}?!`;

  if (pct === 100) {
    rank = "Telepathic Twin 👑";
    emoji = "🤯";
    comment = `100%?! You literally share the same braincell with ${playingQuiz.name}!`;
  } else if (pct >= 70) {
    rank = "Certified Day-One Bestie 💖";
    emoji = "🔥";
    comment = `Elite friendship status! ${playingQuiz.name} can count on you.`;
  } else if (pct >= 40) {
    rank = "Casual Mutual 👀";
    emoji = "😅";
    comment = `Not bad, but you definitely need to hang out with ${playingQuiz.name} more!`;
  }

  document.getElementById("result-rank").innerText = rank;
  document.getElementById("result-emoji").innerText = emoji;
  document.getElementById("result-comment").innerText = comment;
}

// --- 7. LOCAL LEADERBOARD ---
function saveResultScore() {
  const friendName = document.getElementById("friend-name-input").value.trim() || "Anonymous Bestie";
  const total = playingQuiz.questions.length;

  const entry = {
    player: friendName,
    creator: playingQuiz.name,
    score: `${score}/${total}`,
    date: new Date().toLocaleDateString()
  };

  const board = JSON.parse(localStorage.getItem("bestiedare_scores") || "[]");
  board.unshift(entry);
  localStorage.setItem("bestiedare_scores", JSON.stringify(board));

  renderLeaderboard();
  switchTab("board");
  showToast("Score saved to Leaderboard! 🏆");
}

function renderLeaderboard() {
  const list = document.getElementById("leaderboard-list");
  const board = JSON.parse(localStorage.getItem("bestiedare_scores") || "[]");

  if (board.length === 0) {
    list.innerHTML = `<p style="color:var(--text-muted); margin-top:10px;">No scores yet! Play a challenge to get on the board.</p>`;
    return;
  }

  list.innerHTML = board.map(item => `
    <div class="lb-row">
      <div>
        <strong>${item.player}</strong>
        <div style="font-size:0.8rem; color:var(--text-muted);">Played ${item.creator}'s Dare • ${item.date}</div>
      </div>
      <div class="lb-score">${item.score}</div>
    </div>
  `).join("");
}

function showToast(msg) {
  const toast = document.getElementById("toast");
  toast.innerText = msg;
  toast.classList.remove("hidden");
  setTimeout(() => toast.classList.add("hidden"), 2500);
}
