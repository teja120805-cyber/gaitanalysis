# Gait Analysis Portal - Frontend Website

A comprehensive frontend web application for doctors and patients to monitor and manage gait rehabilitation data.

## Features

### Patient Portal
- **Home Dashboard**: View personal information, current vs previous gait metrics, and progress analytics with charts
- **Record Session**: Use webcam to record gait sessions with automatic analysis (integrates with circumductions_v4_csv.py)
- **Appointment Booking**: Schedule appointments with doctors by selecting date, time, and providing reason
- **Peer Access**: Grant access to family members or caregivers via email with OTP verification

### Doctor Portal
- **Patient Overview**: View all patients with their information, last upload dates, circumduction scores, and improvement status
- **Patient Details**: Deep dive into individual patient data with detailed metrics, progress charts, and clinical notes
- **Appointment Schedule**: View all appointments organized by time with ability to mark as complete

## Getting Started

### Prerequisites
- Modern web browser (Chrome, Firefox, Edge, Safari)
- Camera access for recording gait sessions
- Local web server (optional, for testing)

### Installation

1. All files are already in the `frontend website` folder:
   ```
   frontend website/
   ├── index.html (Login page)
   ├── patient-home.html
   ├── patient-record.html
   ├── patient-appointment.html
   ├── patient-peer-access.html
   ├── doctor-patients.html
   ├── doctor-patient-detail.html
   ├── doctor-appointments.html
   ├── styles.css
   ├── login.js
   ├── patient-home.js
   ├── patient-record.js
   ├── patient-appointment.js
   ├── patient-peer-access.js
   ├── doctor-patients.js
   ├── doctor-patient-detail.js
   └── doctor-appointments.js
   ```

2. Open `index.html` in your web browser to start the application.

### Running the Application

#### Option 1: Direct File Access
- Simply double-click `index.html` to open it in your default browser

#### Option 2: Using Python HTTP Server (Recommended)
```bash
cd "c:\Users\tejte\gait_analysis\frontend website"
python -m http.server 8000
```
Then open http://localhost:8000 in your browser

#### Option 3: Using VS Code Live Server
- Install "Live Server" extension in VS Code
- Right-click on `index.html` and select "Open with Live Server"

## Login Credentials

### Doctor Accounts
- **Username**: `dr.smith` | **Password**: `doctor123`
- **Username**: `dr.jones` | **Password**: `doctor123`

### Patient Accounts
- **Username**: `john.doe` | **Password**: `patient123` (Patient ID: P001)
- **Username**: `jane.smith` | **Password**: `patient123` (Patient ID: P002)
- **Username**: `robert.johnson` | **Password**: `patient123` (Patient ID: P003)
- **Username**: `emily.davis` | **Password**: `patient123` (Patient ID: P004)
- **Username**: `michael.brown` | **Password**: `patient123` (Patient ID: P005)

## Usage Guide

### For Patients

#### Recording a Gait Session
1. Log in with patient credentials
2. Navigate to "Record" in the left sidebar
3. Click "Start Recording" button
4. Camera will activate - position yourself so full body is visible
5. Walk naturally in camera view
6. Click "Stop Recording" when done
7. System will process the video and display gait metrics:
   - Hip Abduction
   - Foot Clearance
   - Lateral Deviation
   - Right & Left Knee Angles
   - Step Length
   - Circumduction Score
8. Click "Save Results" to store the session data

#### Booking an Appointment
1. Navigate to "Appointment Booking"
2. Select desired date and time slot
3. Enter reason for appointment
4. Click "Book Appointment"
5. View confirmation and see appointment in "My Appointments" list

#### Managing Peer Access
1. Navigate to "Peer Access"
2. Enter email address of person to grant access
3. Click "Send OTP"
4. Share the OTP with the person
5. They enter OTP to verify
6. Once verified, they can access your records
7. Revoke access anytime by clicking "Revoke Access"

### For Doctors

#### Viewing Patient Overview
1. Log in with doctor credentials
2. Default view shows all patients in a table
3. Use search bar to filter patients
4. View quick stats: Patient ID, Age, Gait Type, Last Upload, Score, Status
5. Click "View Details" to see detailed patient information

#### Analyzing Patient Progress
1. Click on a patient from the overview
2. View comprehensive metrics and analytics:
   - Overall progress and improvement rate
   - Detailed gait metrics with trends
   - Progress charts (Circumduction Score, Lateral Deviation, Step Length)
3. Add clinical notes in the notes section
4. Track patient improvement over time

#### Managing Appointments
1. Navigate to "Appointment Schedule"
2. View appointments organized by morning/afternoon
3. Use date filter to view different days
4. Click "Today" to quickly return to today's schedule
5. Click "View Patient" to see patient details
6. Click "Mark Complete" when appointment is finished
7. View upcoming appointments summary

## Integration with Python Backend

The Record Session feature is designed to integrate with `circumductions_v4_csv.py`:

### Current Implementation
- Frontend records video using WebRTC
- Simulates gait analysis for demo purposes

### Production Implementation
To connect with the Python script:

1. **Backend API Server** (recommended approach):
   - Create a Flask/FastAPI server
   - Endpoint to receive video uploads
   - Run `circumductions_v4_csv.py` on uploaded video
   - Return analysis results as JSON

2. **Modify patient-record.js**:
   ```javascript
   async function processRecording() {
       const formData = new FormData();
       const videoBlob = new Blob(recordedChunks, { type: 'video/webm' });
       formData.append('video', videoBlob);
       
       const response = await fetch('/api/analyze-gait', {
           method: 'POST',
           body: formData
       });
       
       const results = await response.json();
       displayResults(results);
   }
   ```

3. **Python Backend Example** (Flask):
   ```python
   from flask import Flask, request, jsonify
   import circumductions_v4_csv as gait_analysis
   
   @app.route('/api/analyze-gait', methods=['POST'])
   def analyze_gait():
       video = request.files['video']
       results = gait_analysis.process_video(video)
       return jsonify(results)
   ```

## Data Storage

Currently uses browser localStorage for demo purposes:
- User sessions
- Gait analysis results
- Appointments
- Authorized peers
- Clinical notes

**For Production**: Replace localStorage with:
- Backend database (PostgreSQL, MongoDB, etc.)
- RESTful API for data operations
- Secure authentication (JWT tokens, OAuth)

## Browser Compatibility

- **Chrome**: ✅ Fully supported
- **Firefox**: ✅ Fully supported
- **Edge**: ✅ Fully supported
- **Safari**: ✅ Supported (may need camera permissions)

## Features

### Charts & Analytics
- Uses Chart.js for data visualization
- Real-time progress tracking
- Comparison of current vs previous metrics
- Trend analysis over multiple sessions

### Responsive Design
- Mobile-friendly interface
- Adapts to different screen sizes
- Touch-friendly controls

### Security Features
- Session-based authentication
- OTP verification for peer access
- Read-only access for authorized peers
- Logout functionality on all pages

## Troubleshooting

### Camera Not Working
- Ensure browser has camera permissions
- Check if camera is being used by another application
- Try refreshing the page
- Use Chrome or Firefox for best compatibility

### Charts Not Displaying
- Ensure Chart.js CDN is accessible
- Check browser console for errors
- Refresh the page

### Login Issues
- Verify username and password are correct
- Clear browser cache and cookies
- Try a different browser

## Future Enhancements

- [ ] Backend integration with database
- [ ] Real-time video processing with Python script
- [ ] Email notifications for appointments
- [ ] PDF report generation
- [ ] Multi-language support
- [ ] Video playback and annotation
- [ ] Exercise recommendations
- [ ] Progress milestones and achievements
- [ ] Doctor-patient messaging
- [ ] Export data to CSV/Excel

## Technologies Used

- **HTML5**: Structure and semantic markup
- **CSS3**: Styling with modern features (Grid, Flexbox)
- **JavaScript (ES6+)**: Interactive functionality
- **Chart.js**: Data visualization
- **WebRTC**: Camera access and video recording
- **LocalStorage**: Client-side data persistence

## License

This is a demonstration project for educational purposes.

## Support

For questions or issues, please contact the development team.

---

**Note**: This is a frontend-only implementation. For production use, implement a secure backend with proper database, authentication, and video processing capabilities.
