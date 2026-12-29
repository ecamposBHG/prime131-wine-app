// Prime 131 — Training Calendar practice games. Tap only; nothing is saved or
// scored. Three kinds: "build" (pick the ingredients), "match" (pair them up)
// and "pick" (one question at a time). Game data lives in the month's file.

function renderTrainingPractice(monthId, weekN, colId) {
  const month = trainingFindMonth(monthId);
  const week = month && month.weeks.find(w => w.n === weekN);
  const item = week && week.items[colId];
  if (!item || !item.practice || !trainingWeekOpen(week)) { go("training-calendar", {}, false); return; }
  header("Practice");

  const wrap = document.createElement("div");
  wrap.innerHTML = `<p class="slide-text">Week ${week.n} &middot; ${item.label}. Nothing is saved or scored.</p>`;
  item.practice.forEach(game => {
    const box = document.createElement("section");
    box.className = "tc-game";
    wrap.appendChild(box);
    ({ build: tcBuildGame, match: tcMatchGame, pick: tcPickGame })[game.type](box, game);
  });
  app.appendChild(wrap);
}

function tcButton(html, onTap, cls) {
  const b = document.createElement("button");
  b.type = "button";
  b.className = cls || "tc-chip";
  b.innerHTML = html;
  b.onclick = () => onTap(b);
  return b;
}

function tcShell(box, game, ask) {
  box.innerHTML = `<h2 class="tc-game-title">${game.title}</h2><p class="slide-text">${ask}</p>
    <div class="tc-game-body"></div><p class="tc-msg" aria-live="polite"></p>`;
  return { body: box.querySelector(".tc-game-body"), msg: box.querySelector(".tc-msg") };
}

function tcBuildGame(box, game) {
  const { body, msg } = tcShell(box, game, "Tap everything that goes in, then check.");
  const grid = document.createElement("div");
  grid.className = "tc-grid";
  body.appendChild(grid);
  let checked = false;
  const check = tcButton("Check", () => {
    if (checked) { deal(); return; }
    const chips = [...grid.children];
    if (!chips.some(c => c.getAttribute("aria-pressed") === "true")) { msg.textContent = "Pick at least one ingredient first."; return; }
    checked = true;
    let got = 0, extra = 0;
    chips.forEach(c => {
      const on = c.getAttribute("aria-pressed") === "true", yes = c.dataset.right === "1";
      c.removeAttribute("aria-pressed");
      if (on && yes) { c.classList.add("ok"); c.insertAdjacentHTML("afterbegin", "&#10003; "); got++; }
      else if (on) { c.classList.add("bad"); c.insertAdjacentHTML("afterbegin", "&#10005; "); extra++; }
      else if (yes) c.classList.add("miss");
    });
    msg.textContent = got === game.right.length && !extra
      ? "Perfect."
      : `${got} of ${game.right.length} right, ${extra} wrong. Dashed boxes are the ones you missed.`;
    check.textContent = "Play again";
  }, "tc-action");
  body.appendChild(check);

  function deal() {
    checked = false;
    grid.innerHTML = "";
    msg.textContent = "";
    check.textContent = "Check";
    shuffleArr(game.right.map(t => [t, 1]).concat(game.wrong.map(t => [t, 0]))).forEach(([text, right]) => {
      const chip = tcButton(text, c => {
        if (checked) return;
        msg.textContent = "";
        c.setAttribute("aria-pressed", c.getAttribute("aria-pressed") === "true" ? "false" : "true");
      });
      chip.dataset.right = right;
      chip.setAttribute("aria-pressed", "false");
      grid.appendChild(chip);
    });
  }
  deal();
}

function tcMatchGame(box, game) {
  const { body, msg } = tcShell(box, game, game.ask);
  function deal() {
    body.innerHTML = `<div class="tc-grid"><div class="tc-col"></div><div class="tc-col"></div></div>`;
    const [left, right] = body.querySelectorAll(".tc-col");
    let picked = null, remaining = game.pairs.length;
    msg.textContent = "";
    shuffleArr(game.pairs).forEach(pair => {
      const chip = tcButton(pair[0], c => {
        left.querySelectorAll("[aria-pressed]").forEach(x => x.setAttribute("aria-pressed", "false"));
        c.setAttribute("aria-pressed", "true");
        picked = { pair, chip: c };
        msg.textContent = "";
      });
      chip.setAttribute("aria-pressed", "false");
      left.appendChild(chip);
    });
    shuffleArr(game.pairs).forEach(pair => {
      right.appendChild(tcButton(pair[1], c => {
        if (!picked) { msg.textContent = "Tap one on the left first."; return; }
        if (picked.pair[1] === pair[1]) {
          [picked.chip, c].forEach(x => { x.removeAttribute("aria-pressed"); x.classList.add("ok"); x.disabled = true; });
          picked = null;
          remaining--;
          msg.textContent = remaining ? `Correct. ${remaining} to go.` : "All matched.";
        } else {
          c.classList.add("bad");
          msg.textContent = "Not that one. Try again.";
          setTimeout(() => c.classList.remove("bad"), 700);
        }
      }));
    });
    body.appendChild(tcButton("Shuffle and restart", deal, "tc-action"));
  }
  deal();
}

function tcPickGame(box, game) {
  const { body, msg } = tcShell(box, game, game.ask);
  let order, at, firstTry, missed;
  function start() { order = shuffleArr(game.rounds); at = 0; firstTry = 0; show(); }
  function show() {
    msg.textContent = "";
    missed = false;
    if (at >= order.length) {
      body.innerHTML = `<p class="tc-prompt">${firstTry} of ${order.length} on the first try</p>`;
      body.appendChild(tcButton("Play again", start, "tc-action"));
      return;
    }
    const round = order[at];
    body.innerHTML = `<p class="tc-count">${at + 1} of ${order.length}</p><p class="tc-prompt">${round.prompt}</p><div class="tc-grid"></div>`;
    const grid = body.querySelector(".tc-grid");
    let solved = false;
    round.options.forEach(option => {
      grid.appendChild(tcButton(option, c => {
        if (solved) return;
        if (option !== round.answer) { missed = true; c.classList.add("bad"); c.disabled = true; msg.textContent = "Not that one. Try again."; return; }
        solved = true;
        if (!missed) firstTry++;
        c.classList.add("ok");
        msg.textContent = "Correct.";
        setTimeout(() => { if (box.isConnected) { at++; show(); } }, 700);
      }));
    });
  }
  start();
}
