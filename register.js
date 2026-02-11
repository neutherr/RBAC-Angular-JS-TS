// Ambil elemen
const form = document.querySelector("form");
const nameInput = document.querySelector("#name");
const emailInput = document.querySelector("#email");
const roleSelect = document.querySelector("#role");
const passwordInput = document.querySelector("#password");
const confirmInput = document.querySelector("#confirm");
const errorConfirm = document.querySelector("#error-confirm");

// Helper error
function setConfirmError(message) {
    errorConfirm.textContent = message;
}

// Submit register
form.addEventListener("submit", function (event) {
    event.preventDefault();

    const name = nameInput.value.trim();
    const email = emailInput.value.trim();
    const role = roleSelect.value;
    const password = passwordInput.value;
    const confirm = confirmInput.value;

    // Validasi basic
    if (!name || !email || !role || !password || !confirm) {
        setConfirmError("Semua field wajib diisi.");
        return;
    }

    // Validasi password match
    if (password !== confirm) {
        setConfirmError("Password tidak sama");
        confirmInput.focus();
        return;
    }

    setConfirmError("");

    // Ambil users lama
    const usersRaw = localStorage.getItem("users");
    const users = usersRaw ? JSON.parse(usersRaw) : [];

    // Cek email duplikat
    const emailExists = users.some((u) => u.email === email);
    if (emailExists) {
        setConfirmError("Email sudah terdaftar. Silakan login.");
        return;
    }

    // Simpan user baru
    users.push({ name, email, role, password, statuus: "active" });
    localStorage.setItem("users", JSON.stringify(users));

    console.log("Register sukses");

    // Redirect ke login
    window.location.href = "./index.html";
});

// Hilangkan error saat user mengetik ulang confirm
confirmInput.addEventListener("input", function () {
    setConfirmError("");
});
