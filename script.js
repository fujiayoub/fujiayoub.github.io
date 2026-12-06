// ===== EDIT YOUR CONTACT LINKS HERE =====
// Leave a value empty ("") to hide that button.
const CONTACT = {
  email: "mannainourhouda@gmail.com",
  phone: "+216 21 708 713",
  linkedin: "",   // e.g. "https://www.linkedin.com/in/your-name"
  instagram: "",  // e.g. "https://instagram.com/your-name"
  behance: "",    // e.g. "https://www.behance.net/your-name"
  github: ""      // e.g. "https://github.com/your-username"
};
// =========================================

(function contact() {
  const box = document.getElementById("contactLinks");
  const items = [
    ["email", "mannainourhouda@gmail.com", v => "mailto:" + v],
    ["phone", "+216 21 708 713", v => "tel:" + v.replace(/\s/g, "")],
    ["linkedin", "LinkedIn", v => v],
    ["instagram", "Instagram", v => v],
    ["behance", "Behance", v => v],
    ["github", "GitHub", v => v]
  ];
  items.forEach(([key, label, href], i) => {
    if (!CONTACT[key]) return;
    const a = document.createElement("a");
    a.className = "btn" + (i === 0 ? " primary" : "");
    a.href = href(CONTACT[key]);
    a.textContent = label;
    if (key !== "email" && key !== "phone") { a.target = "_blank"; a.rel = "noopener"; }
    box.appendChild(a);
  });
})();

// Game video: plays the parts one after another
(function gameVideo() {
  const v = document.getElementById("gameVideo");
  if (!v) return;
  const parts = v.dataset.parts.split(",");
  const btns = document.querySelectorAll("#videoParts .chip");
  let i = 0;
  function go(n, play) {
    i = n;
    v.src = parts[i];
    btns.forEach((b, k) => b.classList.toggle("active", k === i));
    if (play) v.play().catch(() => {});
  }
  v.addEventListener("ended", () => { if (i < parts.length - 1) go(i + 1, true); });
  btns.forEach(b => b.addEventListener("click", () => go(+b.dataset.i, true)));
})();

// Poster filters
document.querySelectorAll(".filters .chip").forEach(chip => {
  chip.addEventListener("click", () => {
    document.querySelectorAll(".filters .chip").forEach(c => c.classList.remove("active"));
    chip.classList.add("active");
    const f = chip.dataset.filter;
    document.querySelectorAll("#posters figure").forEach(fig => {
      fig.classList.toggle("hide", f !== "all" && fig.dataset.cat !== f);
    });
  });
});

// Lightbox
const lb = document.getElementById("lightbox");
const lbImg = lb.querySelector("img");
document.addEventListener("click", e => {
  const img = e.target.closest("img[data-zoom]");
  if (img) {
    lbImg.src = img.currentSrc || img.src;
    lbImg.alt = img.alt;
    lb.hidden = false;
    document.body.style.overflow = "hidden";
  } else if (e.target.closest("#lightbox")) {
    closeLb();
  }
});
document.addEventListener("keydown", e => { if (e.key === "Escape" && !lb.hidden) closeLb(); });
function closeLb() { lb.hidden = true; lbImg.src = ""; document.body.style.overflow = ""; }

// Reveal on scroll
const els = document.querySelectorAll(".block-head, .case, .shot, .wide, .strip, .masonry figure, .fig-card, .utopia-intro, .stats li");
if ("IntersectionObserver" in window) {
  const io = new IntersectionObserver(entries => {
    entries.forEach(en => { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } });
  }, { rootMargin: "0px 0px -8% 0px" });
  els.forEach(el => { el.classList.add("reveal"); io.observe(el); });
}
