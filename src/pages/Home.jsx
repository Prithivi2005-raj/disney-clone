import Viewers from "../components/Viewers.jsx";
import { Link } from "react-router-dom";
import "../index.css";
import "../App.css";

function Home() {
  return (
    <div className="app">
      <header className="header">
        <img
          className="logo"
          src="https://upload.wikimedia.org/wikipedia/commons/3/3e/Disney%2B_logo.svg"
          alt="Disney+"
        />

        <nav>
          <a href="#">Home</a>
          <a href="#">Search</a>
          <a href="#">Watchlist</a>
          <a href="#">Movies</a>
          <a href="#">Series</a>
        </nav>

        <Link to="/login">
          <button className="loginBtn">Login</button>
        </Link>
      </header>

      <section className="hero">
        <div>
          <h1>Welcome to Disney+</h1>
          <p>Stream your favorite movies, shows, Marvel, Pixar and Star Wars.</p>
          <button>Watch Now</button>
        </div>
      </section>

      <Viewers />

      <section className="movies">
        <h2>Recommended For You</h2>

        <div className="movieRow">
          <div className="movieCard">Frozen</div>
          <div className="movieCard">Avengers</div>
          <div className="movieCard">Moana</div>
          <div className="movieCard">Toy Story</div>
          <div className="movieCard">Loki</div>
          <div className="movieCard">Star Wars</div>
        </div>
      </section>
    </div>
  );
}

export default Home;