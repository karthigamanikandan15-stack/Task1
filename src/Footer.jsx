
import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <p>
          © {new Date().getFullYear()} Karthiga G
          {" "}• AEM Full Stack Developer
        </p>
      </div>
    </footer>
  );
}

export default Footer;
