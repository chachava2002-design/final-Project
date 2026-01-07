export function initValidation() {
  const form = document.getElementById("login-form");
  const togglePass = document.getElementById("toggle-pass");
  const passwordInput = document.getElementById("password");

  togglePass.addEventListener("click", () => {
    const type = passwordInput.type === "password" ? "text" : "password";
    passwordInput.type = type;
    togglePass.textContent = type === "password" ? "Show" : "Hide";
  });

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const email = document.getElementById("email").value;
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(email)) {
      alert("Please enter a valid email");
    } else {
      alert("Success!");
    }
  });
}
