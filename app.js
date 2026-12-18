// Spark Academy Application

function loginUser() { const username = document.getElementById("username").value.trim(); const password = document.getElementById("password").value;

const message = document.getElementById("message"); if (username === "" || password === "") { message.innerText = "Please enter username and password."; return; } message.innerText = "Login system is being configured. Please wait."; 

}

function logout() { document.getElementById("dashboard").style.display = "none"; document.getElementById("login").style.display = "block"; }

