const STORAGE_KEY = "resolution-reset-b2-v1";
const state = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
state.answers ||= {};
state.completed ||= {};

const lexis = [
  {
    term: "follow through on a commitment",
    label: "verb phrase",
    translation: "довести взятое на себя обязательство до конца",
    definition: "to do what you promised or intended, especially when it requires effort over time",
    example: "Making a resolution is easy; following through on the commitment is the real challenge.",
    prompt: "What helps you follow through when the initial excitement fades?"
  },
  {
    term: "fall by the wayside",
    label: "idiom",
    translation: "отойти на второй план; быть заброшенным",
    definition: "to be abandoned, forgotten or no longer prioritised before it is completed",
    example: "Exercise often falls by the wayside when work becomes stressful.",
    prompt: "Which good habit tends to fall by the wayside in your busiest weeks?"
  },
  {
    term: "an overambitious target",
    label: "collocation",
    translation: "чрезмерно амбициозная цель",
    definition: "a goal that is unrealistically difficult in relation to your time, energy or experience",
    example: "Reading a book every day was an overambitious target for someone with a full-time job.",
    prompt: "When can an overambitious target be useful rather than harmful?"
  },
  {
    term: "rely on sheer willpower",
    label: "verb phrase",
    translation: "полагаться исключительно на силу воли",
    definition: "to depend only on determination, without changing your environment or creating a system",
    example: "If you rely on sheer willpower, one exhausting week can destroy the whole plan.",
    prompt: "What can people use instead of relying on sheer willpower?"
  },
  {
    term: "build momentum",
    label: "collocation",
    translation: "набирать темп",
    definition: "to make gradual progress that creates energy and makes further progress easier",
    example: "Two short workouts a week helped her build momentum without feeling overwhelmed.",
    prompt: "What tiny action could help you build momentum this month?"
  },
  {
    term: "hold yourself accountable",
    label: "verb phrase",
    translation: "самому контролировать выполнение своих обязательств",
    definition: "to take responsibility for your actions and regularly check whether you are doing what you planned",
    example: "He uses a habit tracker to hold himself accountable rather than to punish himself.",
    prompt: "Do you need another person to hold you accountable? Why or why not?"
  },
  {
    term: "a temporary lapse",
    label: "noun phrase",
    translation: "временный срыв",
    definition: "a short period in which you fail to maintain a habit, without necessarily abandoning it",
    example: "Missing two study sessions was a temporary lapse, not proof that she had failed.",
    prompt: "How should someone respond to a temporary lapse?"
  },
  {
    term: "an all-or-nothing mindset",
    label: "noun phrase",
    translation: "мышление по принципу «всё или ничего»",
    definition: "a way of thinking that treats anything less than complete success as total failure",
    example: "An all-or-nothing mindset can turn one missed workout into a month of inactivity.",
    prompt: "Where do you notice all-or-nothing thinking in everyday life?"
  },
  {
    term: "intrinsic motivation",
    label: "noun phrase",
    translation: "внутренняя мотивация",
    definition: "the desire to do something because the activity itself is satisfying, interesting or meaningful",
    example: "Intrinsic motivation is more reliable than praise when nobody is watching.",
    prompt: "Which activity gives you genuine intrinsic motivation?"
  },
  {
    term: "sustainable change",
    label: "collocation",
    translation: "устойчивые долгосрочные изменения",
    definition: "an improvement that is realistic enough to be maintained over a long period",
    example: "The aim is sustainable change, not a dramatic routine that lasts for ten days.",
    prompt: "What makes a lifestyle change sustainable?"
  }
];

const matchItems = [
  ["to carry out what you promised, even after the initial excitement has disappeared", "follow through on a commitment"],
  ["to become neglected or abandoned because other priorities take over", "fall by the wayside"],
  ["a goal that is unrealistically difficult for the available time or energy", "an overambitious target"],
  ["to depend only on determination rather than a plan or supportive environment", "rely on sheer willpower"],
  ["to create gradual progress that makes it easier to keep moving", "build momentum"],
  ["to take responsibility for checking and managing your own progress", "hold yourself accountable"],
  ["a brief break in good behaviour that does not have to become a permanent failure", "a temporary lapse"],
  ["the belief that partial success is worthless and anything imperfect is a failure", "an all-or-nothing mindset"],
  ["the desire to act because the activity itself feels interesting or meaningful", "intrinsic motivation"],
  ["an improvement that can realistically be maintained in the long term", "sustainable change"]
];

const gapItems = [
  ["By February, several of his resolutions had already __________ because work took over.", "fall by the wayside"],
  ["A weekly check-in with a friend can help you __________ without making you feel judged.", "hold yourself accountable"],
  ["People who __________ often struggle once they feel tired or stressed.", "rely on sheer willpower"],
  ["Running a marathon next month is probably __________ if you have never trained before.", "an overambitious target"],
  ["She treated the missed week as __________ and restarted on Monday.", "a temporary lapse"],
  ["Begin with ten minutes a day and use those early wins to __________.", "build momentum"],
  ["His __________ comes from genuinely enjoying the process of learning, not from getting a certificate.", "intrinsic motivation"],
  ["The programme focuses on __________ rather than impressive short-term results.", "sustainable change"],
  ["He announces a new goal every January but rarely manages to __________.", "follow through on a commitment"],
  ["With __________, one imperfect day can feel like a complete disaster.", "an all-or-nothing mindset"]
];

const scenarioItems = [
  {
    text: "Sam misses one workout, decides the entire week is ruined and stops exercising altogether.",
    options: ["an all-or-nothing mindset", "intrinsic motivation", "sustainable change"],
    answer: "an all-or-nothing mindset"
  },
  {
    text: "Layla sends her progress to a friend every Sunday and reflects honestly on what worked.",
    options: ["hold yourself accountable", "fall by the wayside", "rely on sheer willpower"],
    answer: "hold yourself accountable"
  },
  {
    text: "Marco studies Italian because he loves understanding films and talking to local people.",
    options: ["intrinsic motivation", "an overambitious target", "a temporary lapse"],
    answer: "intrinsic motivation"
  },
  {
    text: "Nina plans to go from no exercise to three intense hours at the gym every single day.",
    options: ["an overambitious target", "build momentum", "sustainable change"],
    answer: "an overambitious target"
  },
  {
    text: "After a busy week, Omar returns to his routine instead of deciding he has failed forever.",
    options: ["a temporary lapse", "fall by the wayside", "rely on sheer willpower"],
    answer: "a temporary lapse"
  },
  {
    text: "Mei starts with one page a night; after a month, reading twenty pages feels natural.",
    options: ["build momentum", "hold yourself accountable", "follow through on a commitment"],
    answer: "build momentum"
  }
];

const debates = [
  ["Publicly announcing a resolution makes people more likely to achieve it.", "Agree: social pressure creates accountability", "Disagree: announcing a goal can replace real action"],
  ["A well-designed environment matters more than personal discipline.", "Agree: systems beat willpower", "Disagree: discipline is the essential foundation"],
  ["Overambitious targets are useful because they push people beyond their limits.", "Agree: bold goals expand ambition", "Disagree: unrealistic goals set people up for failure"],
  ["Small daily habits are more valuable than exciting long-term goals.", "Agree: consistency creates sustainable change", "Disagree: a powerful vision gives direction"],
  ["Schools and employers should reward people for tracking healthy habits.", "Agree: incentives help people build momentum", "Disagree: rewards can weaken intrinsic motivation"],
  ["Social media is partly responsible for our all-or-nothing mindset about self-improvement.", "Agree: perfect results distort expectations", "Disagree: individuals choose how to interpret content"],
  ["A few failures are necessary if you want to create sustainable change.", "Agree: lapses provide useful information", "Disagree: good planning can prevent most failures"],
  ["Intrinsic motivation can be deliberately developed.", "Agree: interest grows through competence and choice", "Disagree: genuine interest cannot be manufactured"],
];

const detectionPatterns = [
  /follow(?:ed|ing|s)? through(?: on)?(?: a| the| my| your| his| her| their)? commitment/i,
  /fall(?:s|ing)? by the wayside|fell by the wayside|fallen by the wayside/i,
  /overambitious/i,
  /sheer willpower/i,
  /build(?:s|ing)? momentum|built momentum/i,
  /hold(?:s|ing)? (?:myself|yourself|himself|herself|ourselves|themselves) accountable|held (?:myself|yourself|himself|herself|ourselves|themselves) accountable/i,
  /temporary lapse/i,
  /all-or-nothing mindset/i,
  /intrinsic motivation/i,
  /sustainable change/i
];

function save() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  updateProgress();
}

function renderVocab() {
  const grid = document.querySelector("#vocabGrid");
  lexis.forEach((item, index) => {
    const card = document.createElement("button");
    card.type = "button";
    card.className = "vocab-card";
    card.setAttribute("aria-label", `${item.term}. Tap to reveal meaning.`);
    card.innerHTML = `<span class="inner"><span class="vocab-face vocab-front"><span>${String(index + 1).padStart(2, "0")} · ${item.label}</span><h3>${item.term}</h3><small>Tap to reveal</small></span><span class="vocab-face vocab-back"><strong>Перевод</strong><p class="translation">${item.translation}</p><strong>Meaning</strong><p>${item.definition}</p><strong>In context</strong><p>${item.example}</p><em>${item.prompt}</em></span></span>`;
    card.addEventListener("click", () => {
      card.classList.toggle("flipped");
      card.setAttribute("aria-pressed", String(card.classList.contains("flipped")));
    });
    grid.append(card);
  });
}

function optionMarkup(selected = "") {
  return `<option value="">Choose an expression</option>${lexis.map(item => `<option value="${item.term}"${item.term === selected ? " selected" : ""}>${item.term}</option>`).join("")}`;
}

function renderMatch() {
  const container = document.querySelector("#matchExercise");
  matchItems.forEach(([definition], index) => {
    const row = document.createElement("div");
    row.className = "match-row";
    row.innerHTML = `<b>${index + 1}</b><label for="match-${index}">${definition}</label><select id="match-${index}">${optionMarkup(state.answers[`match-${index}`])}</select>`;
    const select = row.querySelector("select");
    select.addEventListener("change", () => { state.answers[`match-${index}`] = select.value; save(); });
    container.append(row);
  });
}

function renderGaps() {
  document.querySelector("#wordBank").innerHTML = lexis.map(item => `<span>${item.term}</span>`).join("");
  const container = document.querySelector("#gapExercise");
  gapItems.forEach(([sentence], index) => {
    const row = document.createElement("div");
    row.className = "gap-row";
    row.innerHTML = `<b>${index + 1}</b><label for="gap-${index}">${sentence}</label><select id="gap-${index}">${optionMarkup(state.answers[`gap-${index}`])}</select>`;
    const select = row.querySelector("select");
    select.addEventListener("change", () => { state.answers[`gap-${index}`] = select.value; save(); });
    container.append(row);
  });
}

function renderScenarios() {
  const container = document.querySelector("#scenarioExercise");
  scenarioItems.forEach((item, index) => {
    const card = document.createElement("div");
    card.className = "scenario";
    card.innerHTML = `<p>${item.text}</p>${item.options.map(option => `<label><input type="radio" name="scenario-${index}" value="${option}"> ${option}</label>`).join("")}`;
    card.querySelectorAll("input").forEach(input => {
      input.checked = state.answers[`scenario-${index}`] === input.value;
      input.addEventListener("change", () => { state.answers[`scenario-${index}`] = input.value; save(); });
    });
    container.append(card);
  });
}

function renderDebates() {
  const container = document.querySelector("#debateList");
  debates.forEach(([question, pro, con], index) => {
    const card = document.createElement("article");
    card.className = "debate-card";
    card.innerHTML = `<div class="debate-number">${index + 1}</div><div><h3>${question}</h3><div class="sides"><label class="side-choice"><input type="radio" name="side-${index}" value="a"><span>${pro}</span></label><label class="side-choice"><input type="radio" name="side-${index}" value="b"><span>${con}</span></label></div><textarea data-save="debate-${index}" placeholder="Build your argument. Use at least 3 target expressions..."></textarea><div class="language-meter" data-meter-for="debate-${index}"><span>Target language used:</span><strong>0 / 10</strong><div><i></i></div></div></div>`;
    card.querySelectorAll("input").forEach(input => {
      input.checked = state.answers[`side-${index}`] === input.value;
      input.addEventListener("change", () => { state.answers[`side-${index}`] = input.value; save(); });
    });
    container.append(card);
  });
}

function gradeRows(items, selector, feedbackSelector, storageFlag) {
  let score = 0;
  items.forEach(([, answer], index) => {
    const select = document.querySelector(`#${selector}-${index}`);
    const correct = select.value === answer;
    select.classList.toggle("is-correct", correct);
    select.classList.toggle("is-wrong", !correct);
    if (correct) score++;
  });
  const feedback = document.querySelector(feedbackSelector);
  feedback.className = `feedback ${score === items.length ? "success" : "error"}`;
  feedback.textContent = score === items.length ? `Excellent — ${score}/${items.length} correct.` : `${score}/${items.length} correct. Recheck the highlighted answers.`;
  state.answers[storageFlag] = score === items.length;
  updatePracticeStatus();
}

function gradeScenarios() {
  let score = 0;
  scenarioItems.forEach((item, index) => {
    const card = document.querySelectorAll(".scenario")[index];
    const selected = card.querySelector("input:checked")?.value;
    const correct = selected === item.answer;
    card.classList.toggle("is-correct", correct);
    card.classList.toggle("is-wrong", !correct);
    if (correct) score++;
  });
  const feedback = document.querySelector("#scenarioFeedback");
  feedback.className = `feedback ${score === scenarioItems.length ? "success" : "error"}`;
  feedback.textContent = score === scenarioItems.length ? `Excellent — ${score}/${scenarioItems.length} correct.` : `${score}/${scenarioItems.length} correct. Think about the most precise description.`;
  state.answers.scenarioPassed = score === scenarioItems.length;
  updatePracticeStatus();
}

function updatePracticeStatus() {
  if (state.answers.matchPassed && state.answers.gapPassed && state.answers.scenarioPassed) state.completed.practice = true;
  save();
  refreshCompletionButtons();
}

function bindSavedFields() {
  document.querySelectorAll("[data-save]").forEach(field => {
    field.value = state.answers[field.dataset.save] || "";
    field.addEventListener("input", () => {
      state.answers[field.dataset.save] = field.value;
      save();
      updateMeters();
    });
  });
}

function countTargetLanguage(text) {
  return detectionPatterns.reduce((count, pattern) => count + (pattern.test(text) ? 1 : 0), 0);
}

function updateMeters() {
  document.querySelectorAll("[data-meter-for]").forEach(meter => {
    const key = meter.dataset.meterFor;
    let text = "";
    if (key === "repair") {
      text = [1,2,3,4].map(number => state.answers[`repair-${number}`] || "").join(" ");
    } else {
      text = state.answers[key] || "";
    }
    const score = countTargetLanguage(text);
    meter.querySelector("strong").textContent = `${score} / 10`;
    meter.style.setProperty("--meter", `${score * 10}%`);
  });
}

function refreshCompletionButtons() {
  document.querySelectorAll("[data-complete]").forEach(button => {
    const key = button.dataset.complete;
    button.classList.toggle("done", Boolean(state.completed[key]));
    button.textContent = state.completed[key] ? "✓ Section complete" : button.dataset.original || button.textContent;
  });
}

function bindCompletionButtons() {
  document.querySelectorAll("[data-complete]").forEach(button => {
    button.dataset.original = button.textContent;
    button.addEventListener("click", () => {
      const key = button.dataset.complete;
      state.completed[key] = !state.completed[key];
      save();
      refreshCompletionButtons();
    });
  });
  refreshCompletionButtons();
}

function updateProgress() {
  const sections = ["lexis", "practice", "debate"];
  const done = sections.filter(section => state.completed[section]).length;
  const percent = Math.round(done / sections.length * 100);
  document.documentElement.style.setProperty("--progress", `${percent}%`);
  document.querySelector("#progressText").textContent = `${percent}%`;
}

renderVocab();
renderMatch();
renderGaps();
renderScenarios();
renderDebates();
bindSavedFields();
bindCompletionButtons();
updateMeters();
updateProgress();

document.querySelector("#checkMatch").addEventListener("click", () => gradeRows(matchItems, "match", "#matchFeedback", "matchPassed"));
document.querySelector("#checkGaps").addEventListener("click", () => gradeRows(gapItems, "gap", "#gapFeedback", "gapPassed"));
document.querySelector("#checkScenarios").addEventListener("click", gradeScenarios);
document.querySelector("#progressButton").addEventListener("click", () => document.querySelector("#finish").scrollIntoView({behavior:"smooth"}));
document.querySelector("#resetAll").addEventListener("click", () => {
  if (confirm("Reset all answers and progress?")) {
    localStorage.removeItem(STORAGE_KEY);
    location.reload();
  }
});

