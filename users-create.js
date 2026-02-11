const form = document.querySelector("#create-user-form");
const nameInput = document.querySelector("#name");
const emailInput = document.querySelector("#email");
const roleSelect = document.querySelector("#role");
const passwordInput = document.querySelector("#password");
const confirmInput = document.querySelector("#confirm");
const errorEl = document.querySelector("#error-create");

function getUsers() {
    const raw = localStorage.getItem("users");
    if (!raw) return [];
    try {
        return JSON.parse(raw);
    } catch {
        return [];
    }
}

function saveUsers(users) {
    localStorage.setItem("users", JSON.stringify(users));
}

function setError(msg) {
    errorEl.textContent = msg;
}

form.addEventListener("submit", function (e) {
    e.preventDefault();

    const name = nameInput.value.trim();
    const email = emailInput.value.trim();
    const role = roleSelect.value;
    const password = passwordInput.value;
    const confirm = confirmInput.value;

    if (!name || !email || !role || !password || !confirm) {
        setError("Semua field wajib diisi.");
        return;
    }

    if (password !== confirm) {
        setError("Password tidak sama.");
        confirmInput.focus();
        return;
    }

    let users = getUsers().map((u) => ({ status: "active", ...u }));

    const emailExists = users.some((u) => u.email === email);
    if (emailExists) {
        setError("Email sudah terdaftar.");
        return;
    }

    users.push({ name, email, role, password, status: "active" });
    saveUsers(users);

    setError("");
    window.location.href = "./users.html";
});

confirmInput.addEventListener("input", function () {
    setError("");
});
