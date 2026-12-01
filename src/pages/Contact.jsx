
import './Contact.css';

function Contact() {
  return (
    <main className="contact-page">
      <section className="contact-hero scroll-reveal">
        <div className="contact-topline" data-reveal="left">
          <span>GET IN TOUCH</span>
          <span>NEXORA® — CONTACT</span>
        </div>

        <p className="contact-eyebrow" data-reveal="up">HAVE A PROJECT IN MIND?</p>

        <h1 data-reveal="up">
          Let's make
          <br />
          something <span>happen.</span>
        </h1>

        <p className="contact-hero-text" data-reveal="left">
          Have an idea, a challenge or something you're ready to build?
          We would love to hear about it.
        </p>
      </section>

      <section className="contact-content scroll-reveal">
        <div className="contact-info">
          <p className="contact-label">CONTACT INFORMATION</p>

          <h2 data-reveal="up">Let's start<br />a conversation.</h2>

          <p className="contact-description" data-reveal="left">
            Tell us what you're thinking. Whether it's a new website,
            a digital product or a creative idea, every great project
            starts with a conversation.
          </p>

          <div className="contact-detail" data-reveal="left">
            <span>EMAIL</span>
            <a href="mailto:ucheukcj@gmail.com">
              ucheukcj@gmail.com ↗
            </a>
          </div>

          <div className="contact-detail" data-reveal="left">
            <span>FOLLOW OUR JOURNEY</span>
            <div className="contact-socials">
              <a href="https://www.instagram.com/" target="_blank" rel="noreferrer">Instagram ↗</a>
              <a href="https://www.linkedin.com/" target="_blank" rel="noreferrer">LinkedIn ↗</a>
              <a href="https://github.com/" target="_blank" rel="noreferrer">GitHub ↗</a>
            </div>
          </div>
        </div>

        <div className="contact-form-wrapper">
          <p className="contact-label" data-reveal="left">PROJECT INQUIRY</p>

          <form className="contact-form">
            <div className="contact-input-row">
              <div className="contact-field">
                <label htmlFor="contact-name">YOUR NAME</label>
                <input
                  type="text"
                  id="contact-name"
                  placeholder="John Doe"
                  required
                />
              </div>

              <div className="contact-field">
                <label htmlFor="contact-email">EMAIL ADDRESS</label>
                <input
                  type="email"
                  id="contact-email"
                  placeholder="john@example.com"
                  required
                />
              </div>
            </div>

            <div className="contact-field">
              <label htmlFor="contact-company">COMPANY / BRAND</label>
              <input
                type="text"
                id="contact-company"
                placeholder="Your company name"
              />
            </div>

            <div className="contact-field">
              <label htmlFor="contact-service">WHAT DO YOU NEED?</label>
              <select id="contact-service" required defaultValue="">
                <option value="" disabled>Select a service</option>
                <option>Website Development</option>
                <option>UI/UX Design</option>
                <option>Brand Identity</option>
                <option>Digital Product</option>
                <option>Other</option>
              </select>
            </div>

            <div className="contact-field">
              <label htmlFor="contact-budget">PROJECT BUDGET</label>
              <select id="contact-budget" defaultValue="">
                <option value="" disabled>Select a budget range</option>
                <option>Under $250</option>
                <option>$250 – $500</option>
                <option>$500 – $1,000</option>
                <option>$1,000 – $3,000</option>
                <option>$3,000+</option>
                <option>Let's discuss</option>
              </select>
            </div>

            <div className="contact-field">
              <label htmlFor="contact-message">TELL US ABOUT YOUR PROJECT</label>
              <textarea
                id="contact-message"
                rows="5"
                placeholder="Tell us a little about your idea..."
                required
              />
            </div>

            <button type="submit" className="contact-submit" data-reveal="up">
              SEND PROJECT INQUIRY <span>↗</span>
            </button>
          </form>
        </div>
      </section>

      <section className="contact-bottom scroll-reveal">
        <p data-reveal="left">GOOD THINGS START WITH A CONVERSATION.</p>
        <h2 data-reveal="up">Let's create<br /><span>something meaningful.</span></h2>
      </section>
    </main>
  );
}

export default Contact;
