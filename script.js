// ===== LIGHT / DARK MODE =====
const html = document.documentElement;
const toggle = document.getElementById("themeToggle");

const savedTheme = localStorage.getItem("theme");
if (savedTheme) {
  html.setAttribute("data-theme", savedTheme);
} else if (window.matchMedia("(prefers-color-scheme: dark)").matches) {
  html.setAttribute("data-theme", "dark");
}

toggle.addEventListener("click", () => {
  const next = html.getAttribute("data-theme") === "dark" ? "light" : "dark";
  html.setAttribute("data-theme", next);
  localStorage.setItem("theme", next);
});

// ===== CONDITION CARD → PRE-FILL FORM =====
const conditionSelect = document.getElementById("condition");
document.querySelectorAll(".condition-card").forEach((card) => {
  card.addEventListener("click", () => {
    const value = card.dataset.condition;
    if (conditionSelect) {
      conditionSelect.value = value;
    }
    document.getElementById("contact").scrollIntoView({ behavior: "smooth" });
  });
});

// ===== YEAR IN FOOTER =====
document.getElementById("year").textContent = new Date().getFullYear();

// ===== FORM SUBMIT (AJAX via Web3Forms) =====
const form = document.getElementById("contactForm");
const status = document.getElementById("formStatus");

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  status.textContent = "Sending...";
  status.className = "form-status";

  const formData = new FormData(form);

  try {
    const res = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      body: formData,
    });
    const data = await res.json();

    if (data.success) {
      status.textContent = "Thank you! Jyothi will call you back shortly.";
      status.className = "form-status ok";
      form.reset();
    } else {
      status.textContent = "Something went wrong. Please try WhatsApp or call directly.";
      status.className = "form-status err";
    }
  } catch (err) {
    status.textContent = "Network error. Please try WhatsApp or call directly.";
    status.className = "form-status err";
  }
});