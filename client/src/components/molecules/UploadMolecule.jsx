import { useEffect, useState } from "react";
import axios from "axios";
import Layout from "../dashboard/Layout";

export default function UploadMolecule() {
  const [name, setName] = useState("");
  const [file, setFile] = useState(null);
  const [list, setList] = useState([]);

  const loadList = async () => {
    const res = await axios.get("http://localhost:5000/api/molecules");
    setList(res.data);
  };

  useEffect(() => {
    loadList();
  }, []);

  const upload = async () => {
    const user = JSON.parse(localStorage.getItem("user"));

    if (!name.trim()) {
      alert("❌ Please enter molecule name!");
      return;
    }

    if (!file) {
      alert("❌ Please select a file!");
      return;
    }

    const formData = new FormData();
    formData.append("name", name);
    formData.append("uploadedBy", user.name);
    formData.append("file", file);

    await axios.post("http://localhost:5000/api/molecules/upload", formData);

    alert("✅ Uploaded successfully!");
    setName("");
    setFile(null);
    loadList();
  };

  const deleteMol = async (id) => {
    if (!window.confirm("Are you sure to delete this molecule?")) return;
    await axios.delete(`http://localhost:5000/api/molecules/${id}`);
    loadList();
  };

  return (
    <Layout>
      <div className="card">
        <h2>Upload Molecule</h2>

        <input
          placeholder="Enter Molecule Name (eg: Molecule A)"
          value={name}
          onChange={e => setName(e.target.value)}
        />

        <input type="file" onChange={e => setFile(e.target.files[0])} />

        <button onClick={upload}>Upload</button>
      </div>

      <div className="card">
        <h3>Uploaded Molecules</h3>

        {list.length === 0 && <p>No molecules uploaded yet.</p>}

        <ul>
          {list.map(m => (
            <li key={m._id} style={{ marginBottom: "10px" }}>
              <b>{m.name}</b>
              <button
                style={{ marginLeft: "10px", background: "red", color: "white" }}
                onClick={() => deleteMol(m._id)}
              >
                Delete
              </button>
            </li>
          ))}
        </ul>
      </div>
    </Layout>
  );
}
