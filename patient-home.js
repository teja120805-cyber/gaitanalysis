// Patient Home Page - Dashboard with analytics and charts

// Check authentication
const user = JSON.parse(sessionStorage.getItem('user'));
if (!user || user.type !== 'patient') {
    window.location.href = 'index.html';
}

// Update patient name in header
document.getElementById('patient-name').textContent = user.name;
document.getElementById('patient-name-detail').textContent = user.name;

// Sample data - in production, this would come from a backend API
const patientData = {
    'P001': {
        age: '45 years',
        gender: 'Male',
        rehabStart: 'Jan 15, 2025',
        gaitType: 'Circumduction Gait',
        currentMetrics: {
            hipAbd: 12.5,
            footClear: 8.2,
            latDev: 15.3,
            rKnee: 145,
            lKnee: 148,
            stepLength: 52,
            circScore: 72
        },
        previousMetrics: {
            hipAbd: 10.2,
            footClear: 6.7,
            latDev: 18.5,
            rKnee: 140,
            lKnee: 145,
            stepLength: 48,
            circScore: 64
        }
    }
};

// Get patient ID from user
const patientId = user.id || 'P001';
const data = patientData[patientId];

if (data) {
    // Update profile information
    document.getElementById('patient-age').textContent = data.age;
    document.getElementById('patient-gender').textContent = data.gender;
    document.getElementById('rehab-start').textContent = data.rehabStart;
    document.getElementById('gait-type').textContent = data.gaitType;

    // Update current metrics
    document.getElementById('hip-abd-current').textContent = data.currentMetrics.hipAbd + '°';
    document.getElementById('foot-clear-current').textContent = data.currentMetrics.footClear + ' cm';
    document.getElementById('lat-dev-current').textContent = data.currentMetrics.latDev + ' cm';
    document.getElementById('r-knee-current').textContent = data.currentMetrics.rKnee + '°';
    document.getElementById('l-knee-current').textContent = data.currentMetrics.lKnee + '°';
    document.getElementById('step-length-current').textContent = data.currentMetrics.stepLength + ' cm';
    document.getElementById('circ-score-current').textContent = data.currentMetrics.circScore;

    // Update previous metrics
    document.getElementById('hip-abd-previous').textContent = data.previousMetrics.hipAbd + '°';
    document.getElementById('foot-clear-previous').textContent = data.previousMetrics.footClear + ' cm';
    document.getElementById('lat-dev-previous').textContent = data.previousMetrics.latDev + ' cm';
    document.getElementById('r-knee-previous').textContent = data.previousMetrics.rKnee + '°';
    document.getElementById('l-knee-previous').textContent = data.previousMetrics.lKnee + '°';
    document.getElementById('step-length-previous').textContent = data.previousMetrics.stepLength + ' cm';
    document.getElementById('circ-score-previous').textContent = data.previousMetrics.circScore;

    // Calculate and display changes
    const hipAbdChange = (data.currentMetrics.hipAbd - data.previousMetrics.hipAbd).toFixed(1);
    const footClearChange = (data.currentMetrics.footClear - data.previousMetrics.footClear).toFixed(1);
    const latDevChange = (data.currentMetrics.latDev - data.previousMetrics.latDev).toFixed(1);
    const rKneeChange = data.currentMetrics.rKnee - data.previousMetrics.rKnee;
    const lKneeChange = data.currentMetrics.lKnee - data.previousMetrics.lKnee;
    const stepLengthChange = data.currentMetrics.stepLength - data.previousMetrics.stepLength;
    const circScoreChange = data.currentMetrics.circScore - data.previousMetrics.circScore;

    document.getElementById('hip-abd-change').textContent = (hipAbdChange > 0 ? '+' : '') + hipAbdChange + '°';
    document.getElementById('foot-clear-change').textContent = (footClearChange > 0 ? '+' : '') + footClearChange + ' cm';
    document.getElementById('lat-dev-change').textContent = (latDevChange > 0 ? '+' : '') + latDevChange + ' cm';
    document.getElementById('r-knee-change').textContent = (rKneeChange > 0 ? '+' : '') + rKneeChange + '°';
    document.getElementById('l-knee-change').textContent = (lKneeChange > 0 ? '+' : '') + lKneeChange + '°';
    document.getElementById('step-length-change').textContent = (stepLengthChange > 0 ? '+' : '') + stepLengthChange + ' cm';
    document.getElementById('circ-score-change').textContent = (circScoreChange > 0 ? '+' : '') + circScoreChange;
}

// Lateral Deviation Chart
const latDeviationCtx = document.getElementById('lateralDeviationChart').getContext('2d');
const lateralDeviationChart = new Chart(latDeviationCtx, {
    type: 'line',
    data: {
        labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4', 'Week 5', 'Week 6', 'Week 7', 'Week 8'],
        datasets: [{
            label: 'Lateral Deviation (cm)',
            data: [25, 23, 21, 20, 19, 18.5, 17, 15.3],
            borderColor: '#2563eb',
            backgroundColor: 'rgba(37, 99, 235, 0.1)',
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

// Step Length Chart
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
