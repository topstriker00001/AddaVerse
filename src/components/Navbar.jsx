import { useNavigate } from "react-router-dom";

export default function Navbar() {
  const navigate = useNavigate();

  return (
    <nav
      style={{
        height: "70px",
        background: "#111827",
        color: "white",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "0 30px",
      }}
    >
      <h1
        style={{ cursor: "pointer" }}
        onClick={() => navigate("/")}
      >
        AddaVerse
      </h1>

      <div style={{ display: "flex", gap: "20px" }}>
        <span
          style={{ cursor: "pointer" }}
          onClick={() => navigate("/")}
        >
          Home
        </span>

        <span
          style={{ cursor: "pointer" }}
          onClick={() => navigate("/explore")}
        >
          Explore
        </span>

        <span style={{ cursor: "pointer" }}
  onClick={() => navigate("/messages")}

        >Messages</span>
        <span>Profile</span>
      </div>
    </nav>
  );
}