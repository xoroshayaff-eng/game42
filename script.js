// 42 қазақ әрпі — 7 кезеңге (әрқайсысында 6 әріптен) бөлінген
const STAGE_GROUPS = [
  ["А", "Ә", "Б", "В", "Г", "Ғ"],
  ["Д", "Е", "Ё", "Ж", "З", "И"],
  ["Й", "К", "Қ", "Л", "М", "Н"],
  ["Ң", "О", "Ө", "П", "Р", "С"],
  ["Т", "У", "Ұ", "Ү", "Ф", "Х"],
  ["Һ", "Ц", "Ч", "Ш", "Щ", "Ъ"],
  ["Ы", "І", "Ь", "Э", "Ю", "Я"]
];

// Әр әріпке сәйкес сөз бен сурет (өзің толықтыра/өзгерте аласың)
const LETTER_ITEMS = {
  "А": { emoji: "🍎", word: "Алма" },
  "Ә": { emoji: "Әтеш", isTextEmoji: true, word: "Әтеш" },
  "Б": { emoji: "🍌", word: "Банан" },
  "В": { emoji: "🚲", word: "Велосипед" },
  "Г": { emoji: "🌷", word: "Гүл" },
  "Ғ": { emoji: "☁️", word: "Ғарыш" },
  "Д": { emoji: "🥁", word: "Дабыл" },
  "Е": { emoji: "🐐", word: "Ешкі" },
  "Ё": { emoji: "🦔", word: "Ёж" },
  "Ж": { emoji: "🍎", word: "Жүзім" },
  "З": { emoji: "⭐", word: "Зымыран" },
  "И": { emoji: "🪡", word: "Ине" },
  "Й": { emoji: "🌙", word: "Ай" },
  "К": { emoji: " kitab", isTextEmoji: true, word: "Кітап" },
  "Қ": { emoji: "🍉", word: "Қарбыз" },
  "Л": { emoji: "🦁", word: "Арыстан" },
  "М": { emoji: "🍄", word: "Саңырауқұлақ" },
  "Н": { emoji: "🍊", word: "Нар" },
  "Ң": { emoji: "🔔", word: "Қоңырау" },
  "О": { emoji: "🥕", word: "Сәбіз" },
  "Ө": { emoji: "🌿", word: "Өсімдік" },
  "П": { emoji: "🍕", word: "Пицца" },
  "Р": { emoji: "🚀", word: "Ракета" },
  "С": { emoji: "🧀", word: "Ірімшік" },
  "Т": { emoji: "🐢", word: "Тасбақа" },
  "У": { emoji: "🥛", word: "Уыз" },
  "Ұ": { emoji: "🦅", word: "Ұя" },
  "Ү": { emoji: "🏠", word: "Үй" },
  "Ф": { emoji: "⚽", word: "Футбол" },
  "Х": { emoji: "🍞", word: "Хлеб" },
  "Һ": { emoji: "☀️", word: "Күн" },
  "Ц": { emoji: "🍋", word: "Цитрус" },
  "Ч": { emoji: "🍵", word: "Шәй" },
  "Ш": { emoji: "🍒", word: "Шие" },
  "Щ": { emoji: " brush", isTextEmoji: true, word: "Щетка" },
  "Ъ": { emoji: "📦", word: "Қорап" },
  "Ы": { emoji: "🥖", word: "Ыстық нан" },
  "І": { emoji: "🍼", word: "Ірімшік" },
  "Ь": { emoji: "🧸", word: "Қонжық" },
  "Э": { emoji: "⚡", word: "Энергия" },
  "Ю": { emoji: "🪐", word: "Юпитер" },
  "Я": { emoji: "🍓", word: "Жидек" }
];

// Кейін өзің дыбыс файлдарын (мысалы 'sounds/a.mp3') осы жерге қоса аласың.
// Қазір фондық дыбыс жоқ.
function playCustomSound(path) {
  if (!path) return;
  const audio = new Audio(path);
  audio.play().catch(() => {});
}

const splashScreen = document.getElementById("splashScreen");
const mapScreen = document.getElementById("mapScreen");
const gameScreen = document.getElementById("gameScreen");

const startGameBtn = document.getElementById("startGameBtn");
const backToSplashBtn = document.getElementById("backToSplashBtn");
const backToMapBtn = document.getElementById("backToMapBtn");
const repeatPromptBtn = document.getElementById("repeatPromptBtn");

const levelsPath = document.getElementById("levelsPath");
const totalStarsEl = document.getElementById("totalStars");
const speechBubble = document.getElementById("speechBubble");
const bearCharacter = document.getElementById("bearCharacter");
const feedbackBanner = document.getElementById("feedbackBanner");
const itemsShelf = document.getElementById("itemsShelf");
const meterStars = Array.from(document.querySelectorAll(".meter-star"));

let currentStageIndex = 0;
let currentTargetLetter = "А";
let fedCountInRound = 0;
let totalStars = 0;
const ROUND_GOAL = 5;

function showScreen(screenEl) {
  [splashScreen, mapScreen, gameScreen].forEach((el) => el.classList.remove("active"));
  screenEl.classList.add("active");
}

function renderMap() {
  levelsPath.innerHTML = "";
  STAGE_GROUPS.forEach((letters, idx) => {
    const card = document.createElement("div");
    card.className = "level-island";
    card.innerHTML = `
      <div class="level-num">${idx + 1}-КЕЗЕҢ</div>
      <div class="level-letters">${letters.join(" · ")}</div>
      <div class="level-progress">Ойнау →</div>
    `;
    card.addEventListener("click", () => startStage(idx));
    levelsPath.appendChild(card);
  });
}

function startStage(stageIdx) {
  currentStageIndex = stageIdx;
  fedCountInRound = 0;
  updateMeter();
  showScreen(gameScreen);
  nextRound();
}

function updateMeter() {
  meterStars.forEach((star, i) => {
    star.classList.toggle("filled", i < fedCountInRound);
  });
}

function nextRound() {
  const pool = STAGE_GROUPS[currentStageIndex];
  currentTargetLetter = pool[Math.floor(Math.random() * pool.length)];
  speechBubble.textContent = currentTargetLetter;
  feedbackBanner.textContent = "";

  const targetObj = LETTER_ITEMS[currentTargetLetter] || { emoji: "🍎", word: "Алма" };

  // Басқа 2 кездейсоқ зат таңдау
  const allLetters = Object.keys(LETTER_ITEMS).filter((l) => l !== currentTargetLetter);
  const distractors = [];
  while (distractors.length < 2) {
    const randL = allLetters[Math.floor(Math.random() * allLetters.length)];
    if (!distractors.some((d) => d.word === LETTER_ITEMS[randL].word)) {
      distractors.push({ letter: randL, ...LETTER_ITEMS[randL] });
    }
  }

  const options = [
    { letter: currentTargetLetter, ...targetObj, isCorrect: true },
    ...distractors.map((d) => ({ ...d, isCorrect: false }))
  ].sort(() => Math.random() - 0.5);

  renderShelf(options);
}

function renderShelf(options) {
  itemsShelf.innerHTML = "";
  options.forEach((opt) => {
    const card = document.createElement("div");
    card.className = "food-card";
    card.innerHTML = `
      <div class="food-emoji">${opt.emoji}</div>
      <div class="food-label">${opt.word}</div>
    `;
    enableDragToBear(card, opt.isCorrect, opt.word);
    itemsShelf.appendChild(card);
  });
}

function enableDragToBear(card, isCorrect, word) {
  let startX = 0;
  let startY = 0;
  let dragging = false;

  card.addEventListener("pointerdown", (e) => {
    dragging = true;
    card.setPointerCapture(e.pointerId);
    const rect = card.getBoundingClientRect();
    startX = e.clientX - rect.left;
    startY = e.clientY - rect.top;
    card.style.position = "fixed";
    card.style.left = `${rect.left}px`;
    card.style.top = `${rect.top}px`;
    card.style.width = `${rect.width}px`;
    card.style.height = `${rect.height}px`;
    card.style.zIndex = "50";
    bearCharacter.classList.add("hungry-open");
  });

  card.addEventListener("pointermove", (e) => {
    if (!dragging) return;
    card.style.left = `${e.clientX - startX}px`;
    card.style.top = `${e.clientY - startY}px`;
  });

  card.addEventListener("pointerup", () => {
    if (!dragging) return;
    dragging = false;
    bearCharacter.classList.remove("hungry-open");

    const cardRect = card.getBoundingClientRect();
    const bearRect = bearCharacter.getBoundingClientRect();

    const overlaps =
      cardRect.right > bearRect.left &&
      cardRect.left < bearRect.right &&
      cardRect.bottom > bearRect.top &&
      cardRect.top < bearRect.bottom;

    // Карточканы сөреге қайтару
    card.style.position = "";
    card.style.left = "";
    card.style.top = "";
    card.style.width = "";
    card.style.height = "";
    card.style.zIndex = "";

    if (overlaps) {
      handleFeedResult(isCorrect, word);
    }
  });
}

function handleFeedResult(isCorrect, word) {
  bearCharacter.classList.remove("happy", "nope");
  void bearCharacter.offsetWidth;

  if (isCorrect) {
    bearCharacter.classList.add("happy");
    fedCountInRound = Math.min(ROUND_GOAL, fedCountInRound + 1);
    totalStars += 1;
    totalStarsEl.textContent = String(totalStars);
    updateMeter();
    feedbackBanner.textContent = `Жарайсың! ${word} («${currentTargetLetter}»)!`;

    if (fedCountInRound >= ROUND_GOAL) {
      setTimeout(() => {
        showScreen(mapScreen);
      }, 950);
    } else {
      setTimeout(nextRound, 750);
    }
  } else {
    bearCharacter.classList.add("nope");
    feedbackBanner.textContent = `Бұл «${word}» емес, «${currentTargetLetter}» әрпін тап!`;
  }
}

startGameBtn.addEventListener("click", () => {
  renderMap();
  showScreen(mapScreen);
});

backToSplashBtn.addEventListener("click", () => showScreen(splashScreen));
backToMapBtn.addEventListener("click", () => {
  renderMap();
  showScreen(mapScreen);
});

repeatPromptBtn.addEventListener("click", () => {
  feedbackBanner.textContent = `Әріп: ${currentTargetLetter}`;
});
