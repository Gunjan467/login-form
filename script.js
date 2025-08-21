// Registration
document.getElementById("registerForm")?.addEventListener("submit", function(e) {
  e.preventDefault();
  let username = document.getElementById("username").value;
  let password = document.getElementById("password").value;

  localStorage.setItem("username", username);
  localStorage.setItem("password", password);
  alert("Registration successful! You can now login.");
  window.location.href = "index.html";
});

// Login
document.getElementById("loginForm")?.addEventListener("submit", function(e) {
  e.preventDefault();
  let loginUsername = document.getElementById("loginUsername").value;
  let loginPassword = document.getElementById("loginPassword").value;

  let storedUsername = localStorage.getItem("username");
  let storedPassword = localStorage.getItem("password");

  if (loginUsername === storedUsername && loginPassword === storedPassword) {
    alert("Login successful! 🎉");
  } else {
    alert("Invalid username or password ❌");
  }
});
