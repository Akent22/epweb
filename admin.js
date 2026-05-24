document.addEventListener("DOMContentLoaded", () => {
    renderMembers();
    renderMessages();
});

function renderMembers() {
    const tbody = document.getElementById("membersTableBody");
    // Connects directly into the registration key storage container
    const members = JSON.parse(localStorage.getItem("churchMembers")) || [];

    if (members.length === 0) {
        tbody.innerHTML = `<tr><td colspan="7" class="empty-row">No members registered in the database yet.</td></tr>`;
        return;
    }

    tbody.innerHTML = members.map((m, index) => `
        <tr>
            <td><strong>${m.fullName}</strong></td>
            <td>${m.phone}</td>
            <td>${m.email || 'N/A'}</td>
            <td>${m.baptism}</td>
            <td>${m.confirmation}</td>
            <td>${m.group}</td>
            <td><button class="delete-btn" onclick="deleteMember(${index})">Delete</button></td>
        </tr>
    `).join('');
}

function renderMessages() {
    const tbody = document.getElementById("messagesTableBody");
    const messages = JSON.parse(localStorage.getItem("contactMessages")) || [];

    if (messages.length === 0) {
        tbody.innerHTML = `<tr><td colspan="4" class="empty-row">No messages or prayer requests received.</td></tr>`;
        return;
    }

    tbody.innerHTML = messages.map(m => `
        <tr>
            <td><strong>${m.name}</strong></td>
            <td>${m.email}</td>
            <td>${m.message}</td>
            <td>${m.date}</td>
        </tr>
    `).join('');
}

// Global action handler hook for system administrators
window.deleteMember = function(index) {
    if (confirm("Are you sure you want to remove this member profile record?")) {
        let members = JSON.parse(localStorage.getItem("churchMembers")) || [];
        members.splice(index, 1);
        localStorage.setItem("churchMembers", JSON.stringify(members));
        renderMembers(); // Re-render table components natively
    }
};