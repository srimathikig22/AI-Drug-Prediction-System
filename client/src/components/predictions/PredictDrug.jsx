import { useEffect, useState } from "react";
import axios from "axios";
import Layout from "../dashboard/Layout";
import MoleculeViewer from "../molecules/MoleculeViewer";

export default function PredictDrug() {
  const [molecules, setMolecules] = useState([]);
  const [selected, setSelected] = useState("");
  const [result, setResult] = useState(null);
  const [graph, setGraph] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    loadMolecules();
  }, []);

  const loadMolecules = async () => {
    const res = await axios.get("http://localhost:5000/api/molecules");
    setMolecules(res.data);
  };

  const loadGraph = async (id) => {
    const res = await axios.get(`http://localhost:5000/api/molecules/${id}/graph`);
    setGraph(res.data);
  };

  const predict = async () => {
    if (!selected) {
      alert("❌ Please select a molecule first!");
      return;
    }

    setLoading(true);

    try {
      const res = await axios.post("http://localhost:5000/api/predictions/predict", {
        moleculeId: selected
      });

      setResult(res.data.prediction);
      await loadGraph(selected);

    } catch (err) {
      alert("❌ Prediction failed!");
    }

    setLoading(false);
  };

  return (
    <Layout>
      <div className="card">
        <h2>🧪 Predict Drug Candidate</h2>

        <div style={{ display: "flex", gap: "10px", alignItems: "center", flexWrap: "wrap" }}>
          <select value={selected} onChange={e => setSelected(e.target.value)}>
            <option value="">🔽 Select Molecule</option>
            {molecules.map(m => (
              <option key={m._id} value={m._id}>
                {m.name}
              </option>
            ))}
          </select>

          <button onClick={predict}>🔍 Predict</button>
        </div>

        {loading && <p>⏳ Processing...</p>}

        {result && (
          <div style={{ marginTop: "15px" }}>
            <h3>📊 Result</h3>

            {/* OLD VALUES */}
            <p><b>Score:</b> {result.confidence?.toFixed(3)}</p>
            <p><b>Status:</b> {result.final_result}</p>

            {/* NEW */}
            <p><b>Consistency:</b> {result.consistency_score?.toFixed(3)}</p>

            {result.final_result === "GOOD" && (
              <>
                <hr />
                <h4>💊 AI Drug Suggestion</h4>
                <p><b>Suggested Drug Type:</b> {result.suggested_drug}</p>
                <p><b>Disease Target:</b> {result.disease_target}</p>

                {result.adminApproved ? (
                  <p style={{ color: "green", fontWeight: "bold" }}>
                    ✅ Admin Approved for Research
                  </p>
                ) : (
                  <p style={{ color: "orange", fontWeight: "bold" }}>
                    ⏳ Waiting Admin Approval
                  </p>
                )}
              </>
            )}

            {result.final_result === "BAD" && (
              <p style={{ color: "red" }}>
                ❌ Not suitable for drug development
              </p>
            )}
          </div>
        )}
      </div>

      <div className="card">
        <h3>🧬 Molecule Structure Visualization</h3>
        <MoleculeViewer graphData={graph} />
      </div>
    </Layout>
  );
}
