// Doctor Patient Detail View

// Check authentication
const user = JSON.parse(sessionStorage.getItem('user'));
if (!user || user.type !== 'doctor') {
    window.location.href = 'index.html';
}

// Get selected patient ID
const patientId = sessionStorage.getItem('selectedPatient') || 'P001';

// Sample patient data (in production, would come from backend)
const patientData = {
    'P001': {
        name: 'John Doe',
        age: 45,
        gender: 'Male',
        gaitType: 'Circumduction Gait',
        rehabStart: 'Jan 15, 2025',
        improvementRate: 15,
        currentScore: 72,
        sessionsCompleted: 24,
        lastUpload: 'Yesterday',
        metrics: {
            hipAbd: { current: 12.5, previous: 10.2, target: 15 },
            footClear: { current: 8.2, previous: 6.7, target: 10 },
            latDev: { current: 15.3, previous: 18.5, target: 12 },
            rKnee: { current: 145, previous: 140, normal: '150-160' },
            lKnee: { current: 148, previous: 145, normal: '150-160' },
            stepLength: { current: 52, previous: 48, target: 60 }
        }
    }
};

const patient = patientData[patientId] || patientData['P001'];

// Update patient information
document.getElementById('patient-name').textContent = patient.name;
document.getElementById('patient-id').textContent = patientId;
document.getElementById('patient-age').textContent = patient.age;
document.getElementById('patient-gender').textContent = patient.gender;
document.getElementById('gait-type').textContent = patient.gaitType;
document.getElementById('rehab-start').textContent = patient.rehabStart;

// Create Circumduction Score Progress Chart
const circumductionCtx = document.getElementById('circumductionChart').getContext('2d');
const circumductionChart = new Chart(circumductionCtx, {
    type: 'line',
    data: {
        labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4', 'Week 5', 'Week 6', 'Week 7', 'Week 8'],
        datasets: [{
            label: 'Circumduction Score',
            data: [52, 56, 58, 60, 63, 66, 68, 72],
            borderColor: '#2563eb',
            backgroundColor: 'rgba(37, 99, 235, 0.1)',
            tension: 0.4,
            fill: true,
            pointRadius: 5,
            pointHoverRadius: 7
        }]
    },
    options: {
        responsive: true,
        maintainAspectRatio: true,
        plugins: {
            legend: {
                display: true,
                position: 'top'
            },
            title: {
                display: false
            }
        },
        scales: {
            y: {
                beginAtZero: true,
                max: 100,
                title: {
                    display: true,
                    text: 'Score (0-100)'
                }
            }
        }
    }
});

// Lateral Deviation Trend Chart
const lateralDeviationCtx = document.getElementById('lateralDeviationChart').getContext('2d');
const lateralDeviationChart = new Chart(lateralDeviationCtx, {
    type: 'line',
    data: {
        labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4', 'Week 5', 'Week 6', 'Week 7', 'Week 8'],
        datasets: [{
            label: 'Lateral Deviation (cm)',
            data: [25, 23, 21, 20, 19, 18.5, 17, 15.3],
            borderColor: '#ef4444',
            backgroundColor: 'rgba(239, 68, 68, 0.1)',
            tension: 0.4,
            fill: true
        }]
    },
    options: {
        responsive: true,
        maintainAspectRatio: true,
        plugins: {
            legend: {
                display: true,
                position: 'top'
            }
        },
        scales: {
            y: {
                beginAtZero: true,
                title: {
                    display: true,
                    text: 'Deviation (cm)'
                }
            }
        }
    }
});

// Step Length Progress Chart
const stepLengthCtx = document.getElementById('stepLengthChart').getContext('2d');
const stepLengthChart = new Chart(stepLengthCtx, {
    type: 'line',
    data: {
        labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4', 'Week 5', 'Week 6', 'Week 7', 'Week 8'],
        datasets: [{
            label: 'Step Length (cm)',
            data: [40, 42, 44, 45, 46, 48, 50, 52],
            borderColor: '#10b981',
            backgroundColor: 'rgba(16, 185, 129, 0.1)',
            tension: 0.4,
            fill: true
        }]
    },
    options: {
        responsive: true,
        maintainAspectRatio: true,
        plugins: {
            legend: {
                display: true,
                position: 'top'
            }
        },
        scales: {
            y: {
                beginAtZero: true,
                title: {
                    display: true,
                    text: 'Length (cm)'
                }
            }
        }
    }
});

// Handle clinical note submission
document.getElementById('addNoteForm').addEventListener('submit', function (e) {
    e.preventDefault();

    const noteInput = document.getElementById('note-input');
    const noteText = noteInput.value.trim();

    if (noteText) {
        // Create note object
        const note = {
            patientId: patientId,
            author: user.name,
            date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
            content: noteText,
            timestamp: new Date().toISOString()
        };

        // Save to local storage
        let notes = JSON.parse(localStorage.getItem('clinicalNotes') || '[]');
        notes.unshift(note); // Add to beginning
        localStorage.setItem('clinicalNotes', JSON.stringify(notes));

        // Add to UI
        const notesList = document.querySelector('.notes-list');
        const noteElement = document.createElement('div');
        noteElement.className = 'note-item';
        noteElement.innerHTML = `
            <div class="note-header">
                <span class="note-date">${note.date}</span>
                <span class="note-author">${note.author}</span>
            </div>
            <p class="note-content">${note.content}</p>
        `;
        notesList.insertBefore(noteElement, notesList.firstChild);

        // Clear input
        noteInput.value = '';

        alert('Clinical note added successfully!');
    }
});

// Load existing clinical notes
function loadClinicalNotes() {
    let notes = JSON.parse(localStorage.getItem('clinicalNotes') || '[]');
    const patientNotes = notes.filter(note => note.patientId === patientId);

    if (patientNotes.length > 0) {
        const notesList = document.querySelector('.notes-list');
        // Keep existing demo notes and add saved ones
        patientNotes.forEach(note => {
            const noteElement = document.createElement('div');
            noteElement.className = 'note-item';
            noteElement.innerHTML = `
                <div class="note-header">
                    <span class="note-date">${note.date}</span>
                    <span class="note-author">${note.author}</span>
                </div>
                <p class="note-content">${note.content}</p>
            `;
            notesList.appendChild(noteElement);
        });
    }
}

// Load notes on page load
loadClinicalNotes();
