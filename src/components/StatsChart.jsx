import { Pie } from "react-chartjs-2";
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from "chart.js";

ChartJS.register(ArcElement, Tooltip, Legend);

function StatsChart() {
  const data = {
    labels: ["Normal", "DoS", "Port Scan", "Brute Force"],
    datasets: [
      {
        label: "Traffic Distribution",
        data: [55, 20, 15, 10],
        backgroundColor: ["#22c55e", "#ef4444", "#f59e0b", "#3b82f6"],
        borderWidth: 1,
      },
    ],
  };

  return (
    <div>
      <h2>📊 Attack Distribution</h2>
      <div style={{ width: "100%", maxWidth: "260px", margin: "auto" }}>
        <Pie data={data} />
      </div>
    </div>
  );
}

export default StatsChart;