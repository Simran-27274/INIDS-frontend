import { useState } from "react";
import { predictTraffic } from "../services/api";

function PredictForm() {
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    setLoading(true);

    const payload = {
      "Destination Port": 80,
      "Flow Duration": 10,
      "Total Fwd Packets": 5,
      "Total Backward Packets": 3
    };

    try {
      const data = await predictTraffic(payload);
      setResult(data);
    } catch (error) {
      alert("Prediction failed");
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <button onClick={handleSubmit} disabled={loading}>
        {loading ? "Predicting..." : "Run Prediction"}
      </button>

      {result && (
        <div style={{ marginTop: "20px" }}>
          <p><b>Prediction:</b> {result.prediction}</p>
          <p><b>Risk:</b> {result.risk}</p>
          <p><b>Severity:</b> {result.severity}</p>
        </div>
      )}
    </div>
  );
}

export default PredictForm;