
import { Link } from "react-router-dom";
import "./Navigation.css";

function Navbar() {
  return (
    <header className="navbar">
      <div className="container nav-content">

        <Link to="/" className="logo">
          Karthiga<span>.G</span>
        </Link>

        <nav className="nav-links">
        <Link to="/Home">Home</Link>
          <Link to="/about">About</Link>
          <Link to="/skills">Skills</Link>
          <Link to="/experience">Experience</Link>
          <Link to="/projects">Projects</Link>
          <Link to="/contact" className="btn-nav">Contact</Link>
        </nav>

      </div>
    </header>
  );
}

export default Navbar;
