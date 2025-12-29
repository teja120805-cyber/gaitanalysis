// Doctor Appointments Schedule

// Check authentication
const user = JSON.parse(sessionStorage.getItem('user'));
if (!user || user.type !== 'doctor') {
    window.location.href = 'index.html';
}

// Set today's date in the filter
const today = new Date();
const todayString = today.toISOString().split('T')[0];
document.getElementById('filter-date').value = todayString;
updateSelectedDate(today);

// Today button handler
document.getElementById('today-btn').addEventListener('click', function () {
    const today = new Date();
    document.getElementById('filter-date').value = today.toISOString().split('T')[0];
    updateSelectedDate(today);
    loadAppointmentsForDate(today);
});

// Date filter change handler
document.getElementById('filter-date').addEventListener('change', function (e) {
    const selectedDate = new Date(e.target.value + 'T00:00:00');
    updateSelectedDate(selectedDate);
    loadAppointmentsForDate(selectedDate);
});

// Update selected date display
function updateSelectedDate(date) {
    const formatted = date.toLocaleDateString('en-US', {
        month: 'long',
        day: 'numeric',
        year: 'numeric'
    });
    document.getElementById('selected-date').textContent = formatted;
}

// Load appointments for selected date
function loadAppointmentsForDate(date) {
    // Get all appointments from storage
    let allAppointments = JSON.parse(localStorage.getItem('appointments') || '[]');

    // Filter for selected date
    const dateString = date.toISOString().split('T')[0];
    const dayAppointments = allAppointments.filter(apt => apt.date === dateString);

    // Update summary
    updateSummary(dayAppointments);

    // Display appointments timeline
    displayAppointmentsTimeline(dayAppointments);
}

// Update summary cards
function updateSummary(appointments) {
    const total = appointments.length;
    const pending = appointments.filter(apt => apt.status === 'pending').length;
    const completed = appointments.filter(apt => apt.status === 'completed').length;

    document.querySelector('.summary-card:nth-child(1) .summary-number').textContent = total;
    document.querySelector('.summary-card:nth-child(2) .summary-number').textContent = pending;
    document.querySelector('.summary-card:nth-child(3) .summary-number').textContent = completed;
}

// Display appointments in timeline
function displayAppointmentsTimeline(appointments) {
    const timelineContainer = document.querySelector('.timeline-container');

    if (appointments.length === 0) {
        timelineContainer.innerHTML = '<div class="no-appointments" style="display: block; text-align: center; padding: 40px;"><p>No appointments scheduled for this date.</p></div>';
        return;
    }

    // Group by time of day
    const morning = appointments.filter(apt => {
        const hour = parseInt(apt.time.split(':')[0]);
        return hour < 12;
    });

    const afternoon = appointments.filter(apt => {
        const hour = parseInt(apt.time.split(':')[0]);
        return hour >= 12;
    });

    let html = '';

    if (morning.length > 0) {
        html += '<div class="time-block"><h3 class="time-block-header">Morning</h3>';
        html += morning.map(apt => createAppointmentHTML(apt)).join('');
        html += '</div>';
    }

    if (afternoon.length > 0) {
        html += '<div class="time-block"><h3 class="time-block-header">Afternoon</h3>';
        html += afternoon.map(apt => createAppointmentHTML(apt)).join('');
        html += '</div>';
    }

    timelineContainer.innerHTML = html;
}

// Create HTML for appointment item
function createAppointmentHTML(apt) {
    const formattedTime = formatTime(apt.time);

    return `
        <div class="appointment-item-schedule">
            <div class="appointment-time">${formattedTime}</div>
            <div class="appointment-details">
                <div class="appointment-patient">
                    <span class="patient-name">${apt.patientName}</span>
                    <span class="patient-id">${apt.patientId}</span>
                </div>
                <div class="appointment-reason">${apt.reason}</div>
                <div class="appointment-actions">
                    <button class="btn-small btn-view" onclick="viewPatient('${apt.patientId}')">View Patient</button>
                    <button class="btn-small btn-complete" onclick="markComplete('${apt.timestamp}')">Mark Complete</button>
                </div>
            </div>
            <div class="appointment-status-indicator ${apt.status}"></div>
        </div>
    `;
}

// Format time from 24h to 12h
function formatTime(time) {
    const [hours, minutes] = time.split(':');
    const hour = parseInt(hours);
    const ampm = hour >= 12 ? 'PM' : 'AM';
    const displayHour = hour % 12 || 12;
    return `${displayHour}:${minutes} ${ampm}`;
}

// View patient details
function viewPatient(patientId) {
    sessionStorage.setItem('selectedPatient', patientId);
    window.location.href = 'doctor-patient-detail.html';
}

// Mark appointment as complete
function markComplete(timestamp) {
    let appointments = JSON.parse(localStorage.getItem('appointments') || '[]');
    const aptIndex = appointments.findIndex(apt => apt.timestamp === timestamp);

    if (aptIndex !== -1) {
        appointments[aptIndex].status = 'completed';
        localStorage.setItem('appointments', JSON.stringify(appointments));

        // Reload current view
        const selectedDate = new Date(document.getElementById('filter-date').value + 'T00:00:00');
        loadAppointmentsForDate(selectedDate);

        alert('Appointment marked as completed!');
    }
}

// Make functions global for onclick handlers
window.viewPatient = viewPatient;
window.markComplete = markComplete;

// Load today's appointments on page load
loadAppointmentsForDate(today);

// Load upcoming appointments summary
function loadUpcomingAppointments() {
    // This would show appointments for the next few days
    // Implementation can be expanded based on requirements
}

loadUpcomingAppointments();
