const app = document.querySelector("#app");

let state = {
  module: "home",
  revealed: false,
  current: null,

  range: "1-20",
  direction: "number-to-name",
  stationOrder: "random",
  stationIndex: 0,

  phoneticDirection: "letter-to-word",
  phoneticOrder: "random",
  phoneticIndex: 0,

  acronymCategory: "all",
  acronymDirection: "acronym-to-meaning"
};

function randomItem(items) {
  return items[Math.floor(Math.random() * items.length)];
}

function renderHome() {
  app.innerHTML = `
    <div class="app">
      <section class="header">
        <div class="badge">Independent study companion</div>
        <h1>Firefighter Recruit Trainer</h1>
        <div class="subtitle">Think. Reveal. Self-assess. Repeat.</div>
      </section>

      <section class="module-grid">
        <button class="module-card" onclick="startStations()">
          <div class="module-title">NSW STATIONS</div>
          <div class="module-subtitle">Default: 001-020</div>
        </button>

        <button class="module-card" onclick="startPhonetic()">
          <div class="module-title">PHONETIC ALPHABET</div>
          <div class="module-subtitle">Letter to word recall</div>
        </button>

        <button class="module-card" onclick="startAcronyms()">
          <div class="module-title">ACRONYMS</div>
          <div class="module-subtitle">Acronym recall and meanings</div>
        </button>

        <button class="module-card" onclick="renderDocuments()">
          <div class="module-title">DOCUMENTS</div>
          <div class="module-subtitle">Quick reference PDFs</div>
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

  const pool = getStationPool();

  if (state.stationOrder === "sequential") {
    if (state.stationIndex >= pool.length) state.stationIndex = 0;
    state.current = pool[state.stationIndex];
    state.stationIndex++;
  } else {
    state.current = randomItem(pool);
  }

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
          ? `<button class="primary" onclick="nextStation()">Next</button>`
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
            <label>Question order</label>
            <select onchange="changeStationOrder(this.value)">
              <option value="random" ${state.stationOrder === "random" ? "selected" : ""}>Random</option>
              <option value="sequential" ${state.stationOrder === "sequential" ? "selected" : ""}>Sequential</option>
            </select>
          </div>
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

function changeStationOrder(value) {
  state.stationOrder = value;
  state.stationIndex = 0;
  nextStation();
}

/* ---------------- PHONETIC ---------------- */

function startPhonetic() {
  state.module = "phonetic";
  nextPhonetic();
}

function nextPhonetic() {
  state.revealed = false;

  if (state.phoneticOrder === "sequential") {
    if (state.phoneticIndex >= PHONETIC.length) {
      state.phoneticIndex = 0;
    }

    state.current = PHONETIC[state.phoneticIndex];
    state.phoneticIndex++;
  } else {
    state.current = randomItem(PHONETIC);
  }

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
          ? `<button class="primary" onclick="nextPhonetic()">Next</button>`
          : `<button class="primary" onclick="reveal()">Reveal</button>`
      }

      <details class="settings">
        <summary>Settings</summary>
        <div class="settings-panel">
          <div class="field">
            <label>Question order</label>
            <select onchange="changePhoneticOrder(this.value)">
              <option value="random" ${state.phoneticOrder === "random" ? "selected" : ""}>Random</option>
              <option value="sequential" ${state.phoneticOrder === "sequential" ? "selected" : ""}>Sequential</option>
            </select>
          </div>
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

function changePhoneticOrder(value) {
  state.phoneticOrder = value;
  state.phoneticIndex = 0;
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
  if (state.module === "acronyms") renderAcronyms();
}
function startAcronyms() {
  state.module = "acronyms";
  state.acronymCategory = state.acronymCategory || "all";
  state.acronymDirection = state.acronymDirection || "acronym-to-meaning";
  nextAcronym();
}

function getAcronymPool() {
  if (state.acronymCategory === "all") return ACRONYMS;
  return ACRONYMS.filter(item => item.category === state.acronymCategory);
}

function nextAcronym() {
  state.revealed = false;
  state.current = randomItem(getAcronymPool());
  renderAcronyms();
}

function getAcronymPromptAndAnswer() {
  let direction = state.acronymDirection;

  if (direction === "mixed") {
    direction = Math.random() > 0.5 ? "acronym-to-meaning" : "meaning-to-acronym";
  }

  if (direction === "meaning-to-acronym") {
    return {
      prompt: state.current.meaning,
      answer: state.current.acronym
    };
  }

  return {
    prompt: state.current.acronym,
    answer: state.current.meaning
  };
}

function renderAcronyms() {
  const qa = getAcronymPromptAndAnswer();
  const categories = [...new Set(ACRONYMS.map(item => item.category))].sort();

  app.innerHTML = `
    <div class="app">
      <div class="quiz-top">
        <button class="back" onclick="renderHome()">← Home</button>
        <div class="badge">Acronyms</div>
      </div>

      <section class="card">
        <div class="label">Question</div>
        <div class="prompt acronym-prompt">${qa.prompt}</div>
        ${state.revealed ? `<div class="answer acronym-answer">${qa.answer}</div>` : ""}
      </section>

      ${
        state.revealed
          ? `<button class="primary" onclick="nextAcronym()">Next</button>`
          : `<button class="primary" onclick="reveal()">Reveal</button>`
      }

      <details class="settings">
        <summary>Settings</summary>
        <div class="settings-panel">
          <div class="field">
            <label>Category</label>
            <select onchange="changeAcronymCategory(this.value)">
              <option value="all" ${state.acronymCategory === "all" ? "selected" : ""}>All categories</option>
              ${categories.map(category => `
                <option value="${category}" ${state.acronymCategory === category ? "selected" : ""}>${category}</option>
              `).join("")}
            </select>
          </div>

          <div class="field">
            <label>Direction</label>
            <select onchange="changeAcronymDirection(this.value)">
              <option value="acronym-to-meaning" ${state.acronymDirection === "acronym-to-meaning" ? "selected" : ""}>Acronym → Meaning</option>
              <option value="meaning-to-acronym" ${state.acronymDirection === "meaning-to-acronym" ? "selected" : ""}>Meaning → Acronym</option>
              <option value="mixed" ${state.acronymDirection === "mixed" ? "selected" : ""}>Mixed</option>
            </select>
          </div>
        </div>
      </details>

      <details class="settings">
        <summary>Cheat sheet</summary>
        <div class="settings-panel">
          ${getAcronymPool().map(item => `
            <div>
              <strong>${item.acronym}</strong> - ${item.meaning}
              <div class="subtitle">${item.category}</div>
            </div>
          `).join("")}
        </div>
      </details>
    </div>
  `;
}

function changeAcronymCategory(value) {
  state.acronymCategory = value;
  nextAcronym();
}

function changeAcronymDirection(value) {
  state.acronymDirection = value;
  nextAcronym();
}

renderHome();