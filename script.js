"use strict";

const GRADES = { "A": 4.0, "A-": 3.7, "B+": 3.3, "B": 3.0, "B-": 2.7, "C+": 2.3, "C": 2.0, "C-": 1.7, "D+": 1.3, "D": 1.0, "F": 0.0 };
const STORAGE_KEY = "gpa-calculator-v1";

const $ = (id) => document.getElementById(id);
const rowsEl = $("rows");

let state = { courses: [{ name: "", credits: "", grade: "A" }], prevGpa: "", prevCredits: "", targetGpa: "", nextCredits: "" };

function load() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    if (saved && Array.isArray(saved.courses)) state = { ...state, ...saved };
  } catch (e) { /* ignore broken or unavailable storage */ }
}

function save() {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch (e) { /* storage may be blocked */ }
}

function renderRows() {
  rowsEl.innerHTML = "";
  state.courses.forEach((course, index) => {
    const row = document.createElement("div");
    row.className = "row";

    const name = document.createElement("input");
    name.type = "text"; name.placeholder = "Course name"; name.value = course.name;
    name.setAttribute("aria-label", "Course name");
    name.addEventListener("input", () => { course.name = name.value; update(); });

    const credits = document.createElement("input");
    credits.type = "number"; credits.min = "0"; credits.step = "0.5"; credits.placeholder = "Credits";
    credits.value = course.credits; credits.setAttribute("aria-label", "Credits");
    credits.addEventListener("input", () => { course.credits = credits.value; update(); });

    const grade = document.createElement("select");
    grade.setAttribute("aria-label", "Grade");
    Object.keys(GRADES).forEach((g) => {
      const option = document.createElement("option");
      option.value = g; option.textContent = g; option.selected = g === course.grade;
      grade.appendChild(option);
    });
    grade.addEventListener("change", () => { course.grade = grade.value; update(); });

    const remove = document.createElement("button");
    remove.type = "button"; remove.className = "remove"; remove.textContent = "\u00d7";
    remove.setAttribute("aria-label", "Remove course");
    remove.addEventListener("click", () => {
      state.courses.splice(index, 1);
      if (state.courses.length === 0) state.courses.push({ name: "", credits: "", grade: "A" });
      renderRows(); update();
    });

    row.append(name, credits, grade, remove);
    rowsEl.appendChild(row);
  });
}

const num = (value) => (Number.isFinite(parseFloat(value)) ? parseFloat(value) : 0);

function calculate() {
  let semCredits = 0, semPoints = 0;
  state.courses.forEach((c) => {
    const credits = num(c.credits);
    if (credits > 0) { semCredits += credits; semPoints += credits * GRADES[c.grade]; }
  });
  const prevCredits = Math.max(0, num(state.prevCredits));
  const prevPoints = Math.min(4, Math.max(0, num(state.prevGpa))) * prevCredits;
  const totalCredits = semCredits + prevCredits;
  const totalPoints = semPoints + prevPoints;
  return {
    semCredits, totalCredits, totalPoints,
    semGpa: semCredits ? semPoints / semCredits : 0,
    cumGpa: totalCredits ? totalPoints / totalCredits : 0,
  };
}

function update() {
  const r = calculate();
  $("cumGpa").textContent = r.cumGpa.toFixed(2);
  $("semGpa").textContent = r.semGpa.toFixed(2);
  $("semCredits").textContent = r.semCredits;
  $("totalCredits").textContent = r.totalCredits;
  $("scaleFill").style.width = (r.cumGpa / 4) * 100 + "%";

  const target = num(state.targetGpa), next = num(state.nextCredits);
  const answer = $("targetAnswer");
  if (!target || !next) {
    answer.textContent = "Enter a target and credits.";
  } else {
    const needed = (target * (r.totalCredits + next) - r.totalPoints) / next;
    if (needed <= 0) answer.textContent = "You already reach this target, whatever your next grades are.";
    else if (needed > 4) answer.textContent = "Not reachable in " + next + " credits. Even straight A's would fall short.";
    else answer.textContent = "You need an average of " + needed.toFixed(2) + " in your next " + next + " credits.";
  }
  save();
}

["prevGpa", "prevCredits", "targetGpa", "nextCredits"].forEach((id) => {
  $(id).addEventListener("input", () => { state[id] = $(id).value; update(); });
});

$("addBtn").addEventListener("click", () => {
  state.courses.push({ name: "", credits: "", grade: "A" });
  renderRows(); update();
});

$("clearBtn").addEventListener("click", () => {
  state.courses = [{ name: "", credits: "", grade: "A" }];
  renderRows(); update();
});

load();
["prevGpa", "prevCredits", "targetGpa", "nextCredits"].forEach((id) => { $(id).value = state[id]; });
renderRows();
update();
