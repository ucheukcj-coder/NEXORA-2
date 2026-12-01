
import { Link } from 'react-router-dom';
import rpsImage from '../assets/2.png';
import albertoImage from '../assets/1.png';
import './Home.css';

function Home() {
  return (
    <main className="nexora-home">

      {/* HERO */}
      <section className="hero-section" data-hero-section>
        <div className="hero-topline" data-reveal="left">
          <span>INDEPENDENT DIGITAL CREATIVE STUDIO</span>
          <span>CREATIVITY × TECHNOLOGY</span>
        </div>

        <div className="hero-content">
          <p className="hero-label" data-reveal="left">
            WE DESIGN. WE DEVELOP. WE INNOVATE.
          </p>

          <h1 data-reveal="up">
            DIGITAL EXPERIENCES
            <br />
            THAT MOVE BRANDS.
          </h1>

          <div className="hero-bottom">
            <p data-reveal="left">
              We transform bold ideas into powerful digital experiences
              through design, technology and creative thinking.
            </p>

            <Link
              to="/projects"
              className="hero-button"
              data-reveal="right"
            >
              EXPLORE OUR WORK <span>↗</span>
            </Link>
          </div>
        </div>

        <div className="chrome-visual" data-reveal="clip">
          <div className="chrome-orb orb-one" data-parallax></div>
          <div className="chrome-orb orb-two" data-parallax></div>
          <div className="chrome-orb orb-three" data-parallax></div>
          <div className="chrome-core"></div>
          <span className="visual-caption" data-reveal="up">
            NEXORA® / CREATIVE TECHNOLOGY
          </span>
        </div>
      </section>

      {/* INTRO */}
      <section className="home-intro scroll-reveal">
        <p data-reveal="left">OUR PURPOSE</p>

        <h2 data-reveal="up">
          We create digital solutions that turn
          <span> possibilities into reality.</span>
        </h2>
      </section>

      {/* SERVICES */}
      <section className="home-services scroll-reveal">
        <div className="section-heading">
          <p data-reveal="left">WHAT WE DO</p>
          <h2 data-reveal="up">Ideas meet execution.</h2>
          <Link to="/services" data-reveal="right">
            ALL SERVICES ↗
          </Link>
        </div>

        <div className="service-grid" data-stagger="services">
          <article className="service-card">
            <span>01</span>
            <h3>Web Development</h3>
            <p>Modern, responsive websites engineered for performance.</p>
            <Link to="/services">EXPLORE ↗</Link>
          </article>

          <article className="service-card">
            <span>02</span>
            <h3>UI/UX Design</h3>
            <p>Intuitive digital interfaces designed around people.</p>
            <Link to="/services">EXPLORE ↗</Link>
          </article>

          <article className="service-card">
            <span>03</span>
            <h3>Brand Identity</h3>
            <p>Distinctive visual identities that communicate clearly.</p>
            <Link to="/services">EXPLORE ↗</Link>
          </article>

          <article className="service-card">
            <span>04</span>
            <h3>Digital Solutions</h3>
            <p>Purpose-built tools and experiences for modern businesses.</p>
            <Link to="/services">EXPLORE ↗</Link>
          </article>
        </div>
      </section>

      {/* PROJECTS */}
      <section className="home-projects scroll-reveal">
        <div className="section-heading">
          <p data-reveal="left">SELECTED PROJECTS</p>
          <h2 data-reveal="up">Work that speaks.</h2>
          <Link to="/projects" data-reveal="right">
            VIEW ALL PROJECTS ↗
          </Link>
        </div>

        <div className="project-grid">
          <a
            href="https://ucheukcj-coder.github.io/Rock-paper--scissors-multiplayer-game/"
            target="_blank"
            rel="noreferrer"
            className="project-card"
          >
            <div className="project-image project-game" data-reveal="zoom">
              <img src={rpsImage} alt="Multiplayer Arena" />
            </div>

            <div className="project-info" data-reveal="up">
              <h3>Multiplayer Arena</h3>
              <p>GAME DEVELOPMENT · INTERACTIVE</p>
            </div>
          </a>

          <a
            href="https://ucheukcj-coder.github.io/Alberto-Watch-Company/"
            target="_blank"
            rel="noreferrer"
            className="project-card"
          >
            <div className="project-image project-watch" data-reveal="zoom">
              <img src={albertoImage} alt="Alberto Watch" />
            </div>

            <div className="project-info" data-reveal="up">
              <h3>Alberto Watch</h3>
              <p>ECOMMERCE · BRAND EXPERIENCE</p>
            </div>
          </a>
        </div>
      </section>

      {/* ABOUT */}
      <section className="home-about scroll-reveal">
        <p data-reveal="left">WHO WE ARE</p>

        <h2 data-reveal="up">
          We don't just build websites.
          We build <span>digital experiences.</span>
        </h2>

        <Link to="/about" data-reveal="right">
          DISCOVER NEXORA ↗
        </Link>
      </section>

      {/* CTA */}
      <section className="home-cta scroll-reveal">
        <p data-reveal="left">HAVE A PROJECT IN MIND?</p>

        <h2 data-reveal="clip">
          Let's make something extraordinary.
        </h2>

        <Link
          to="/contact"
          className="hero-button"
          data-reveal="up"
        >
          START A PROJECT ↗
        </Link>
      </section>

    </main>
  );
}

export default Home;
