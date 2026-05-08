function login() {

    // Get input values
    let username = document.getElementById("username").value;
    let password = document.getElementById("password").value;

    // Message area
    let message = document.getElementById("message");

    // Check empty fields
    if (username === "" || password === "") {

        message.style.color = "red";
        message.innerHTML = "Please fill in all fields.";

        return;
    }

    // Correct account
    if (username === "admin" && password === "12345") {

        message.style.color = "green";
        message.innerHTML = "Login Successful!";

        // Hide login form
        document.querySelector(".login-container").style.display = "none";

        // Show dashboard
        document.getElementById("dashboard").style.display = "block";

    }

    // Wrong credentials
    else {

        message.style.color = "red";
        message.innerHTML = "Invalid Username or Password.";

    }
}