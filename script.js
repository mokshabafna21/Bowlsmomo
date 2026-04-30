const themeToggle = document.getElementById("themeToggle");
const newsletterForm = document.getElementById("newsletterForm");
const formMessage = document.getElementById("formMessage");

const storedTheme = localStorage.getItem("bowlmomnets-theme");
if (storedTheme === "dark") {
  document.body.classList.add("dark");
  themeToggle.textContent = "☀️";
}

themeToggle.addEventListener("click", () => {
  const isDark = document.body.classList.toggle("dark");
  themeToggle.textContent = isDark ? "☀️" : "🌙";
  localStorage.setItem("bowlmomnets-theme", isDark ? "dark" : "light");
});

newsletterForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const emailInput = document.getElementById("email");
  const email = emailInput.value.trim();

  if (!email || !email.includes("@")) {
    formMessage.textContent = "Please enter a valid email address.";
    return;
  }

  formMessage.textContent = "Thanks for subscribing! Fresh offers are on the way.";
  newsletterForm.reset();
});
