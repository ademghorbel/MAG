/* Card-to-panel view for design projects that define `sections` in data.js. */
(function () {
  const fallback = window.openProjectModal;
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let root, card, opener, shots, at;

  const $ = s => root.querySelector(s);
  const box = r => ({ left: r.left, top: r.top, width: r.width, height: r.height });
  const target = () => {
    const width = Math.min(1080, innerWidth - 24);
    const height = Math.min(innerWidth < 700 ? 640 : 660, innerHeight - 24);
    return { left: (innerWidth - width) / 2, top: (innerHeight - height) / 2, width, height };
  };

  function show(i) {
    at = (i + shots.length) % shots.length;
    const img = $(".pp-img");
    img.src = shots[at].src;
    img.alt = shots[at].label + " image " + (at + 1);
    gsap.fromTo(img, { opacity: 0, scale: still ? 1 : 0.98 }, { opacity: 1, scale: 1, duration: still ? 0 : 0.3 });
    $(".pp-count").textContent = (at + 1) + "/" + shots.length;
    root.querySelectorAll(".pp-ring line").forEach((l, n) => l.classList.toggle("on", n <= at));
    root.querySelectorAll(".pp-row").forEach(r => r.setAttribute("aria-current", r.dataset.label === shots[at].label));
  }

  function close() {
    if (!root) return;
    const el = root;
    root = null;
    el.style.pointerEvents = "none";
    document.removeEventListener("keydown", keys, true);
    gsap.to(el.querySelector(".pp-inner"), { opacity: 0, duration: still ? 0 : 0.15 });
    gsap.to(el.querySelector(".pp-back"), { opacity: 0, duration: still ? 0 : 0.4 });
    gsap.to(el.querySelector(".pp"), {
      ...box(card.getBoundingClientRect()), duration: still ? 0 : 0.4, ease: "power3.inOut",
      onComplete() { el.remove(); document.body.style.overflow = ""; opener.focus({ preventScroll: true }); }
    });
  }

  function keys(e) {
    if (e.key === "Escape") close();
    else if (e.key === "ArrowRight") show(at + 1);
    else if (e.key === "ArrowLeft") show(at - 1);
    else if (e.key === "Tab") {
      const f = [...root.querySelectorAll("button")];
      const i = f.indexOf(document.activeElement);
      f[(i + (e.shiftKey ? -1 : 1) + f.length) % f.length].focus();
    } else return;
    e.preventDefault();
    e.stopPropagation();
  }

  window.openProjectModal = function (event, id) {
    const p = MAG_DATA.designWork.find(x => x.id === id);
    if (!p || !p.sections) return fallback(event, id);
    event.preventDefault();
    if (root) return;
    opener = event.target.closest("button");
    card = opener.closest(".project-row");
    shots = p.sections.flatMap(s => s.images.map(src => ({ src, label: s.label })));
    const ring = shots.map((_, n) =>
      `<line x1="20" y1="3" x2="20" y2="9" transform="rotate(${360 * n / shots.length} 20 20)"/>`).join("");

    root = document.createElement("div");
    root.className = "pp-root";
    root.innerHTML = `
      <div class="pp-back"></div>
      <div class="pp" role="dialog" aria-modal="true" aria-label="${p.title}">
        <div class="pp-inner">
          <header class="pp-head">
            <span class="pp-logo"><img src="${p.logo}" alt=""></span>
            <span class="pp-names"><b>${p.title}</b><small>${p.tags.join(" · ")}</small></span>
            <span class="pp-meter" aria-hidden="true"><svg class="pp-ring" viewBox="0 0 40 40">${ring}</svg><i class="pp-count"></i></span>
            <button type="button" class="pp-x" aria-label="Close">✕</button>
          </header>
          <div class="pp-body">
            <div class="pp-stage">
              <img class="pp-img" alt="">
              <button type="button" class="pp-nav pp-prev" aria-label="Previous image">‹</button>
              <button type="button" class="pp-nav pp-next" aria-label="Next image">›</button>
            </div>
            <div class="pp-side">
              <div class="pp-rows">${p.sections.map(s =>
                `<button type="button" class="pp-row" data-label="${s.label}"><span>${s.label}</span><em>${s.images.length}</em></button>`).join("")}</div>
              <p>${p.description}</p>
            </div>
          </div>
        </div>
      </div>`;
    document.body.appendChild(root);
    document.body.style.overflow = "hidden";

    $(".pp-back").onclick = close;
    $(".pp-x").onclick = close;
    $(".pp-prev").onclick = () => show(at - 1);
    $(".pp-next").onclick = () => show(at + 1);
    $(".pp-img").onclick = () => show(at + 1);
    root.querySelectorAll(".pp-row").forEach(r => {
      const go = () => { if (root && shots[at].label !== r.dataset.label) show(shots.findIndex(s => s.label === r.dataset.label)); };
      r.onclick = go;
      r.onpointerenter = e => { if (e.pointerType === "mouse") go(); };
    });
    document.addEventListener("keydown", keys, true);

    show(0);
    gsap.fromTo($(".pp-back"), { opacity: 0 }, { opacity: 1, duration: still ? 0 : 0.3 });
    gsap.fromTo($(".pp"), box(card.getBoundingClientRect()), { ...target(), duration: still ? 0 : 0.55, ease: "expo.out" });
    gsap.fromTo($(".pp-inner"), { opacity: 0 }, { opacity: 1, duration: still ? 0 : 0.3, delay: still ? 0 : 0.18 });
    $(".pp-x").focus({ preventScroll: true });
  };

  addEventListener("resize", () => { if (root) gsap.set($(".pp"), target()); });
})();
