// ================== Navbar Toggle ==================
const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

menuToggle.addEventListener("click", () => {
  navLinks.classList.toggle("show");

  // Animate the menu button (hamburger to X)
  if (menuToggle.textContent === "☰") {
    menuToggle.textContent = "✖";
  } else {
    menuToggle.textContent = "☰";
  }
});

// ================== Contact Form Validation ==================
const contactForm = document.getElementById("contact-form");
const formStatus = document.getElementById("form-status");

contactForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();

  // Email Regex (basic validation)
  const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;

  if (!name || !email || !message) {
    formStatus.textContent = "❌ Please fill in all fields.";
    formStatus.style.color = "red";
  } else if (!email.match(emailPattern)) {
    formStatus.textContent = "⚠️ Please enter a valid email address.";
    formStatus.style.color = "orange";
  } else if (message.length < 10) {
    formStatus.textContent = "✍️ Message should be at least 10 characters.";
    formStatus.style.color = "blue";
  } else {
    formStatus.textContent = "✅ Message sent successfully!";
    formStatus.style.color = "green";
    contactForm.reset();

    // Hide message after 3 seconds
    setTimeout(() => {
      formStatus.textContent = "";
    }, 3000);
  }
});

// ================== Dark / Light Mode Toggle ==================
const themeToggle = document.getElementById("theme-toggle");

themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");

  // Change icon
  if (document.body.classList.contains("dark-mode")) {
    themeToggle.textContent = "☀️";
  } else {
    themeToggle.textContent = "🌙";
  }
});

// ================== Typing Effect in Hero Section ==================
const typingText = document.getElementById("typing-text");
const textArray = [
  "A passionate web development learner 🚀",
  "I create modern and responsive websites 🌐",
  "Always exploring new tech 💡"
];
let textIndex = 0;
let charIndex = 0;

function typeEffect() {
  if (charIndex < textArray[textIndex].length) {
    typingText.textContent += textArray[textIndex].charAt(charIndex);
    charIndex++;
    setTimeout(typeEffect, 100);
  } else {
    setTimeout(eraseEffect, 2000);
  }
}

function eraseEffect() {
  if (charIndex > 0) {
    typingText.textContent = textArray[textIndex].substring(0, charIndex - 1);
    charIndex--;
    setTimeout(eraseEffect, 50);
  } else {
    textIndex = (textIndex + 1) % textArray.length;
    setTimeout(typeEffect, 1000);
  }
}

document.addEventListener("DOMContentLoaded", typeEffect);
