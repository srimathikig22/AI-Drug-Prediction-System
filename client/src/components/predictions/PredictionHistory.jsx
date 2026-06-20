import { useEffect, useState } from "react";
import axios from "axios";
import Layout from "../dashboard/Layout";

export default function History() {
  const [list, setList] = useState([]);

  useEffect(() => {
    loadHistory();
  }, []);

  const loadHistory = async () => {
    const res = await axios.get("http://localhost:5000/api/predictions");
    setList(res.data);
  };

  const getStatusClass = (status) => {
    if (status === "Good Candidate") return "status-badge status-good";
    if (status === "Moderate Candidate") return "status-badge status-moderate";
    return "status-badge status-poor";
  };

  const getBarColor = (status) => {
    if (status === "Good Candidate") return "#22c55e";
    if (status === "Moderate Candidate") return "#eab308";
    return "#ef4444";
  };

  return (
    <Layout>
      <h1>🧾 Prediction History</h1>

      {list.length === 0 && <p>No predictions done yet.</p>}

      <div className="history-grid">
        {list.map((item, i) => (
          <div key={i} className="history-card">
            <div className="history-title">Prediction #{list.length - i}</div>

            <div className="history-date">
              {new Date(item.date).toLocaleString()}
            </div>

            <div style={{ marginBottom: "8px" }}>
              <span className={getStatusClass(item.status)}>
                {item.status}
              </span>
            </div>

            <div>
              <b>Effectiveness:</b> {item.effectiveness}
            </div>

            <div style={{ marginTop: "8px" }}>
              <b>Score:</b> {(item.score * 100).toFixed(1)}%
            </div>

            <div className="score-bar-container">
              <div
                className="score-bar"
                style={{
                  width: `${item.score * 100}%`,
                  background: getBarColor(item.status)
                }}
              ></div>
            </div>
          </div>
        ))}
      </div>
    </Layout>
  );
}
