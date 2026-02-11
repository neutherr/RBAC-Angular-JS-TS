let pendingDeleteEmail = null;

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

function normalizeUsers(users) {
    return users.map((u) => ({ status: "active", ...u }));
}

function getFilters() {
    const q = (document.querySelector("#q")?.value || "").trim().toLowerCase();
    const role = document.querySelector("#filter-role")?.value || "";
    const status = document.querySelector("#filter-status")?.value || "";
    return { q, role, status };
}

function applyFilters(users) {
    const { q, role, status } = getFilters();

    // default: sembunyikan deleted kalau status filter kosong
    const base = status ? users : users.filter((u) => u.status !== "deleted");

    return base.filter((u) => {
        const hay = `${u.name || ""} ${u.email || ""}`.toLowerCase();
        const matchQ = q ? hay.includes(q) : true;
        const matchRole = role ? u.role === role : true;
        const matchStatus = status ? u.status === status : true;
        return matchQ && matchRole && matchStatus;
    });
}

function openDeleteModal(email, name) {
    pendingDeleteEmail = email;

    const modal = document.querySelector("#delete-modal");
    const text = document.querySelector("#delete-text");
    const cancelBtn = document.querySelector("#cancel-delete");
    const confirmBtn = document.querySelector("#confirm-delete");

    if (!modal || !text || !cancelBtn || !confirmBtn) return;

    text.textContent = `Yakin ingin menghapus user: ${name} (${email}) ?`;
    modal.style.display = "flex";
}

function closeDeleteModal() {
    pendingDeleteEmail = null;
    const modal = document.querySelector("#delete-modal");
    if (modal) modal.style.display = "none";
}

function renderUsersTable() {
    const tbody = document.querySelector("#users-tbody");
    const emptyEl = document.querySelector("#users-empty");
    if (!tbody) return;

    let users = normalizeUsers(getUsers());
    saveUsers(users); // persist normalization

    const filtered = applyFilters(users);

    tbody.innerHTML = "";

    if (users.length === 0) {
        if (emptyEl) emptyEl.style.display = "block";
        return;
    } else {
        if (emptyEl) emptyEl.style.display = "none";
    }

    if (filtered.length === 0) {
        const tr = document.createElement("tr");
        tr.innerHTML = `<td colspan="6" style="color:#555;">Tidak ada hasil.</td>`;
        tbody.appendChild(tr);
        return;
    }

    filtered.forEach((u, idx) => {
        const tr = document.createElement("tr");

        let statusClass = "inactive";
        if (u.status === "active") statusClass = "active";
        if (u.status === "inactive") statusClass = "inactive";
        if (u.status === "deleted") statusClass = "deleted";

        const canRestore = u.status === "deleted";

        tr.innerHTML = `
        <td>${idx + 1}</td>
        <td>${u.name || "-"}</td>
        <td>${u.email || "-"}</td>
        <td>${u.role || "-"}</td>
        <td><span class="pill ${statusClass}">${u.status}</span></td>
        <td>
        <a class="btn-mini" href="./users-edit.html?email=${encodeURIComponent(u.email)}">Edit</a>
        ${canRestore
                ? `<button class="btn-mini" data-action="restore" data-email="${u.email}">Restore</button>`
                : `<button class="btn-mini" data-action="toggle" data-email="${u.email}">Toggle</button>
                <button class="btn-mini danger" data-action="delete" data-email="${u.email}" data-name="${encodeURIComponent(
                    u.name || ""
                )}">Hapus</button>`
            }
            </td>
    `;

        tbody.appendChild(tr);
    });
}

function handleUsersTableClick(event) {
    const btn = event.target.closest("button[data-action]");
    if (!btn) return;

    const action = btn.dataset.action;
    const email = btn.dataset.email;

    let users = normalizeUsers(getUsers());
    const idx = users.findIndex((u) => u.email === email);
    if (idx === -1) return;

    const currentEmail = localStorage.getItem("currentUser");

    if (action === "toggle") {
        users[idx].status = users[idx].status === "active" ? "inactive" : "active";
        saveUsers(users);
        renderUsersTable();
        return;
    }

    if (action === "delete") {
        if (email === currentEmail) {
            alert("Tidak bisa menghapus akun yang sedang login.");
            return;
        }
        const name = decodeURIComponent(btn.dataset.name || "");
        openDeleteModal(email, name);
        return;
    }

    if (action === "restore") {
        users[idx].status = "active";
        saveUsers(users);
        renderUsersTable();
        return;
    }
}

function confirmSoftDelete() {
    if (!pendingDeleteEmail) return;

    let users = normalizeUsers(getUsers());
    const idx = users.findIndex((u) => u.email === pendingDeleteEmail);
    if (idx === -1) {
        closeDeleteModal();
        return;
    }

    users[idx].status = "deleted";
    saveUsers(users);
    closeDeleteModal();
    renderUsersTable();
}

function initUsersPage() {
    renderUsersTable();

    document
        .querySelector("#users-tbody")
        ?.addEventListener("click", handleUsersTableClick);

    // filter listeners
    document.querySelector("#q")?.addEventListener("input", renderUsersTable);
    document
        .querySelector("#filter-role")
        ?.addEventListener("change", renderUsersTable);
    document
        .querySelector("#filter-status")
        ?.addEventListener("change", renderUsersTable);

    // modal listeners
    document.querySelector("#cancel-delete")?.addEventListener("click", closeDeleteModal);
    document.querySelector("#confirm-delete")?.addEventListener("click", confirmSoftDelete);

    // klik backdrop untuk tutup
    document.querySelector("#delete-modal")?.addEventListener("click", function (e) {
        if (e.target.id === "delete-modal") closeDeleteModal();
    });
}
