const email = document.getElementById("email");
const password = document.getElementById("password");
const display = document.getElementById("display");
const check = document.getElementById("check");

check.addEventListener("click", function () {
    const emailValue = email.value.trim();
    const passwordValue = password.value.trim();

    if (emailValue === "" || passwordValue === "") {
        display.value = "Invalid credentials";
        display.style.color = "red";
        return;
    }

    if (!email.validity.valid) {
        display.value = "Please enter a valid email";
        display.style.color = "red";
        return;
    }

    display.value = "Logged in Successfully";
    display.style.color = "green";
});