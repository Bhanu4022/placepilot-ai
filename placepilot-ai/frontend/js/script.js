// ================= THEME SYSTEM =================

function setTheme(theme) {
    document.body.className = theme;
    localStorage.setItem("theme", theme);
}

// ================= PAGE LOAD =================

window.onload = function () {

    // 🎨 Theme load
    const savedTheme = localStorage.getItem("theme");
    if (savedTheme) {
        document.body.className = savedTheme;
    }

    // 👤 Profile load
    loadProfileData();
    loadUserProfile();
};

// ================= LOGIN =================

function loginUser(event) {
    event.preventDefault();

    const email = document.querySelector("input[name='email']").value;
    const password = document.querySelector("input[name='password']").value;

    if (email === "" || password === "") {
        alert("Please fill all fields!");
        return false;
    }

    localStorage.setItem("isLoggedIn", true);
    localStorage.setItem("userEmail", email);

    alert("Login Successful!");

    // ✅ login.html pages folder me hai
    window.location.href = "dashboard.html";
}

// ================= SIGNUP =================

function validateSignup(name, email, password, confirmPassword) {

    if (!name || !email || !password || !confirmPassword) {
        alert("All fields are required!");
        return false;
    }

    if (password !== confirmPassword) {
        alert("Passwords do not match!");
        return false;
    }

    localStorage.setItem("isLoggedIn", true);
    localStorage.setItem("userEmail", email);
    localStorage.setItem("userName", name);

    alert("Signup Successful!");

    window.location.href = "dashboard.html";
    return false;
}

// ================= GO TO LOGIN =================

function goToLogin(event) {
    event.preventDefault();

    const isLoggedIn = localStorage.getItem("isLoggedIn");

    if (isLoggedIn) {
        window.location.href = "pages/dashboard.html";
    } else {
        alert("Please login first!");
        window.location.href = "pages/login.html";
    }
}

// ================= LOGOUT =================

function logoutUser() {
    localStorage.removeItem("isLoggedIn");

    alert("Signed Out Successfully!");

    window.location.href = "pages/login.html";
}

// ================= PROFILE SAVE =================

function saveProfile(event) {
    event.preventDefault();

    const name = document.querySelector("input[name='name']").value;
    const email = document.querySelector("input[name='email']").value;

    localStorage.setItem("userName", name);
    localStorage.setItem("userEmail", email);

    alert("Profile Saved Successfully!");

    return false;
}

// ================= LOAD PROFILE (FORM) =================

function loadProfileData() {
    const name = localStorage.getItem("userName");
    const email = localStorage.getItem("userEmail");

    const nameInput = document.querySelector("input[name='name']");
    const emailInput = document.querySelector("input[name='email']");

    if (nameInput && name) nameInput.value = name;
    if (emailInput && email) emailInput.value = email;
}

// ================= DASHBOARD PROFILE =================

function loadUserProfile() {
    const name = localStorage.getItem("userName");
    const email = localStorage.getItem("userEmail");

    const nameEl = document.getElementById("userNameDisplay");
    const emailEl = document.getElementById("userEmailDisplay");

    if (nameEl && name) nameEl.innerText = name;
    if (emailEl && email) emailEl.innerText = email;
}

// ================= SMOOTH SCROLL =================

function scrollToFeatures() {
    const section = document.getElementById("features");
    if (section) {
        section.scrollIntoView({ behavior: "smooth" });
    }
}

// ================= NAV ACTIVE =================

document.addEventListener("DOMContentLoaded", function () {
    const links = document.querySelectorAll(".nav-links a");

    links.forEach(link => {
        link.addEventListener("click", function () {
            links.forEach(l => l.classList.remove("active"));
            this.classList.add("active");
        });
    });
});

