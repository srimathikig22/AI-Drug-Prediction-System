import Layout from "./Layout";
import { useEffect, useState } from "react";
import axios from "axios";
import { Pie, Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
} from "chart.js";

ChartJS.register(
  ArcElement,
  Tooltip,
  Legend,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
);

export default function Dashboard() {
  const [stats, setStats] = useState({
    molecules: 0,
    predictions: 0,
    good: 0,
    moderate: 0,
    poor: 0,
  });

  const [trend, setTrend] = useState([]);

  useEffect(() => {
    loadStats();
  }, []);

  const loadStats = async () => {
    try {
      const molRes = await axios.get("http://localhost:5000/api/molecules");
      const predRes = await axios.get("http://localhost:5000/api/predictions");
      const sumRes = await axios.get(
        "http://localhost:5000/api/predictions/stats/summary",
      );
      const trendRes = await axios.get(
        "http://localhost:5000/api/predictions/stats/trend",
      );

      console.log("SUMMARY API:", sumRes.data); // debug

      setStats({
        molecules: molRes.data.length || 0,
        predictions: predRes.data.length || 0,
        good: Number(sumRes.data.good) || 0,
        moderate: Number(sumRes.data.moderate) || 0,
        poor: Number(sumRes.data.poor) || 0,
      });

      setTrend(trendRes.data || []);
    } catch (err) {
      console.log("Dashboard load error:", err);
    }
  };

  const pieData = {
    labels: ["Good", "Moderate", "Poor"],
    datasets: [
      {
        data: [stats.good, stats.moderate, stats.poor],
        backgroundColor: ["#22c55e", "#eab308", "#ef4444"],
      },
    ],
  };

  const lineData = {
    labels: trend.slice(-10).map((t, i) => `Test ${i + 1}`),
    datasets: [
      {
        label: "Prediction Score Trend",
        data: trend.slice(-10).map((t) => t.score),
        borderColor: "#3b82f6",
        tension: 0.3,
      },
    ],
  };

  return (
    <Layout>
      <h1>Dashboard</h1>

      <div style={{ display: "flex", gap: "20px", flexWrap: "wrap" }}>
        <div className="card">
          <h3>Total Molecules</h3>
          <h1>{stats.molecules}</h1>
        </div>
        <div className="card">
          <h3>Total Predictions</h3>
          <h1>{stats.predictions}</h1>
        </div>
        <div className="card">
          <h3>Good</h3>
          <h1 style={{ color: "green" }}>{stats.good}</h1>
        </div>
        <div className="card">
          <h3>Moderate</h3>
          <h1 style={{ color: "orange" }}>{stats.moderate}</h1>
        </div>
        <div className="card">
          <h3>Poor</h3>
          <h1 style={{ color: "red" }}>{stats.poor}</h1>
        </div>
      </div>

      <div
        style={{
          display: "flex",
          gap: "20px",
          marginTop: "20px",
          flexWrap: "wrap",
        }}
      >
        <div className="card" style={{ width: "400px" }}>
          <h3>Prediction Distribution</h3>
          <Pie data={pieData} />
        </div>

        <div className="card" style={{ width: "600px" }}>
          <h3>Prediction Performance Trend</h3>
          <Line data={lineData} />
        </div>
      </div>
    </Layout>
  );
}
