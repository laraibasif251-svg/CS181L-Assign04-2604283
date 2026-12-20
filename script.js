const checkBtn = document.getElementById("checkBtn");

checkBtn.addEventListener("click", function () {
    const studentName = document.getElementById("studentName").value.trim();
    const password = document.getElementById("passwordInput").value;
    const resultMessage = document.getElementById("resultMessage");

    if (studentName === "" || password === "") {
        resultMessage.textContent = "Please enter both your name and a password.";
        resultMessage.style.color = "red";
    } else if (password.length < 8) {
        resultMessage.textContent = "Weak Password: Use at least 8 characters.";
        resultMessage.style.color = "orange";
    } else {
        resultMessage.textContent = "Strong Password! Good job, " + studentName + ".";
        resultMessage.style.color = "green";
    }
});