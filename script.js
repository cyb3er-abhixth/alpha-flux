/* ===== CONSTANTS ===== */
const NORMAL = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const CIPHER = "PHOENIXABCDFGJKLMQRSTUVWYZ";
const WORDS = [
  "SPY", "CODE", "AGENT", "MISSION", "TARGET", "SECRET", "NETWORK", "INTEL",
  "CIPHER", "SIGNAL", "SHADOW", "PHANTOM", "VECTOR", "ORBIT", "RADAR", "BEACON",
  "FALCON", "VIPER", "GHOST", "STEALTH", "ENCRYPT", "DECODE", "PASSWORD", "FIREWALL",
  "WATCHDOG", "SENTINEL", "PROTOCOL", "DATABASE", "TERMINAL", "SATELLITE", "OPERATIVE", "HEADQUARTERS",
  "UNDERCOVER", "SURVEILLANCE", "TRANSMISSION", "RECON"
];

/* ===== GAME STATE ===== */
let score = Number(localStorage.getItem("alphaFluxScore")) || 0;
let lives = 3;
let secretWord = "";
let timeLeft = 0;
let timer = null;

/* ===== CIPHER ===== */
function encrypt(text) {
  let result = "";
  for (let i = 0; i < text.length; i++) {
    const pos = NORMAL.indexOf(text[i]);
    result += CIPHER[pos];
  }
  return result;
}


/* ===== RANK SYSTEM ===== */
function getRank(score) {
  if (score >= 10) return "MASTER SPY 🏆";
  if (score >= 6) return "Elite Operative 🎖️";
  if (score >= 3) return "Field Agent 🟢";
  return "Recruit ⚪";
}

/* ===== DIFFICULTY ===== */
function getTimeLimit(score) {
  if (score >= 10) return 10; // Master Spy
  if (score >= 6) return 15; // Elite Operative
  if (score >= 3) return 20; // Field Agent
  return 25; // Recruit
}

/* ===== SAVE ===== */
function saveProgress() {
  localStorage.setItem("alphaFluxScore", score);
}

/* ===== CLEAR ===== */
function clearProgress() {
  if (confirm("Clear all saved progress?")) {
    localStorage.removeItem("alphaFluxScore");
    score = 0;
    lives = 3;
    updateUI();
    newMission();
  }
}

/* ===== TIMER ===== */
function startTimer() {
  clearInterval(timer);
  timeLeft = getTimeLimit(score);
  updateTimer();

  timer = setInterval(() => {
    timeLeft--;
    updateTimer();

    if (timeLeft <= 0) {
      clearInterval(timer);
      lives--;
      document.getElementById("result").innerText = "⏱️ Time's up!";
      handleLifeLoss();
    }
  }, 1000);
}

function updateTimer() {
  document.getElementById("timer").innerText = `Time Left: ${timeLeft}s`;
}

/* ===== MISSIONS ===== */
function newMission() {
  clearInterval(timer);
  let nextWord = secretWord;
  while (nextWord === secretWord) {
    nextWord = WORDS[Math.floor(Math.random() * WORDS.length)];
  }
  secretWord = nextWord;
  document.getElementById("cipher").innerText = encrypt(secretWord);
  document.getElementById("answer").value = "";
  startTimer();
}

/* ===== ANSWER CHECK ===== */
function checkAnswer() {
  clearInterval(timer);
  const input = document.getElementById("answer").value.trim().toUpperCase();

  if (input === secretWord) {
    score++;
    document.getElementById("result").innerText = "✅ Message Decoded!";
  } else {
    lives--;
    document.getElementById("result").innerText = "❌ Decryption Failed!";
  }

  saveProgress();
  handleLifeLoss();
}

/* ===== LIFE HANDLER ===== */
function handleLifeLoss() {
  updateUI();

  if (lives <= 0) {
    alert(`MISSION FAILED\nRank Retained: ${getRank(score)}`);
    lives = 3;
  }

  newMission();
}

/* ===== UI ===== */
function updateUI() {
  document.getElementById("rank").innerText =
    `Rank: ${getRank(score)} | Score: ${score}`;
  document.getElementById("lives").innerText = `Lives: ${lives}`;
}

/* ===== DECODER KEY ===== */
function buildDecoderKey() {
  const grid = document.getElementById("decoderKey");
  for (let i = 0; i < 26; i++) {
    const cell = document.createElement("div");
    cell.className = "key-cell";
    cell.innerHTML = `<strong>${CIPHER[i]}</strong><span>${NORMAL[i]}</span>`;
    grid.appendChild(cell);
  }
}

/* ===== START ===== */
buildDecoderKey();
document.getElementById("answer").addEventListener("keydown", (event) => {
  if (event.key === "Enter") checkAnswer();
});
updateUI();
newMission();
