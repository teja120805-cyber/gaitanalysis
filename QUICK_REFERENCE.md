# Gait Analysis Portal - Quick Reference

## 🔐 Login Page (index.html)
**Entry point for all users**
- Username and password authentication
- Automatic redirect based on user type (doctor/patient)
- Error handling for invalid credentials

---

## 👨‍⚕️ DOCTOR PORTAL

### 1. Patient Overview (doctor-patients.html)
**Main dashboard for doctors**
- **Features**:
  - Searchable patient list table
  - View all patients with key metrics
  - Click to view detailed patient information
  - Color-coded scores (Good/Moderate/Poor)
  - Status badges (Improving/Stable/Needs Attention)

- **Displayed Information**:
  - Patient ID
  - Name
  - Age
  - Gait Type
  - Last Upload Date
  - Circumduction Score
  - Status

### 2. Patient Detail View (doctor-patient-detail.html)
**Comprehensive patient analysis**
- **Patient Information Section**:
  - Profile photo
  - Personal details (age, gender, rehab start date)
  - Gait type classification

- **Progress Overview Cards**:
  - Improvement Rate (last 30 days)
  - Current Circumduction Score
  - Sessions Completed
  - Last Upload Date

- **Detailed Metrics Analysis**:
  - Hip Abduction (current, previous, target)
  - Foot Clearance (current, previous, target)
  - Lateral Deviation (current, previous, target)
  - Right & Left Knee Angles
  - Step Length (current, previous, target)
  - Trend indicators (↑ improvement / ↓ decline)

- **Charts & Visualizations**:
  - Circumduction Score Progress (line chart)
  - Lateral Deviation Trend (line chart)
  - Step Length Progress (line chart)

- **Clinical Notes Section**:
  - Add new notes with timestamp
  - View historical notes
  - Notes include date and author

### 3. Appointment Schedule (doctor-appointments.html)
**Manage daily appointments**
- **Summary Cards**:
  - Today's Appointments (total count)
  - Pending Appointments
  - Completed Appointments

- **Timeline View**:
  - Organized by Morning/Afternoon
  - Each appointment shows:
    - Time
    - Patient name and ID
    - Reason for appointment
    - Status indicator (pending/completed)
  - Actions:
    - View Patient (navigate to detail view)
    - Mark Complete

- **Date Filter**:
  - Select any date
  - "Today" quick button
  - View upcoming appointments

---

## 🧑‍⚕️ PATIENT PORTAL

### 1. Home Dashboard (patient-home.html)
**Patient's main view**
- **Profile Section**:
  - Patient photo
  - Personal information:
    - Age
    - Gender
    - Rehab start date
    - Gait type

- **Gait Metrics Comparison**:
  Seven metric cards showing:
  - Hip Abduction
  - Foot Clearance
  - Lateral Deviation
  - Right Knee Angle
  - Left Knee Angle
  - Step Length
  - **Circumduction Score** (highlighted)
  
  Each card displays:
  - Current value
  - Previous value
  - Change indicator (positive/negative)

- **Analytics Charts**:
  - Lateral Deviation Over Time
  - Step Length Progress

### 2. Record Session (patient-record.html)
**Gait recording and analysis**
- **Camera View**:
  - Live webcam feed
  - Status indicator (Ready/Recording/Processing)

- **Controls**:
  - Start Recording button
  - Stop Recording button
  - Camera permission handling

- **Results Display**:
  After recording, shows:
  - Hip Abduction
  - Foot Clearance
  - Lateral Deviation
  - Right Knee Angle
  - Left Knee Angle
  - Step Length
  - Circumduction Score (highlighted)

- **Save Results**:
  - Stores analysis to database
  - Updates home dashboard

- **Instructions Panel**:
  - Positioning guidelines
  - Lighting recommendations
  - Recording best practices

### 3. Appointment Booking (patient-appointment.html)
**Schedule doctor appointments**
- **Booking Form**:
  - Date picker (future dates only)
  - Time slot selector (pre-defined slots)
  - Reason for appointment (text area)

- **Confirmation**:
  - Success message
  - Appointment details summary

- **My Appointments List**:
  - All booked appointments
  - Shows date, time, reason
  - Status badges (Pending/Completed)
  - Sorted by date

### 4. Peer Access (patient-peer-access.html)
**Share records with family/caregivers**
- **Information Section**:
  - Explanation of peer access
  - Security notes

- **Add Peer Form**:
  - Email input
  - Send OTP button

- **OTP Verification**:
  - 6-digit OTP input
  - Verify button
  - Resend OTP option
  - Success confirmation

- **Authorized Peers List**:
  - Shows all authorized peers
  - Displays email and role
  - Status indicator (Active)
  - Revoke Access button

- **Security Note**:
  - Read-only access explanation
  - Revocation information

---

## 🎨 Design Features

### Color Scheme
- **Primary**: Blue (#2563eb) - Actions, links
- **Success**: Green (#10b981) - Improvements, positive changes
- **Danger**: Red (#ef4444) - Alerts, negative trends
- **Warning**: Orange (#f59e0b) - Attention needed
- **Background**: Light gray (#f8fafc)
- **Text**: Dark slate (#1e293b)

### Navigation
- **Sidebar**: Fixed left navigation
  - Logo/Portal name at top
  - Menu items with active state
  - Logout at bottom

### Responsive Design
- Desktop: Full sidebar, multi-column layouts
- Tablet: Adjusted column counts
- Mobile: Collapsible sidebar, single column

### Interactive Elements
- Hover effects on cards and buttons
- Smooth transitions
- Loading states
- Success/error messages
- Color-coded metrics

---

## 📊 Data Flow

### Patient Records Gait Session
1. Patient logs in
2. Navigates to Record page
3. Grants camera permission
4. Records walking session
5. Video processed (via Python backend)
6. Results displayed
7. Patient saves results
8. Data stored in database
9. Home dashboard updates

### Doctor Reviews Patient
1. Doctor logs in
2. Views patient overview
3. Clicks on patient
4. Reviews detailed metrics
5. Analyzes charts and trends
6. Adds clinical notes
7. Notes saved to database

### Appointment Flow
1. Patient books appointment
2. Selects date, time, reason
3. Appointment saved
4. Doctor sees in schedule
5. Doctor reviews at appointment time
6. Doctor marks as complete
7. Status updates

---

## 🔌 Integration Points

### Python Backend (circumductions_v4_csv.py)
**Current**: Simulated analysis in JavaScript
**Production**: 
- Upload video to backend API
- Python script processes video
- Returns analysis JSON
- Frontend displays results

### Required API Endpoints
```
POST /api/analyze-gait
  - Accepts: video file
  - Returns: analysis results

GET /api/patients/:id
  - Returns: patient data

POST /api/appointments
  - Creates: new appointment

GET /api/appointments
  - Returns: appointment list

POST /api/clinical-notes
  - Creates: new note

POST /api/peer-access
  - Creates: peer access with OTP
```

---

## 🚀 Quick Start Commands

### Run the Website
```bash
# Option 1: Double-click start-server.bat

# Option 2: Command line
cd "c:\Users\tejte\gait_analysis\frontend website"
python -m http.server 8000
# Open http://localhost:8000

# Option 3: Direct file access
# Double-click index.html
```

---

## ✅ Testing Checklist

### Login
- [ ] Doctor login works
- [ ] Patient login works
- [ ] Invalid credentials show error
- [ ] Redirects to correct portal

### Patient Portal
- [ ] Home dashboard displays data
- [ ] Charts render correctly
- [ ] Camera access works
- [ ] Recording saves results
- [ ] Appointments can be booked
- [ ] Peer access OTP flow works

### Doctor Portal
- [ ] Patient list displays
- [ ] Search filters patients
- [ ] Patient detail view loads
- [ ] Charts render correctly
- [ ] Clinical notes save
- [ ] Appointments display
- [ ] Mark complete works

---

## 📱 Browser Support

| Browser | Support | Notes |
|---------|---------|-------|
| Chrome  | ✅ Full | Recommended |
| Firefox | ✅ Full | Recommended |
| Edge    | ✅ Full | Works well |
| Safari  | ⚠️ Partial | Camera permissions may vary |
| Mobile  | ✅ Responsive | Touch-friendly |

---

## 🔒 Security Considerations

### Current (Demo)
- Simple username/password
- Session storage for auth
- LocalStorage for data
- No encryption

### Production Recommendations
- JWT token authentication
- HTTPS only
- Secure backend API
- Database with encryption
- Role-based access control
- HIPAA compliance measures
- Audit logging
- Password hashing (bcrypt)
- Rate limiting
- CORS configuration

---

## 📞 Support

### Common Issues

**Camera not working**
- Check browser permissions
- Close other apps using camera
- Try different browser

**Charts not displaying**
- Check internet (Chart.js CDN)
- Clear cache
- Refresh page

**Login issues**
- Verify username is lowercase
- Check password carefully
- Clear browser storage

---

**Last Updated**: December 7, 2025
