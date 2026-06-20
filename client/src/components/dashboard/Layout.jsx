import { useNavigate, useLocation } from "react-router-dom";

export default function Layout({ children }) {
  const navigate = useNavigate();
  const location = useLocation();
  const user = JSON.parse(localStorage.getItem("user"));

  const isAdmin = user && user.role === "admin";

  return (
    <div className="app-container">
      {/* SIDEBAR */}
      <div className="sidebar">
        <h2>Drug AI</h2>

        <button onClick={() => navigate("/dashboard")}>Dashboard</button>
        <button onClick={() => navigate("/upload")}>Upload Molecule</button>
        <button onClick={() => navigate("/predict")}>Predict Drug</button>
        <button onClick={() => navigate("/history")}>History</button>

        {/* ADMIN ONLY */}
        {isAdmin && (
          <>
            <hr />
            <h4>ADMIN</h4>
            <button onClick={() => navigate("/admin")}>Admin Panel</button>
          </>
        )}

        <hr />
        <button
          onClick={() => {
            localStorage.clear();
            navigate("/");
          }}
        >
          Logout
        </button>
      </div>

      {/* CONTENT */}
      <div className="main-content">{children}</div>
    </div>
  );
}
