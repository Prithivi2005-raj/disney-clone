import { signInWithPopup } from "firebase/auth";
import { auth, provider } from "../firebase";
import { useNavigate } from "react-router-dom";
import loginBg from "../assets/login-background.jpg";
import "./Login.css";

function Login() {
const navigate = useNavigate();

const handleLogin = () => {
  signInWithPopup(auth, provider)
    .then(() => {
      navigate("/home");
    })
    .catch((error) => {
      console.log(error);
    });
};

  return (
    <div
      className="login"
      style={{
        backgroundImage: `url(${loginBg})`,
      }}
    >
      <div className="overlay">
        <img
          className="login-logo"
          src="https://upload.wikimedia.org/wikipedia/commons/3/3e/Disney%2B_logo.svg"
          alt="Disney+"
        />

        <button className="loginBtn" onClick={handleLogin}>
          LOGIN
        </button>

        <p className="login-description">
          Get Premier Access to Raya and the Last Dragon for an additional fee
          with a Disney+ subscription.
        </p>
      </div>
    </div>
  );
}

export default Login;