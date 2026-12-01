
import { Link } from 'react-router-dom';
import './Footer.css';

function Footer() {
  return (
    <footer className="nexora-footer">
      <div className="footer-main">
        <div className="footer-brand">
          <Link to="/" className="footer-logo">
            NEXORA<span>®</span>
          </Link>

          <p>
            We build digital experiences through
            creativity, technology and purposeful design.
          </p>

          <Link to="/contact" className="footer-contact-link">
            HAVE A PROJECT IN MIND? ↗
          </Link>
        </div>

        <div className="footer-column">
          <span className="footer-heading">EXPLORE</span>
          <Link to="/">Home</Link>
          <Link to="/about">About</Link>
          <Link to="/services">Services</Link>
          <Link to="/projects">Projects</Link>
          <Link to="/team">Studio</Link>
          <Link to="/contact">Contact</Link>
        </div>

        <div className="footer-column">
          <span className="footer-heading">WHAT WE DO</span>
          <Link to="/services">Web Development</Link>
          <Link to="/services">UI/UX Design</Link>
          <Link to="/services">Brand Identity</Link>
          <Link to="/services">Digital Solutions</Link>
        </div>

        <div className="footer-column">
          <span className="footer-heading">CONNECT</span>
          <a href="https://www.instagram.com/" target="_blank" rel="noreferrer">
            Instagram ↗
          </a>
          <a href="https://www.linkedin.com/" target="_blank" rel="noreferrer">
            LinkedIn ↗
          </a>
          <a href="https://github.com/" target="_blank" rel="noreferrer">
            GitHub ↗
          </a>
          <Link to="/contact">Let's Talk ↗</Link>
        </div>
      </div>

      <div className="footer-big-text">
        NEXORA
      </div>

      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} NEXORA STUDIO</p>
        <p>INDEPENDENT DIGITAL STUDIO</p>
       <button
  className="footer-back-top"
  onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
>
  BACK TO TOP ↑
</button>
      </div>
    </footer>
  );
}

export default Footer;
