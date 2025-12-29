// Doctor Patients Overview

// Check authentication
const user = JSON.parse(sessionStorage.getItem('user'));
if (!user || user.type !== 'doctor') {
    window.location.href = 'index.html';
}

// Search functionality
document.getElementById('search-patients').addEventListener('input', function (e) {
    const searchTerm = e.target.value.toLowerCase();
    const rows = document.querySelectorAll('.patient-row');

    rows.forEach(row => {
        const text = row.textContent.toLowerCase();
        if (text.includes(searchTerm)) {
            row.style.display = '';
        } else {
            row.style.display = 'none';
        }
    });
});

// View patient details
function viewPatient(patientId) {
    // Store patient ID in session storage
    sessionStorage.setItem('selectedPatient', patientId);
    // Navigate to patient detail page
    window.location.href = 'doctor-patient-detail.html';
}

// Make function global for onclick handlers
window.viewPatient = viewPatient;

// Load patients data (in production, this would come from backend API)
function loadPatients() {
    // Sample data - would be fetched from backend
    const patients = [
        {
            id: 'P001',
            name: 'John Doe',
            age: 45,
            gaitType: 'Circumduction Gait',
            lastUpload: 'Dec 6, 2025',
            score: 72,
            status: 'improving'
        },
        {
            id: 'P002',
            name: 'Jane Smith',
            age: 52,
            gaitType: 'Hemiplegic Gait',
            lastUpload: 'Dec 5, 2025',
            score: 65,
            status: 'stable'
        },
        {
            id: 'P003',
            name: 'Robert Johnson',
            age: 38,
            gaitType: 'Steppage Gait',
            lastUpload: 'Dec 3, 2025',
            score: 58,
            status: 'attention'
        },
        {
            id: 'P004',
            name: 'Emily Davis',
            age: 61,
            gaitType: 'Parkinsonian Gait',
            lastUpload: 'Dec 7, 2025',
            score: 78,
            status: 'improving'
        },
        {
            id: 'P005',
            name: 'Michael Brown',
            age: 47,
            gaitType: 'Ataxic Gait',
            lastUpload: 'Nov 30, 2025',
            score: 62,
            status: 'stable'
        }
    ];

    const tbody = document.getElementById('patients-tbody');
    tbody.innerHTML = patients.map(patient => {
        const scoreClass = patient.score >= 70 ? 'good' : patient.score >= 60 ? 'moderate' : 'poor';

        return `
            <tr class="patient-row" data-patient-id="${patient.id}">
                <td>${patient.id}</td>
                <td>${patient.name}</td>
                <td>${patient.age}</td>
                <td>${patient.gaitType}</td>
                <td>${patient.lastUpload}</td>
                <td><span class="score ${scoreClass}">${patient.score}</span></td>
                <td><span class="status-badge ${patient.status}">${patient.status.charAt(0).toUpperCase() + patient.status.slice(1)}</span></td>
                <td><button class="btn-view" onclick="viewPatient('${patient.id}')">View Details</button></td>
            </tr>
        `;
    }).join('');
}

// Load patients on page load
loadPatients();
