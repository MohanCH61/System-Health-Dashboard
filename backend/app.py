# Setup: pip install flask flask-socketio eventlet

import time
import random
from flask import Flask
from flask_socketio import SocketIO, emit

app = Flask(__name__)
app.config['SECRET_KEY'] = 'secret_key_123'

# Allow CORS so your React app (usually on port 3000 or 5173) can connect
socketio = SocketIO(app, cors_allowed_origins="*")

def generate_metrics():
    """Simulates a background process sending system data."""
    while True:
        socketio.sleep(2)  # Emit every 2 seconds
        payload = {
            "timestamp": time.strftime('%H:%M:%S'),
            "cpu_usage": random.randint(10, 95),
            "memory_usage": random.randint(1000, 8000),
            "status": "Healthy" if random.random() > 0.1 else "Warning"
        }
        print(f"Emitting: {payload}")
        socketio.emit('metrics_update', payload)

@socketio.on('connect')
def handle_connect():
    print("Candidate's Frontend connected!")
    emit('server_response', {'data': 'Connected to Monitoring Stream'})

@socketio.on('disconnect')
def handle_disconnect():
    print("Candidate's Frontend disconnected.")

if __name__ == '__main__':
    # Start the background task automatically
    socketio.start_background_task(generate_metrics)
    socketio.run(app, port=5000, debug=True, use_reloader=False)
