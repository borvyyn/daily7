(function () {
  const { t, L, el, url, dayIndex, pick, save, load, bumpStreak } = DD;
  const SECONDS = 15;
  const MARK = { g: "▲", b: "△", n: "▽" }; // right, wrong, no answer
  const idx = dayIndex();
  const n = idx + 1;
  const day = pick(TRIVIA.days, idx);
  const app = document.getElementById("app");
  const title = t("triviaName") + " " + t("number", { n });
  document.title = title;
  DD.shell("trivia", L(day.theme));

  const saved = load("trivia:" + idx);
  if (saved) return showResults(saved);
  showIntro();

  function showIntro() {
    app.replaceChildren(
      el("div", { class: "box" },
        el("div", { class: "meta" }, t("number", { n }) + " · " + t("today")),
        el("h1", {}, t("triviaName")),
        el("p", { class: "meta" }, t("triviaDesc")),
        el("p", {}, t("todayTheme") + ": ", el("strong", {}, L(day.theme))),
        el("button", { class: "btn btn-block", onclick: () => play() }, t("start"))
      ),
      DD.otherGames("trivia")
    );
  }

  function play() {
    const marks = [];
    const startedAt = Date.now();
    let i = 0;

    const ask = () => {
      if (i >= day.questions.length) return finish();
      const q = day.questions[i];
      const opts = L(q.o);
      const timerFill = el("div", { style: "width:100%" });
      const timer = el("div", { class: "bar timer" }, timerFill);
      const feedback = el("div", { class: "feedback" });
      let done = false;
      const buttons = opts.map((text, k) => el("button", { class: "option", onclick: () => answer(k) }, text));

      app.replaceChildren(
        el("div", { class: "box" },
          el("div", { class: "meta" }, t("question", { i: i + 1 })),
          el("div", { class: "bar" }, el("div", { style: `width:${(i / day.questions.length) * 100}%` })),
          el("h2", {}, L(q.q)),
          timer,
          el("div", { class: "options" }, buttons),
          feedback
        )
      );

      const t0 = Date.now();
      const tick = setInterval(() => {
        const left = SECONDS - (Date.now() - t0) / 1000;
        timerFill.style.width = Math.max(0, (left / SECONDS) * 100) + "%";
        timer.classList.toggle("low", left < 5);
        if (left <= 0) answer(-1);
      }, 100);

      function answer(k) {
        if (done) return;
        done = true;
        clearInterval(tick);
        buttons.forEach((b) => (b.disabled = true));
        buttons[q.a].classList.add("correct");
        if (k === q.a) {
          marks.push("g");
          feedback.textContent = t("correct");
        } else {
          if (k >= 0) buttons[k].classList.add("wrong");
          marks.push(k < 0 ? "n" : "b");
          feedback.textContent = (k < 0 ? t("timeUp") : t("wrong")) + " " + t("answerWas", { a: opts[q.a] });
        }
        i++;
        setTimeout(ask, k === q.a ? 900 : 1700);
      }
    };

    const finish = () => {
      const result = { marks, seconds: Math.round((Date.now() - startedAt) / 1000) };
      save("trivia:" + idx, result);
      bumpStreak("trivia", idx);
      showResults(result);
    };

    ask();
  }

  function showResults(r) {
    const score = r.marks.filter((m) => m === "g").length;
    const grid = r.marks.map((m) => MARK[m]).join("");
    const ranks = t("triviaRank");
    const rank = ranks[score >= 7 ? 3 : score >= 5 ? 2 : score >= 3 ? 1 : 0];
    const scoreLine = t("scoreLine", { s: score, t: r.seconds });
    const shareText = [`${title} | ${L(day.theme)}`, grid, scoreLine, DD.gameUrl("trivia"), CONFIG.hashtags[DD.lang]].join("\n");

    app.replaceChildren(
      el("div", { class: "box center" },
        el("div", { class: "meta" }, title + " · " + L(day.theme)),
        el("div", { class: "big" }, score + "/7"),
        el("div", { class: "marks" }, grid),
        el("p", {}, el("strong", {}, rank), " · ", scoreLine),
        el("span", { class: "tag" }, t("streak", { n: DD.streak("trivia") })),
        DD.shareButtons(shareText),
        el("div", { class: "share-preview" }, shareText),
        DD.countdown()
      ),
      DD.otherGames("trivia")
    );
  }
})();
