<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Login & Signup</title>
  <style>
    body {
      margin: 0;
      font-family: Arial, sans-serif;
      background: #f0f0f0;
      display: flex;
      justify-content: center;
      align-items: center;
      height: 100vh;
    }

    .container {
      background: #fff;
      padding: 30px;
      width: 350px;
      border-radius: 15px;
      box-shadow: 0 0 15px rgba(0,0,0,0.1);
      text-align: center;
    }

    input {
      width: 90%;
      padding: 12px;
      margin: 10px 0;
      border: 1px solid #ccc;
      border-radius: 10px;
      font-size: 15px;
    }

    button {
      width: 95%;
      padding: 12px;
      background: #4a68ff;
      border: none;
      border-radius: 10px;
      font-size: 16px;
      color: white;
      cursor: pointer;
      margin-top: 10px;
    }

    button:hover {
      background: #304ce0;
    }

    .toggle {
      color: #4a68ff;
      cursor: pointer;
      margin-top: 10px;
      display: inline-block;
    }
  </style>
</head>
<body>

<div class="container">
  <h2 id="formTitle">Login</h2>

  <input type="text" id="email" placeholder="Email" />
  <input type="password" id="password" placeholder="Password" />

  <button onclick="submitForm()" id="mainBtn">Login</button>

  <p class="toggle" onclick="toggleForm()">Create an Account</p>
</div>

<script>
  let isLogin = true;

  function toggleForm() {
    isLogin = !isLogin;
    if(isLogin) {
      document.getElementById("formTitle").innerText = "Login";
      document.getElementById("mainBtn").innerText = "Login";
      document.querySelector('.toggle').innerText = "Create an Account";
    } else {
      document.getElementById("formTitle").innerText = "Sign Up";
      document.getElementById("mainBtn").innerText = "Sign Up";
      document.querySelector('.toggle').innerText = "Already have an account? Login";
    }
  }

  function submitForm() {
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    if(email === "" || password === "") {
      alert("Please fill out all fields.");
      return;
    }

    if(isLogin) {
      let storedEmail = localStorage.getItem("email");
      let storedPassword = localStorage.getItem("password");

      if(email === storedEmail && password === storedPassword) {
        alert("Login successful!");
      } else {
        alert("Incorrect email or password");
      }
    } else {
      localStorage.setItem("email", email);
      localStorage.setItem("password", password);
      alert("Account created successfully!");
      toggleForm();
    }
  }
</script>

</body>
</html>
