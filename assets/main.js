// ====== EDIT THIS LINE ======
// Paste a Google Drive share link, OR a PDF file name from the assets folder (e.g. "Tanzim-Hassan-Resume.pdf")
const RESUME_FILE = "https://drive.google.com/file/d/14hrJOAco4fIRcAR9Cx__rU2GGeOFw5uQ/view?usp=sharing";
// ============================

const ROOT = document.currentScript.dataset.root || "";
const $ = (s) => document.querySelector(s);
const $$ = (s) => document.querySelectorAll(s);
document.documentElement.classList.add("js");

let toastTimer;
function toast(msg) {
  const t = $("#toast");
  t.textContent = msg;
  t.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove("show"), 2500);
}

$$(".resume-link").forEach((a) => {
  if (!RESUME_FILE) {
    a.style.display = "none"; // hidden until RESUME_FILE is set
    return;
  }
  a.href = RESUME_FILE.startsWith("http") ? RESUME_FILE : ROOT + "assets/" + RESUME_FILE;
  a.target = "_blank"; // opens the resume in a new tab
  a.rel = "noopener";
});
const frame = $("#resumeFrame");
if (frame && RESUME_FILE) {
  frame.src = RESUME_FILE.startsWith("http")
    ? RESUME_FILE.replace(/\/view.*$/, "/preview")
    : ROOT + "assets/" + RESUME_FILE;
  frame.hidden = false;
}
$$(".soon").forEach((b) => b.addEventListener("click", () => toast(b.dataset.msg)));
$$(".year").forEach((y) => (y.textContent = new Date().getFullYear()));

const nav = $("#nav"), burger = $("#burger");
function setMenu(open) {
  nav.classList.toggle("open", open);
  burger.setAttribute("aria-expanded", open);
}
burger.addEventListener("click", () => setMenu(!nav.classList.contains("open")));
$$("#navLinks a").forEach((a) => a.addEventListener("click", () => setMenu(false)));

function onScroll() {
  nav.classList.toggle("scrolled", scrollY > 20);
  $("#backTop").classList.toggle("show", scrollY > 500);
  let current = "";
  $$("main section[id]").forEach((s) => { if (s.getBoundingClientRect().top < 160) current = s.id; });
  if (current) $$("#navLinks a").forEach((a) => a.classList.toggle("active", a.hash === "#" + current));
}
addEventListener("scroll", onScroll, { passive: true });
onScroll();
$("#backTop").addEventListener("click", (e) => { e.preventDefault(); scrollTo({ top: 0, behavior: "smooth" }); });

const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) e.target.classList.add("in"); }), { threshold: 0.05 });
$$(".reveal").forEach((el) => io.observe(el));

const typed = $("#typed");
if (typed && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const words = ["real-world web apps", "secure backend systems", "REST APIs", "AI-driven solutions"];
  let w = 0, n = words[0].length, del = true;
  (function tick() {
    n += del ? -1 : 1;
    typed.textContent = words[w].slice(0, n);
    let wait = del ? 35 : 70;
    if (!del && n === words[w].length) { del = true; wait = 1600; }
    else if (del && n === 0) { del = false; w = (w + 1) % words.length; }
    setTimeout(tick, wait);
  })();
}

if ($("#termForm")) {
  const out = $("#out"), input = $("#cmd");
  const answers = {
    help: "Commands: about, skills, projects, goal, hobbies, contact, resume, clear",
    about: "Tanzim Hassan, full-stack developer and AI enthusiast. BSc in CSE, NITER.",
    skills: "C++ · JavaScript · Python · React · Next.js · Express · Django\nMySQL · PostgreSQL · Docker · CI/CD · Gen AI · RAG",
    projects: "Thesis: EEG-based ADHD detection using deep learning.\nEventHive: event and ticket booking API.\nSee the Projects section for details.",
    goal: "To become a leading applied scientist and engineer.",
    hobbies: "Football, non-fiction books, and exploring new ideas.",
    contact: "ttanjim.hasan01@gmail.com\n01567956931\ngithub.com/tanzim-hassan",
    resume: RESUME_FILE ? "Use the Resume button at the top." : "Resume coming soon.",
  };
  const print = (text, cls) => {
    const d = document.createElement("div");
    d.textContent = text;
    if (cls) d.className = cls;
    out.appendChild(d);
    out.scrollTop = out.scrollHeight;
  };
  const run = (raw) => {
    const c = raw.trim().toLowerCase();
    if (!c) return;
    if (c === "clear") { out.textContent = ""; return; }
    print("$ " + c, "c");
    print(Object.hasOwn(answers, c) ? answers[c] : "Command not found. Type 'help'.");
  };
  print("Welcome! Type 'help' to see what you can ask.");
  $("#termForm").addEventListener("submit", (e) => { e.preventDefault(); run(input.value); input.value = ""; });
  $$(".quick button").forEach((b) => b.addEventListener("click", () => run(b.dataset.cmd)));
}
