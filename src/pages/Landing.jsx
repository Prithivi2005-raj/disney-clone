import Home from "./Home.jsx";
import { useNavigate } from "react-router-dom";

function Landing() {
  const navigate = useNavigate();

  return (
    <div className="app">
      <nav
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "20px",
          background: "#090b13",
        }}
      >
        <img
          src="https://upload.wikimedia.org/wikipedia/commons/3/3e/Disney%2B_logo.svg"
          alt="Disney+"
          style={{ width: "100px" }}
        />

        <button
          className="loginBtn"
          onClick={() => navigate("/login")}
        >
          LOGIN
        </button>
      </nav>

      <Home />
    </div>
  );
}

export default Landing;