// Patient Record Page - Camera integration and gait analysis

// Check authentication
const user = JSON.parse(sessionStorage.getItem('user'));
if (!user || user.type !== 'patient') {
    window.location.href = 'index.html';
}

let webcamStream = null;
let isRecording = false;
let recordedChunks = [];
let mediaRecorder = null;

const webcam = document.getElementById('webcam');
const canvas = document.getElementById('canvas');
const startBtn = document.getElementById('startBtn');
const stopBtn = document.getElementById('stopBtn');
const statusIndicator = document.getElementById('status-indicator');
const resultsContainer = document.getElementById('results-container');
const saveBtn = document.getElementById('saveBtn');

// Initialize webcam
async function initWebcam() {
    try {
        webcamStream = await navigator.mediaDevices.getUserMedia({
            video: { width: 1280, height: 720 },
            audio: false
        });
        webcam.srcObject = webcamStream;
        statusIndicator.textContent = 'Ready to Record';
        statusIndicator.style.backgroundColor = 'rgba(16, 185, 129, 0.8)';
    } catch (error) {
        console.error('Error accessing webcam:', error);
        statusIndicator.textContent = 'Camera Access Denied';
        statusIndicator.style.backgroundColor = 'rgba(239, 68, 68, 0.8)';
        alert('Please allow camera access to record gait analysis sessions.');
    }
}

// Start recording
startBtn.addEventListener('click', async function () {
    if (!webcamStream) {
        await initWebcam();
    }

    isRecording = true;
    recordedChunks = [];

    // Setup media recorder
    mediaRecorder = new MediaRecorder(webcamStream, {
        mimeType: 'video/webm;codecs=vp8'
    });

    mediaRecorder.ondataavailable = function (event) {
        if (event.data.size > 0) {
            recordedChunks.push(event.data);
        }
    };

    mediaRecorder.onstop = processRecording;
    mediaRecorder.start();

    // UI updates
    startBtn.style.display = 'none';
    stopBtn.style.display = 'inline-block';
    statusIndicator.textContent = 'Recording...';
    statusIndicator.style.backgroundColor = 'rgba(239, 68, 68, 0.8)';
    resultsContainer.style.display = 'none';
});

// Stop recording
stopBtn.addEventListener('click', function () {
    if (mediaRecorder && isRecording) {
        mediaRecorder.stop();
        isRecording = false;

        // UI updates
        stopBtn.style.display = 'none';
        startBtn.style.display = 'inline-block';
        statusIndicator.textContent = 'Processing...';
        statusIndicator.style.backgroundColor = 'rgba(245, 158, 11, 0.8)';
    }
});

// Process the recorded video
// In production, this would send the video to a backend running the circumductions_v4_csv.py script
function processRecording() {
    // Simulate processing time
    setTimeout(() => {
        // These values would come from the Python script analysis
        // For demo purposes, we're using simulated values
        const analysisResults = simulateGaitAnalysis();

        // Display results
        displayResults(analysisResults);

        statusIndicator.textContent = 'Analysis Complete';
        statusIndicator.style.backgroundColor = 'rgba(16, 185, 129, 0.8)';
    }, 2000);
}

// Simulate gait analysis (this would actually call the Python backend)
function simulateGaitAnalysis() {
    // These values would come from circumductions_v4_csv.py
    return {
        hipAbduction: (Math.random() * 5 + 10).toFixed(1),
        footClearance: (Math.random() * 3 + 6).toFixed(1),
        lateralDeviation: (Math.random() * 5 + 13).toFixed(1),
        rightKneeAngle: Math.floor(Math.random() * 15 + 140),
        leftKneeAngle: Math.floor(Math.random() * 15 + 140),
        stepLength: Math.floor(Math.random() * 10 + 48),
        circumductionScore: Math.floor(Math.random() * 20 + 65)
    };
}

// Display analysis results
function displayResults(results) {
    document.getElementById('result-hip-abd').textContent = results.hipAbduction + '°';
    document.getElementById('result-foot-clear').textContent = results.footClearance + ' cm';
    document.getElementById('result-lat-dev').textContent = results.lateralDeviation + ' cm';
    document.getElementById('result-r-knee').textContent = results.rightKneeAngle + '°';
    document.getElementById('result-l-knee').textContent = results.leftKneeAngle + '°';
    document.getElementById('result-step-length').textContent = results.stepLength + ' cm';
    document.getElementById('result-circ-score').textContent = results.circumductionScore;

    resultsContainer.style.display = 'block';
}

// Save results
saveBtn.addEventListener('click', function () {
    // In production, this would save to a database
    const results = {
        timestamp: new Date().toISOString(),
        patientId: user.id,
        hipAbduction: document.getElementById('result-hip-abd').textContent,
        footClearance: document.getElementById('result-foot-clear').textContent,
        lateralDeviation: document.getElementById('result-lat-dev').textContent,
        rightKneeAngle: document.getElementById('result-r-knee').textContent,
        leftKneeAngle: document.getElementById('result-l-knee').textContent,
        stepLength: document.getElementById('result-step-length').textContent,
        circumductionScore: document.getElementById('result-circ-score').textContent
    };

    // Save to local storage for demo
    let savedResults = JSON.parse(localStorage.getItem('gaitResults') || '[]');
    savedResults.push(results);
    localStorage.setItem('gaitResults', JSON.stringify(savedResults));

    alert('Results saved successfully!');

    // Optionally redirect to home
    setTimeout(() => {
        window.location.href = 'patient-home.html';
    }, 1000);
});

// Initialize webcam on page load
initWebcam();

// Cleanup on page unload
window.addEventListener('beforeunload', function () {
    if (webcamStream) {
        webcamStream.getTracks().forEach(track => track.stop());
    }
});
