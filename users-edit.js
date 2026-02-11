const form = document.querySelector("#edit-user-form");
const nameInput = document.querySelector("#name");
const emailInput = document.querySelector("#email");
const roleSelect = document.querySelector("#role");
const statusSelect = document.querySelector("#status");
const passwordInput = document.querySelector("#password");
const confirmInput = document.querySelector("#confirm");
const errorEl = document.querySelector("#error-edit");

function setError(msg) {
    errorEl.textContent = msg;
}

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

function getEmailFromQuery() {
    const params = new URLSearchParams(window.location.search);
    return params.get("email");
}

const targetEmail = getEmailFromQuery();

let users = getUsers().map((u) => ({ status: "active", ...u }));
const idx = users.findIndex((u) => u.email === targetEmail);

if (!targetEmail || idx === -1) {
    alert("User tidak ditemukan.");
    window.location.href = "./users.html";
} else {
    const u = users[idx];
    nameInput.value = u.name || "";
    emailInput.value = u.email || "";
    roleSelect.value = u.role || "user";
    statusSelect.value = u.status || "active";
}

form.addEventListener("submit", function (e) {
    e.preventDefault();

    const name = nameInput.value.trim();
    const role = roleSelect.value;
    const status = statusSelect.value;

    const newPass = passwordInput.value;
    const confirm = confirmInput.value;

    if (!name) {
        setError("Nama wajib diisi.");
        return;
    }

    // kalau mau ganti password, harus match
    if (newPass || confirm) {
        if (newPass.length < 6) {
            setError("Password minimal 6 karakter.");
            return;
        }
        if (newPass !== confirm) {
            setError("Password baru tidak sama.");
            confirmInput.focus();
            return;
        }
    }

    setError("");

    users[idx].name = name;
    users[idx].role = role;
    users[idx].status = status;

    if (newPass) {
        users[idx].password = newPass;
    }

    saveUsers(users);

    // kalau yang diedit adalah user yang sedang login dan rolenya berubah, update localStorage role
    const currentEmail = localStorage.getItem("currentUser");
    if (currentEmail && currentEmail === users[idx].email) {
        localStorage.setItem("role", users[idx].role);
    }

    window.location.href = "./users.html";
});

confirmInput.addEventListener("input", () => setError(""));
passwordInput.addEventListener("input", () => setError(""));
