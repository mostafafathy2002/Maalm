// Toggle mobile menu

const hamburger = document.getElementById("hamburger");
const navMenu = document.querySelector(".nav-menu");
const header = document.getElementById("header");

hamburger.addEventListener("click", () => {
  navMenu.classList.toggle("active");
  hamburger.innerHTML = navMenu.classList.contains("active")
    ? '<i class="fas fa-times"></i>'
    : '<i class="fas fa-bars"></i>';
});

// Close mobile menu when clicking on a link

document.querySelectorAll(".nav-link").forEach((link) => {
  link.addEventListener("click", () => {
    navMenu.classList.remove("active");
    hamburger.innerHTML = '<i class="fas fa-bars"></i>';
  });
});

// Header scroll effect

window.addEventListener("scroll", () => {
  if (window.scrollY > 50) {
    header.classList.add("scrolled");
  } else {
    header.classList.remove("scrolled");
  }
});

// Smooth scrolling for navigation links

document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();

    const targetId = this.getAttribute("href");
    if (targetId === "#") return;

    const targetElement = document.querySelector(targetId);
    if (targetElement) {
      window.scrollTo({
        top: targetElement.offsetTop - 80,
        behavior: "smooth",
      });
    }
  });
});

// Simple animation on scroll

const observerOptions = {
  root: null,
  rootMargin: "0px",
  threshold: 0.1,
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("animate");
    }
  });
}, observerOptions);

document.querySelectorAll(".feature-card").forEach((card) => {
  observer.observe(card);
});

// Contact form
// This page has no server behind it yet, so the form checks what was typed and
// says plainly that nothing was sent instead of faking a success message.

const form = document.getElementById("contactForm");
const formStatus = document.getElementById("formStatus");

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function clearFieldError(input) {
  input.classList.remove("is-invalid");
  const existing = input.parentElement.querySelector(".field-error");
  if (existing) existing.remove();
}

function showFieldError(input, message) {
  clearFieldError(input);
  input.classList.add("is-invalid");
  const error = document.createElement("span");
  error.className = "field-error";
  error.textContent = message;
  input.parentElement.appendChild(error);
}

function setStatus(message, kind) {
  formStatus.textContent = message;
  formStatus.className = "form-status" + (kind ? " is-" + kind : "");
}

if (form && formStatus) {
  const nameInput = document.getElementById("name");
  const emailInput = document.getElementById("email");
  const messageInput = document.getElementById("message");

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const problems = [];

    if (!nameInput.value.trim()) {
      showFieldError(nameInput, "Please enter your name.");
      problems.push(nameInput);
    } else {
      clearFieldError(nameInput);
    }

    if (!emailPattern.test(emailInput.value.trim())) {
      showFieldError(emailInput, "Please enter a valid email address.");
      problems.push(emailInput);
    } else {
      clearFieldError(emailInput);
    }

    if (!messageInput.value.trim()) {
      showFieldError(messageInput, "Please write a message.");
      problems.push(messageInput);
    } else {
      clearFieldError(messageInput);
    }

    if (problems.length > 0) {
      setStatus("Please fix the highlighted fields and try again.", "error");
      problems[0].focus();
      return;
    }

    setStatus(
      "Thanks, " +
        nameInput.value.trim() +
        ". This form is not connected to a mail service yet, so your message was not sent.",
      "info"
    );
  });
}
