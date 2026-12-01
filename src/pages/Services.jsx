import { Link } from 'react-router-dom';
import './Services.css';

const services = [
  {
    number: '01',
    title: 'Web Development',
    subtitle: 'DIGITAL ENGINEERING',
    description:
      'We develop modern, responsive websites designed to perform, communicate and grow with your business.',
    tags: ['Frontend Development', 'Responsive Design', 'Web Applications'],
  },
  {
    number: '02',
    title: 'UI/UX Design',
    subtitle: 'DIGITAL PRODUCT DESIGN',
    description:
      'We design intuitive digital experiences that make complex interactions feel simple, natural and enjoyable.',
    tags: ['User Research', 'Interface Design', 'Prototyping'],
  },
  {
    number: '03',
    title: 'Brand Identity',
    subtitle: 'VISUAL COMMUNICATION',
    description:
      'We create distinctive visual identities that help brands communicate their personality and stand out.',
    tags: ['Logo Design', 'Visual Systems', 'Brand Guidelines'],
  },
  {
    number: '04',
    title: 'Digital Solutions',
    subtitle: 'CREATIVE TECHNOLOGY',
    description:
      'We bring ideas to life with practical digital tools, interactive experiences and tailored solutions.',
    tags: ['Digital Tools', 'Automation', 'Interactive Experiences'],
  },
];

function Services() {
  return (
    <main className="services-page">

      <section className="services-hero scroll-reveal">
        <div className="services-topline" data-reveal="left">
          <span>WHAT WE DO</span>
          <span>NEXORA® — SERVICES</span>
        </div>

        <p className="services-eyebrow" data-reveal="up">OUR EXPERTISE</p>

        <h1 data-reveal="up">
          We turn ideas
          <br />
          into <span>impact.</span>
        </h1>

        <div className="services-hero-bottom" data-reveal="left">
          <p>
            Strategy, design and technology come together to create
            digital experiences that move businesses forward.
          </p>
          <span className="services-index">04 SERVICES / 2026</span>
        </div>
      </section>

      <section className="services-list-section scroll-reveal">
        <div className="services-list-heading">
          <span data-reveal="left">OUR SERVICES</span>
          <span data-reveal="up">01 — 04</span>
        </div>

        <div className="services-list">
          {services.map((service, index) => (
            <article className="service-row" key={service.number} data-reveal={index < 2 ? "left" : "up"}>
              <span className="service-number">{service.number}</span>

              <div className="service-main">
                <p>{service.subtitle}</p>
                <h2>{service.title}</h2>
                <span className="service-description">
                  {service.description}
                </span>

                <div className="service-tags">
                  {service.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>
              </div>

              <Link
                to="/contact"
                className="service-arrow"
                aria-label={`Enquire about ${service.title}`}
              >
                ↗
              </Link>
            </article>
          ))}
        </div>
      </section>

      <section className="services-process scroll-reveal">
        <p className="services-eyebrow" data-reveal="left">HOW WE WORK</p>
        <h2 data-reveal="up">From first thought to final product.</h2>

        <div className="process-grid">
          <div data-reveal="left">
            <span>01 / DISCOVER</span>
            <h3>Understand</h3>
            <p>We learn about your goals, challenges and vision.</p>
          </div>

          <div data-reveal="left">
            <span>02 / STRATEGY</span>
            <h3>Plan</h3>
            <p>We map out a clear direction for your project.</p>
          </div>

          <div data-reveal="left">
            <span>03 / CREATE</span>
            <h3>Build</h3>
            <p>We design, develop and refine your digital experience.</p>
          </div>

          <div data-reveal="left">
            <span>04 / LAUNCH</span>
            <h3>Deliver</h3>
            <p>We prepare your project for launch and future growth.</p>
          </div>
        </div>
      </section>

      <section className="services-cta scroll-reveal">
        <p data-reveal="left">HAVE SOMETHING IN MIND?</p>
        <h2 data-reveal="up">Let's build it<br />together.</h2>
        <Link to="/contact" className="services-cta-button" data-reveal="right">
          START A CONVERSATION ↗
        </Link>
      </section>

    </main>
  );
}

export default Services;