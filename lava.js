document.addEventListener("DOMContentLoaded", () => {
  const $ = (selector) => document.querySelector(selector);
  const menuToggle = $("#menu-toggle");
  const navbar = $("#navbar");
  const themeToggle = $("#theme-toggle");
  const typingText = $("#typing-text");
  const contactForm = $("#contact-form");
  const formStatus = $("#form-status");
  const backToTop = $("#back-to-top");

  // Mobile navigation
  menuToggle.addEventListener("click", () => {
    const open = navbar.classList.toggle("show");
    menuToggle.textContent = open ? "✕" : "☰";
    menuToggle.setAttribute("aria-expanded", String(open));
    menuToggle.setAttribute("aria-label", open ? "Close navigation menu" : "Open navigation menu");
  });
  document.querySelectorAll(".nav-link").forEach(link => link.addEventListener("click", () => {
    navbar.classList.remove("show");
    menuToggle.textContent = "☰";
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation menu");
  }));

  // Theme preference
  const applyTheme = theme => {
    document.body.classList.toggle("light-mode", theme === "light");
    themeToggle.textContent = theme === "light" ? "🌙" : "☀️";
    themeToggle.setAttribute("aria-label", theme === "light" ? "Switch to dark theme" : "Switch to light theme");
    themeToggle.title = theme === "light" ? "Switch to dark theme" : "Switch to light theme";
  };
  let savedTheme = "dark";
  try { savedTheme = localStorage.getItem("portfolio-theme") || "dark"; } catch (_) {}
  applyTheme(savedTheme);
  themeToggle.addEventListener("click", () => {
    const next = document.body.classList.contains("light-mode") ? "dark" : "light";
    applyTheme(next);
    try { localStorage.setItem("portfolio-theme", next); } catch (_) {}
  });

  // Typing animation (respects reduced-motion preference)
  const words = ["Web Developer", "HTML Learner", "Creative Thinker", "Future Programmer"];
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!reduceMotion) {
    let wordIndex = 0, charIndex = 0, deleting = false;
    const type = () => {
      const word = words[wordIndex];
      charIndex += deleting ? -1 : 1;
      typingText.textContent = word.slice(0, charIndex);
      let delay = deleting ? 55 : 95;
      if (!deleting && charIndex === word.length) { deleting = true; delay = 1300; }
      else if (deleting && charIndex === 0) { deleting = false; wordIndex = (wordIndex + 1) % words.length; delay = 350; }
      window.setTimeout(type, delay);
    };
    window.setTimeout(type, 500);
  }

  // Contact form: creates an email in the visitor's email app.
  contactForm.addEventListener("submit", event => {
    event.preventDefault();
    if (!contactForm.reportValidity()) return;
    const data = new FormData(contactForm);
    const name = String(data.get("name")).trim();
    const email = String(data.get("email")).trim();
    const subject = String(data.get("subject")).trim();
    const message = String(data.get("message")).trim();
    const body = `Name: ${name}\nReply email: ${email}\n\n${message}`;
    const mailto = `mailto:zedantom256@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    formStatus.textContent = "Opening your email app. Review the message there and press Send.";
    window.location.href = mailto;
  });

  // Download a profile document using the details shown on this website.
  $("#download-cv").addEventListener("click", () => {
    const profile = `ZEDANTO
STUDENT | BEGINNER WEB DEVELOPER
Nairobi, Kenya
zedantom256@gmail.com

PROFILE
Student interested in technology and web development. Learning HTML, CSS and JavaScript, with the goal of building useful digital projects.

SKILLS
- HTML5: beginner
- CSS3: beginner
- JavaScript: beginner
- Communication: developing

LEARNING
- Web development
- Computer studies
- Building responsive websites

PROJECTS
- Personal portfolio website
- Student registration form (practice project)
- Restaurant website (practice project)

Note: Add verified education dates, institution names, phone number and links before using this as a formal CV.
`;
    const blob = new Blob([profile], {type: "text/plain;charset=utf-8"});
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "Zedanto-Profile.txt";
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  });

  // Back-to-top and active section
  const navLinks = [...document.querySelectorAll(".nav-link")];
  const sections = [...document.querySelectorAll("main section[id]")];
  const onScroll = () => {
    backToTop.classList.toggle("show", window.scrollY > 400);
    let current = "home";
    sections.forEach(section => {
      if (window.scrollY >= section.offsetTop - 170) current = section.id;
    });
    navLinks.forEach(link => link.classList.toggle("active", link.getAttribute("href") === `#${current}`));
  };
  window.addEventListener("scroll", onScroll, {passive:true});
  onScroll();
  backToTop.addEventListener("click", () => window.scrollTo({top:0, behavior:"smooth"}));
  $("#current-year").textContent = new Date().getFullYear();
});
