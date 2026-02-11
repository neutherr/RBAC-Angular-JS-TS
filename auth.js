function getRole() {
    return localStorage.getItem("role");
}

function getCurrentUserEmail() {
    return localStorage.getItem("currentUser");
}

function requireLogin() {
    const role = getRole();
    if (!role) {
        window.location.href = "./index.html";
    }
}

function requireAdmin() {
    requireLogin();
    if (getRole() !== "admin") {
        window.location.href = "./dashboard-user.html";
    }
}

function logout() {
    localStorage.removeItem("role");
    localStorage.removeItem("currentUser");
    window.location.href = "./index.html";
}
