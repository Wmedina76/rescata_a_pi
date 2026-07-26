/* =========================================================
   RESCATA A PI — DESAFÍO LINEAL
   Lógica del juego: pantallas, temporizador, vidas, puntaje,
   sonido y las 5 puertas con ecuaciones lineales.
   ========================================================= */

// ---------- BANCO DE ECUACIONES (tomado de la guía del proyecto) ----------
const LEVELS = [
  {
    tag: "Puerta 1 · Nivel Fácil",
    equation: "x + 8 = 15",
    answer: 7,
    hint: "El +8 pasa restando: x = 15 − 8 = 7",
    points: 100,
    time: 30
  },
  {
    tag: "Puerta 2 · Nivel Medio",
    equation: "2x − 5 = 11",
    answer: 8,
    hint: "El −5 pasa sumando: 2x = 16, luego divide para 2 → x = 8",
    points: 150,
    time: 28
  },
  {
    tag: "Puerta 3 · Nivel Avanzado",
    equation: "5x − 4 = 2x + 11",
    answer: 5,
    hint: "Agrupa las x a la izquierda: 3x = 15 → x = 5",
    points: 200,
    time: 25
  },
  {
    tag: "Puerta 4 · Nivel Avanzado",
    equation: "7 − 3x = 2x − 13",
    answer: 4,
    hint: "Agrupa con cuidado de signos: −5x = −20 → x = 4",
    points: 250,
    time: 25
  },
  {
    tag: "Puerta 5 · Jefe Final",
    equation: "2(x + 4) = 18",
    answer: 5,
    hint: "Aplica la propiedad distributiva: 2x + 8 = 18 → x = 5",
    points: 300,
    time: 20
  }
];

// ---------- ESTADO DEL JUEGO ----------
let state = {
  currentLevel: 0,
  lives: 3,
  score: 0,
  timeLeft: 0,
  timerInterval: null
};

// ---------- ELEMENTOS ----------
const screens = {
  start: document.getElementById("start-screen"),
  instructions: document.getElementById("instructions-screen"),
  game: document.getElementById("game-screen"),
  victory: document.getElementById("victory-screen"),
  defeat: document.getElementById("defeat-screen")
};

const livesDisplay = document.getElementById("livesDisplay");
const scoreDisplay = document.getElementById("scoreDisplay");
const doorsProgress = document.getElementById("doorsProgress");
const timerBar = document.getElementById("timerBar");
const levelTag = document.getElementById("levelTag");
const equationText = document.getElementById("equationText");
const answerForm = document.getElementById("answerForm");
const answerInput = document.getElementById("answerInput");
const feedbackText = document.getElementById("feedbackText");
const doorEl = document.getElementById("doorEl");
const lockEl = document.getElementById("lockEl");
const captiveBot = document.getElementById("captiveBot");

// ---------- SONIDO (Web Audio API — sin archivos externos) ----------
let audioCtx = null;
function getAudioCtx(){
  if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  return audioCtx;
}
function playTone(freq, duration, type = "sine", delay = 0, volume = 0.18){
  const ctx = getAudioCtx();
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type;
  osc.frequency.value = freq;
  gain.gain.value = volume;
  osc.connect(gain);
  gain.connect(ctx.destination);
  const startTime = ctx.currentTime + delay;
  gain.gain.setValueAtTime(volume, startTime);
  gain.gain.exponentialRampToValueAtTime(0.001, startTime + duration);
  osc.start(startTime);
  osc.stop(startTime + duration);
}
function sfxClick(){ playTone(600, 0.08, "triangle"); }
function sfxCorrect(){
  playTone(523.25, 0.12, "sine", 0);
  playTone(659.25, 0.12, "sine", 0.1);
  playTone(783.99, 0.2, "sine", 0.2);
}
function sfxWrong(){
  playTone(180, 0.25, "sawtooth", 0);
  playTone(140, 0.3, "sawtooth", 0.12);
}
function sfxDoorOpen(){
  playTone(300, 0.3, "square", 0);
  playTone(500, 0.25, "square", 0.15);
}
function sfxVictory(){
  [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => playTone(f, 0.35, "sine", i * 0.18, 0.2));
}
function sfxDefeat(){
  [400, 340, 280, 200].forEach((f, i) => playTone(f, 0.4, "sawtooth", i * 0.2, 0.15));
}
function sfxTick(){ playTone(900, 0.05, "square", 0, 0.08); }

// ---------- NAVEGACIÓN DE PANTALLAS ----------
function showScreen(name){
  Object.values(screens).forEach(s => s.classList.remove("active"));
  screens[name].classList.add("active");
}

// ---------- FONDO DE ESTRELLAS DINÁMICO ----------
function randomizeStars(){
  const stars = document.getElementById("stars");
  stars.style.backgroundPosition = `${Math.random() * 100}px ${Math.random() * 100}px`;
}

// ---------- INICIALIZAR PARTIDA ----------
function startGame(){
  sfxClick();
  state.currentLevel = 0;
  state.lives = 3;
  state.score = 0;
  updateHUD();
  showScreen("game");
  loadLevel();
}

function updateHUD(){
  // Vidas
  livesDisplay.innerHTML = "";
  for (let i = 0; i < 3; i++){
    const span = document.createElement("span");
    span.textContent = "❤️";
    if (i >= state.lives) span.classList.add("heart-lost");
    livesDisplay.appendChild(span);
  }
  // Puntaje
  scoreDisplay.textContent = state.score;
  // Progreso de puertas
  doorsProgress.innerHTML = "";
  LEVELS.forEach((_, i) => {
    const dot = document.createElement("div");
    dot.classList.add("door-dot");
    if (i < state.currentLevel) dot.classList.add("solved");
    else if (i === state.currentLevel) dot.classList.add("current");
    doorsProgress.appendChild(dot);
  });
}

// ---------- CARGAR NIVEL / PUERTA ----------
function loadLevel(){
  const level = LEVELS[state.currentLevel];
  levelTag.textContent = level.tag;
  equationText.textContent = level.equation;
  answerInput.value = "";
  feedbackText.textContent = "";
  feedbackText.className = "feedback";
  doorEl.classList.remove("opening");
  lockEl.classList.remove("unlocked");
  captiveBot.classList.remove("freed");
  updateHUD();
  answerInput.disabled = false;
  document.getElementById("submitBtn").disabled = false;
  startTimer(level.time);
  answerInput.focus();
}

// ---------- TEMPORIZADOR ----------
function startTimer(seconds){
  clearInterval(state.timerInterval);
  state.timeLeft = seconds;
  const totalTime = seconds;
  updateTimerBar(totalTime);

  state.timerInterval = setInterval(() => {
    state.timeLeft--;
    updateTimerBar(totalTime);
    if (state.timeLeft <= 5 && state.timeLeft > 0) sfxTick();
    if (state.timeLeft <= 0){
      clearInterval(state.timerInterval);
      handleTimeout();
    }
  }, 1000);
}

function updateTimerBar(totalTime){
  const pct = Math.max(0, (state.timeLeft / totalTime) * 100);
  timerBar.style.width = pct + "%";
  if (pct < 35) timerBar.classList.add("warn");
  else timerBar.classList.remove("warn");
}

function handleTimeout(){
  sfxWrong();
  feedbackText.textContent = "⏱ ¡Se acabó el tiempo!";
  feedbackText.classList.add("wrong");
  loseLife();
}

// ---------- VALIDAR RESPUESTA ----------
answerForm.addEventListener("submit", (e) => {
  e.preventDefault();
  checkAnswer();
});

function checkAnswer(){
  const level = LEVELS[state.currentLevel];
  const userAnswer = parseFloat(answerInput.value.replace(",", "."));

  if (isNaN(userAnswer)){
    feedbackText.textContent = "✏️ Escribe un número para continuar.";
    feedbackText.className = "feedback wrong";
    return;
  }

  if (userAnswer === level.answer){
    handleCorrect(level);
  } else {
    handleWrong(level);
  }
}

function handleCorrect(level){
  clearInterval(state.timerInterval);
  sfxCorrect();
  sfxDoorOpen();
  state.score += level.points;
  feedbackText.textContent = `✅ ¡Correcto! +${level.points} pts — ${level.hint}`;
  feedbackText.className = "feedback correct";
  doorEl.classList.add("opening");
  lockEl.classList.add("unlocked");
  answerInput.disabled = true;
  document.getElementById("submitBtn").disabled = true;
  updateHUD();

  setTimeout(() => {
    state.currentLevel++;
    if (state.currentLevel >= LEVELS.length){
      captiveBot.classList.add("freed");
      setTimeout(showVictory, 500);
    } else {
      loadLevel();
    }
  }, 1400);
}

function handleWrong(level){
  sfxWrong();
  feedbackText.textContent = `❌ Incorrecto. Pista: ${level.hint}`;
  feedbackText.className = "feedback wrong";
  document.getElementById("gameStage").classList.add("shake");
  setTimeout(() => document.getElementById("gameStage").classList.remove("shake"), 400);
  loseLife();
}

function loseLife(){
  state.lives--;
  updateHUD();
  if (state.lives <= 0){
    clearInterval(state.timerInterval);
    setTimeout(showDefeat, 700);
  } else {
    // Reinicia el temporizador de la misma puerta para reintentar
    const level = LEVELS[state.currentLevel];
    setTimeout(() => startTimer(level.time), 700);
    answerInput.value = "";
    answerInput.focus();
  }
}

// ---------- VICTORIA / DERROTA ----------
function showVictory(){
  sfxVictory();
  document.getElementById("finalScoreVictory").textContent = state.score;
  const starsEl = document.getElementById("starsRating");
  const starCount = state.lives === 3 ? 3 : state.lives === 2 ? 2 : 1;
  starsEl.textContent = "⭐".repeat(starCount) + "☆".repeat(3 - starCount);
  showScreen("victory");
}

function showDefeat(){
  sfxDefeat();
  document.getElementById("finalScoreDefeat").textContent = state.score;
  document.getElementById("defeatProgressNote").textContent =
    `Llegaste hasta la puerta ${state.currentLevel + 1} de ${LEVELS.length}.`;
  showScreen("defeat");
}

// ---------- EVENTOS DE BOTONES ----------
document.getElementById("playBtn").addEventListener("click", startGame);

document.getElementById("instructionsBtn").addEventListener("click", () => {
  sfxClick();
  showScreen("instructions");
});

document.getElementById("backFromInstructions").addEventListener("click", () => {
  sfxClick();
  showScreen("start");
});

document.getElementById("replayBtnVictory").addEventListener("click", () => {
  sfxClick();
  showScreen("start");
});

document.getElementById("replayBtnDefeat").addEventListener("click", () => {
  sfxClick();
  showScreen("start");
});

// ---------- INICIO ----------
randomizeStars();
showScreen("start");
