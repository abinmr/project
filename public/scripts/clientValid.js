const form = document.getElementById("form");
const email = document.getElementById("email");
const password = document.getElementById("password");
const emailError = document.getElementById("email-error");
const passwordError = document.getElementById("password-error");

form.addEventListener("submit", (e) => {
    emailError.innerText = "";
    passwordError.innerText = "";
    password.style.borderColor = "#ddd";
    const emailValue = email.value.trim();

    if (emailValue === "") {
        emailError.innerText = "Email is required";
        e.preventDefault();
        return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailValue)) {
        emailError.innerText = "Enter a valid email address";
        e.preventDefault();
        return;
    }

    const value = password.value;

    if (value.length < 8) {
        passwordError.textContent = "Password must be at least 8 characters";
        e.preventDefault();
        return;
    }

    const numberCount = value.replace(/[^0-9]/g, "").length;
    if (numberCount < 2) {
        passwordError.textContent = "Password must contain at least 2 numbers";
        password.style.borderColor = "red";
        e.preventDefault();
        return;
    }

    const specialCharRegex = /[!@#$%^&*()_+\-=[\]{};':"\\|,.<>/?]/;
    if (!specialCharRegex.test(value)) {
        passwordError.textContent = "Password must contain 1 special character";
        e.preventDefault();
        return;
    }
});
