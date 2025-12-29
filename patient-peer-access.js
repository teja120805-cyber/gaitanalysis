// Patient Peer Access Management

// Check authentication
const user = JSON.parse(sessionStorage.getItem('user'));
if (!user || user.type !== 'patient') {
    window.location.href = 'index.html';
}

let pendingEmail = '';
let generatedOTP = '';

// Handle peer email submission
document.getElementById('addPeerForm').addEventListener('submit', function (e) {
    e.preventDefault();

    const email = document.getElementById('peer-email').value;
    pendingEmail = email;

    // Generate random 6-digit OTP
    generatedOTP = Math.floor(100000 + Math.random() * 900000).toString();

    console.log('Generated OTP:', generatedOTP); // For demo purposes

    // In production, send OTP via email
    alert(`OTP sent to ${email}. For demo purposes, the OTP is: ${generatedOTP}`);

    // Show OTP verification section
    document.getElementById('peer-email').value = '';
    document.getElementById('otp-email').textContent = email;
    document.getElementById('otp-verification').style.display = 'block';
    document.getElementById('access-granted').style.display = 'none';
});

// Handle OTP verification
document.getElementById('verify-otp-btn').addEventListener('click', function () {
    const enteredOTP = document.getElementById('otp-input').value;

    if (enteredOTP === generatedOTP) {
        // OTP is correct
        const peer = {
            email: pendingEmail,
            role: 'Peer',
            status: 'active',
            grantedBy: user.id,
            grantedDate: new Date().toISOString()
        };

        // Save to local storage
        let peers = JSON.parse(localStorage.getItem('authorizedPeers') || '[]');
        peers.push(peer);
        localStorage.setItem('authorizedPeers', JSON.stringify(peers));

        // Show success message
        document.getElementById('otp-verification').style.display = 'none';
        document.getElementById('access-granted').style.display = 'block';
        document.getElementById('otp-input').value = '';

        // Reload peers list
        loadAuthorizedPeers();

        // Reset after 3 seconds
        setTimeout(() => {
            document.getElementById('access-granted').style.display = 'none';
            pendingEmail = '';
            generatedOTP = '';
        }, 3000);
    } else {
        alert('Invalid OTP. Please try again.');
    }
});

// Handle OTP resend
document.getElementById('resend-otp-btn').addEventListener('click', function () {
    // Generate new OTP
    generatedOTP = Math.floor(100000 + Math.random() * 900000).toString();
    console.log('New OTP:', generatedOTP); // For demo purposes
    alert(`New OTP sent to ${pendingEmail}. For demo purposes, the OTP is: ${generatedOTP}`);
});

// Load authorized peers
function loadAuthorizedPeers() {
    const peersList = document.getElementById('peers-list');
    let peers = JSON.parse(localStorage.getItem('authorizedPeers') || '[]');

    // Filter peers for this patient
    const patientPeers = peers.filter(peer => peer.grantedBy === user.id);

    if (patientPeers.length === 0) {
        peersList.innerHTML = '<p style="text-align: center; color: #64748b;">No authorized peers yet.</p>';
        return;
    }

    // Display peers
    peersList.innerHTML = patientPeers.map((peer, index) => `
        <div class="peer-item">
            <div class="peer-info">
                <span class="peer-email">${peer.email}</span>
                <span class="peer-role">${peer.role}</span>
            </div>
            <div class="peer-actions">
                <span class="peer-status ${peer.status}">${peer.status.charAt(0).toUpperCase() + peer.status.slice(1)}</span>
                <button class="btn-revoke" onclick="revokePeerAccess('${peer.email}')">Revoke Access</button>
            </div>
        </div>
    `).join('');
}

// Revoke peer access
function revokePeerAccess(email) {
    if (confirm(`Are you sure you want to revoke access for ${email}?`)) {
        let peers = JSON.parse(localStorage.getItem('authorizedPeers') || '[]');
        peers = peers.filter(peer => !(peer.email === email && peer.grantedBy === user.id));
        localStorage.setItem('authorizedPeers', JSON.stringify(peers));
        loadAuthorizedPeers();
        alert('Access revoked successfully.');
    }
}

// Make function global for onclick handler
window.revokePeerAccess = revokePeerAccess;

// Load peers on page load
loadAuthorizedPeers();
