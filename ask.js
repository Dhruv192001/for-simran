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
  // On the 24th the badge opens the monthsary surprise instead (see below)
  teaser.addEventListener("click", () => (monthsaryToday() ? openMonthsary() : open(!!getAns())));

  // Plays by itself once per visit until she answers (not on her birthday: that day belongs to the cake 🎂)
  let auto = false;
  try { auto = !getAns() && !sessionStorage.getItem("askSeen"); } catch (e) {}
  if (auto && !(typeof isBirthday === "function" && isBirthday())) {
    try { sessionStorage.setItem("askSeen", "1"); } catch (e) {}
    const go = () => setTimeout(() => open(false), 1800);
    typeof afterGate === "function" ? afterGate(go) : go();
  }
})();


// =====================================================================
// 💭 Mood check-in (home page)
// She taps how she feels → a little reply, plus buttons to open the right letter / tell you.
// ✏️ e = emoji, label = what she sees, reply = what the site says back,
//    letter = an Open When label to link to, wa = the WhatsApp message (empty = no button),
//    rain = hearts fall, breathe = breathing circle, call = "Call him" button on her phone.
// =====================================================================
const MOODS = [
  { e: "😊", label: "happy", reply: "Yay! Hold on to this feeling. 🥰 You deserve a hundred more days exactly like this one.", wa: "Mood check: 😊 happy today! Guess why…", rain: true },
  { e: "🥺", label: "low", reply: "Come here. 🫂 You don't have to explain anything. Just know I'm right here, okay?", letter: "you feel sad", wa: "Mood check: 🥺 feeling a bit low today. Talk to me?" },
  { e: "😴", label: "tired", reply: "Long day, huh? Drink some water, eat something, and rest. Everything else can wait. 😴", letter: "you've had a long day", wa: "Mood check: 😴 so tired today" },
  { e: "😤", label: "annoyed", reply: "Who do I need to fight? 😤 Give me a name. (If it's me… I'm already sorry. 🙈)", letter: "you're upset with me", wa: "Mood check: 😤 annoyed. Need to rant." },
  { e: "😮‍💨", label: "stressed", reply: "Okay. Pause for a second. Breathe with me. 🌬️", breathe: true, wa: "Mood check: 😮‍💨 stressed today. Need you." },
  { e: "🥰", label: "missing you", reply: "He misses you more. That's not up for debate. 🙈", call: true, wa: "Mood check: 🥰 missing you" },
  { e: "🫣", label: "insecure", reply: "Hey. Look at me. 🤍 I'm not going anywhere. I'm all yours. Only yours.", letter: "you feel insecure about us", wa: "Mood check: 🫣 feeling a bit insecure. Remind me? 🥺" },
  { e: "🌙", label: "need some quiet", reply: "Take your space. It's yours. I'll be right here whenever you're ready. 🤍", letter: "you want to be alone", wa: "Mood check: 🌙 need a little quiet time. I'm okay 🤍" }
];

(function moodCheck() {
  const box = document.getElementById("moodCheck");
  if (!box) return;
  const chips = box.querySelector("#moodChips"), reply = box.querySelector("#moodReply"), earlier = box.querySelector("#moodEarlier");
  const slugOf = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  const d = new Date();
  const today = `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`;
  let saved = null;
  try { saved = JSON.parse(localStorage.getItem("mood") || "null"); } catch (e) {}
  if (saved && saved.d !== today) saved = null;

  chips.innerHTML = MOODS.map((m, i) => `<button class="mood-chip" data-i="${i}"><span>${m.e}</span>${m.label}</button>`).join("");
  if (saved) {
    const m = MOODS[saved.i];
    if (m) {
      earlier.hidden = false;
      earlier.textContent = `Earlier today you said ${m.e} ${m.label}. How about now?`;
    }
  }

  let breatheTimer;
  function breathe(root) {
    const circle = root.querySelector(".breathe-circle"), text = root.querySelector(".breathe-text");
    const steps = [["breathe in…", 4, 1], ["hold…", 4, 1], ["breathe out…", 6, 0.45]];
    let i = 0, rounds = 0;
    const run = () => {
      if (rounds >= 3) { text.textContent = "better? 🤍"; circle.style.transform = "scale(0.7)"; return; }
      const [label, secs, scale] = steps[i];
      text.textContent = label;
      circle.style.transitionDuration = secs + "s";
      circle.style.transform = `scale(${scale})`;
      i = (i + 1) % steps.length;
      if (i === 0) rounds++;
      breatheTimer = setTimeout(run, secs * 1000);
    };
    breatheTimer = setTimeout(run, 60);
  }

  chips.addEventListener("click", (e) => {
    const b = e.target.closest(".mood-chip");
    if (!b) return;
    const i = +b.dataset.i, m = MOODS[i];
    chips.querySelectorAll(".mood-chip").forEach((c) => c.classList.toggle("on", c === b));
    try { localStorage.setItem("mood", JSON.stringify({ d: today, i })); } catch (err) {}
    clearTimeout(breatheTimer);
    const btns = [];
    if (m.letter) btns.push(`<a class="btn ghost" href="openwhen.html#${slugOf(m.letter)}">Open a letter 💌</a>`);
    if (m.call && IS_PHONE && WHATSAPP_NUMBER) btns.push(`<a class="btn ghost" href="tel:+${WHATSAPP_NUMBER}">Call him 📞</a>`);
    const url = m.wa && waLink(m.wa);
    if (url) btns.push(`<a class="btn" target="_blank" rel="noopener" href="${url}">Tell him 💬</a>`);
    reply.hidden = false;
    reply.innerHTML = `<p class="mood-say">${m.reply}</p>` +
      (m.breathe ? `<div class="breathe"><div class="breathe-circle"></div><p class="breathe-text">get comfy…</p></div>` : "") +
      (btns.length ? `<div class="game-btns">${btns.join("")}</div>` : "");
    reply.classList.remove("pop"); void reply.offsetWidth; reply.classList.add("pop");
    if (m.breathe) breathe(reply);
    if (m.rain) heartRain(2200, ["💗", "😊", "✨", "🌸"]);
    if (navigator.vibrate) navigator.vibrate(20);
  });
})();

// =====================================================================
// 💗 Monthsary: the 24th of every month
// On the 24th the home page opens with an "N months of us" surprise (once per visit),
// and the "happy N months" badge opens it again.
// Preview it any day: index.html?month  (or ?month=3 for month 3)
// ✏️ Month 1 has its own moments + letter. Other months use the default letter ({n} = months).
// =====================================================================
const MONTH_MOMENTS = {
  1: [
    ["24 Nov", "You said yes. And our first kiss. 💋"],
    ["30 Nov", "Your 27th birthday, as my girlfriend. 🎂"],
    ["2 Dec", "The drive. You kissed my hand. 🚗"],
    ["", "…and every little moment in between. 🤍"]
  ]
};
const MONTH_LETTERS = {
  1: [
    "Simran,",
    "One month. 🥹 Thirty days of being yours.",
    "On 24 November you said yes. And that same day, I kissed you for the first time. I still don't know how one day held that much happiness.",
    "Six days later you turned 27, and I got to celebrate it as your boyfriend.",
    "On 2 December you were scared to sit with me in the car. By the end of that drive you were kissing my hand, and neither of us wanted you to go home.",
    "That's what this month has been. Small moments that I keep replaying in my head, again and again.",
    "I know you hold a lot inside. I know some days get loud when you're alone. Just remember: you don't have to carry any of it by yourself anymore. I'm here. For the easy days and the heavy ones.",
    "One month isn't a long time. But it's long enough for me to know this: I'm not going anywhere.",
    "Thank you for choosing me. For every hug, every kiss, every time you held my hand like it was nothing. It was everything to me.",
    "Here's to month two. And three. And every single one after that. 🤍",
    "<b>I love you, Simran.</b> 💗"
  ]
};
const MONTH_LETTER_DEFAULT = [
  "Simran,",
  "{n} months. 🥹 And I still smile like an idiot every time your name pops up on my phone.",
  "Every month with you feels like the best one so far. Then the next one comes along and beats it.",
  "Thank you for being mine. For the hugs, the kisses, the loud days and the quiet ones.",
  "Whatever this next month brings, we'll face it together. You and me. Always.",
  "Here's to month {next}. 🤍",
  "<b>I love you, Simran.</b> 💗"
];
const MONTH_SIGN = "— yours, Dhruv";

function monthSince() { return new Date(TOGETHER_SINCE + "T00:00:00"); }
function monthsaryPreview() {
  const m = location.search.match(/[?&]month(?:=(\d+))?(?:&|$)/);
  return m ? Math.max(1, parseInt(m[1] || "1", 10)) : 0;
}
function monthsaryN() {
  const p = monthsaryPreview();
  if (p) return p;
  const s = monthSince(), now = new Date();
  return (now.getFullYear() - s.getFullYear()) * 12 + now.getMonth() - s.getMonth() - (now.getDate() < s.getDate() ? 1 : 0);
}
function monthsaryToday() {
  if (!TOGETHER_SINCE) return false;
  return !!monthsaryPreview() || (new Date().getDate() === monthSince().getDate() && monthsaryN() >= 1);
}

function openMonthsary() {
  const n = monthsaryN(), s = n > 1 ? "s" : "";
  let ov = document.getElementById("mnth");
  if (!ov) {
    const since = monthSince();
    const mark = new Date(since.getFullYear(), since.getMonth() + n, since.getDate());
    const dateTxt = mark.toLocaleDateString("en-IN", { day: "numeric", month: "long" });
    const hearts = Array.from({ length: 18 }, () =>
      `<i style="left:${(Math.random() * 96).toFixed(1)}%;font-size:${(14 + Math.random() * 18).toFixed(0)}px;animation-duration:${(6 + Math.random() * 6).toFixed(1)}s;animation-delay:-${(Math.random() * 10).toFixed(1)}s">${["💗", "💕", "🌸", "✨", "🤍"][Math.floor(Math.random() * 5)]}</i>`).join("");
    const moments = MONTH_MOMENTS[n];
    const letter = (MONTH_LETTERS[n] || MONTH_LETTER_DEFAULT).map((l) => l.replace(/\{n\}/g, n).replace(/\{next\}/g, n + 1));
    const lines = letter.map((p, k) => `<p style="animation-delay:${(0.3 + k * 0.45).toFixed(2)}s">${p}</p>`).join("");
    const wa = waLink(`Happy ${n} month${s} to us 💗🥹`);
    ov = document.createElement("div");
    ov.id = "mnth";
    ov.innerHTML = `
      <div class="mn-hearts">${hearts}</div>
      <button class="close-x mn-x" aria-label="Close">×</button>
      <div class="mn-stage">
        <span class="mn-tag">${dateTxt} · happy ${n} month${s} 💗</span>
        <div class="mn-big"><b>${n}</b><span>month${s} of us</span></div>
        <p class="mn-sub">Simran & Dhruv 🥹</p>
        <div class="mn-count">
          <div><b data-k="d">0</b><small>days</small></div>
          <div><b data-k="h">0</b><small>hours</small></div>
          <div><b data-k="m">0</b><small>minutes</small></div>
        </div>
        <p class="mn-live">…and counting. Every single one with you. 🤍</p>
        ${moments ? `<div class="mn-moments"><h3>${n === 1 ? "Our first month" : `Month ${n}`}</h3><ol>${moments.map(([d, t]) => `<li>${d ? `<b>${d}</b>` : ""}<span>${t}</span></li>`).join("")}</ol></div>` : ""}
        <div class="big-env" id="mnEnv"><div class="heart-seal">💌</div></div>
        <p class="mn-hint">a letter for you · tap to open</p>
      </div>
      <div class="mn-letter">
        <div class="letter-paper">${lines}<p class="sign" style="animation-delay:${(0.3 + letter.length * 0.45).toFixed(2)}s">${MONTH_SIGN}</p></div>
        <div class="game-btns">${wa ? `<a class="btn" target="_blank" rel="noopener" href="${wa}">Text him 💬</a>` : ""}<button class="btn ghost" id="mnClose">Close 🎀</button></div>
      </div>`;
    document.body.appendChild(ov);
    const close = () => { ov.classList.remove("open"); document.documentElement.style.overflow = ""; clearInterval(ov._live); };
    ov.querySelector(".mn-x").addEventListener("click", close);
    ov.querySelector("#mnClose").addEventListener("click", close);
    ov.querySelector("#mnEnv").addEventListener("click", () => {
      const env = ov.querySelector("#mnEnv");
      if (env.classList.contains("open")) return;
      env.classList.add("open");
      setTimeout(() => { ov.classList.add("reading"); ov.scrollTop = 0; heartRain(2500, ["💗", "💕", "✨", "🌸"]); }, 700);
    });
  }
  // counters: count up, then keep ticking
  const vals = () => {
    const ms = Math.max(0, Date.now() - monthSince().getTime());
    return { d: Math.floor(ms / 86400000), h: Math.floor(ms / 3600000), m: Math.floor(ms / 60000) };
  };
  const cells = ov.querySelectorAll(".mn-count b");
  const fmt = (x) => x.toLocaleString("en-IN");
  const target = vals(), t0 = performance.now();
  (function up(now) {
    const p = Math.min(1, (now - t0) / 1800), e = 1 - Math.pow(1 - p, 3);
    cells.forEach((c) => { c.textContent = fmt(Math.round(target[c.dataset.k] * e)); });
    if (p < 1) requestAnimationFrame(up);
  })(t0);
  clearInterval(ov._live);
  ov._live = setInterval(() => { const v = vals(); cells.forEach((c) => { c.textContent = fmt(v[c.dataset.k]); }); }, 20000);

  ov.classList.remove("reading");
  ov.querySelector("#mnEnv").classList.remove("open");
  ov.classList.add("open");
  ov.scrollTop = 0;
  document.documentElement.style.overflow = "hidden";
  heartRain(2600, ["💗", "💕", "🌸", "✨"]);
}

// On the 24th: opens by itself once per visit (after the opening animation)
(function monthsaryAuto() {
  if (!document.querySelector(".hero") || !monthsaryToday()) return;
  if (typeof isBirthday === "function" && isBirthday()) return;
  try {
    if (!monthsaryPreview() && sessionStorage.getItem("monthSeen")) return;
    sessionStorage.setItem("monthSeen", "1");
  } catch (e) {}
  const go = () => setTimeout(openMonthsary, 900);
  typeof afterGate === "function" ? afterGate(go) : go();
})();
