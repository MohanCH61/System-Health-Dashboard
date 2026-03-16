import useSocket from "../hooks/useSocket";
import ConnectionStatus from "./ConnectionStatus";
import MetricsCard from "./MetricsCard";
import CpuChart from "./CpuChart";

function Dashboard() {

  const { connected, metrics, history, connect, disconnect } = useSocket();

  return (

    <div style={{
      background: "#f5f7fb",
      minHeight: "100vh",
      padding: "40px",
      fontFamily: "Segoe UI, Arial"
    }}>

      <div style={{
        maxWidth: "900px",
        margin: "auto"
      }}>

        <h1 style={{
          textAlign: "center",
          color: "#1f2937",
          marginBottom: "20px"
        }}>
          System Health Dashboard
        </h1>

        <ConnectionStatus connected={connected} />

        <div style={{ textAlign: "center", marginTop: "20px" }}>
          {!connected ? (
            <button onClick={connect} style={buttonStyle}>
              Connect
            </button>
          ) : (
            <button onClick={disconnect} style={buttonStyle}>
              Disconnect
            </button>
          )}
        </div>

        {/* Metrics Card */}
        <div style={cardStyle}>
          <MetricsCard metrics={metrics} />
        </div>

        {/* CPU Chart */}
        <div style={cardStyle}>
          <div style={{
            display: "flex",
            justifyContent: "center"
          }}>
            <CpuChart history={history} />
          </div>
        </div>

        {/* Logs */}
        <div style={cardStyle}>
          <h3 style={{ textAlign: "center" }}>Last 10 Logs</h3>

          <ul style={{
            listStyle: "none",
            padding: 0,
            textAlign: "center",
            marginTop: "10px"
          }}>
            {history.map((item, i) => (
              <li key={i} style={{ marginBottom: "5px" }}>
                {item.timestamp} | CPU {item.cpu_usage}% | Memory {item.memory_usage}
              </li>
            ))}
          </ul>

        </div>

      </div>

    </div>

  );
}

const buttonStyle = {
  padding: "10px 22px",
  fontSize: "15px",
  background: "#2563eb",
  color: "white",
  border: "none",
  borderRadius: "6px",
  cursor: "pointer"
};

const cardStyle = {
  background: "white",
  padding: "20px",
  borderRadius: "8px",
  marginTop: "20px",
  boxShadow: "0 2px 8px rgba(0,0,0,0.08)"
};

export default Dashboard;