const app = document.querySelector("#app");

let state = {
  module: "home",
  revealed: false,
  current: null,
  range: "1-20",
  direction: "number-to-name",
  phoneticDirection: "letter-to-word"
};

function randomItem(items) {
  return items[Math.floor(Math.random() * items.length)];
}

function renderHome() {
  app.innerHTML = `
    <div class="app">
      <section class="header">
        <div class="badge">Independent study companion</div>
        <h1>FRNSW Recruit Trainer</h1>
        <div class="subtitle">Think. Reveal. Self-assess. Repeat.</div>
      </section>

      <section class="module-grid">
        <button class="module-card" onclick="startStations()">
          <div class="module-title">📍 Stations</div>
          <div class="module-subtitle">Default: 001-020</div>
        </button>

        <button class="module-card" onclick="startPhonetic()">
          <div class="module-title">🔤 Phonetic Alphabet</div>
          <div class="module-subtitle">Letter to word recall</div>
        </button>

        <button class="module-card" onclick="renderDocuments()">
          <div class="module-title">📁 Documents</div>
          <div class="module-subtitle">Quick reference PDFs</div>
        </button>

        <button class="module-card" disabled>
          <div class="module-title">📖 Acronyms</div>
          <div class="module-subtitle">Coming next</div>
        </button>
      </section>

      <div class="footer">
        This is an independent study tool and is not affiliated with, endorsed by, or approved by Fire and Rescue NSW.
      </div>
    </div>
  `;
}

/* ---------------- STATIONS ---------------- */

function startStations() {
  state.module = "stations";
  nextStation();
}

function getStationPool() {
  let min = 1;
  let max = 20;

  if (state.range === "21-40") [min, max] = [21, 40];
  if (state.range === "41-60") [min, max] = [41, 60];
  if (state.range === "61-80") [min, max] = [61, 80];
  if (state.range === "81-100") [min, max] = [81, 100];
  if (state.range === "all") [min, max] = [1, 100];

  return STATIONS.filter(station => {
    const n = Number(station.number);
    return n >= min && n <= max;
  });
}

function nextStation() {
  state.revealed = false;
  state.current = randomItem(getStationPool());
  renderStations();
}

function getStationPromptAndAnswer() {
  let direction = state.direction;

  if (direction === "mixed") {
    direction = Math.random() > 0.5 ? "number-to-name" : "name-to-number";
  }

  if (direction === "name-to-number") {
    return {
      prompt: state.current.name,
      answer: state.current.number
    };
  }

  return {
    prompt: state.current.number,
    answer: state.current.name
  };
}

function renderStations() {
  const qa = getStationPromptAndAnswer();

  app.innerHTML = `
    <div class="app">
      <div class="quiz-top">
        <button class="back" onclick="renderHome()">← Home</button>
        <div class="badge">Stations</div>
      </div>

      <section class="card">
        <div class="label">Question</div>
        <div class="prompt">${qa.prompt}</div>
        ${state.revealed ? `<div class="answer">${qa.answer}</div>` : ""}
      </section>

      ${
        state.revealed
          ? `
            <div class="rating-grid">
              <button class="rating" onclick="nextStation()">😊 Knew it</button>
              <button class="rating" onclick="nextStation()">🤔 Nearly</button>
              <button class="rating" onclick="nextStation()">❌ Didn't know</button>
            </div>
          `
          : `<button class="primary" onclick="reveal()">Reveal</button>`
      }

      <details class="settings">
        <summary>Settings</summary>
        <div class="settings-panel">
          <div class="field">
            <label>Study range</label>
            <select onchange="changeRange(this.value)">
              <option value="1-20" ${state.range === "1-20" ? "selected" : ""}>001-020</option>
              <option value="21-40" ${state.range === "21-40" ? "selected" : ""}>021-040</option>
              <option value="41-60" ${state.range === "41-60" ? "selected" : ""}>041-060</option>
              <option value="61-80" ${state.range === "61-80" ? "selected" : ""}>061-080</option>
              <option value="81-100" ${state.range === "81-100" ? "selected" : ""}>081-100</option>
              <option value="all" ${state.range === "all" ? "selected" : ""}>All available 001-100</option>
            </select>
          </div>

          <div class="field">
            <label>Direction</label>
            <select onchange="changeDirection(this.value)">
              <option value="number-to-name" ${state.direction === "number-to-name" ? "selected" : ""}>Number → Station</option>
              <option value="name-to-number" ${state.direction === "name-to-number" ? "selected" : ""}>Station → Number</option>
              <option value="mixed" ${state.direction === "mixed" ? "selected" : ""}>Mixed</option>
            </select>
          </div>
        </div>
      </details>
    </div>
  `;
}

function changeRange(value) {
  state.range = value;
  nextStation();
}

function changeDirection(value) {
  state.direction = value;
  nextStation();
}

/* ---------------- PHONETIC ---------------- */

function startPhonetic() {
  state.module = "phonetic";
  nextPhonetic();
}

function nextPhonetic() {
  state.revealed = false;
  state.current = randomItem(PHONETIC);
  renderPhonetic();
}

function getPhoneticPromptAndAnswer() {
  let direction = state.phoneticDirection;

  if (direction === "mixed") {
    direction = Math.random() > 0.5 ? "letter-to-word" : "word-to-letter";
  }

  if (direction === "word-to-letter") {
    return {
      prompt: state.current.word,
      answer: state.current.letter
    };
  }

  return {
    prompt: state.current.letter,
    answer: state.current.word
  };
}

function renderPhonetic() {
  const qa = getPhoneticPromptAndAnswer();

  app.innerHTML = `
    <div class="app">
      <div class="quiz-top">
        <button class="back" onclick="renderHome()">← Home</button>
        <div class="badge">Phonetic Alphabet</div>
      </div>

      <section class="card">
        <div class="label">Question</div>
        <div class="prompt">${qa.prompt}</div>
        ${state.revealed ? `<div class="answer">${qa.answer}</div>` : ""}
      </section>

      ${
        state.revealed
          ? `
            <div class="rating-grid">
              <button class="rating" onclick="nextPhonetic()">😊 Knew it</button>
              <button class="rating" onclick="nextPhonetic()">🤔 Nearly</button>
              <button class="rating" onclick="nextPhonetic()">❌ Didn't know</button>
            </div>
          `
          : `<button class="primary" onclick="reveal()">Reveal</button>`
      }

      <details class="settings">
        <summary>Settings</summary>
        <div class="settings-panel">
          <div class="field">
            <label>Direction</label>
            <select onchange="changePhoneticDirection(this.value)">
              <option value="letter-to-word" ${state.phoneticDirection === "letter-to-word" ? "selected" : ""}>Letter → Word</option>
              <option value="word-to-letter" ${state.phoneticDirection === "word-to-letter" ? "selected" : ""}>Word → Letter</option>
              <option value="mixed" ${state.phoneticDirection === "mixed" ? "selected" : ""}>Mixed</option>
            </select>
          </div>
        </div>
      </details>
    </div>
  `;
}

function changePhoneticDirection(value) {
  state.phoneticDirection = value;
  nextPhonetic();
}

/* ---------------- DOCUMENTS ---------------- */

function renderDocuments() {
  app.innerHTML = `
    <div class="app">
      <div class="quiz-top">
        <button class="back" onclick="renderHome()">← Home</button>
        <div class="badge">Documents</div>
      </div>

      <section class="header">
        <h1>Documents</h1>
        <div class="subtitle">Quick reference documents</div>
      </section>

      <section class="module-grid">
        <a class="module-card document-link" href="./docs/standing-orders.pdf" target="_blank">
          <div class="module-title">📄 Standing Orders</div>
          <div class="module-subtitle">Open PDF</div>
        </a>

        <a class="module-card document-link" href="./docs/class-13-diary.pdf" target="_blank">
          <div class="module-title">📄 Class 13 Diary</div>
          <div class="module-subtitle">Open PDF</div>
        </a>
      </section>
    </div>
  `;
}

/* ---------------- SHARED ---------------- */

function reveal() {
  state.revealed = true;

  if (state.module === "stations") renderStations();
  if (state.module === "phonetic") renderPhonetic();
}

renderHome();