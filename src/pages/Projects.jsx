import { Link } from 'react-router-dom';
import './Projects.css';
import rpsImage from '../assets/2.png';
import albertoImage from '../assets/1.png';

const projects = [
  {
    number: '01',
    name: 'Alberto Watch',
    category: 'E-COMMERCE / BRAND EXPERIENCE',
    year: '2026',
    description:
      'A luxury watch shopping experience built around elegant design, product presentation and a refined dark aesthetic.',
    image: albertoImage,
    link: 'https://ucheukcj-coder.github.io/Alberto-Watch-Company/',
  },
  {
    number: '02',
    name: 'Multiplayer Arena',
    category: 'GAME / INTERACTIVE DEVELOPMENT',
    year: '2026',
    description:
      'A real-time multiplayer Rock, Paper, Scissors experience bringing players together through interactive gameplay.',
    image: rpsImage,
    link: 'https://ucheukcj-coder.github.io/Rock-paper--scissors-multiplayer-game/',
  },
];

function Projects() {
  return (
    <main className="projects-page">
      <section className="projects-hero scroll-reveal">
        <div className="projects-topline" data-reveal="left">
          <span>OUR WORK</span>
          <span>NEXORA® — SELECTED PROJECTS</span>
        </div>

        <p className="projects-eyebrow" data-reveal="up">SELECTED PROJECTS / 2026</p>

        <h1 data-reveal="up">
          Ideas made
          <br />
          <span>real.</span>
        </h1>

        <div className="projects-hero-bottom" data-reveal="left">
          <p>
            A selection of ideas, experiments and digital experiences
            we've brought to life through design and development.
          </p>
          <span>SCROLL TO EXPLORE ↓</span>
        </div>
      </section>

      <section className="projects-grid-section scroll-reveal">
        <div className="projects-section-heading">
          <span data-reveal="left">SELECTED WORK</span>
          <span data-reveal="up">02 PROJECTS</span>
        </div>

        <div className="projects-grid">
          {projects.map((project) => (
            <article className="project-card" key={project.number}>
              <a
                className="project-image-link"
                href={project.link}
                target="_blank"
                rel="noreferrer"
              >
                <div className="project-image" data-reveal="zoom">
                  <img src={project.image} alt={project.name} />
                  <div className="project-image-overlay">
                    <span>VIEW PROJECT ↗</span>
                  </div>
                </div>
              </a>

              <div className="project-card-info" data-reveal="up">
                <div className="project-card-top">
                  <span>{project.number} / {project.category}</span>
                  <span>{project.year}</span>
                </div>

                <h2>{project.name}</h2>
                <p>{project.description}</p>

                <a
                  href={project.link}
                  target="_blank"
                  rel="noreferrer"
                  className="project-visit"
                >
                  EXPLORE PROJECT <span>↗</span>
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="projects-bottom-cta scroll-reveal">
        <p data-reveal="left">HAVE A PROJECT OF YOUR OWN?</p>
        <h2 data-reveal="up">
          Your idea could
          <br />
          be <span>next.</span>
        </h2>
        <Link to="/contact" data-reveal="right">LET'S TALK ABOUT IT ↗</Link>
      </section>
    </main>
  );
}

export default Projects;