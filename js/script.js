/* ==========================================================
   PORTFOLIO SCRIPT
   Part A: YOUR DATA (edit this part to personalise the site)
   Part B: Code that builds the page (you can leave this alone)
   ========================================================== */

/* ---------- PART A: YOUR DATA ---------- */

// Placeholder image helper (replace with your own image paths later, e.g. "images/cert1.jpg")
const placeholder = (text) => `https://placehold.co/600x340/1C2541/FF7A30?text=${encodeURIComponent(text)}`;

// Skills: level is 0-100. Delete any you have not learned yet.
const skills = {
  "Programming Languages": [["C", 40], ["Python", 35], ["Java", 20], ["JavaScript", 30]],
  "Web Development": [["HTML", 60], ["CSS", 50], ["JavaScript", 30]],
  "CS Fundamentals": [["Data Structures and Algorithms", 15], ["Object-Oriented Programming", 25], ["Database Management Systems", 20], ["Computer Networks", 10], ["Operating Systems", 10]],
  "Tools and Platforms": [["Git and GitHub", 30], ["VS Code", 60], ["MySQL", 20], ["Linux basics", 15]]
};

// Achievements: SAMPLE PLACEHOLDERS ONLY. Replace with real ones.
// category must match one of the names in achievementCategories.
const achievementCategories = ["Academic", "Programming", "Project", "Technical Event", "Learning", "Leadership"];
const achievements = [
  { title: "[Sample] Good semester result", desc: "Describe your result, rank or recognition here.", date: "Semester 1, 2026", category: "Academic", link: "" },
  { title: "[Sample] Solved coding problems", desc: "Mention the platform (e.g. HackerRank) and what you solved.", date: "[Month Year]", category: "Programming", link: "https://www.hackerrank.com/" },
  { title: "[Sample] Built my first project", desc: "Say what you built and what you learned.", date: "[Month Year]", category: "Project", link: "" },
  { title: "[Sample] Attended a technical workshop", desc: "Add the workshop name, host and your takeaway.", date: "[Month Year]", category: "Technical Event", link: "" },
  { title: "[Sample] Completed an online course", desc: "Add the course name and platform (e.g. NPTEL).", date: "[Month Year]", category: "Learning", link: "" },
  { title: "[Sample] Volunteered at a college event", desc: "Describe your role and what you helped with.", date: "[Month Year]", category: "Leadership", link: "" }
];

// Projects (sample ideas: swap in your real repos and demos)
const projects = [
  { title: "Personal Portfolio Website", desc: "This site: a place to showcase my learning journey.", tech: ["HTML", "CSS", "JavaScript"], github: "https://github.com/your-username/portfolio", demo: "#" },
  { title: "Simple Calculator", desc: "A calculator for basic arithmetic with a clean keypad.", tech: ["HTML", "CSS", "JavaScript"], github: "https://github.com/your-username/calculator", demo: "#" },
  { title: "Student Record Management System", desc: "Add, search, update and delete student records.", tech: ["Python"], github: "https://github.com/your-username/student-records", demo: "#" },
  { title: "To-Do List Application", desc: "Add, complete and remove daily tasks.", tech: ["JavaScript"], github: "https://github.com/your-username/todo", demo: "#" },
  { title: "Library Management System", desc: "Track books, members and borrowing in a database.", tech: ["Python", "MySQL"], github: "https://github.com/your-username/library", demo: "#" },
  { title: "Number Guessing Game", desc: "Guess the secret number with higher/lower hints.", tech: ["Python"], github: "https://github.com/your-username/guessing-game", demo: "#" },
  { title: "Tic-Tac-Toe Game", desc: "Two-player game with win detection.", tech: ["HTML", "CSS", "JavaScript"], github: "https://github.com/your-username/tic-tac-toe", demo: "#" }
];

// Certificates (SAMPLE placeholders)
const certificates = [
  { title: "[Sample] Programming Fundamentals", org: "[Issuing organization]", date: "[Month Year]" },
  { title: "[Sample] Python for Beginners", org: "[Issuing organization]", date: "[Month Year]" },
  { title: "[Sample] Web Development Basics", org: "[Issuing organization]", date: "[Month Year]" },
  { title: "[Sample] Database Fundamentals", org: "[Issuing organization]", date: "[Month Year]" },
  { title: "[Sample] Technical Workshop Participation", org: "[College / host]", date: "[Month Year]" },
  { title: "[Sample] Online Course Completion", org: "[Platform]", date: "[Month Year]" }
];

// Workshops and activities (SAMPLE placeholders)
const activities = [
  { date: "[Month Year]", title: "[Sample] College technical workshop", text: "What you attended and learned." },
  { date: "[Month Year]", title: "[Sample] Technical seminar", text: "Topic and speaker." },
  { date: "[Month Year]", title: "[Sample] Hackathon or tech fest", text: "Your role or team." },
  { date: "[Month Year]", title: "[Sample] Peer-learning session", text: "What you shared or learned." }
];

// Words for the typing animation in the hero
const typingWords = ["Learning to code", "Building projects", "Solving problems", "Exploring technology"];

/* ---------- PART B: PAGE CODE ---------- */

// Small helper: find one element
const $ = (selector) => document.querySelector(selector);

/* ----- Skills (with edit mode: remove, adjust, add) ----- */
function renderSkills() {
  const grid = $("#skillsGrid");
  grid.innerHTML = "";
  Object.keys(skills).forEach((group) => {
    const box = document.createElement("div");
    box.className = "skill-group reveal visible";
    box.innerHTML = `<h3>${group}</h3>`;
    skills[group].forEach((skill, index) => {
      const row = document.createElement("div");
      row.className = "skill";
      row.innerHTML = `
        <div class="skill-top"><span>${skill[0]}</span>
          <span class="view-only">${skill[1]}%</span>
          <button class="remove-skill edit-only" aria-label="Remove ${skill[0]}">×</button></div>
        <div class="bar view-only"><div class="bar-fill" style="width:${skill[1]}%"></div></div>
        <input class="edit-only" type="range" min="0" max="100" value="${skill[1]}" aria-label="${skill[0]} level">`;
      row.querySelector(".remove-skill").onclick = () => { skills[group].splice(index, 1); renderSkills(); };
      row.querySelector("input").onchange = (e) => { skills[group][index][1] = Number(e.target.value); renderSkills(); };
      box.appendChild(row);
    });
    const add = document.createElement("div");
    add.className = "add-skill edit-only";
    add.innerHTML = `<input type="text" placeholder="Add a skill" aria-label="New skill in ${group}"><button>Add</button>`;
    add.querySelector("button").onclick = () => {
      const name = add.querySelector("input").value.trim();
      if (name) { skills[group].push([name, 20]); renderSkills(); }
    };
    box.appendChild(add);
    grid.appendChild(box);
  });
}
$("#editSkillsBtn").onclick = () => {
  const editing = $("#skillsGrid").classList.toggle("editing");
  $("#editSkillsBtn").textContent = editing ? "Done editing" : "Edit skills";
};

/* ----- Achievements (with category filter) ----- */
function renderAchievements(filter = "All") {
  const grid = $("#achGrid");
  grid.innerHTML = "";
  achievements.filter((a) => filter === "All" || a.category === filter).forEach((a) => {
    const card = document.createElement("article");
    card.className = "card";
    card.innerHTML = `
      <img src="${placeholder("Proof placeholder")}" alt="Proof image placeholder for ${a.title}" data-title="${a.title}">
      <div class="card-body">
        <div class="card-meta"><span>${a.category}</span><span>${a.date}</span></div>
        <h3>${a.title}</h3><p>${a.desc}</p>
        <div class="card-actions">${a.link ? `<a class="btn btn-outline" href="${a.link}" target="_blank" rel="noopener">View link</a>` : `<span class="sample-badge">No link added</span>`}</div>
      </div>`;
    grid.appendChild(card);
  });
}
function buildFilters() {
  const box = $("#achFilters");
  ["All", ...achievementCategories].forEach((name, i) => {
    const b = document.createElement("button");
    b.className = "filter-btn" + (i === 0 ? " active" : "");
    b.textContent = name;
    b.onclick = () => {
      box.querySelectorAll(".filter-btn").forEach((x) => x.classList.remove("active"));
      b.classList.add("active");
      renderAchievements(name);
    };
    box.appendChild(b);
  });
}

/* ----- Projects ----- */
function renderProjects() {
  $("#projectGrid").innerHTML = projects.map((p) => `
    <article class="card reveal">
      <img src="${placeholder(p.title)}" alt="Preview placeholder for ${p.title}">
      <div class="card-body">
        <h3>${p.title}</h3><p>${p.desc}</p>
        <div class="tag-row">${p.tech.map((t) => `<span class="tag">${t}</span>`).join("")}</div>
        <div class="card-actions">
          <a class="btn btn-outline" href="${p.github}" target="_blank" rel="noopener">GitHub</a>
          <a class="btn btn-primary" href="${p.demo}" target="_blank" rel="noopener">Live Demo</a>
        </div>
      </div>
    </article>`).join("");
}

/* ----- Certificates (click image or button to preview) ----- */
function renderCertificates() {
  $("#certGrid").innerHTML = certificates.map((c, i) => `
    <article class="card reveal">
      <img src="${placeholder("Certificate " + (i + 1))}" alt="Certificate placeholder: ${c.title}" data-title="${c.title}">
      <div class="card-body">
        <h3>${c.title}</h3><p>${c.org}</p>
        <div class="card-meta"><span>Completed: ${c.date}</span></div>
        <div class="card-actions"><button class="btn btn-outline view-cert" data-title="${c.title}" data-index="${i + 1}">View Certificate</button></div>
      </div>
    </article>`).join("");
}

/* ----- Activities timeline ----- */
function renderActivities() {
  $("#activityTimeline").innerHTML = activities.map((a) => `
    <div class="tl-item reveal"><span class="tl-date">${a.date}</span><h3>${a.title}</h3><p>${a.text}</p></div>`).join("");
}

/* ----- Modal preview (certificates and achievement proofs) ----- */
const modal = $("#modal");
function openModal(title, imgText) {
  $("#modalTitle").textContent = title;
  $("#modalImg").src = placeholder(imgText);
  $("#modalImg").alt = "Preview placeholder for " + title;
  modal.hidden = false;
  $("#modalClose").focus();
}
function closeModal() { modal.hidden = true; }
$("#modalClose").onclick = closeModal;
modal.onclick = (e) => { if (e.target === modal) closeModal(); };
document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeModal(); });
// One listener handles clicks on every card image / View Certificate button
document.addEventListener("click", (e) => {
  const t = e.target.closest("[data-title]");
  if (t) openModal(t.dataset.title, t.dataset.index ? "Certificate " + t.dataset.index : "Proof placeholder");
});

/* ----- Hamburger menu ----- */
const hamburger = $("#hamburger"), navLinks = $("#navLinks");
hamburger.onclick = () => {
  const open = navLinks.classList.toggle("open");
  hamburger.classList.toggle("open", open);
  hamburger.setAttribute("aria-expanded", open);
};
navLinks.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => {
  navLinks.classList.remove("open"); hamburger.classList.remove("open");
}));

/* ----- Active nav link + back-to-top (runs while scrolling) ----- */
const sections = document.querySelectorAll("main section[id]");
window.addEventListener("scroll", () => {
  let current = "home";
  sections.forEach((s) => { if (window.scrollY >= s.offsetTop - 120) current = s.id; });
  navLinks.querySelectorAll("a").forEach((a) => a.classList.toggle("active", a.getAttribute("href") === "#" + current));
  $("#toTop").classList.toggle("show", window.scrollY > 500);
});
$("#toTop").onclick = () => window.scrollTo({ top: 0, behavior: "smooth" });

/* ----- Scroll reveal ----- */
function setupReveal() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("visible"); observer.unobserve(en.target); } });
  }, { threshold: 0.12 });
  document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
}

/* ----- Typing animation ----- */
let wordIndex = 0, charIndex = 0, deleting = false;
function typeLoop() {
  const word = typingWords[wordIndex];
  charIndex += deleting ? -1 : 1;
  $("#typing").textContent = word.slice(0, charIndex);
  let delay = deleting ? 50 : 100;
  if (!deleting && charIndex === word.length) { deleting = true; delay = 1400; }
  else if (deleting && charIndex === 0) { deleting = false; wordIndex = (wordIndex + 1) % typingWords.length; delay = 400; }
  setTimeout(typeLoop, delay);
}

/* ----- Dark / light mode (remembered if the browser allows) ----- */
const themeBtn = $("#themeToggle");
function setTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme);
  themeBtn.textContent = theme === "dark" ? "☾" : "☀";
  try { localStorage.setItem("theme", theme); } catch (e) { /* storage blocked: ignore */ }
}
let savedTheme = "dark";
try { savedTheme = localStorage.getItem("theme") || "dark"; } catch (e) { /* ignore */ }
setTheme(savedTheme);
themeBtn.onclick = () => setTheme(document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark");

/* ----- Resume button: no file yet, so tell the visitor ----- */
$("#resumeBtn").onclick = (e) => {
  e.preventDefault();
  // To enable: put resume.pdf in the folder, set href="resume.pdf" and the download attribute in index.html, and delete this handler.
  alert("Resume not added yet. Add resume.pdf to the portfolio folder and link it in index.html.");
};

/* ----- Contact form validation (no server: nothing is sent) ----- */
$("#contactForm").addEventListener("submit", (e) => {
  e.preventDefault();
  let ok = true;
  const check = (id, valid, message) => {
    $("#" + id + "Err").textContent = valid ? "" : message;
    if (!valid) ok = false;
  };
  const name = $("#name").value.trim(), email = $("#email").value.trim();
  const subject = $("#subject").value.trim(), message = $("#message").value.trim();
  check("name", name.length >= 2, "Enter your name (at least 2 characters).");
  check("email", /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email), "Enter a valid email, like name@example.com.");
  check("subject", subject.length >= 3, "Enter a subject (at least 3 characters).");
  check("message", message.length >= 10, "Write a message of at least 10 characters.");
  $("#formStatus").textContent = ok
    ? "Your message looks good, but this demo has no server, so nothing was sent. Email me directly using the address above."
    : "";
});

/* ----- Start everything ----- */
$("#year").textContent = new Date().getFullYear();
renderSkills(); buildFilters(); renderAchievements(); renderProjects();
renderCertificates(); renderActivities(); typeLoop();
document.querySelectorAll(".about-grid, .contact-info, .contact-form").forEach((el) => el.classList.add("reveal"));
setupReveal();
