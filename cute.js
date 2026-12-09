// ===== Cute stuff on every page: the little bunny 🐰 + goodnight mode 🌙 =====
// main.js loads this file by itself, so pages don't need a <script> tag for it.
// ✏️ Easy things to edit are at the top.

// ---------- 🐰 The bunny ----------
// She names it the first time she taps it. Feed it once a day; it grows little accessories.
const PET_DEFAULT_NAME = "Mochi";
// Change this number to make the bunny forget its name and ask her again (once, on every device).
const PET_NAME_ROUND = 2;
// Things the bunny says when she taps it (a few are "from Dhruv" 👀)
const PET_LINES = [
  "Dhruv says hi. He also says he misses you. (He told me not to tell you. Oops.) 🙊",
  "Psst… he smiles every time your name pops up on his phone. I've seen it. 👀",
  "I'm on official duty: reminding you to drink water. 💧",
  "Boop! 🐾 That one was from him.",
  "He said if you're sad, I'm allowed to give you unlimited cuddles. 🤍",
  "Fun fact: you're his favourite person. Not even close. 🙈",
  "Did you eat? He's going to ask. I'm just warning you. 🍜",
  "I'm small, but my job is big: keeping you smiling. ✨",
  "He told me about the bike ride. And the hug. And… okay I'll stop. 🙈",
  "Ear scratches please. 🐰",
  "You're my favourite human. Don't tell Dhruv. 🤫",
  "If anyone makes you sad, I will bite their ankles. Tiny bites. Very scary. 😤",
  "You look cute today. Dhruv made me say it. Also, I agree. 💗",
  "Between you and me: he's completely, hopelessly yours. Like, embarrassingly. 🙈",
  "He only talks about one girl. Spoiler: it's you. 💗"
];
const PET_MORNING = "Good morning! ☀️ Did you sleep well?";
// At night it naps (zzz). One tap wakes it up for a few minutes, then it's back to normal.
const PET_WAKE = ["Mmm… I'm up, I'm up 🥱", "*yawns* Oh, hi! 🥱", "I wasn't sleeping. I was resting my eyes. 😴", "You woke me up… worth it. 🥹"];
const PET_HUNGRY = "I'm a little hungry… 🥺";
const PET_FED = ["Yum! 🥕 Thank you!", "Nom nom nom… best carrot ever 😋", "Full and happy. Just like you make him. 💗"];
// After head pats (rubbing it), when it's picked up, and when it lands
const PET_PATS = ["Head pats are my favourite thing in the world 🥹", "More. Please. Don't stop. 🥺", "I see why he likes holding your hand so much 🙈", "Okay I'm melting now 🫠"];
const PET_CARRY = ["wheee! 😆", "up up up! 🎈", "hehe 🙈", "where are we going? 👀"];
const PET_DROP = ["Again! Again! 🐰", "That was fun 😆", "Boing! 🐾", "10/10 flight. Would fly again. ✈️"];
// Accessories unlocked by the number of days she's fed it
const PET_LEVELS = [
  [3, "bow", "🎀"],
  [7, "flower crown", "🌸"],
  [14, "heart balloon", "🎈"],
  [30, "tiny crown", "👑"]
];

// ---------- 🌙 Goodnight mode ----------
// Between these hours the first page she opens shows a sleepy goodnight screen (once per visit),
// and the bunny falls asleep. Preview any time: add ?goodnight to the link.
const GN_FROM = 22; // 10 pm
const GN_TO = 5;    // until 5 am
const GN_LINES = [
  "You did enough today. Really. 🤍",
  "Whatever didn't get done can wait till tomorrow.",
  "Close your eyes. I'll be right there in your dreams. 😌",
  "Phone down in five minutes. Okay, ten. But that's it. 😴",
  "Tomorrow's a new day. And I'll still be yours in it. 💗",
  "If your head gets loud tonight, just text me. I'm here. 🤍"
];
const GN_LATE = "It's {time}. Why are you still awake?? Go to sleep 😤💗"; // 1 am – 5 am
const GN_WA = "Goodnight 🌙 Sweet dreams 💗";

// ---------- 🔐 All yours ----------
// For when she feels insecure (thinks I still like my past / that I'll leave).
// Plays once by itself on the home page, then from Open When ("you feel insecure about us")
// and the mood check-in. Preview: add ?allyours to the link.
// ✏️ Only keep lines that are 100% true. She'll remember every word.
const AY_LINES = [
  "Simran…",
  "I know that sometimes a little voice in your head tells you I still think about my past.",
  "That one day I'll get bored. Or leave. Or go back.",
  "And it's okay that you feel that sometimes. You're not “too much” for it.",
  "But I want you to hear this from me. Clearly. No jokes.",
  "My past is just that. Past. It's over, and I don't want it back.",
  "I'm not comparing you to anyone. There's no one to compare you to.",
  "When I think about my future, I don't see anyone else. Just you.",
  "I chose you. And I'll keep choosing you. Every single day.",
  "I'm not going anywhere, Simran.",
  "I'm all yours. 🤍"
];
const AY_LOCK = "Hold the lock to close it 🔐";
const AY_DONE_TITLE = "All yours. Only yours. 🤍";
const AY_DONE_TEXT = "Whenever that voice comes back, open this again. Or just text me “remind me”, and I'll remind you. As many times as you need. I'll never get annoyed. Ever.";
const AY_WA = "Remind me 🥺🤍";

(function cute() {
  if (document.body.classList.contains("stage-mode")) return;
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const lsGet = (k) => { try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return null; } };
  const lsSet = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} };
  const esc = (t) => String(t).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const pick = (a) => a[Math.floor(Math.random() * a.length)];
  const today = () => { const d = new Date(); return `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`; };
  const gnPreview = /[?&]goodnight\b/.test(location.search);
  const isNight = () => { const h = new Date().getHours(); return gnPreview || h >= GN_FROM || h < GN_TO; };
  const after = (fn) => (typeof afterGate === "function" ? afterGate(fn) : fn());

  // =================== 🐰 bunny ===================
  // How she plays with it:
  //   tap            → it talks (or asks to be fed / named)
  //   rub it         → head pats: happy eyes, ears flat, blushing, little hearts
  //   press & hold   → pick it up and carry it anywhere, let go and it drops (wheee)
  // On its own it hops around the bottom of the screen, follows her finger with its eyes,
  // twitches its ears, wiggles its nose, yawns, sneezes, waves when she comes back.
  const pet = lsGet("pet") || { name: "", fed: "", days: 0 };
  const save = () => lsSet("pet", pet);
  // forget any old name once, so it asks again
  try {
    if (localStorage.getItem("petNameRound") !== String(PET_NAME_ROUND)) {
      pet.name = ""; save();
      localStorage.setItem("petNameRound", String(PET_NAME_ROUND));
    }
  } catch (e) {}
  const name = () => pet.name || PET_DEFAULT_NAME;
  const hungry = () => pet.fed !== today();
  let awakeUntil = 0;
  const sleeping = () => isNight() && Date.now() > awakeUntil;
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

  const wrap = document.createElement("div");
  wrap.id = "pet";
  wrap.innerHTML = `
    <div class="pet-bubble" role="dialog" aria-live="polite"></div>
    <span class="pet-shadow"></span>
    <button class="pet-body" aria-label="Your bunny">
      <span class="pet-acc"></span>
      <svg viewBox="0 0 100 100" aria-hidden="true">
        <g class="pet-ear l"><ellipse cx="37" cy="26" rx="9" ry="22" fill="#fff" stroke="#f3c6d6" stroke-width="2"/><ellipse cx="37" cy="28" rx="4.5" ry="15" fill="#ffc2d4"/></g>
        <g class="pet-ear r"><ellipse cx="63" cy="26" rx="9" ry="22" fill="#fff" stroke="#f3c6d6" stroke-width="2"/><ellipse cx="63" cy="28" rx="4.5" ry="15" fill="#ffc2d4"/></g>
        <ellipse cx="50" cy="68" rx="33" ry="27" fill="#fff" stroke="#f3c6d6" stroke-width="2"/>
        <ellipse cx="38" cy="93" rx="9" ry="5" fill="#fff" stroke="#f3c6d6" stroke-width="2"/>
        <ellipse cx="62" cy="93" rx="9" ry="5" fill="#fff" stroke="#f3c6d6" stroke-width="2"/>
        <g class="pet-cheeks"><ellipse cx="32" cy="72" rx="6" ry="3.6" fill="#ffb3c9"/><ellipse cx="68" cy="72" rx="6" ry="3.6" fill="#ffb3c9"/></g>
        <g class="pet-look"><g class="pet-eyes open"><ellipse cx="40" cy="63" rx="3.6" ry="4.4" fill="#4a2c3a"/><ellipse cx="60" cy="63" rx="3.6" ry="4.4" fill="#4a2c3a"/><circle cx="41.3" cy="61.4" r="1.3" fill="#fff"/><circle cx="61.3" cy="61.4" r="1.3" fill="#fff"/></g></g>
        <g class="pet-eyes happy" fill="none" stroke="#4a2c3a" stroke-width="2.6" stroke-linecap="round"><path d="M35.5 64q4.5-6 9 0"/><path d="M55.5 64q4.5-6 9 0"/></g>
        <g class="pet-eyes shut" fill="none" stroke="#4a2c3a" stroke-width="2.4" stroke-linecap="round"><path d="M35.5 62q4.5 4.5 9 0"/><path d="M55.5 62q4.5 4.5 9 0"/></g>
        <path class="pet-nose" d="M47.5 69.5h5l-2.5 2.6z" fill="#ff8fb0"/>
        <path class="pet-mouth" d="M45.5 74q2.2 2.6 4.5 0q2.3 2.6 4.5 0" fill="none" stroke="#4a2c3a" stroke-width="1.8" stroke-linecap="round"/>
        <ellipse class="pet-chomp" cx="50" cy="75.5" rx="3.2" ry="2.6" fill="#c9506f"/>
        <ellipse class="pet-paw l" cx="42" cy="85" rx="5.5" ry="4.5" fill="#fff" stroke="#f3c6d6" stroke-width="1.8"/>
        <ellipse class="pet-paw r" cx="58" cy="85" rx="5.5" ry="4.5" fill="#fff" stroke="#f3c6d6" stroke-width="1.8"/>
      </svg>
      <span class="pet-z">z<i>z</i><i>z</i></span>
      <span class="pet-want">🥕</span>
      <span class="pet-pop"></span>
    </button>`;
  document.body.appendChild(wrap);
  const body = wrap.querySelector(".pet-body"), bubble = wrap.querySelector(".pet-bubble");
  const acc = wrap.querySelector(".pet-acc"), look = wrap.querySelector(".pet-look"), popEl = wrap.querySelector(".pet-pop");

  // ----- where it sits (it remembers its spot) -----
  const BASE = parseFloat(getComputedStyle(wrap).bottom) || 70;
  const size = () => body.offsetWidth || 66;
  let x = 0;
  function setX(nx) {
    x = clamp(nx, 6, innerWidth - size() - 6);
    wrap.style.left = x + "px";
    wrap.classList.toggle("on-left", x + size() / 2 < innerWidth / 2);
  }
  // Home is the bottom-right corner. It wanders a little around it, and goes back home after you drop it somewhere.
  const home = () => innerWidth - size() - 12;
  try { localStorage.removeItem("petX"); } catch (e) {}
  setX(home());
  addEventListener("resize", () => { if (!carrying) setX(home()); });

  function renderLook() {
    const got = PET_LEVELS.filter(([d]) => pet.days >= d);
    acc.innerHTML = got.map(([, , e], i) => `<i class="a${i}">${e}</i>`).join("");
    wrap.classList.toggle("hungry", hungry() && !sleeping());
    wrap.classList.toggle("asleep", sleeping());
  }
  renderLook();

  // ----- talking -----
  let bubbleTimer;
  const talking = () => wrap.classList.contains("talking");
  const naming = () => talking() && !!bubble.querySelector(".pet-form");
  function say(html, ms = 6500) {
    clearTimeout(bubbleTimer);
    bubble.innerHTML = html;
    wrap.classList.add("talking");
    if (ms) bubbleTimer = setTimeout(hush, ms);
  }
  function hush() { clearTimeout(bubbleTimer); wrap.classList.remove("talking"); }
  function pop(txt) { popEl.textContent = txt; popEl.classList.remove("show"); void popEl.offsetWidth; popEl.classList.add("show"); }

  // ----- little moves -----
  const MOVES = ["happy", "eat", "hop", "wiggle", "twitch", "nose", "yawn", "sneeze", "wave", "whee", "land"];
  function act(cls, ms) {
    wrap.classList.remove(...MOVES);
    void wrap.offsetWidth;
    wrap.classList.add(cls);
    clearTimeout(act[cls]);
    act[cls] = setTimeout(() => wrap.classList.remove(cls), ms);
  }
  function hearts(n = 5, icons = ["💗", "💕", "🤍"]) {
    const r = body.getBoundingClientRect();
    for (let i = 0; i < n; i++) {
      const h = document.createElement("span");
      h.className = "pet-heart";
      h.textContent = pick(icons);
      h.style.left = r.left + r.width / 2 + (Math.random() * 50 - 25) + "px";
      h.style.top = r.top + 6 + "px";
      h.style.animationDelay = i * 0.12 + "s";
      document.body.appendChild(h);
      setTimeout(() => h.remove(), 1800 + i * 120);
    }
  }
  const footer = () => `<small class="pet-foot">${esc(name())} · fed ${pet.days} day${pet.days === 1 ? "" : "s"} 💗 · <button class="pet-rename" type="button" data-rename>rename</button></small>`;

  // ----- eyes follow her finger / mouse -----
  let lookHold = 0, lookFrame = 0, lookReset;
  function setLook(dx, dy) { look.style.transform = `translate(${dx.toFixed(2)}px, ${dy.toFixed(2)}px)`; }
  function lookAt(px, py) {
    const r = body.getBoundingClientRect();
    const cx = r.left + r.width / 2, cy = r.top + r.height * 0.63;
    setLook(clamp((px - cx) / 140, -1, 1) * 2.6, clamp((py - cy) / 140, -1, 1) * 2.1);
  }
  document.addEventListener("pointermove", (e) => {
    if (Date.now() < lookHold || sleeping() || lookFrame) return;
    lookFrame = requestAnimationFrame(() => { lookFrame = 0; lookAt(e.clientX, e.clientY); });
    clearTimeout(lookReset);
    lookReset = setTimeout(() => setLook(0, 0), 3500);
  }, { passive: true });
  function lookAround() {
    lookHold = Date.now() + 2600;
    const steps = [[-2.6, 0], [-2.6, -1], [2.6, -1], [2.6, 0.5], [0, 0]];
    steps.forEach(([a, b], i) => setTimeout(() => setLook(a, b), i * 480));
  }

  // ----- hopping around -----
  let busy = false, carrying = false;
  function wander(target) {
    if (busy || carrying || (sleeping() && target === undefined)) return;
    hush();
    const to = target !== undefined ? target : home() - Math.random() * Math.min(140, innerWidth * 0.3);
    const dist = clamp(to, 6, innerWidth - size() - 6) - x;
    if (Math.abs(dist) < 36) return act("hop", 600);
    busy = true;
    const dir = Math.sign(dist);
    wrap.style.setProperty("--lean", dir * 8 + "deg");
    setLook(dir * 2.6, 0);
    lookHold = Date.now() + 99999;
    wrap.classList.add("walking");
    const hops = Math.min(9, Math.ceil(Math.abs(dist) / 44)), step = dist / hops;
    let k = 0;
    (function hop() {
      if (k++ >= hops || carrying) {
        wrap.classList.remove("walking");
        wrap.style.setProperty("--lean", "0deg");
        wrap.style.transition = "";
        lookHold = 0; setLook(0, 0);
        busy = false;
        return;
      }
      wrap.style.transition = "left 0.42s cubic-bezier(.3, .6, .4, 1)";
      setX(x + step);
      body.classList.remove("hopping"); void body.offsetWidth; body.classList.add("hopping");
      setTimeout(hop, 440);
    })();
  }

  // ----- its own little life -----
  function idle() {
    setTimeout(idle, 5500 + Math.random() * 6500);
    if (calm || document.hidden || busy || carrying || talking() || wrap.classList.contains("petting")) return;
    if (document.querySelector("#game.open, #bday.open, #mnth.open, #gn.open, #story.open")) return;
    const r = Math.random();
    if (sleeping()) { if (r < 0.35) act("twitch", 600); return; }
    if (r < 0.26) return wander();
    if (r < 0.4) return act("wiggle", 900);
    if (r < 0.52) return act("twitch", 600);
    if (r < 0.63) return lookAround();
    if (r < 0.73) return act("nose", 1000);
    if (r < 0.82) return act("yawn", 1700);
    if (r < 0.9) return act("hop", 600);
    act("sneeze", 800); setTimeout(() => pop("achoo! ✨"), 380);
  }
  setTimeout(idle, 4000);

  // ----- tap -----
  let suppress = false;
  let draft = "";
  function askName() {
    say(`<p>Hi! 🐰 I'm your new bunny. Dhruv sent me to look after you.</p><p><b>What's my name?</b></p>
      <form class="pet-form"><input maxlength="18" placeholder="${PET_DEFAULT_NAME}" aria-label="Bunny's name" enterkeyhint="done" /><button class="btn" type="submit">That's me 💗</button></form>
      <button class="pet-later" type="button" data-later>later</button>`, 0);
    const f = bubble.querySelector("form"), inp = f.querySelector("input");
    inp.value = draft;
    inp.addEventListener("input", () => { draft = inp.value; });
    setTimeout(() => inp.focus(), 100);
    f.addEventListener("submit", (e) => {
      e.preventDefault();
      pet.name = (inp.value.trim() || PET_DEFAULT_NAME).slice(0, 18);
      draft = "";
      save();
      act("happy", 1800); hearts(7);
      const wa = typeof waLink === "function" && waLink(`I named our bunny ${pet.name} 🐰💗`);
      say(`<p><b>${esc(pet.name)}!</b> I love it. 🥹</p><p>Tip: rub my head for pats, or press and hold to carry me around. 🐾</p>${wa ? `<a class="btn" target="_blank" rel="noopener" href="${wa}">Tell Dhruv 💬</a>` : ""}`, 11000);
    });
  }

  function feed() {
    const r = body.getBoundingClientRect();
    const c = document.createElement("span");
    c.className = "pet-carrot";
    c.textContent = "🥕";
    const fromLeft = !wrap.classList.contains("on-left");
    c.style.left = (fromLeft ? r.left - 60 : r.right + 34) + "px";
    c.style.top = r.top - 30 + "px";
    c.style.setProperty("--tx", (fromLeft ? 62 : -58) + "px");
    c.style.setProperty("--ty", r.height * 0.55 + 30 + "px");
    document.body.appendChild(c);
    setTimeout(() => c.remove(), 800);
    const before = PET_LEVELS.filter(([d]) => pet.days >= d).length;
    pet.fed = today();
    pet.days += 1;
    save();
    setTimeout(() => {
      act("eat", 1300);
      if (navigator.vibrate) navigator.vibrate([15, 60, 15, 60, 15]);
    }, 600);
    setTimeout(() => {
      renderLook();
      act("happy", 1800); hearts(6);
      const lv = PET_LEVELS.filter(([d]) => pet.days >= d);
      if (lv.length > before) {
        const [, what, e] = lv[lv.length - 1];
        say(`<p><b>Level up! ${e}</b></p><p>${esc(name())} got a ${what}. Because you kept coming back. 🥹</p>${footer()}`, 8000);
        if (typeof heartRain === "function") heartRain(1600, [e, "✨", "💗"]);
      } else {
        const next = PET_LEVELS.find(([d]) => pet.days < d);
        say(`<p>${pick(PET_FED)}</p>${footer()}${next ? `<small class="pet-foot">${next[0] - pet.days} more day${next[0] - pet.days === 1 ? "" : "s"} till something cute ${next[2]}</small>` : ""}`);
      }
    }, 1900);
  }

  body.addEventListener("click", (e) => {
    e.stopPropagation();
    if (suppress) { suppress = false; return; }
    if (talking() && bubble.querySelector("form")) return;
    if (!pet.name) return askName();
    if (sleeping()) {
      // wake up for a few minutes, then everything works like in the day
      awakeUntil = Date.now() + 4 * 60 * 1000;
      renderLook();
      act("yawn", 1700);
      setTimeout(() => say(`<p>${pick(PET_WAKE)}</p>`, 3500), 900);
      clearTimeout(renderLook.t);
      renderLook.t = setTimeout(renderLook, 4 * 60 * 1000 + 200);
      return;
    }
    if (hungry()) {
      act("hop", 600);
      say(`<p>${PET_HUNGRY}</p><button class="btn" data-feed>Feed ${esc(name())} 🥕</button>${footer()}`, 9000);
      return;
    }
    act("happy", 1600); hearts();
    const h = new Date().getHours();
    const line = h >= 5 && h < 11 && Math.random() < 0.35 ? PET_MORNING : pick(PET_LINES);
    say(`<p>${line}</p>${footer()}`);
  });
  bubble.addEventListener("click", (e) => {
    e.stopPropagation();
    if (e.target.closest("[data-later]")) { hush(); return; }
    if (e.target.closest("[data-rename]")) { draft = pet.name; askName(); return; }
    if (e.target.closest("[data-feed]")) { hush(); feed(); }
  });
  document.addEventListener("click", (e) => { if (!wrap.contains(e.target) && !naming()) hush(); });

  // ----- head pats (rub it), and pick it up (press & hold) -----
  let down = null, pressTimer, rubDir = 0, flips = 0, rubEnd;
  function stroke(dx) {
    if (Math.abs(dx) < 2 || carrying || naming()) return;
    const d = Math.sign(dx);
    if (d !== rubDir) {
      rubDir = d; flips++;
      if (flips % 3 === 0) hearts(1);
      if (navigator.vibrate && flips % 2 === 0) navigator.vibrate(4);
    }
    if (!wrap.classList.contains("petting")) { hush(); wrap.classList.add("petting"); }
    wrap.style.setProperty("--lean", d * 7 + "deg");
    clearTimeout(rubEnd);
    rubEnd = setTimeout(endRub, 650);
  }
  function endRub() {
    wrap.classList.remove("petting");
    wrap.style.setProperty("--lean", "0deg");
    if (flips >= 6) { hearts(4); say(`<p>${pick(PET_PATS)}</p>`, 3500); }
    flips = 0; rubDir = 0;
  }
  function pickUp(e) {
    carrying = true; busy = true; hush();
    clearTimeout(rubEnd); wrap.classList.remove("petting", ...MOVES);
    wrap.classList.add("carried");
    wrap.style.transition = "none";
    if (navigator.vibrate) navigator.vibrate(25);
    carry(e);
    pop(pick(PET_CARRY));
  }
  let lastCX = null;
  function carry(e) {
    setX(e.clientX - size() / 2);
    wrap.style.bottom = clamp(innerHeight - e.clientY - size() * 0.35, BASE, innerHeight - size() - 8) + "px";
    if (lastCX !== null) wrap.style.setProperty("--lean", clamp((e.clientX - lastCX) * 2, -22, 22) + "deg");
    lastCX = e.clientX;
  }
  function drop() {
    carrying = false; lastCX = null;
    wrap.classList.remove("carried");
    wrap.style.setProperty("--lean", "0deg");
    const h = parseFloat(wrap.style.bottom) - BASE;
    const t = Math.round(clamp(180 + h * 0.9, 180, 520));
    wrap.style.transition = `bottom ${t}ms cubic-bezier(.55, 0, 1, .45)`;
    wrap.style.bottom = BASE + "px";
    setTimeout(() => {
      wrap.style.transition = "";
      wrap.style.bottom = "";
      act("land", 520);
      if (h > 40) { setTimeout(() => say(`<p>${pick(PET_DROP)}</p>`, 2600), 200); if (navigator.vibrate) navigator.vibrate(18); }
      busy = false;
      clearTimeout(drop.home);
      drop.home = setTimeout(() => { if (!carrying && !talking() && Math.abs(x - home()) > 30) wander(home()); }, 3800);
    }, t);
  }
  body.addEventListener("pointerdown", (e) => {
    if (e.button > 0) return;
    down = { lx: e.clientX, ly: e.clientY, moved: 0 };
    body.classList.add("press");
    try { body.setPointerCapture(e.pointerId); } catch (err) {}
    clearTimeout(pressTimer);
    pressTimer = setTimeout(() => { if (down && down.moved < 12 && !carrying && !naming()) pickUp(e); }, 520);
  });
  body.addEventListener("pointermove", (e) => {
    if (carrying) return carry(e);
    if (down) {
      const dx = e.clientX - down.lx;
      down.moved += Math.abs(dx) + Math.abs(e.clientY - down.ly);
      down.lx = e.clientX; down.ly = e.clientY;
      if (down.moved > 12) { clearTimeout(pressTimer); body.classList.remove("press"); stroke(dx); }
    }
  });
  const up = () => {
    clearTimeout(pressTimer);
    body.classList.remove("press");
    if (carrying) { drop(); suppress = true; }
    else if (down && down.moved > 24) suppress = true; // that was a rub, not a tap
    down = null;
  };
  body.addEventListener("pointerup", up);
  body.addEventListener("pointercancel", up);
  body.addEventListener("contextmenu", (e) => e.preventDefault());

  // ----- reacts to the page -----
  let lastY = scrollY, lastWhee = 0;
  addEventListener("scroll", () => {
    const dy = Math.abs(scrollY - lastY);
    lastY = scrollY;
    if (dy > 80 && Date.now() - lastWhee > 5000 && !busy && !carrying && !sleeping()) { lastWhee = Date.now(); act("whee", 900); }
  }, { passive: true });
  let hiddenAt = 0;
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) { hiddenAt = Date.now(); return; }
    if (hiddenAt && Date.now() - hiddenAt > 60000 && !sleeping() && pet.name) {
      setTimeout(() => { act("wave", 1500); say(`<p>You're back! 🥹 I missed you.</p>`, 3500); }, 600);
    }
  });

  // a hello the first time she opens the site in a visit
  after(() => {
    setTimeout(() => {
      let hi = false;
      try { hi = !!sessionStorage.getItem("petHi"); sessionStorage.setItem("petHi", "1"); } catch (e) {}
      if (hi || sleeping()) return;
      if (!pet.name) { act("hop", 600); say(`<p>Psst… down here! 🐰</p><p>Tap me.</p>`, 6000); }
      else { act("wave", 1500); say(`<p>Hi Simran! 👋 It's me, ${esc(name())}.</p>`, 3500); }
    }, 6500);
  });

  // =================== 🔐 all yours ===================
  function openAllYours() {
    let ov = document.getElementById("ay");
    if (!ov) {
      const floats = Array.from({ length: 16 }, () =>
        `<i style="left:${(Math.random() * 96).toFixed(1)}%;font-size:${(12 + Math.random() * 14).toFixed(0)}px;animation-duration:${(8 + Math.random() * 6).toFixed(1)}s;animation-delay:-${(Math.random() * 10).toFixed(1)}s">${pick(["🤍", "💗", "✨"])}</i>`).join("");
      const wa = typeof waLink === "function" && waLink(AY_WA);
      ov = document.createElement("div");
      ov.id = "ay";
      ov.innerHTML = `
        <div class="ay-floats">${floats}</div>
        <button class="close-x ay-x" aria-label="Close">×</button>
        <div class="ay-scene ay-lines"><p class="ay-line"></p><small class="ay-tap">tap to continue</small></div>
        <div class="ay-scene ay-lock">
          <p class="ay-ask">So here's my promise. Lock it with me?</p>
          <button class="ay-padlock" aria-label="Hold to lock">
            <span class="ay-ring"></span>
            <span class="ay-shackle"></span>
            <span class="ay-body"><b>S</b><i>💗</i><b>D</b></span>
          </button>
          <p class="ay-hint"></p>
          <span class="ay-key">🔑</span>
        </div>
        <div class="ay-scene ay-done">
          <div class="ay-locked">🔒</div>
          <h2></h2>
          <p class="ay-text"></p>
          <p class="ay-small">Locked forever. Key's gone. You're stuck with me now. 😌</p>
          <div class="game-btns">${wa ? `<a class="btn" target="_blank" rel="noopener" href="${wa}">Remind me 🤍</a>` : ""}<button class="btn ghost" id="ayClose">Close</button></div>
        </div>`;
      ov.querySelector(".ay-hint").textContent = AY_LOCK;
      ov.querySelector(".ay-done h2").textContent = AY_DONE_TITLE;
      ov.querySelector(".ay-text").textContent = AY_DONE_TEXT;
      document.body.appendChild(ov);
      const close = () => { clearTimeout(ov._t); clearInterval(ov._hold); ov.classList.remove("open"); document.documentElement.style.overflow = ""; };
      ov.querySelector(".ay-x").addEventListener("click", close);
      ov.querySelector("#ayClose").addEventListener("click", close);
      // lines: one at a time, tap to go faster
      const lineEl = ov.querySelector(".ay-line");
      ov._next = () => {
        clearTimeout(ov._t);
        if (ov._i >= AY_LINES.length) return scene("lock");
        const t = AY_LINES[ov._i++];
        lineEl.classList.remove("show", "big");
        setTimeout(() => {
          lineEl.textContent = t;
          lineEl.classList.toggle("big", ov._i === 1 || ov._i === AY_LINES.length);
          lineEl.classList.add("show");
        }, 350);
        ov._t = setTimeout(ov._next, 2400 + t.length * 45);
      };
      ov.querySelector(".ay-lines").addEventListener("click", () => ov._next());
      const scene = (n) => { ov.dataset.scene = n; };
      // the lock: hold to close it
      const lock = ov.querySelector(".ay-padlock");
      let p = 0, holding = false;
      const setP = () => lock.style.setProperty("--p", p);
      const start = (e) => {
        e.preventDefault();
        if (ov.dataset.scene !== "lock" || lock.classList.contains("shut")) return;
        holding = true;
        lock.classList.add("held");
        clearInterval(ov._hold);
        let last = performance.now(), beat = 0;
        ov._hold = setInterval(() => {
          const now = performance.now(), dt = Math.min(0.06, (now - last) / 1000);
          last = now;
          p = Math.max(0, Math.min(1, p + (holding ? dt / 1.8 : -dt / 0.8)));
          setP();
          if (holding && p > beat + 0.25) { beat += 0.25; if (navigator.vibrate) navigator.vibrate(12); }
          if (p >= 1) { clearInterval(ov._hold); shut(); }
          if (!holding && p <= 0) clearInterval(ov._hold);
        }, 30);
      };
      const stop = () => { holding = false; lock.classList.remove("held"); };
      lock.addEventListener("pointerdown", start);
      ["pointerup", "pointerleave", "pointercancel"].forEach((ev) => lock.addEventListener(ev, stop));
      lock.addEventListener("contextmenu", (e) => e.preventDefault());
      function shut() {
        holding = false;
        lock.classList.add("shut");
        if (navigator.vibrate) navigator.vibrate([40, 80, 60]);
        ov.querySelector(".ay-hint").textContent = "click. 🤍";
        setTimeout(() => ov.querySelector(".ay-key").classList.add("fly"), 500);
        if (typeof heartRain === "function") setTimeout(() => heartRain(2600, ["🤍", "💗", "✨", "🔒"]), 400);
        setTimeout(() => scene("done"), 2300);
      }
      ov._reset = () => { p = 0; setP(); lock.classList.remove("shut", "held"); ov.querySelector(".ay-key").classList.remove("fly"); ov.querySelector(".ay-hint").textContent = AY_LOCK; };
      ov._scene = scene;
    }
    hush();
    ov._reset();
    ov._i = 0;
    ov._scene("lines");
    ov.classList.add("open");
    document.documentElement.style.overflow = "hidden";
    setTimeout(ov._next, 500);
  }
  window.openAllYours = openAllYours;

  // plays once by itself on the home page (after the opening animation, not over another surprise)
  if (document.querySelector(".hero")) {
    const force = /[?&]allyours\b/.test(location.search);
    let seen = false;
    try { seen = !force && localStorage.getItem("allYoursSeen") === "1"; } catch (e) {}
    if (!seen) after(() => setTimeout(() => {
      if (document.querySelector("#mnth.open, #bday.open, #askgf.open, #gn.open")) return;
      try { localStorage.setItem("allYoursSeen", "1"); } catch (e) {}
      openAllYours();
    }, force ? 300 : 1500));
  }

  // =================== 🌙 goodnight ===================
  function openGoodnight(fromPet) {
    let ov = document.getElementById("gn");
    if (!ov) {
      const stars = Array.from({ length: 46 }, () =>
        `<i style="left:${(Math.random() * 100).toFixed(1)}%;top:${(Math.random() * 70).toFixed(1)}%;animation-delay:-${(Math.random() * 3).toFixed(2)}s;transform:scale(${(0.5 + Math.random()).toFixed(2)})"></i>`).join("");
      ov = document.createElement("div");
      ov.id = "gn";
      ov.innerHTML = `
        <div class="gn-stars">${stars}</div>
        <div class="gn-cloud c1"></div><div class="gn-cloud c2"></div>
        <button class="close-x gn-x" aria-label="Close">×</button>
        <div class="gn-stage">
          <div class="gn-moon"><i class="eye l"></i><i class="eye r"></i><i class="cheek l"></i><i class="cheek r"></i><i class="smile"></i><span class="gn-z">z<i>z</i><i>z</i></span></div>
          <h2>Goodnight, Simran 🌙</h2>
          <p class="gn-line"></p>
          <div class="game-btns">
            <a class="btn" id="gnSay" target="_blank" rel="noopener">Say goodnight 💬</a>
            <button class="btn ghost" id="gnTuck">Tuck me in 🧸</button>
          </div>
          <button class="gn-later" id="gnLater">not sleeping yet 🙈</button>
        </div>
        <div class="gn-blanket"><p>Sweet dreams, my girl 💤</p><small>see you tomorrow 🤍</small></div>`;
      document.body.appendChild(ov);
      const close = () => { ov.classList.remove("open", "tucked"); document.documentElement.style.overflow = ""; };
      ov.querySelector(".gn-x").addEventListener("click", close);
      ov.querySelector("#gnLater").addEventListener("click", close);
      ov.querySelector("#gnTuck").addEventListener("click", () => {
        ov.classList.add("tucked");
        if (navigator.vibrate) navigator.vibrate(40);
        setTimeout(() => ov.classList.add("bye"), 4200);
        setTimeout(() => { ov.classList.remove("bye"); close(); }, 5200);
      });
      ov._close = close;
    }
    const h = new Date().getHours();
    const time = new Date().toLocaleTimeString([], { hour: "numeric", minute: "2-digit" });
    ov.querySelector(".gn-line").textContent = h >= 1 && h < GN_TO ? GN_LATE.replace("{time}", time) : pick(GN_LINES);
    const url = typeof waLink === "function" && waLink(GN_WA);
    const say = ov.querySelector("#gnSay");
    if (url) { say.href = url; say.style.display = ""; } else say.style.display = "none";
    ov.classList.remove("tucked", "bye");
    ov.classList.add("open");
    document.documentElement.style.overflow = "hidden";
    if (fromPet) hush();
  }
  window.openGoodnight = openGoodnight;

  // first page of the visit at night → goodnight screen (after the opening animation; not over another surprise)
  if (isNight()) {
    let seen = false;
    try { seen = !gnPreview && sessionStorage.getItem("gnSeen"); if (!seen) sessionStorage.setItem("gnSeen", "1"); } catch (e) {}
    if (!seen) after(() => setTimeout(() => {
      if (document.querySelector("#mnth.open, #bday.open, #askgf.open, #game.open, #constellation.open, #ay.open")) return;
      openGoodnight();
    }, gnPreview ? 400 : 2200));
  }
})();
