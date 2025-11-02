document.getElementById("loginForm").addEventListener("submit", function (e) {
  e.preventDefault();

  const nimInput = document.getElementById("nim").value.trim();
  const passwordInput = document.getElementById("password").value.trim();
  const errorMsg = document.getElementById("error-msg");

  const user = users.find(u => u.nim === nimInput && u.password === passwordInput);

  if (user) {
    errorMsg.textContent = "";

    // Simpan data user ke localStorage
    localStorage.setItem("loggedUser", JSON.stringify(user));

    // Arahkan ke dashboard
    window.location.href = "dashboard.html";
  } else {
    errorMsg.textContent = "NIM atau password salah!";
  }
});

