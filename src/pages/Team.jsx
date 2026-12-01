import { Link } from 'react-router-dom';
import './Team.css';

const disciplines = [
  {
    number: '01',
    title: 'Design',
    description: 'Shaping how digital experiences look, feel and communicate.',
  },
  {
    number: '02',
    title: 'Development',
    description: 'Turning concepts into responsive, interactive products.',
  },
  {
    number: '03',
    title: 'Strategy',
    description: 'Finding direction, solving problems and thinking beyond the obvious.',
  },
];

function Team() {
  return (
    <main className="team-page">
      <section className="team-hero scroll-reveal">
        <div className="team-topline" data-reveal="left">
          <span>THE PEOPLE & THE PROCESS</span>
          <span>NEXORA® — STUDIO</span>
        </div>

        <p className="team-eyebrow" data-reveal="up">A STUDIO BUILT ON IDEAS</p>

        <h1 data-reveal="up">
          Small team.
          <br />
          <span>Big thinking.</span>
        </h1>

        <div className="team-hero-bottom" data-reveal="left">
          <p>
            Behind every digital experience is curiosity, creativity
            and a willingness to explore what's possible.
          </p>
          <span>INDEPENDENT / DIGITAL / CREATIVE</span>
        </div>
      </section>

      {/* STUDIO PHILOSOPHY */}
      <section className="team-statement scroll-reveal">
        <div className="team-statement-label">
          <span>01 — OUR STUDIO</span>
        </div>

        <div className="team-statement-main">
          <h2 data-reveal="up">
            We don't believe in doing things just because they've
            <span> always been done that way.</span>
          </h2>

          <p data-reveal="left">
            Nexora is an emerging digital studio driven by experimentation,
            learning and the ambition to create work that matters. We bring
            different perspectives together to solve problems and turn
            possibilities into tangible experiences.
          </p>
        </div>
      </section>

      {/* CREATIVE DISCIPLINES */}
      <section className="team-disciplines scroll-reveal">
        <div className="team-disciplines-heading">
          <p data-reveal="left">02 — HOW WE THINK</p>
          <h2 data-reveal="up">Different perspectives.<br /><span>Shared purpose.</span></h2>
        </div>

        <div className="team-discipline-list">
          {disciplines.map((item, index) => (
            <article key={item.number} className="team-discipline" data-reveal={index < 2 ? "left" : "up"}>
              <span>{item.number}</span>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
              <span className="discipline-mark">↗</span>
            </article>
          ))}
        </div>
      </section>

      {/* COLLABORATION */}
      <section className="team-collaboration scroll-reveal">
        <p data-reveal="left">03 — COLLABORATION</p>
        <h2 data-reveal="up">
          Good work happens
          <br />
          <span>when ideas connect.</span>
        </h2>

        <div className="team-collaboration-bottom" data-reveal="left">
          <p>
            We believe in open communication, shared ideas and working
            closely with people who are passionate about what they do.
            Our process is flexible, thoughtful and built around the
            needs of each project.
          </p>

          <Link to="/contact" data-reveal="right">WORK WITH US ↗</Link>
        </div>
      </section>

      {/* CLOSING */}
      <section className="team-cta scroll-reveal">
        <p data-reveal="left">THE FUTURE IS A WORK IN PROGRESS.</p>
        <h2 data-reveal="up">
          We're just
          <br />
          <span>getting started.</span>
        </h2>
        <Link to="/projects" data-reveal="right">EXPLORE OUR WORK ↗</Link>
      </section>
    </main>
  );
}

export default Team;