function MetricsCard({ metrics }) {

  if (!metrics) return null;

  const cpu = metrics.cpu_usage;

  let cpuColor = "#22c55e"; // green
  if (cpu > 60) cpuColor = "#f59e0b"; // orange
  if (cpu > 80) cpuColor = "#ef4444"; // red

  return (

    <div>

      <h3 style={{ textAlign: "center", marginBottom: "15px" }}>
        Live Metrics
      </h3>

      <p style={{ textAlign: "center" }}>
        <b>Time:</b> {metrics.timestamp}
      </p>

      <p style={{ textAlign: "center" }}>
        <b>CPU Usage:</b> {cpu}%
      </p>

      {/* Short centered CPU bar */}
      <div style={{
        width: "250px",
        margin: "10px auto",
        background: "#e5e7eb",
        height: "10px",
        borderRadius: "6px",
        overflow: "hidden"
      }}>
        <div style={{
          width: `${cpu}%`,
          background: cpuColor,
          height: "100%",
          transition: "width 0.4s ease"
        }} />
      </div>

      <p style={{ textAlign: "center" }}>
        <b>Memory Usage:</b> {metrics.memory_usage} MB
      </p>

      <p style={{ textAlign: "center" }}>
        <b>Status:</b> {metrics.status}
      </p>

    </div>

  );
}

export default MetricsCard;