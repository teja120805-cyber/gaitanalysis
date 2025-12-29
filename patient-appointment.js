// Patient Appointment Booking

// Check authentication
const user = JSON.parse(sessionStorage.getItem('user'));
if (!user || user.type !== 'patient') {
    window.location.href = 'index.html';
}

// Set minimum date to today
const today = new Date().toISOString().split('T')[0];
document.getElementById('appointment-date').setAttribute('min', today);

// Handle form submission
document.getElementById('appointmentForm').addEventListener('submit', function (e) {
    e.preventDefault();

    const date = document.getElementById('appointment-date').value;
    const time = document.getElementById('appointment-time').value;
    const reason = document.getElementById('appointment-reason').value;

    // Create appointment object
    const appointment = {
        patientId: user.id,
        patientName: user.name,
        date: date,
        time: time,
        reason: reason,
        status: 'pending',
        timestamp: new Date().toISOString()
    };

    // Save to local storage (in production, this would be saved to backend)
    let appointments = JSON.parse(localStorage.getItem('appointments') || '[]');
    appointments.push(appointment);
    localStorage.setItem('appointments', JSON.stringify(appointments));

    // Show confirmation
    const formattedDate = new Date(date).toLocaleDateString('en-US', {
        month: 'long',
        day: 'numeric',
        year: 'numeric'
    });
    const formattedTime = formatTime(time);

    document.getElementById('confirmation-details').textContent =
        `Your appointment has been scheduled for ${formattedDate} at ${formattedTime}.`;

    // Hide form, show confirmation
    document.getElementById('appointmentForm').style.display = 'none';
    document.getElementById('appointment-confirmation').style.display = 'block';

    // Reload appointments list
    loadAppointments();

    // Reset form and UI after 3 seconds
    setTimeout(() => {
        document.getElementById('appointmentForm').reset();
        document.getElementById('appointmentForm').style.display = 'block';
        document.getElementById('appointment-confirmation').style.display = 'none';
    }, 3000);
});

// Format time from 24h to 12h format
function formatTime(time) {
    const [hours, minutes] = time.split(':');
    const hour = parseInt(hours);
    const ampm = hour >= 12 ? 'PM' : 'AM';
    const displayHour = hour % 12 || 12;
    return `${displayHour}:${minutes} ${ampm}`;
}

// Load patient's appointments
function loadAppointments() {
    const appointmentsList = document.getElementById('appointments-list');
    let appointments = JSON.parse(localStorage.getItem('appointments') || '[]');

    // Filter appointments for this patient
    const patientAppointments = appointments.filter(apt => apt.patientId === user.id);

    if (patientAppointments.length === 0) {
        appointmentsList.innerHTML = '<p style="text-align: center; color: #64748b;">No appointments scheduled yet.</p>';
        return;
    }

    // Sort by date (newest first)
    patientAppointments.sort((a, b) => new Date(b.date) - new Date(a.date));

    // Display appointments
    appointmentsList.innerHTML = patientAppointments.map(apt => {
        const formattedDate = new Date(apt.date).toLocaleDateString('en-US', {
            month: 'short',
            day: 'numeric',
            year: 'numeric'
        });
        const formattedTime = formatTime(apt.time);

        return `
            <div class="appointment-item">
                <div>
                    <div class="appointment-date">${formattedDate} - ${formattedTime}</div>
                    <div class="appointment-reason">${apt.reason}</div>
                </div>
                <span class="appointment-status ${apt.status}">${apt.status.charAt(0).toUpperCase() + apt.status.slice(1)}</span>
            </div>
        `;
    }).join('');
}

// Load appointments on page load
loadAppointments();
