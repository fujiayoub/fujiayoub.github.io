// ===== EDIT YOUR CONTACT LINKS HERE =====
// Leave a value empty ("") to hide that button.
const CONTACT = {
  email: "",      // e.g. "you@example.com"
  linkedin: "",   // e.g. "https://www.linkedin.com/in/your-name"
  instagram: "",  // e.g. "https://instagram.com/your-name"
  behance: "",    // e.g. "https://www.behance.net/your-name"
  github: ""      // e.g. "https://github.com/your-username"
};
// =========================================

(function contact() {
  const box = document.getElementById("contactLinks");
  const items = [
    ["email", "Email me", v => "mailto:" + v],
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
    if (key !== "email") { a.target = "_blank"; a.rel = "noopener"; }
    box.appendChild(a);
  });
})();

document.getElementById("year").textContent = new Date().getFullYear();

// Poster filters
document.querySelectorAll(".chip").forEach(chip => {
  chip.addEventListener("click", () => {
    document.querySelectorAll(".chip").forEach(c => c.classList.remove("active"));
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
