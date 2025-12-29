// Login authentication logic
// Predefined users (in production, this would be handled by a backend)
const users = {
    // Doctors
    'dr.smith': { password: 'doctor123', type: 'doctor', name: 'Dr. Smith' },
    'dr.jones': { password: 'doctor123', type: 'doctor', name: 'Dr. Jones' },

    // Patients
    'john.doe': { password: 'patient123', type: 'patient', name: 'John Doe', id: 'P001' },
    'jane.smith': { password: 'patient123', type: 'patient', name: 'Jane Smith', id: 'P002' },
    'robert.johnson': { password: 'patient123', type: 'patient', name: 'Robert Johnson', id: 'P003' },
    'emily.davis': { password: 'patient123', type: 'patient', name: 'Emily Davis', id: 'P004' },
    'michael.brown': { password: 'patient123', type: 'patient', name: 'Michael Brown', id: 'P005' }
};

document.getElementById('loginForm').addEventListener('submit', function (e) {
    e.preventDefault();

    const username = document.getElementById('username').value.toLowerCase();
    const password = document.getElementById('password').value;
    const errorMessage = document.getElementById('error-message');

    if (users[username] && users[username].password === password) {
        // Store user info in session storage
        sessionStorage.setItem('user', JSON.stringify(users[username]));
        sessionStorage.setItem('username', username);

        // Redirect based on user type
        if (users[username].type === 'doctor') {
            window.location.href = 'doctor-patients.html';
        } else {
            window.location.href = 'patient-home.html';
        }
    } else {
        errorMessage.textContent = 'Invalid username or password';
        errorMessage.style.display = 'block';
    }
});

// Clear error message on input
document.getElementById('username').addEventListener('input', function () {
    document.getElementById('error-message').style.display = 'none';
});

document.getElementById('password').addEventListener('input', function () {
    document.getElementById('error-message').style.display = 'none';
});
