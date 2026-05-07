import { useNavigate } from "react-router-dom";

export default function Sidebar() {
  const navigate = useNavigate();

  return (
    <div
      style={{
        background: "#1e293b",
        color: "white",
        padding: "20px",
        borderRadius: "20px",
      }}
    >
      <h1>Dashboard</h1>

      <p
        style={{ cursor: "pointer" }}
        onClick={() => navigate("/")}
      >
        🏠 Home
      </p>

      <p
        style={{ cursor: "pointer" }}
        onClick={() => navigate("/explore")}
      >
        🔥 Trending
      </p>

      <p>💬 Messages</p>
      <p>👥 Friends</p>
      <p>⚙ Settings</p>
    </div>
  );
}


