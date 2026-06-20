import { Routes, Route, Navigate } from "react-router-dom";
import Login from "./components/auth/Login";
import Register from "./components/auth/Register";
import Dashboard from "./components/dashboard/Dashboard";
import UploadMolecule from "./components/molecules/UploadMolecule";
import PredictDrug from "./components/predictions/PredictDrug";
import PredictionHistory from "./components/predictions/PredictionHistory";
import AdminPanel from "./components/admin/AdminPanel";

function App() {
  const role = localStorage.getItem("role");

  return (
    <Routes>

      <Route path="/" element={<Login />} />
      <Route path="/register" element={<Register />} />

      {/* USER ROUTES */}
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/upload" element={<UploadMolecule />} />
      <Route path="/predict" element={<PredictDrug />} />
      <Route path="/history" element={<PredictionHistory />} />

      {/* ADMIN ROUTE PROTECTED */}
      <Route
        path="/admin"
        element={
          role === "admin"
            ? <AdminPanel />
            : <Navigate to="/" />
        }
      />

    </Routes>
  );
}

export default App;
