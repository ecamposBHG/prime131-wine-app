// Prime 131 — Training Calendar screens and games.
// A section is a run of screens: reading first, then games. A game has to be
// passed at 100% before the next screen unlocks. Three kinds of game:
// "pick" (answer every question), "build" (choose the ingredients) and
// "match" (pair them up with no misses). Progress is kept on this device only.

const TC_FLOW_KEY = "p131-tc-flow";

function tcFlowAll() {
  try { return JSON.parse(localStorage.getItem(TC_FLOW_KEY)) || {}; } catch (e) { return {}; }
}
function tcFlowGet(key) {
  return Object.assign({ reached: 0, passed: {}, done: false }, tcFlowAll()[key]);
}
function tcFlowSet(key, state) {
  const all = tcFlowAll();
  all[key] = state;
  try { localStorage.setItem(TC_FLOW_KEY, JSON.stringify(all)); } catch (e) {}
}
const tcFlowKey = (monthId, weekN, colId) => `${monthId}|${weekN}|${colId}`;

function tcSectionDone(monthId, week, colId) {
  const item = week.items[colId];
  if (item.moduleId) return moduleStatus(findLearningModule(item.moduleId)) === "completed";
  return tcFlowGet(tcFlowKey(monthId, week.n, colId)).done;
}
function tcSectionPercent(monthId, week, colId) {
  if (tcSectionDone(monthId, week, colId)) return 100;
  const item = week.items[colId];
  if (item.moduleId) return modulePercent(findLearningModule(item.moduleId));
  return Math.round((tcFlowGet(tcFlowKey(monthId, week.n, colId)).reached / item.screens.length) * 100);
}
// Pick up where they left off; a finished section starts over for review.
function tcResumeStep(monthId, week, colId) {
  const state = tcFlowGet(tcFlowKey(monthId, week.n, colId));
  return state.done ? 0 : Math.min(state.reached, week.items[colId].screens.length - 1);
}

function renderTrainingFlow(monthId, weekN, colId, step) {
  const month = trainingFindMonth(monthId);
  const week = month && month.weeks.find(w => w.n === weekN);
  const col = month && month.columns.find(c => c.id === colId);
  const item = week && week.items[colId];
  if (!col || !item || !item.screens || !trainingWeekOpen(week)) { go("training-calendar", {}, false); return; }
  header(col.title);

  const key = tcFlowKey(monthId, weekN, colId);
  const state = tcFlowGet(key);
  const screens = item.screens;
  step = Math.max(0, Math.min(step, screens.length - 1, state.reached));
  const current_ = screens[step];
  const isGame = !!current_.type;
  const games = screens.filter(s => s.type);
  const last = step === screens.length - 1;
  const moveTo = (n) => go("training-flow", { monthId, week: weekN, column: colId, step: n }, false);

  const dots = document.createElement("div");
  dots.className = "dots-row";
  dots.innerHTML = screens.map((_, i) => `<div class="dot-seg ${i <= step ? "filled" : ""}"></div>`).join("");
  app.appendChild(dots);

  const body = document.createElement("div");
  body.className = "slide-body";
  const kicker = isGame ? `Game ${games.indexOf(current_) + 1} of ${games.length}` : `${item.label} \u00b7 ${step + 1} of ${screens.length}`;
  body.innerHTML = `<p class="slide-kicker">${kicker}</p><h2 class="slide-title">${current_.title}</h2>${isGame ? "" : current_.html}`;
  app.appendChild(body);

  const nav = document.createElement("div");
  nav.className = "card-footer-nav";
  const prev = document.createElement("button");
  prev.className = "footer-btn";
  prev.textContent = "\u2039 Previous";
  prev.disabled = step === 0;
  prev.onclick = () => moveTo(step - 1);
  const next = document.createElement("button");
  next.className = "footer-btn footer-btn-home tc-next";
  nav.append(prev, next);

  const open = () => !isGame || !!tcFlowGet(key).passed[step];
  const paintNext = () => {
    next.disabled = !open();
    next.textContent = !open() ? "Locked: pass game" : last ? "Finish \u2713" : "Next \u203a";
  };
  next.onclick = () => {
    if (!open()) return;
    const s = tcFlowGet(key);
    if (last) { s.done = true; tcFlowSet(key, s); goBack(); return; }
    s.reached = Math.max(s.reached, step + 1);
    tcFlowSet(key, s);
    moveTo(step + 1);
  };
  paintNext();

  if (isGame) {
    const pass = () => {
      const s = tcFlowGet(key);
      s.passed[step] = true;
      tcFlowSet(key, s);
      paintNext();
    };
    ({ pick: tcPickGame, build: tcBuildGame, match: tcMatchGame })[current_.type](body, current_, pass);
  }
  app.appendChild(nav);
}

function tcButton(html, onTap, cls) {
  const b = document.createElement("button");
  b.type = "button";
  b.className = cls || "tc-chip";
  b.innerHTML = html;
  b.onclick = () => onTap(b);
  return b;
}

// The "how to play" box, a status line, the play area and the feedback banner.
function tcShell(body, steps, goal) {
  const el = document.createElement("div");
  el.innerHTML = `<div class="tc-howto"><ol>${steps.map(s => `<li>${s}</li>`).join("")}</ol><p>${goal}</p></div>
    <div class="tc-status"><span></span><span></span></div>
    <div class="tc-play"></div><p class="tc-msg" role="status"></p>`;
  body.appendChild(el);
  const [left, right] = el.querySelectorAll(".tc-status span");
  const msg = el.querySelector(".tc-msg");
  return {
    play: el.querySelector(".tc-play"),
    status: (a, b) => { left.textContent = a; right.textContent = b || ""; },
    say: (text, tone) => { msg.textContent = text; msg.className = "tc-msg" + (tone ? " " + tone : ""); }
  };
}

function tcPickGame(body, game, pass) {
  const n = game.rounds.length;
  const ui = tcShell(body, ["Read the cut at the top.", "Tap your answer.", "Tap <b>Next question</b>."],
    `Get all ${n} right to unlock the next screen.`);
  let order, at, score;
  function start() { order = shuffleArr(game.rounds); at = 0; score = 0; show(); }
  function show() {
    const round = order[at];
    ui.say("");
    ui.status(`Question ${at + 1} of ${n}`, `Right: ${score}`);
    ui.play.innerHTML = `<p class="tc-ask">${game.ask}</p><p class="tc-prompt">${round.prompt}</p><div class="tc-grid"></div>`;
    const grid = ui.play.querySelector(".tc-grid");
    let answered = false;
    round.options.forEach(option => {
      const chip = tcButton(option, c => {
        if (answered) return;
        answered = true;
        const right = option === round.answer;
        if (right) score++;
        [...grid.children].forEach(x => {
          x.disabled = true;
          if (x.dataset.answer === "1") { x.classList.add("ok"); x.insertAdjacentHTML("afterbegin", "&#10003; "); }
        });
        if (!right) { c.classList.add("bad"); c.insertAdjacentHTML("afterbegin", "&#10005; "); }
        ui.status(`Question ${at + 1} of ${n}`, `Right: ${score}`);
        ui.say(right ? "Correct." : `Not quite. It's ${round.answer}.`, right ? "good" : "bad");
        ui.play.appendChild(tcButton(at + 1 < n ? "Next question" : "See my score", () => {
          at++;
          if (at < n) show(); else finish();
        }, "tc-action"));
      });
      chip.dataset.answer = option === round.answer ? "1" : "0";
      grid.appendChild(chip);
    });
  }
  function finish() {
    const passed = score === n;
    ui.status(passed ? "Passed" : "Not passed yet");
    ui.play.innerHTML = `<p class="tc-prompt">${score} of ${n}</p>`;
    ui.say(passed ? "100%. You passed." : `You need ${n} of ${n}. Try again.`, passed ? "good" : "bad");
    ui.play.appendChild(tcButton(passed ? "Play again" : "Try again", start, "tc-action"));
    if (passed) pass();
  }
  start();
}

function tcBuildGame(body, game, pass) {
  const n = game.right.length;
  const ui = tcShell(body, [`Tap the <b>${n}</b> ingredients that go in.`, "Tap one again to remove it.", "Tap <b>Check my answer</b>."],
    `All ${n} must be right to move on.`);
  function deal() {
    ui.say("");
    ui.play.innerHTML = `<div class="tc-grid"></div>`;
    const grid = ui.play.querySelector(".tc-grid");
    let checked = false;
    const picked = () => [...grid.children].filter(c => c.getAttribute("aria-pressed") === "true").length;
    const count = () => {
      ui.status(`Picked ${picked()} of ${n}`);
      check.disabled = picked() !== n;
    };
    const check = tcButton("Check my answer", () => {
      checked = true;
      let got = 0;
      [...grid.children].forEach(c => {
        const on = c.getAttribute("aria-pressed") === "true", yes = c.dataset.right === "1";
        c.removeAttribute("aria-pressed");
        c.disabled = true;
        if (on && yes) { c.classList.add("ok"); c.insertAdjacentHTML("afterbegin", "&#10003; "); got++; }
        else if (on) { c.classList.add("bad"); c.insertAdjacentHTML("afterbegin", "&#10005; "); }
        else if (yes) c.classList.add("miss");
      });
      const passed = got === n;
      ui.status(passed ? "Passed" : "Not passed yet", `${got} of ${n} right`);
      ui.say(passed ? "100%. You passed." : "Dashed boxes are the ones you missed. Study them, then try again.", passed ? "good" : "bad");
      check.replaceWith(tcButton(passed ? "Play again" : "Try again", deal, "tc-action"));
      if (passed) pass();
    }, "tc-action");
    shuffleArr(game.right.map(t => [t, 1]).concat(game.wrong.map(t => [t, 0]))).forEach(([text, right]) => {
      const chip = tcButton(text, c => {
        if (checked) return;
        const on = c.getAttribute("aria-pressed") === "true";
        if (!on && picked() === n) { ui.say(`You already have ${n}. Tap one to remove it first.`); return; }
        ui.say("");
        c.setAttribute("aria-pressed", on ? "false" : "true");
        count();
      });
      chip.dataset.right = right;
      chip.setAttribute("aria-pressed", "false");
      grid.appendChild(chip);
    });
    ui.play.appendChild(check);
    count();
  }
  deal();
}

function tcMatchGame(body, game, pass) {
  const n = game.pairs.length;
  const ui = tcShell(body, ["Tap a vodka on the left.", "Then tap what it's made from on the right."],
    `Match all ${n} with no misses to move on.`);
  function deal() {
    ui.say("");
    ui.play.innerHTML = `<div class="tc-grid"><div class="tc-col"><p class="tc-heading">1. Vodka</p></div><div class="tc-col"><p class="tc-heading">2. Made from</p></div></div>`;
    const [left, right] = ui.play.querySelectorAll(".tc-col");
    let picked = null, matched = 0, misses = 0;
    const count = () => ui.status(`Matched ${matched} of ${n}`, `Misses: ${misses}`);
    shuffleArr(game.pairs).forEach(pair => {
      const chip = tcButton(pair[0], c => {
        left.querySelectorAll("[aria-pressed]").forEach(x => x.setAttribute("aria-pressed", "false"));
        c.setAttribute("aria-pressed", "true");
        picked = { pair, chip: c };
        ui.say(`Now tap what ${c.textContent} is made from.`);
      });
      chip.setAttribute("aria-pressed", "false");
      left.appendChild(chip);
    });
    shuffleArr(game.pairs).forEach(pair => {
      right.appendChild(tcButton(pair[1], c => {
        if (!picked) { ui.say("Start on the left: tap a vodka first."); return; }
        if (picked.pair[1] !== pair[1]) {
          misses++;
          c.classList.add("bad");
          count();
          ui.say("Not that one. Try another.", "bad");
          setTimeout(() => c.classList.remove("bad"), 700);
          return;
        }
        [picked.chip, c].forEach(x => { x.removeAttribute("aria-pressed"); x.classList.add("ok"); x.disabled = true; });
        picked = null;
        matched++;
        count();
        if (matched < n) { ui.say("Correct.", "good"); return; }
        const passed = misses === 0;
        ui.status(passed ? "Passed" : "Not passed yet", `Misses: ${misses}`);
        ui.say(passed ? "100%. You passed." : "All matched, but you need zero misses. Try again.", passed ? "good" : "bad");
        ui.play.appendChild(tcButton(passed ? "Play again" : "Try again", deal, "tc-action"));
        if (passed) pass();
      }));
    });
    count();
  }
  deal();
}
