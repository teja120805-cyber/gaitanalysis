import cv2
import mediapipe as mp
import numpy as np
from collections import deque
import matplotlib.pyplot as plt
import csv
import datetime

###############################
# MediaPipe Initialization
###############################
mp_drawing = mp.solutions.drawing_utils
mp_pose = mp.solutions.pose

pose = mp_pose.Pose(
    static_image_mode=False,
    model_complexity=2,
    enable_segmentation=False,
    smooth_landmarks=True,
    min_detection_confidence=0.5,
    min_tracking_confidence=0.5
)

###############################
# Video Capture
###############################
cap = cv2.VideoCapture(0)
if not cap.isOpened():
    raise RuntimeError("Cannot open camera")

print("Press 'q' to quit.\nStarting Circumduction Gait Analysis...")

###############################
# Buffers for Smoothing
###############################
BUFFER = 15
LONG_BUFFER = 200  # Increased for Graph 1

r_knee_angles = deque(maxlen=BUFFER)
l_knee_angles = deque(maxlen=BUFFER)
step_lengths = deque(maxlen=BUFFER)

hip_abd_store = deque(maxlen=BUFFER)
foot_clear_store = deque(maxlen=BUFFER)

# LONG buffer for graph 1 (lateral deviation)
lat_dev_store = deque(maxlen=LONG_BUFFER)

score_store = deque(maxlen=BUFFER)

###############################
# CSV Logging Setup (Batched)
###############################
csv_file = "gait_metrics_log.csv"
with open(csv_file, mode="w", newline="") as f:
    writer = csv.writer(f)
    writer.writerow([
        "Timestamp", "Hip Abduction (deg)", "Foot Clearance (m)", "Lateral Deviation (m)",
        "Right Knee Angle (deg)", "Left Knee Angle (deg)", "Step Length (m)", "Circumduction Score"
    ])

csv_buffer = []
CSV_WRITE_EVERY = 5
frame_counter = 0

###############################
# Helper Functions
###############################
def angle_3d(a, b, c):
    ba = np.array(a) - np.array(b)
    bc = np.array(c) - np.array(b)
    cos_ang = np.dot(ba, bc) / (np.linalg.norm(ba) * np.linalg.norm(bc))
    return np.degrees(np.arccos(np.clip(cos_ang, -1.0, 1.0)))

def compute_circumduction_score(hip_abd, foot_clearance, lateral_dev):
    hip_norm = min(hip_abd / 25, 1.0)
    lat_norm = min(lateral_dev / 0.20, 1.0)
    clr_norm = max(1 - (foot_clearance / 0.05), 0)
    score = (0.4 * hip_norm + 0.4 * lat_norm + 0.2 * clr_norm) * 100
    return round(score)

def draw_info_panel(values):
    panel = np.zeros((300, 400, 3), dtype=np.uint8)
    panel[:] = (30, 30, 30)
    y = 30
    dy = 35
    font = cv2.FONT_HERSHEY_SIMPLEX
    for name, value in values.items():
        text = f"{name}: {value}"
        cv2.putText(panel, text, (15, y), font, 0.7, (200, 255, 200), 2)
        y += dy
    return panel

###############################
# Real-time Plot Setup
###############################
plt.ion()
fig, ax = plt.subplots(2, 1, figsize=(9, 7))
fig.suptitle("Real-Time Circumduction Gait Metrics", fontsize=16)

# ---- Graph 1: Lateral Deviation ----
ax[0].set_title("Lateral Deviation (Swing Arc)")
ax[0].set_ylabel("Meters (m)")

ax[0].set_ylim(0, 0.4)      # FIXED Y axis
ax[0].set_xlim(0, LONG_BUFFER)  # FIXED X axis

arc_line, = ax[0].plot([], [], label="Lateral Swing Arc")
ax[0].grid(True)
ax[0].legend()

# ---- Graph 2: Circumduction Score ----
ax[1].set_title("Circumduction Score (0–100)")
ax[1].set_ylabel("Score")

ax[1].set_ylim(0, 100)      # FIXED Y axis
ax[1].set_xlim(0, 200)      # FIXED X axis

score_line, = ax[1].plot([], [], label="Severity Score")
ax[1].grid(True)
ax[1].legend()

def update_plot():
    arc_line.set_ydata(lat_dev_store)
    arc_line.set_xdata(range(len(lat_dev_store)))

    score_line.set_ydata(score_store)
    score_line.set_xdata(range(len(score_store)))

    fig.canvas.draw()
    fig.canvas.flush_events()

###############################
# Main Loop
###############################
while True:
    ok, frame = cap.read()
    if not ok:
        break

    frame = cv2.flip(frame, 1)
    img_rgb = cv2.cvtColor(frame, cv2.COLOR_BGR2RGB)
    results = pose.process(img_rgb)
    img_bgr = cv2.cvtColor(img_rgb, cv2.COLOR_RGB2BGR)

    if results.pose_landmarks:
        mp_drawing.draw_landmarks(img_bgr, results.pose_landmarks, mp_pose.POSE_CONNECTIONS)
    else:
        cv2.imshow("Gait Overlay", img_bgr)
        if frame_counter % 5 == 0:
            update_plot()
        continue

    if not results.pose_world_landmarks:
        cv2.imshow("Gait Overlay", img_bgr)
        if frame_counter % 5 == 0:
            update_plot()
        continue

    frame_counter += 1
    lm = results.pose_world_landmarks.landmark

    shoulder_mid = [
        (lm[11].x + lm[12].x) / 2,
        (lm[11].y + lm[12].y) / 2,
        (lm[11].z + lm[12].z) / 2,
    ]

    r_hip = [lm[24].x, lm[24].y, lm[24].z]
    r_knee = [lm[26].x, lm[26].y, lm[26].z]
    r_ankle = [lm[28].x, lm[28].y, lm[28].z]

    l_hip = [lm[23].x, lm[23].y, lm[23].z]
    l_knee = [lm[25].x, lm[25].y, lm[25].z]
    l_ankle = [lm[27].x, lm[27].y, lm[27].z]

    raw_r_knee = angle_3d(r_hip, r_knee, r_ankle)
    raw_l_knee = angle_3d(l_hip, l_knee, l_ankle)
    raw_step = np.linalg.norm(np.array(r_ankle) - np.array(l_ankle))

    r_knee_angles.append(raw_r_knee)
    l_knee_angles.append(raw_l_knee)
    step_lengths.append(raw_step)

    hip_abd = angle_3d(shoulder_mid, r_hip, r_knee)
    foot_clearance = abs(r_ankle[1] - r_hip[1])
    lateral_dev = abs(r_ankle[0] - r_hip[0])

    hip_abd_store.append(hip_abd)
    foot_clear_store.append(foot_clearance)
    lat_dev_store.append(lateral_dev)

    circ_score = compute_circumduction_score(hip_abd, foot_clearance, lateral_dev)
    score_store.append(circ_score)

    info_values = {
        "Hip Abduction (deg)": f"{hip_abd:.2f}",
        "Foot Clearance (m)": f"{foot_clearance:.3f}",
        "Lateral Deviation (m)": f"{lateral_dev:.3f}",
        "Right Knee Angle": f"{raw_r_knee:.1f}",
        "Left Knee Angle": f"{raw_l_knee:.1f}",
        "Step Length (m)": f"{raw_step:.3f}",
        "Circumduction Score": f"{circ_score}/100"
    }

    # CSV Logging (batched)
    timestamp = datetime.datetime.now().strftime("%Y-%m-%d %H:%M:%S.%f")
    csv_buffer.append([
        timestamp, hip_abd, foot_clearance, lateral_dev,
        raw_r_knee, raw_l_knee, raw_step, circ_score
    ])

    if frame_counter % CSV_WRITE_EVERY == 0:
        with open(csv_file, mode="a", newline="") as f:
            writer = csv.writer(f)
            writer.writerows(csv_buffer)
        csv_buffer = []

    info_panel = draw_info_panel(info_values)

    cv2.imshow("Gait Overlay (press q to quit)", img_bgr)
    cv2.imshow("Gait Metrics Panel", info_panel)

    if frame_counter % 5 == 0:
        update_plot()

    if cv2.waitKey(1) & 0xFF == ord("q"):
        break

cap.release()
cv2.destroyAllWindows()
pose.close()
