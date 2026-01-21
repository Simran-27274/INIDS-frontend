function AlertsTable() {
  const alerts = [
    { id: 1, type: "DoS Attack", severity: "High", time: "10:21:32" },
    { id: 2, type: "Port Scan", severity: "Medium", time: "10:18:10" },
    { id: 3, type: "Normal Traffic", severity: "Low", time: "10:15:05" },
  ];

  return (
    <div>
      <h2>🚨 Recent Alerts</h2>

      <table style={tableStyle}>
        <thead>
          <tr>
            <th style={thStyle}>Time</th>
            <th style={thStyle}>Attack Type</th>
            <th style={thStyle}>Severity</th>
          </tr>
        </thead>

        <tbody>
          {alerts.map((a) => (
            <tr key={a.id}>
              <td style={tdStyle}>{a.time}</td>
              <td style={tdStyle}>{a.type}</td>
              <td style={{
                ...tdStyle,
                color:
                  a.severity === "High" ? "#ef4444" :
                  a.severity === "Medium" ? "#f59e0b" : "#22c55e"
              }}>
                {a.severity}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

const tableStyle = {
  width: "100%",
  borderCollapse: "collapse",
  marginTop: "10px",
  fontSize: "14px"
};

const thStyle = {
  textAlign: "left",
  padding: "10px",
  borderBottom: "1px solid #334155",
  color: "#38bdf8"
};

const tdStyle = {
  padding: "10px",
  borderBottom: "1px solid #1e293b",
  color: "#e5e7eb"
};

export default AlertsTable;