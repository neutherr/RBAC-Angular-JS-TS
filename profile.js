function getUsers() {
    const raw = localStorage.getItem("users");
    if (!raw) return [];
    try {
        return JSON.parse(raw);
    } catch {
        return [];
    }
}

function getLoggedInUser() {
    const email = localStorage.getItem("currentUser");
    if (!email) return null;

    const users = getUsers();
    return users.find((u) => u.email === email) || null;
}

// Isi elemen-elemen UI kalau ada di halaman
function renderUserProfile() {
    const role = localStorage.getItem("role");
    const user = getLoggedInUser();

    // Target elemen (kalau ada)
    const nameEls = document.querySelectorAll("[data-user-name]");
    const roleEls = document.querySelectorAll("[data-user-role]");

    const nameText = user?.name || "User";
    const roleText = role || "unknown";

    nameEls.forEach((el) => (el.textContent = nameText));
    roleEls.forEach((el) => (el.textContent = roleText));
}
