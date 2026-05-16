// public/script.js

const API = "http://localhost:5000";

// Load Users
async function loadUsers() {

    const response = await fetch(`${API}/getUsers`);
    const users = await response.json();

    const table = document.getElementById("userTable");

    table.innerHTML = "";

    users.forEach(user => {

        table.innerHTML += `
            <tr>
                <td>${user.name}</td>
                <td>${user.email}</td>

                <td>
                    <button class="edit"
                    onclick="editUser('${user._id}')">
                    Edit
                    </button>

                    <button class="delete"
                    onclick="deleteUser('${user._id}')">
                    Delete
                    </button>
                </td>
            </tr>
        `;
    });
}

// CREATE
async function addUser() {

    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;

    await fetch(`${API}/addUser`, {

        method: "POST",

        headers: {
            "Content-Type": "application/json"
        },

        body: JSON.stringify({ name, email })
    });

    document.getElementById("name").value = "";
    document.getElementById("email").value = "";

    loadUsers();
}

// DELETE
async function deleteUser(id) {

    await fetch(`${API}/deleteUser/${id}`, {
        method: "DELETE"
    });

    loadUsers();
}

// UPDATE
async function editUser(id) {

    const name = prompt("Enter new name:");
    const email = prompt("Enter new email:");

    await fetch(`${API}/updateUser/${id}`, {

        method: "PUT",

        headers: {
            "Content-Type": "application/json"
        },

        body: JSON.stringify({ name, email })
    });

    loadUsers();
}

loadUsers();
