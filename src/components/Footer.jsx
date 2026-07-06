import "../styles/footer.css";
import {
  FaGithub,
  FaLinkedin,
  FaEnvelope,
  FaArrowUp,
} from "react-icons/fa";

function Footer() {
  return (
    <footer className="footer">

      <div className="container">

        <a href="#home" className="scroll-top">
          <FaArrowUp />
        </a>

        <h2 className="footer-logo">
          Zain<span>.</span>
        </h2>

        <p className="footer-text">
          Frontend Developer passionate about building modern,
          responsive and user-friendly web applications.
        </p>

        <div className="footer-icons">

          <a href="#">
            <FaGithub />
          </a>

          <a href="#">
            <FaLinkedin />
          </a>

          <a href="mailto:your@email.com">
            <FaEnvelope />
          </a>

        </div>

        <hr />

        <p className="copyright">
          © 2026 Zain Ali. All Rights Reserved.
        </p>

      </div>

    </footer>
  );
}

export default Footer;