// Get form and error message
const form = document.getElementById("loginForm");
const errorMsg = document.getElementById("errorMsg");

// Dummy credentials
const validUser = "admin";
const validPass = "12345";

// Add submit event
form.addEventListener("submit", function(e) {
  e.preventDefault(); // prevent page reload

  const username = document.getElementById("username").value;
  const password = document.getElementById("password").value;

  if (username === validUser && password === validPass) {
    alert("Login Successful ✅");
    window.location.href = "welcome.html"; // redirect after login
  } else {
    errorMsg.textContent = "Invalid Username or Password ❌";
  }
});
