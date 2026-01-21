import React from "react";
import "./App.css";
import AlertsTable from "./components/AlertsTable";
import StatsChart from "./components/StatsChart";
import PredictionPanel from "./components/PredictionPanel";
import Alerts from "./components/Alerts";
import Statistics from "./components/Statistics";

function App() {
  const pageStyle = {
    minHeight: "100vh",
    background: "linear-gradient(135deg, #0f172a, #020617)",
    padding: "30px",
    color: "white",
    fontFamily: "Arial, sans-serif",
  };

  const headerStyle = {
    textAlign: "center",
    marginBottom: "30px",
  };

  const gridStyle = {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
    gap: "20px",
  };

  const cardStyle = {
    background: "rgba(2,6,23,0.9)",
  padding: "20px",
  borderRadius: "16px",
  minHeight: "200px",
  boxShadow: "0 10px 25px rgba(0,0,0,0.6)",
  border: "1px solid #1e293b"
  };

  return (
    <div style={pageStyle}>
      {/* Header */}
      <div style={headerStyle}>
        <h1 style={{ fontSize: "42px", marginBottom: "5px" }}>INIDS Dashboard</h1>
        <p style={{ color: "#94a3b8" }}>
          Intrusion & Network Detection System
        </p>
      </div>

      {/* Cards Grid */}
      <div style={gridStyle}>
        <div style={cardStyle}><PredictionPanel /></div>
        <div style={cardStyle}><AlertsTable /></div>
        <div style={cardStyle}><StatsChart /></div>
      </div>
    </div>
  );
}

export default App;