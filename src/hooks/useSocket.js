import { useEffect, useRef, useState } from "react";
import { io } from "socket.io-client";

const SERVER_URL = "http://localhost:5000";

export default function useSocket() {

  const socketRef = useRef(null);

  const [connected, setConnected] = useState(false);
  const [metrics, setMetrics] = useState(null);
  const [history, setHistory] = useState([]);

  const connect = () => {

    socketRef.current = io(SERVER_URL);

    socketRef.current.on("connect", () => {
      setConnected(true);
    });

    socketRef.current.on("disconnect", () => {
      setConnected(false);
    });

    socketRef.current.on("metrics_update", (data) => {

      setMetrics(data);

      setHistory(prev => {
        const updated = [data, ...prev];
        return updated.slice(0, 10);
      });

    });

  };

  const disconnect = () => {

    if (socketRef.current) {
      socketRef.current.disconnect();
      socketRef.current = null;
    }

    setConnected(false);
  };

  useEffect(() => {

    return () => {
      if (socketRef.current) {
        socketRef.current.disconnect();
      }
    };

  }, []);

  return { connected, metrics, history, connect, disconnect };

}