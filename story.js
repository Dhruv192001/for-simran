// ===== 📖 Our storybook (Memories) =====
// A tiny picture book of our story. Tap the right side (or swipe) to turn the page.
// ✏️ Add a new page by copying one block below. Each picture is a few emojis:
//    [emoji, x% from left, y% from top, size in px, animation]
//    animations: bob, beat, float, drive, spin, twinkle, drip, sway (or "" for none)
const STORY = [
  {
    cover: true,
    title: "Simran & Dhruv",
    text: "a little love story 📖",
    bg: "linear-gradient(160deg, #ffd6e4, #f3dcff)",
    pic: [["💗", 50, 46, 96, "beat"], ["✨", 22, 22, 30, "twinkle"], ["✨", 80, 28, 24, "twinkle"], ["🌸", 18, 76, 32, "float"], ["🌸", 84, 72, 28, "float"]]
  },
  {
    text: "Once upon a time, there was a girl who carried everyone else's tears… and still showed up smiling.",
    bg: "linear-gradient(180deg, #dfe9ff, #fde6f0)",
    pic: [["👧", 50, 58, 92, "bob"], ["🌧️", 24, 20, 46, "float"], ["🌈", 76, 22, 50, "sway"], ["💧", 24, 40, 18, "drip"], ["💧", 32, 44, 14, "drip"]]
  },
  {
    text: "And there was a boy who couldn't stop thinking about her. (He still can't.)",
    bg: "linear-gradient(180deg, #e8f3ff, #ffeef5)",
    pic: [["👦", 40, 62, 90, "bob"], ["💭", 70, 28, 78, ""], ["👧", 72, 25, 34, "beat"], ["💗", 84, 46, 20, "twinkle"]]
  },
  {
    text: "12 November. He gave her a ride home. A normal day, a normal road… or so he thought.",
    bg: "linear-gradient(180deg, #ffd9b8, #ffc2d4 60%, #e2cfff)",
    pic: [["🌇", 50, 30, 74, ""], ["🏍️", 50, 70, 80, "drive"], ["💨", 22, 74, 30, "drive"]]
  },
  {
    text: "19 November. She held on tight. Tighter than usual. And he could feel her heartbeat against his back. 💓",
    bg: "linear-gradient(180deg, #ffe0ea, #ffd0dd)",
    pic: [["🏍️", 50, 66, 84, "bob"], ["💓", 50, 30, 64, "beat"], ["✨", 26, 24, 22, "twinkle"], ["✨", 76, 40, 18, "twinkle"]]
  },
  {
    text: "Then they got off the bike and hugged. A small one. Just a few seconds. The one he still can't stop thinking about.",
    bg: "linear-gradient(180deg, #fff1d6, #ffd8e6)",
    pic: [["🫂", 50, 55, 100, "beat"], ["💗", 26, 26, 26, "float"], ["💗", 76, 22, 22, "float"]]
  },
  {
    text: "24 November. A friend's room. A meeting he was supposed to prepare for. Instead… he kissed her. And she kissed him back. 💋",
    bg: "linear-gradient(180deg, #ffe4ef, #ffc9dc)",
    pic: [["💋", 50, 44, 96, "beat"], ["💻", 22, 76, 40, ""], ["🙈", 80, 74, 38, "bob"], ["✨", 74, 20, 22, "twinkle"]]
  },
  {
    text: "During the meeting she held his hand the whole time. Nobody on that call had any idea. 🤫",
    bg: "linear-gradient(180deg, #e9e4ff, #ffe1ec)",
    pic: [["💻", 50, 34, 76, ""], ["🤝", 50, 72, 66, "bob"], ["🤫", 82, 24, 34, "sway"]]
  },
  {
    text: "And on that same day, she said yes. Just like that, she was his girlfriend. 🥹",
    bg: "linear-gradient(180deg, #ffd6e6, #f6d9ff)",
    pic: [["💌", 50, 52, 92, "bob"], ["🎉", 20, 24, 36, "spin"], ["🎉", 82, 26, 32, "spin"], ["💗", 50, 18, 30, "beat"]]
  },
  {
    text: "30 November. She turned 27. Her first birthday as his girlfriend. 🎂",
    bg: "linear-gradient(180deg, #fff0c9, #ffd6e4)",
    pic: [["🎂", 50, 58, 92, "bob"], ["🎈", 18, 28, 44, "float"], ["🎈", 84, 24, 40, "float"], ["✨", 50, 20, 26, "twinkle"]]
  },
  {
    text: "2 December. She was scared to sit in his car. By the end of the drive, she was kissing his hand. Neither of them wanted it to end.",
    bg: "linear-gradient(180deg, #1f1a45, #3b2a66 55%, #5c3b7a)",
    dark: true,
    pic: [["🌙", 78, 20, 44, "sway"], ["🚗", 48, 70, 84, "drive"], ["💋", 66, 46, 30, "beat"], ["✨", 22, 24, 20, "twinkle"]]
  },
  {
    end: true,
    text: "And the story? It's still being written. ✍️",
    sub: "To be continued… 💗",
    bg: "linear-gradient(160deg, #ffd6e4, #f3dcff)",
    pic: [["📖", 50, 50, 90, "bob"], ["✍️", 74, 30, 40, "sway"], ["💗", 26, 26, 30, "beat"]]
  }
];
const STORY_SIGN = "written by Dhruv, for Simran 🤍";

(function storybook() {
  const card = document.getElementById("storyCard");
  if (!card) return;
  let ov, page, i = 0, busy = false;

  // pictures scale with the book (bigger on wider screens)
  const scale = () => Math.min(1.3, Math.max(0.85, Math.min(innerWidth - 32, 420) / 330));
  const picHtml = (pic) => pic.map(([e, x, y, s, a]) =>
    `<span class="sb-e ${a ? "a-" + a : ""}" style="left:${x}%;top:${y}%;font-size:${Math.round(s * scale())}px;animation-delay:-${(Math.random() * 2).toFixed(2)}s">${e}</span>`).join("");

  function render() {
    const p = STORY[i];
    page.className = "sb-page" + (p.cover ? " cover" : "") + (p.dark ? " dark" : "") + (p.end ? " end" : "");
    page.style.setProperty("--sb-bg", p.bg || "#fff");
    const wa = p.end && typeof waLink === "function" && waLink("I read our storybook 🥹📖💗");
    page.innerHTML = `
      <div class="sb-pic">${picHtml(p.pic || [])}</div>
      <div class="sb-words">
        ${p.cover ? `<h3>${p.title}</h3><p class="sb-sub">${p.text}</p><p class="sb-hint">tap to open →</p>` : `<p>${p.text}</p>`}
        ${p.end ? `<p class="sb-sub">${p.sub || ""}</p><p class="sb-sign">${STORY_SIGN}</p>
          <div class="game-btns"><button class="btn ghost" data-again>Read again ↺</button>${wa ? `<a class="btn" target="_blank" rel="noopener" href="${wa}">Tell him 💬</a>` : ""}</div>` : ""}
      </div>
      ${p.cover ? "" : `<span class="sb-num">${i} / ${STORY.length - 1}</span>`}`;
    ov.querySelector(".sb-prev").disabled = i === 0;
    ov.querySelector(".sb-next").disabled = i === STORY.length - 1;
  }

  function go(d) {
    const n = i + d;
    if (busy || n < 0 || n >= STORY.length) return;
    busy = true;
    page.classList.add(d > 0 ? "out-next" : "out-prev");
    if (navigator.vibrate) navigator.vibrate(8);
    setTimeout(() => {
      i = n;
      render();
      page.classList.add(d > 0 ? "in-next" : "in-prev");
      setTimeout(() => { page.classList.remove("in-next", "in-prev"); busy = false; }, 380);
      if (STORY[i].end && typeof heartRain === "function") heartRain(2200, ["💗", "📖", "✨", "🌸"]);
    }, 300);
  }

  function build() {
    ov = document.createElement("div");
    ov.id = "story";
    ov.innerHTML = `
      <button class="close-x sb-x" aria-label="Close">×</button>
      <div class="sb-book"><div class="sb-page"></div></div>
      <div class="sb-nav"><button class="sb-prev" aria-label="Previous page">‹</button><button class="sb-next" aria-label="Next page">›</button></div>`;
    document.body.appendChild(ov);
    page = ov.querySelector(".sb-page");
    const close = () => { ov.classList.remove("open"); document.documentElement.style.overflow = ""; };
    ov.querySelector(".sb-x").addEventListener("click", close);
    ov.querySelector(".sb-prev").addEventListener("click", () => go(-1));
    ov.querySelector(".sb-next").addEventListener("click", () => go(1));
    ov.addEventListener("click", (e) => { if (e.target === ov) close(); });
    page.addEventListener("click", (e) => {
      if (e.target.closest("[data-again]")) { i = 0; render(); return; }
      if (e.target.closest("a, button")) return;
      const r = page.getBoundingClientRect();
      go(e.clientX < r.left + r.width * 0.3 ? -1 : 1);
    });
    let sx = null;
    page.addEventListener("touchstart", (e) => { sx = e.touches[0].clientX; }, { passive: true });
    page.addEventListener("touchend", (e) => {
      if (sx === null) return;
      const dx = e.changedTouches[0].clientX - sx;
      sx = null;
      if (Math.abs(dx) > 45) { e.preventDefault(); go(dx < 0 ? 1 : -1); }
    });
    document.addEventListener("keydown", (e) => {
      if (!ov.classList.contains("open")) return;
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
      if (e.key === "Escape") close();
    });
  }

  card.addEventListener("click", () => {
    if (!ov) build();
    i = 0;
    render();
    ov.classList.add("open");
    document.documentElement.style.overflow = "hidden";
  });
})();
