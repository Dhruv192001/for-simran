// ===== 💍 "Will you be my girlfriend?" (home page) =====
// A cinematic little moment. It plays by itself on the home page (once per visit) until she answers.
// After she says yes, the home page shows a small "since" badge instead.
// ✏️ Edit the lines below.
// 💗 She said yes on 24 November 2026. This date is saved for good: the question won't play by itself anymore,
// and the home page shows "together since" with a day counter. (Set it to "" to bring the question back.)
const TOGETHER_SINCE = "2026-11-24";
const ASK_NAME = "Simran Suri,";
const ASK_QUESTION = "will you be my girlfriend?";
const ASK_LINES = [
  "Simran…",
  "Can I tell you something?",
  "I've felt your heartbeat against my back, on the bike.",
  "I've held you in a hug I didn't want to end.",
  "And then… I kissed you. 💋",
  "Since that moment, I haven't been able to think straight.",
  "So before I lose my nerve…"
];
const ASK_HOLD = "Hold my heart for a second. 🤍";
// title, line under it, a flirty P.S., and the WhatsApp message
const ASK_ANSWERS = {
  yes: ["She said YES 🥹💗", "Simran Suri. My girlfriend. Officially. You just made me the happiest guy alive.", "P.S. You owe me a kiss for this. 😌💋", "YES. I'm your girlfriend now 😌💗"],
  obvious: ["Obviously?! 😏💗", "The confidence. I love it. Guess I was the only one who didn't know. Simran Suri, my girlfriend. Officially.", "P.S. That smirk? I'm collecting it in person. 💋", "Obviously yes 😏💗 Did you even need to ask?"]
};

(function ask() {
  const hero = document.querySelector(".hero");
  if (!hero) return;
  const store = {
    get(k) { try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return null; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  };
  // Testing: add ?askreset to the link to replay the whole question (only on that device, only that time).
  const testing = /[?&]askreset\b/.test(location.search);
  if (testing) {
    try { localStorage.removeItem("gfAnswer"); sessionStorage.removeItem("askSeen"); } catch (e) {}
  }
  // The answer: the saved date (24 Nov) wins; her button choice (yes / obviously) is kept for the message.
  const getAns = () => {
    const saved = store.get("gfAnswer");
    if (TOGETHER_SINCE && !testing) return { a: (saved && saved.a) || "yes", date: TOGETHER_SINCE + "T12:00:00" };
    return saved;
  };
  const fmt = (d) => new Date(d).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" });

  // ---------- the overlay ----------
  const ov = document.createElement("div");
  ov.id = "askgf";
  ov.innerHTML = `
    <div class="ag-grain"></div>
    <button class="close-x ag-x" aria-label="Close">×</button>
    <div class="ag-beat"></div>
    <div class="ag-scene" id="agIntro">
      <p class="ag-small">psst… are you alone right now? 👀</p>
      <button class="ag-begin" id="agBegin">Tap to begin 🖤</button>
    </div>
    <div class="ag-scene" id="agStory"><p class="ag-line" id="agLine"></p><small class="ag-skip">tap to continue</small></div>
    <div class="ag-scene" id="agHold">
      <p class="ag-line show" id="agHoldText"></p>
      <div class="ag-heart" id="agHeart">
        <svg viewBox="0 0 120 120"><circle cx="60" cy="60" r="54" class="ring-bg"/><circle cx="60" cy="60" r="54" class="ring" id="agRing"/></svg>
        <span>🤍</span>
      </div>
      <small class="ag-hint" id="agHint">press &amp; hold</small>
    </div>
    <div class="ag-scene" id="agAsk">
      <div class="ag-qwrap">
        <span class="ag-kiss" id="agKiss">💋</span>
        <p class="ag-name" id="agName"></p>
        <h1 class="ag-q" id="agQ"></h1>
      </div>
      <div class="ag-btns" id="agBtns">
        <button class="btn ag-yes" data-a="yes">Yes 💗</button>
        <button class="btn ag-yes" data-a="obvious">Obviously yes 😏</button>
        <button class="ag-think" data-a="think">let me think 🙈</button>
      </div>
    </div>
    <div class="ag-scene" id="agYes">
      <div class="ag-photo"><img src="images/simran.jpg" alt="" /></div>
      <h1 id="agYesT"></h1>
      <p id="agYesS"></p>
      <p class="ag-ps" id="agPS"></p>
      <span class="ag-day" id="agDay"></span>
      <div class="ag-btns" id="agYesBtns"></div>
    </div>
    <div class="ag-scene" id="agThink">
      <h1>Take your time 🤍</h1>
      <p>No pressure. Not today, not ever. I'm not going anywhere.<br>This question will be right here, whenever you're ready.</p>
      <div class="ag-btns"><button class="btn ghost ag-close">Okay 🤍</button></div>
    </div>`;
  document.body.appendChild(ov);
  const $ = (id) => ov.querySelector("#" + id);
  let run = 0; // bumps when closed, so old timers stop
  let skip = null;

  function scene(id) {
    ov.querySelectorAll(".ag-scene").forEach((s) => s.classList.toggle("on", s.id === id));
  }
  // wait ms, or less if she taps
  function waitOrTap(ms, r) {
    return new Promise((res) => {
      const t = setTimeout(done, ms);
      function done() { clearTimeout(t); skip = null; res(r === run); }
      skip = done;
    });
  }
  ov.addEventListener("click", (e) => {
    if (e.target.closest("button")) return;
    if (skip) skip();
  });

  async function play() {
    const r = ++run;
    ov.classList.remove("fast", "bright");
    scene("agStory");
    const line = $("agLine");
    for (const t of ASK_LINES) {
      line.classList.remove("show");
      await new Promise((res) => setTimeout(res, 350));
      if (r !== run) return;
      line.textContent = t;
      line.classList.add("show");
      if (!(await waitOrTap(2600, r))) return;
    }
    // hold my heart
    line.classList.remove("show");
    await new Promise((res) => setTimeout(res, 350));
    if (r !== run) return;
    ov.classList.add("fast");
    $("agHoldText").textContent = ASK_HOLD;
    scene("agHold");
    if (!(await holdHeart(r))) return;
    // flash, then the question
    ov.classList.add("flash");
    await new Promise((res) => setTimeout(res, 700));
    ov.classList.remove("flash", "fast");
    if (r !== run) return;
    scene("agAsk");
    $("agKiss").classList.remove("stamp");
    $("agBtns").classList.remove("show");
    $("agName").textContent = ""; $("agQ").textContent = "";
    for (const ch of ASK_NAME) { $("agName").textContent += ch; await new Promise((res) => setTimeout(res, 85)); if (r !== run) return; }
    await new Promise((res) => setTimeout(res, 500));
    for (const ch of ASK_QUESTION) { $("agQ").textContent += ch; await new Promise((res) => setTimeout(res, 70)); if (r !== run) return; }
    await new Promise((res) => setTimeout(res, 500));
    if (r !== run) return;
    $("agKiss").classList.add("stamp");
    await new Promise((res) => setTimeout(res, 700));
    if (r !== run) return;
    $("agBtns").classList.add("show");
  }

  // Press & hold the heart for ~3s. The phone beats like a heart while she holds.
  function holdHeart(r) {
    return new Promise((res) => {
      const heart = $("agHeart"), ring = $("agRing"), hint = $("agHint");
      const C = 2 * Math.PI * 54;
      ring.style.strokeDasharray = C;
      let p = 0, holding = false, last = performance.now(), lastBeat = 0, raf;
      hint.textContent = "press & hold";
      const set = () => {
        ring.style.strokeDashoffset = C * (1 - p);
        heart.style.setProperty("--p", p);
        ov.style.setProperty("--p", p);
      };
      set();
      const down = (e) => { e.preventDefault(); holding = true; heart.classList.add("held"); hint.textContent = "don't let go… 🤍"; };
      const up = () => { if (!holding) return; holding = false; heart.classList.remove("held"); if (p < 1) hint.textContent = "hey, don't let go 🥺"; };
      heart.addEventListener("pointerdown", down);
      window.addEventListener("pointerup", up);
      heart.addEventListener("pointerleave", up);
      heart.addEventListener("contextmenu", (e) => e.preventDefault());
      const loop = () => {
        const t = performance.now();
        let dt = (t - last) / 1000; last = t;
        if (!(dt > 0)) dt = 0;
        if (dt > 0.1) dt = 0.1; // no jumps if the tab was in the background
        if (r !== run) return finish(false);
        p = holding ? Math.min(1, p + dt / 3) : Math.max(0, p - dt / 1.5);
        if (!(p >= 0)) p = 0;
        if (holding && t - lastBeat > 900 - p * 450) { lastBeat = t; if (navigator.vibrate) navigator.vibrate([35, 110, 55]); heart.classList.remove("beat"); void heart.offsetWidth; heart.classList.add("beat"); }
        set();
        if (p >= 0.999) return finish(true);
      };
      function finish(ok) {
        clearInterval(raf);
        heart.removeEventListener("pointerdown", down);
        window.removeEventListener("pointerup", up);
        heart.removeEventListener("pointerleave", up);
        heart.classList.remove("held");
        if (ok && navigator.vibrate) navigator.vibrate(220);
        res(ok);
      }
      raf = setInterval(loop, 30);
    });
  }

  function showYes(a, date) {
    const [title, sub, ps, msg] = ASK_ANSWERS[a] || ASK_ANSWERS.yes;
    ov.classList.remove("fast");
    ov.classList.add("bright");
    $("agYesT").textContent = title;
    $("agYesS").textContent = sub;
    $("agPS").textContent = ps;
    $("agDay").textContent = "Day 1 of us · " + fmt(date);
    const url = typeof waLink === "function" && waLink(msg);
    $("agYesBtns").innerHTML = (url ? `<a class="btn" target="_blank" rel="noopener" href="${url}">Tell him 💬</a>` : "") + `<button class="btn ghost ag-close">Close 💗</button>`;
    scene("agYes");
  }

  ov.querySelectorAll("[data-a]").forEach((b) => b.addEventListener("click", () => {
    const a = b.dataset.a;
    if (a === "think") { ov.classList.remove("fast"); scene("agThink"); return; }
    const date = new Date().toISOString();
    store.set("gfAnswer", { a, date });
    if (!store.get("day1")) store.set("day1", date);
    showYes(a, date);
    if (typeof heartRain === "function") { heartRain(5000, ["💗", "💋", "💕", "✨", "🥹", "💖"]); }
    if (navigator.vibrate) navigator.vibrate([60, 50, 60, 50, 120]);
    renderTeaser();
  }));

  function open(startAtYes) {
    ov.classList.add("open");
    document.documentElement.style.overflow = "hidden";
    const ans = getAns();
    if (startAtYes && ans) return showYes(ans.a, ans.date);
    run++;
    scene("agIntro");
  }
  function close() {
    run++;
    if (skip) skip();
    ov.classList.remove("open", "fast", "bright", "flash");
    ov.style.setProperty("--p", 0);
    document.documentElement.style.overflow = "";
  }
  $("agBegin").addEventListener("click", play);
  ov.querySelector(".ag-x").addEventListener("click", close);
  ov.addEventListener("click", (e) => { if (e.target.closest(".ag-close")) close(); });

  // ---------- the button on the home page ----------
  const teaser = document.createElement("button");
  teaser.className = "ask-teaser";
  const cta = hero.querySelector("a.btn");
  if (cta) cta.before(teaser); else hero.appendChild(teaser);
  function renderTeaser() {
    const ans = getAns();
    if (ans) {
      teaser.classList.add("said-yes");
      const since = new Date(ans.date), now = new Date();
      const a0 = new Date(since.getFullYear(), since.getMonth(), since.getDate());
      const b0 = new Date(now.getFullYear(), now.getMonth(), now.getDate());
      const day = Math.round((b0 - a0) / 86400000) + 1;
      const months = (now.getFullYear() - since.getFullYear()) * 12 + now.getMonth() - since.getMonth();
      const extra = now.getDate() === since.getDate() && months > 0
        ? ` · happy ${months} month${months > 1 ? "s" : ""} 🎉`
        : day > 0 ? ` · day ${day}` : "";
      const short = new Date(ans.date).toLocaleDateString("en-IN", { day: "numeric", month: "short" });
      teaser.innerHTML = `💗 <b>Simran & Dhruv</b> <span>· since ${short}${extra}</span>`;
    } else {
      teaser.classList.remove("said-yes");
      teaser.innerHTML = `🔒 <b>Simran Suri…</b> I need to ask you something 👀`;
    }
  }
  renderTeaser();
  teaser.addEventListener("click", () => open(!!getAns()));

  // Plays by itself once per visit until she answers (not on her birthday: that day belongs to the cake 🎂)
  let auto = false;
  try { auto = !getAns() && !sessionStorage.getItem("askSeen"); } catch (e) {}
  if (auto && !(typeof isBirthday === "function" && isBirthday())) {
    try { sessionStorage.setItem("askSeen", "1"); } catch (e) {}
    const go = () => setTimeout(() => open(false), 1800);
    typeof afterGate === "function" ? afterGate(go) : go();
  }
})();
