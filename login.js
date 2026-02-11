const form = document.querySelector("form");
const emailInput = document.querySelector("#email");
const passwordInput = document.querySelector("#password");
const roleSelect = document.querySelector("#role");
const errorLogin = document.querySelector("#error-login");

function setError(message) {
    errorLogin.textContent = message;
}

form.addEventListener("submit", function (event) {
    event.preventDefault();

    const email = emailInput.value.trim();
    const password = passwordInput.value;
    const role = roleSelect.value;

    if (!email || !password || !role) {
        setError("Email, password, dan role wajib diisi.");
        return;
    }

    const usersRaw = localStorage.getItem("users");
    if (!usersRaw) {
        setError("Belum ada akun. Silakan register dulu.");
        return;
    }

    let users = [];
    try {
        users = JSON.parse(usersRaw);
    } catch (e) {
        setError("Data akun rusak. Silakan register ulang.");
        return;
    }

    const foundUser = users.find(
        (u) => u.email === email && u.password === password && u.role === role
    );

    if (!foundUser) {
        setError("Email / Password / Role salah.");
        return;
    }

    // login sukses
    setError("");
    localStorage.setItem("role", role);
    localStorage.setItem("currentUser", email);

    if (role === "admin") {
        window.location.href = "./dashboard.html";
    } else {
        window.location.href = "./dashboard-user.html";
    }
});

// hilangkan error saat user mengetik
[emailInput, passwordInput, roleSelect].forEach((el) => {
    el.addEventListener("input", () => setError(""));
    el.addEventListener("change", () => setError(""));
});
