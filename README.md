# System Health Dashboard (Real-Time Monitoring)

A **real-time system monitoring dashboard** that displays CPU usage, memory usage, and system health using **React (frontend)** and **Flask + WebSockets (backend)**.

The dashboard updates metrics **live every few seconds** using WebSocket communication between the backend and frontend.

---

# Features

* Real-time CPU usage monitoring
* Real-time memory usage monitoring
* System health status indicator
* Live updating CPU usage chart
* Last 10 system logs displayed
* WebSocket communication for live updates
* Clean and responsive UI
* Simple full-stack architecture

---

# Tech Stack

Frontend

* React
* Vite
* Socket.IO Client
* Chart.js / Recharts (for charts)

Backend

* Python
* Flask
* Flask-SocketIO
* Eventlet

---

# Project Structure

```
real-time-dashboard
│
├── backend
│   ├── app.py
│   └── requirements.txt
│
├── public
├── src
│   ├── assets
│   ├── components
│   │   ├── ConnectionStatus.jsx
│   │   ├── CpuChart.jsx
│   │   ├── Dashboard.jsx
│   │   └── MetricsCard.jsx
│   │
│   ├── hooks
│   │   └── useSocket.js
│   │
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
│
├── package.json
├── vite.config.js
├── .gitignore
└── README.md
```

---

# How the System Works

1. The **Flask backend** generates simulated system metrics.
2. Every **2 seconds**, metrics are emitted via **Socket.IO**.
3. The **React frontend connects using WebSockets**.
4. When a new metric arrives:

   * CPU chart updates
   * Live metrics update
   * Log history updates
5. The dashboard always shows the **latest 10 logs**.

---

# Prerequisites

Make sure the following are installed:

* Python 3.8+
* Node.js (v16 or above)
* npm

---

# Installation & Running the Project

Follow these steps to run the project from scratch.

---

# Step 1 — Clone the Repository

```
git clone https://github.com/MohanCH61/System-Health-Dashboard.git
cd System-Health-Dashboard
```

---

# Step 2 — Setup Backend

Navigate to backend folder:

```
cd backend
```

Install dependencies:

```
pip install -r requirements.txt
```

Run backend server:

```
python app.py
```

The backend will start at:

```
http://localhost:5000
```

It will begin emitting system metrics automatically.

---

# Step 3 — Setup Frontend

Open a **new terminal** and go to project root:

```
cd System-Health-Dashboard
```

Install frontend dependencies:

```
npm install
```

Start the React development server:

```
npm run dev
```

Frontend will run at:

```
http://localhost:5173
```

---

# Step 4 — View the Dashboard

Open your browser and visit:

```
http://localhost:5173
```

Click **Connect** to start receiving live system metrics.

---

# Example Metrics Displayed

* Current CPU Usage
* Memory Usage
* System Health Status
* CPU Usage Trend Chart
* Last 10 System Logs

---

# Future Improvements

* Add real system metrics using `psutil`
* Add authentication
* Store logs in database
* Add alerts when system health is critical
* Deploy backend and frontend

---

# Author

Mohan Cheekatla
B.Tech – Electronics and Communication Engineering

---

# License

This project is created for educational and demonstration purposes.
