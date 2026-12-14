(() => {
  "use strict";

  const ICONS = {
    youtube: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31 31 0 0 0 0 12a31 31 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31 31 0 0 0 24 12a31 31 0 0 0-.5-5.8zM9.6 15.6V8.4l6.2 3.6-6.2 3.6z"/></svg>',
    instagram: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.2c3.2 0 3.6 0 4.8.1 3.2.1 4.8 1.7 4.9 4.9.1 1.3.1 1.6.1 4.8s0 3.6-.1 4.8c-.1 3.2-1.7 4.8-4.9 4.9-1.3.1-1.6.1-4.8.1s-3.6 0-4.8-.1c-3.3-.1-4.8-1.7-4.9-4.9C2.2 15.6 2.2 15.2 2.2 12s0-3.6.1-4.8C2.4 3.9 3.9 2.4 7.2 2.3 8.4 2.2 8.8 2.2 12 2.2zM12 0C8.7 0 8.3 0 7.1.1 2.7.3.3 2.7.1 7.1 0 8.3 0 8.7 0 12s0 3.7.1 4.9c.2 4.4 2.6 6.8 7 7 1.2.1 1.6.1 4.9.1s3.7 0 4.9-.1c4.4-.2 6.8-2.6 7-7 .1-1.2.1-1.6.1-4.9s0-3.7-.1-4.9c-.2-4.4-2.6-6.8-7-7C15.7 0 15.3 0 12 0zm0 5.8a6.2 6.2 0 1 0 0 12.4 6.2 6.2 0 0 0 0-12.4zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.4-11.8a1.4 1.4 0 1 0 0 2.9 1.4 1.4 0 0 0 0-2.9z"/></svg>',
    facebook: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M24 12a12 12 0 1 0-13.9 11.9v-8.4h-3V12h3V9.4c0-3 1.8-4.7 4.5-4.7 1.3 0 2.7.2 2.7.2v3h-1.5c-1.5 0-2 .9-2 1.9V12h3.4l-.5 3.5h-2.9v8.4A12 12 0 0 0 24 12z"/></svg>',
    whatsapp: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M17.5 14.4c-.3-.1-1.8-.9-2-1-.3-.1-.5-.1-.7.1-.2.3-.8 1-.9 1.2-.2.2-.3.2-.6.1-.3-.1-1.3-.5-2.4-1.5-.9-.8-1.5-1.8-1.7-2.1-.2-.3 0-.5.1-.6l.4-.5.3-.5c.1-.2 0-.4 0-.5l-.9-2.2c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.5s1.1 2.9 1.2 3.1c.1.2 2.1 3.2 5.1 4.5 2.5 1 3 .8 3.6.7.6-.1 1.8-.7 2-1.5.3-.7.3-1.3.2-1.5-.1-.1-.3-.2-.6-.3zM12 21.8c-1.8 0-3.5-.5-5-1.4l-.4-.2-3.7 1 1-3.6-.2-.4a9.8 9.8 0 1 1 8.3 4.6zM20.5 3.5A11.8 11.8 0 0 0 1.9 17.7L.2 24l6.4-1.7A11.8 11.8 0 0 0 24 12c0-3.2-1.2-6.2-3.5-8.5z"/></svg>',
    link: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M10.6 13.4a1 1 0 0 1 0-1.4l3.5-3.5a1 1 0 1 1 1.4 1.4L12 13.4a1 1 0 0 1-1.4 0zm-2.1 6.4a4.5 4.5 0 0 1-3.2-7.7l2.1-2.1a1 1 0 1 1 1.4 1.4l-2.1 2.1a2.5 2.5 0 0 0 3.5 3.5l2.1-2.1a1 1 0 1 1 1.4 1.4l-2.1 2.1a4.5 4.5 0 0 1-3.1 1.4zm8-6a1 1 0 0 1-.7-1.7l2.1-2.1a2.5 2.5 0 0 0-3.5-3.5l-2.1 2.1a1 1 0 1 1-1.4-1.4l2.1-2.1a4.5 4.5 0 0 1 6.4 6.4l-2.1 2.1a1 1 0 0 1-.8.2z"/></svg>',
    share: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M18 16c-.8 0-1.5.3-2 .8l-7.1-4.1a3 3 0 0 0 0-1.4L16 7.2A3 3 0 1 0 15 5c0 .2 0 .5.1.7L8 9.8a3 3 0 1 0 0 4.4l7.1 4.1-.1.7a3 3 0 1 0 3-3z"/></svg>'
  };

  const CHANNEL_META = {
    youtube: { label: "YouTube", cls: "yt", cta: "Subscribe" },
    instagram: { label: "Instagram", cls: "ig", cta: "Follow" },
    facebook: { label: "Facebook", cls: "fb", cta: "Like our page" },
    whatsapp: { label: "WhatsApp", cls: "wa", cta: "Join the channel" }
  };

  const $ = (sel) => document.querySelector(sel);
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const fmtTime = (s) => `${Math.floor(s / 60)}:${String(Math.round(s % 60)).padStart(2, "0")}`;

  let data;
  let visible = [];
  let current = -1;

  const player = $("#player");
  const video = $("#playerVideo");

  function videoUrl(v) {
    return `${location.origin}${location.pathname}#v=${encodeURIComponent(v.id)}`;
  }

  function toast(msg) {
    const t = $("#toast");
    t.textContent = msg;
    t.classList.add("show");
    clearTimeout(toast.timer);
    toast.timer = setTimeout(() => t.classList.remove("show"), 2200);
  }

  function renderChannels() {
    const ch = data.site.channels || {};
    $("#topChannels").innerHTML = Object.keys(CHANNEL_META)
      .filter((k) => ch[k])
      .map((k) => `<a href="${esc(ch[k])}" target="_blank" rel="noopener" aria-label="${CHANNEL_META[k].label}">${ICONS[k]}</a>`)
      .join("");

    $("#followGrid").innerHTML = Object.entries(CHANNEL_META)
      .map(([k, m]) => {
        const url = ch[k];
        return url
          ? `<a class="follow-card ${m.cls}" href="${esc(url)}" target="_blank" rel="noopener">${ICONS[k]}${m.label}<small>${m.cta}</small></a>`
          : `<div class="follow-card ${m.cls} soon">${ICONS[k]}${m.label}<small>Coming soon</small></div>`;
      })
      .join("");
  }

  function renderChips() {
    const chips = [{ id: "all", label: "All stories", emoji: "⭐" }, ...data.categories];
    const box = $("#chips");
    box.innerHTML = chips
      .map((c, i) => `<button class="chip" role="tab" data-cat="${esc(c.id)}" aria-selected="${i === 0}">${c.emoji} ${esc(c.label)}</button>`)
      .join("");
    box.addEventListener("click", (e) => {
      const btn = e.target.closest(".chip");
      if (!btn) return;
      box.querySelectorAll(".chip").forEach((b) => b.setAttribute("aria-selected", b === btn));
      renderGrid(btn.dataset.cat);
    });
  }

  function renderGrid(cat = "all") {
    visible = data.videos.filter((v) => cat === "all" || v.categories.includes(cat));
    $("#grid").innerHTML = visible
      .map(
        (v, i) => `
        <button class="card" data-id="${esc(v.id)}" style="animation-delay:${i * 60}ms" aria-label="Play ${esc(v.title)}">
          <div class="thumb">
            <img src="${esc(v.poster)}" alt="" loading="lazy" width="480" height="854">
            <span class="lang">${esc(v.language)}</span>
            <span class="badge">${fmtTime(v.duration)}</span>
            <span class="play"></span>
          </div>
          <div class="card-body">
            <p class="card-sub">${esc(v.subtitle)}</p>
            <h3 class="card-title">${esc(v.title)}</h3>
          </div>
        </button>`
      )
      .join("");
  }

  function renderSeries() {
    const byId = Object.fromEntries(data.videos.map((v) => [v.id, v]));
    $("#series").innerHTML =
      `<h2 class="section-title"><span class="emoji">📚</span> Story series</h2>` +
      data.series
        .map(
          (s) => `
        <article class="series">
          <h3>${esc(s.title)}</h3>
          <p>${esc(s.description)}</p>
          <div class="episodes">
            ${s.videos
              .map((id, i) => byId[id])
              .filter(Boolean)
              .map(
                (v, i) => `
              <button class="episode" data-id="${esc(v.id)}" data-series="${esc(s.id)}">
                <img src="${esc(v.poster)}" alt="" loading="lazy">
                <span><span class="ep-num">Part ${i + 1}</span><span class="ep-title">${esc(v.title)}</span></span>
              </button>`
              )
              .join("")}
          </div>
        </article>`
        )
        .join("");
  }

  function renderShare(v) {
    const url = videoUrl(v);
    const text = `${v.title} — ${data.site.name}`;
    const wa = `https://wa.me/?text=${encodeURIComponent(`${text} ${url}`)}`;
    const fb = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`;
    let html =
      `<a class="wa" href="${wa}" target="_blank" rel="noopener">${ICONS.whatsapp} WhatsApp</a>` +
      `<a class="fb" href="${fb}" target="_blank" rel="noopener">${ICONS.facebook} Facebook</a>` +
      `<button class="copy" type="button">${ICONS.link} Copy link</button>`;
    if (navigator.share) html += `<button class="more" type="button">${ICONS.share} More…</button>`;
    const box = $("#share");
    box.innerHTML = html;
    box.querySelector(".copy").onclick = async () => {
      try {
        await navigator.clipboard.writeText(url);
        toast("Link copied! 🎉");
      } catch {
        prompt("Copy this link:", url);
      }
    };
    const more = box.querySelector(".more");
    if (more) more.onclick = () => navigator.share({ title: text, url }).catch(() => {});
  }

  function openVideo(id, list = visible) {
    const idx = list.findIndex((v) => v.id === id);
    const v = idx >= 0 ? list[idx] : data.videos.find((x) => x.id === id);
    if (!v) return;
    visible = idx >= 0 ? list : data.videos;
    current = visible.indexOf(v);

    video.poster = v.poster;
    video.src = v.file;
    $("#playerTitle").textContent = v.title;
    $("#playerSub").textContent = v.subtitle;
    $("#playerLang").textContent = `🗣️ ${v.language} · ⏱ ${fmtTime(v.duration)}`;
    $("#prevBtn").disabled = current <= 0;
    $("#nextBtn").disabled = current >= visible.length - 1;
    renderShare(v);

    if (!player.open) player.showModal();
    history.replaceState(null, "", `#v=${encodeURIComponent(v.id)}`);
    video.play().catch(() => {});
  }

  function closePlayer() {
    video.pause();
    video.removeAttribute("src");
    video.load();
    if (player.open) player.close();
    history.replaceState(null, "", location.pathname);
  }

  function bind() {
    $("#grid").addEventListener("click", (e) => {
      const card = e.target.closest(".card");
      if (card) openVideo(card.dataset.id);
    });
    $("#series").addEventListener("click", (e) => {
      const ep = e.target.closest(".episode");
      if (!ep) return;
      const s = data.series.find((x) => x.id === ep.dataset.series);
      const list = s.videos.map((id) => data.videos.find((v) => v.id === id)).filter(Boolean);
      openVideo(ep.dataset.id, list);
    });

    // Gentle hover preview on desktop
    $("#grid").addEventListener("mouseover", (e) => {
      const card = e.target.closest(".card");
      if (!card || card.querySelector("video") || !matchMedia("(hover: hover)").matches) return;
      const v = data.videos.find((x) => x.id === card.dataset.id);
      const pv = document.createElement("video");
      Object.assign(pv, { src: v.file, muted: true, loop: true, playsInline: true, preload: "auto" });
      pv.addEventListener("playing", () => pv.classList.add("ready"));
      card.querySelector(".thumb").prepend(pv);
      pv.play().catch(() => {});
      card.addEventListener("mouseleave", () => pv.remove(), { once: true });
    });

    $("#playerClose").onclick = closePlayer;
    player.addEventListener("close", () => {
      video.pause();
      if (location.hash.startsWith("#v=")) history.replaceState(null, "", location.pathname);
    });
    player.addEventListener("click", (e) => {
      if (e.target === player) closePlayer();
    });
    $("#prevBtn").onclick = () => current > 0 && openVideo(visible[current - 1].id, visible);
    $("#nextBtn").onclick = () => current < visible.length - 1 && openVideo(visible[current + 1].id, visible);
    video.addEventListener("ended", () => {
      if (current < visible.length - 1) openVideo(visible[current + 1].id, visible);
    });
  }

  function openFromHash() {
    const m = location.hash.match(/^#v=(.+)$/);
    if (m) openVideo(decodeURIComponent(m[1]), data.videos);
    else if (player.open) player.close();
  }

  async function init() {
    $("#year").textContent = new Date().getFullYear();
    try {
      const res = await fetch("videos.json", { cache: "no-cache" });
      data = await res.json();
    } catch (err) {
      $("#grid").innerHTML = "<p>Could not load videos. Please refresh the page.</p>";
      console.error(err);
      return;
    }
    if (data.site.tagline) $("#tagline").textContent = data.site.tagline;
    renderChannels();
    renderChips();
    renderGrid();
    renderSeries();
    bind();
    openFromHash();
    window.addEventListener("hashchange", openFromHash);
  }

  init();
})();
