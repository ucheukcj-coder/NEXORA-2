
import { Link } from 'react-router-dom';
import './About.css';

function About() {
  return (
    <main className="about-page">

      {/* HERO */}
      <section className="about-hero scroll-reveal">
        <div className="about-topline" data-reveal="left">
          <span>WHO WE ARE</span>
          <span>NEXORA® — ABOUT</span>
        </div>

        <p className="about-eyebrow" data-reveal="up">A DIGITAL CREATIVE STUDIO</p>

        <h1 data-reveal="up">
          We believe in
          <br />
          <span>building what</span>
          <br />
          moves the future.
        </h1>

        <div className="about-hero-bottom" data-reveal="left">
          <p>
            Nexora is an independent digital studio exploring the intersection
            of creativity, technology and thoughtful design.
          </p>
          <span>CREATIVITY × TECHNOLOGY</span>
        </div>
      </section>

      {/* STUDIO INTRO */}
      <section className="about-intro scroll-reveal">
        <div className="about-intro-label">
          <span>01 / OUR PERSPECTIVE</span>
        </div>

        <div className="about-intro-content">
          <h2 data-reveal="up">
            The digital world is constantly evolving.
            We believe the best work doesn't just keep up.
            <span> It moves things forward.</span>
          </h2>

          <p data-reveal="left">
            We approach every project with curiosity, intention and a desire
            to create something meaningful. From the first idea to the final
            interaction, our focus is on making digital experiences that
            look good, work beautifully and leave a lasting impression.
          </p>
        </div>
      </section>

      {/* PHILOSOPHY */}
      <section className="about-philosophy scroll-reveal">
        <div className="about-philosophy-heading">
          <p data-reveal="left">02 / WHAT WE STAND FOR</p>
          <h2 data-reveal="up">Our philosophy.</h2>
        </div>

        <div className="about-values">
          <article className="scroll-reveal-item">
            <span>01</span>
            <h3>Intentional Design</h3>
            <p>
              Every detail has a purpose. We value clarity, simplicity
              and experiences that feel natural to use.
            </p>
          </article>

          <article className="scroll-reveal-item">
            <span>02</span>
            <h3>Bold Creativity</h3>
            <p>
              We challenge the ordinary, explore new ideas and give
              every project a distinct personality.
            </p>
          </article>

          <article className="scroll-reveal-item">
            <span>03</span>
            <h3>Useful Technology</h3>
            <p>
              Technology should solve real problems, create opportunities
              and make everyday experiences better.
            </p>
          </article>

          <article className="scroll-reveal-item">
            <span>04</span>
            <h3>Continuous Growth</h3>
            <p>
              We keep learning, experimenting and refining our craft
              to build better things with every project.
            </p>
          </article>
        </div>
      </section>

      {/* WHAT WE DO */}
      <section className="about-capabilities scroll-reveal">
        <div className="about-capabilities-left">
          <p data-reveal="left">03 / OUR CAPABILITIES</p>
          <h2 data-reveal="up">
            Different disciplines.
            <br />
            <span>One vision.</span>
          </h2>
        </div>

        <div className="about-capabilities-right">
          <div data-reveal="left">
            <span>01</span>
            <p>Digital Design</p>
          </div>
          <div data-reveal="left">
            <span>02</span>
            <p>Web Development</p>
          </div>
          <div data-reveal="left">
            <span>03</span>
            <p>Brand Identity</p>
          </div>
          <div data-reveal="left">
            <span>04</span>
            <p>Digital Experiences</p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="about-cta scroll-reveal">
        <p data-reveal="left">04 / THE NEXT STEP</p>
        <h2 data-reveal="up">
          Have an idea?
          <br />
          <span>Let's make it real.</span>
        </h2>
        <Link to="/contact" className="about-cta-link" data-reveal="right">
          START A PROJECT ↗
        </Link>
      </section>

    </main>
  );
}

export default About;
