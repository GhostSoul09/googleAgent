const API_BASE = '/api';

document.addEventListener('DOMContentLoaded', () => {
    loadUsers();
    loadButtons();
    loadBindings();

    document.getElementById('createUserForm').addEventListener('submit', handleCreateUser);
    document.getElementById('createButtonForm').addEventListener('submit', handleCreateButton);
    document.getElementById('bindForm').addEventListener('submit', handleBindButton);
});

async function loadUsers() {
    const response = await fetch(`${API_BASE}/users`);
    const users = await response.json();
    const select = document.getElementById('userSelect');
    select.innerHTML = '<option value="">Select a user...</option>';
    users.forEach(user => {
        const option = document.createElement('option');
        option.value = user.id;
        option.textContent = `${user.name} (${user.email})`;
        select.appendChild(option);
    });
}

async function loadButtons() {
    const response = await fetch(`${API_BASE}/buttons`);
    const buttons = await response.json();
    const select = document.getElementById('buttonSelect');
    select.innerHTML = '<option value="">Select a button...</option>';
    buttons.forEach(button => {
        const option = document.createElement('option');
        option.value = button.id;
        option.textContent = `${button.label} [${button.actionIdentifier}]`;
        select.appendChild(option);
    });
}

async function loadBindings() {
    const usersResponse = await fetch(`${API_BASE}/users`);
    const users = await usersResponse.json();
    const container = document.getElementById('bindingsList');
    container.innerHTML = '';

    for (const user of users) {
        const card = document.createElement('div');
        card.className = 'user-card';
        
        const buttonsResponse = await fetch(`${API_BASE}/bindings/${user.id}`);
        const buttons = await buttonsResponse.json();

        let buttonsHtml = '<ul class="button-list">';
        if (buttons.length === 0) {
            buttonsHtml += '<li class="button-item">No buttons assigned</li>';
        } else {
            buttons.forEach(btn => {
                buttonsHtml += `
                    <li class="button-item">
                        ${btn.label}
                        <span class="button-badge">${btn.actionIdentifier}</span>
                    </li>
                `;
            });
        }
        buttonsHtml += '</ul>';

        card.innerHTML = `
            <h3>${user.name}</h3>
            <p>${user.email}</p>
            ${buttonsHtml}
        `;
        container.appendChild(card);
    }
}

async function handleCreateUser(e) {
    e.preventDefault();
    const name = document.getElementById('userName').value;
    const email = document.getElementById('userEmail').value;

    try {
        const response = await fetch(`${API_BASE}/users`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ name, email })
        });
        if (response.ok) {
            alert('User created successfully');
            document.getElementById('createUserForm').reset();
            loadUsers();
            loadBindings();
        } else {
            alert('Failed to create user');
        }
    } catch (error) {
        console.error('Error:', error);
        alert('Error creating user');
    }
}

async function handleCreateButton(e) {
    e.preventDefault();
    const label = document.getElementById('buttonLabel').value;
    const actionIdentifier = document.getElementById('buttonAction').value;

    try {
        const response = await fetch(`${API_BASE}/buttons`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ label, actionIdentifier })
        });
        if (response.ok) {
            alert('Button created successfully');
            document.getElementById('createButtonForm').reset();
            loadButtons();
        } else {
            alert('Failed to create button');
        }
    } catch (error) {
        console.error('Error:', error);
        alert('Error creating button');
    }
}

async function handleBindButton(e) {
    e.preventDefault();
    const userId = document.getElementById('userSelect').value;
    const buttonId = document.getElementById('buttonSelect').value;

    if (!userId || !buttonId) {
        alert('Please select both a user and a button');
        return;
    }

    try {
        const response = await fetch(`${API_BASE}/bindings`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ userId: parseInt(userId), buttonId: parseInt(buttonId) })
        });
        if (response.ok) {
            alert('Button bound to user successfully');
            document.getElementById('bindForm').reset();
            loadBindings();
        } else {
            alert('Failed to bind button');
        }
    } catch (error) {
        console.error('Error:', error);
        alert('Error binding button');
    }
}
