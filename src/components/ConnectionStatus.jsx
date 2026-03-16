function ConnectionStatus({ connected }) {

  return (
    <div style={{
      textAlign: "center",
      fontSize: "16px",
      marginBottom: "10px"
    }}>

      Connection Status:

      {connected ? (
        <span style={{ color: "#16a34a" }}> ● Connected</span>
      ) : (
        <span style={{ color: "#dc2626" }}> ● Disconnected</span>
      )}

    </div>
  );
}

export default ConnectionStatus;