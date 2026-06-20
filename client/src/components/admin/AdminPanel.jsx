import { useEffect, useState } from "react";
import axios from "axios";
import ChartDataLabels from "chartjs-plugin-datalabels";
import Layout from "../dashboard/Layout";
import { Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Tooltip,
  Legend,
  ChartDataLabels,
);

export default function AdminPanel() {
  const [tab, setTab] = useState("dashboard");

  const [users, setUsers] = useState([]);
  const [molecules, setMolecules] = useState([]);
  const [predictions, setPredictions] = useState([]);
  const [top, setTop] = useState([]);
  const chartOptions = {
    plugins: {
      datalabels: {
        anchor: "end",
        align: "top",
        color: "#000",
        font: {
          weight: "bold",
          size: 14,
        },
        formatter: (value) => value.toFixed(2), // show 2 decimals
      },
    },
    scales: {
      y: {
        beginAtZero: true,
        max: 1,
      },
    },
  };

  /* ================= LOAD DATA ================= */
  const loadAll = async () => {
    const u = await axios.get("http://localhost:5000/api/admin/users");
    const m = await axios.get("http://localhost:5000/api/admin/molecules");
    const p = await axios.get(
      "http://localhost:5000/api/admin/good-candidates",
    );
    const t = await axios.get(
      "http://localhost:5000/api/predictions/top-candidate",
    );

    setUsers(u.data);
    setMolecules(m.data);
    setPredictions(p.data);
    setTop(t.data);
  };

  useEffect(() => {
    loadAll();
  }, []);

  /* ================= COUNTER ================= */
  const Counter = ({ value }) => {
    const [count, setCount] = useState(0);

    useEffect(() => {
      let start = 0;
      const interval = setInterval(() => {
        start++;
        setCount(start);
        if (start >= value) clearInterval(interval);
      }, 15);
    }, [value]);

    return <h1>{count}</h1>;
  };

  /* ================= APPROVE ================= */
  const approve = async (p) => {
    await axios.put(`http://localhost:5000/api/admin/approve/${p._id}`, {
      suggested_drug: p.suggested_drug,
      disease_target: p.disease_target,
    });
    loadAll();
  };

  /* ================= DELETE ================= */
  const remove = async (p) => {
    if (!window.confirm("Delete this prediction?")) return;
    await axios.delete(`http://localhost:5000/api/admin/delete/${p._id}`);
    loadAll();
  };

  /* ================= CHART ================= */
  const chartData = {
    labels: top.map((t) => t.moleculeName || t.moleculeId),
    datasets: [
      {
        label: "Top Molecule Score",
        data: top.map((t) => t.confidence),
        backgroundColor: [
          "#22c55e",
          "#3b82f6",
          "#eab308",
          "#ef4444",
          "#8b5cf6",
        ],
      },
    ],
  };

  return (
    <Layout>
      {/* HEADER */}
      <div className="admin-header">
        <h2>🧬 Admin Control Center</h2>

        <div className="admin-tabs">
          <button onClick={() => setTab("dashboard")}>Dashboard</button>
          <button onClick={() => setTab("approve")}>Approvals</button>
          <button onClick={() => setTab("top")}>Top Molecules</button>
        </div>
      </div>

      {/* ================= DASHBOARD ================= */}
      {tab === "dashboard" && (
        <>
          <div className="ultra-grid">
            <div className="ultra-card">
              <div className="icon">👨‍🔬</div>
              <h3>Total Users</h3>
              <Counter value={users.length} />
            </div>

            <div className="ultra-card">
              <div className="icon">🧬</div>
              <h3>Total Molecules</h3>
              <Counter value={molecules.length} />
            </div>

            <div className="ultra-card">
              <div className="icon">💊</div>
              <h3>Good Candidates</h3>
              <Counter value={predictions.length} />
            </div>
          </div>

          <div className="chart-card">
            <h3>Top Molecule Performance</h3>
            {top.length === 0 ? (
              <p>No data</p>
            ) : (
              <Bar data={chartData} options={chartOptions} />
            )}
          </div>
        </>
      )}

      {/* ================= APPROVAL ================= */}
      {tab === "approve" && (
        <div className="card-wrap">
          {predictions.map((p) => (
            <div key={p._id} className="admin-card">
              <h3>{p.moleculeName}</h3>
              <p>Score: {p.confidence}</p>
              <p>Drug: {p.suggested_drug}</p>

              {p.adminApproved ? (
                <span className="approved">Approved</span>
              ) : (
                <button className="approve-btn" onClick={() => approve(p)}>
                  Approve
                </button>
              )}

              <button className="delete-btn" onClick={() => remove(p)}>
                Delete
              </button>
            </div>
          ))}
        </div>
      )}

      {/* ================= TOP ================= */}
      {tab === "top" && (
        <div className="chart-card">
          <h3>Top Molecules</h3>
          {top.length === 0 ? <p>No data</p> : <Bar data={chartData} />}
        </div>
      )}
    </Layout>
  );
}
