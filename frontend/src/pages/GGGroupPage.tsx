import React from 'react';
import {
  FiArrowUpRight,
  FiBriefcase,
  FiGlobe,
  FiMail,
  FiMapPin,
  FiPhone,
  FiTarget,
} from 'react-icons/fi';

const personalInformation = {
  firstName: 'Getuar',
  lastName: 'Gashi',
  phone: '+383 45 367137',
  email: 'getuat.gaming@gmail.com',
  location: 'Lipjan, Sllovi 14000.',
  linkedin: 'https://www.linkedin.com/in/getuar-gashi-5490b4336/',
  portfolio: 'https://getuar333.github.io/getuargashi-about/',
};

const GGGroupPage: React.FC = () => (
  <div className="feature-page gg-group-page px-4 py-7 sm:px-6 lg:px-8">
    <header className="gg-group-hero">
      <p className="feature-eyebrow"><FiGlobe /> G.G GROUP Inc.</p>
      <p className="gg-group-kicker">GLOBAL TECHNOLOGY &amp; INNOVATION</p>
      <h1>Building Technology.<br />Creating Impact.</h1>
      <p className="gg-group-intro">
        G.G GROUP Inc. is a technology and innovation-focused company dedicated to developing
        digital products, software solutions and strategic technology initiatives that address
        real-world needs.
      </p>
    </header>

    <section className="gg-group-objectives" aria-labelledby="objectives-title">
      <div className="gg-group-section-heading">
        <p>Our direction</p>
        <h2 id="objectives-title">Purpose-led innovation</h2>
      </div>
      <div className="gg-objective-grid">
        {[
          'Building innovative technology products.',
          'Developing useful digital solutions.',
          'Supporting long-term product development.',
          'Exploring new technology opportunities.',
          'Creating meaningful impact through technology.',
        ].map((objective) => (
          <article className="gg-objective" key={objective}>
            <FiTarget aria-hidden="true" />
            <p>{objective}</p>
          </article>
        ))}
      </div>
    </section>

    <section className="gg-directions" aria-labelledby="directions-title">
      <div className="gg-group-section-heading">
        <p>Company structure</p>
        <h2 id="directions-title">Two complementary directions</h2>
      </div>
      <div className="gg-direction-grid">
        <article className="gg-direction-card gg-direction-card--strategy">
          <div className="gg-direction-icon"><FiTarget aria-hidden="true" /></div>
          <p className="gg-direction-label">Digital Product</p>
          <h3>G.G Strategy</h3>
          <p>
            The existing productivity and strategy management application, designed as the first
            digital product of G.G GROUP.
          </p>
          <ul>
            <li>Personal task management</li>
            <li>Planning and organization</li>
            <li>Notes and productivity</li>
            <li>Calendar and time management</li>
            <li>Strategic organization of daily activities</li>
          </ul>
        </article>

        <article className="gg-direction-card gg-direction-card--holding">
          <div className="gg-direction-icon"><FiBriefcase aria-hidden="true" /></div>
          <p className="gg-direction-label">Strategic Direction</p>
          <h3>G.G Holding</h3>
          <p>
            A strategic business and investment direction within G.G GROUP, focused on long-term
            planning and opportunities rather than an established investment institution.
          </p>
          <ul>
            <li>Strategic oversight of business activities and ventures</li>
            <li>Supporting existing and future projects</li>
            <li>Long-term business planning and growth</li>
            <li>Identifying investment and partnership opportunities</li>
            <li>Developing a portfolio of future initiatives</li>
          </ul>
        </article>
      </div>
    </section>

    <section className="gg-founder" aria-labelledby="founder-title">
      <div className="gg-founder-heading">
        <p>Leadership</p>
        <h2 id="founder-title">Meet the Founder</h2>
      </div>
      <div className="gg-founder-grid">
        <article className="gg-founder-profile">
          <div className="gg-founder-monogram" aria-hidden="true">GG</div>
          <div>
            <h3>{personalInformation.firstName} {personalInformation.lastName}</h3>
            <p>Founder of G.G GROUP Inc.</p>
          </div>
        </article>
        <div className="gg-founder-copy">
          <p>
            Getuar initiated G.G GROUP from an interest in technology, software development,
            innovation and building digital products that solve real problems.
          </p>
          <div className="gg-contact-list">
            <a href={`tel:${personalInformation.phone}`}><FiPhone /> <span><small>Phone</small>{personalInformation.phone}</span></a>
            <a href={`mailto:${personalInformation.email}`}><FiMail /> <span><small>Email</small>{personalInformation.email}</span></a>
            <p><FiMapPin /> <span><small>Location</small>{personalInformation.location}</span></p>
            <a href={personalInformation.linkedin} target="_blank" rel="noreferrer">
              <span className="gg-linkedin-mark">in</span>
              <span><small>LinkedIn</small>View LinkedIn profile</span>
            </a>
          </div>
        </div>
      </div>
      <aside className="gg-portfolio-callout">
        <div>
          <p>Explore the Founder&apos;s Portfolio</p>
          <span>Discover the person behind G.G GROUP — explore personal projects, technical skills, experience and the journey behind the ideas.</span>
        </div>
        <a href={personalInformation.portfolio} target="_blank" rel="noreferrer">
          Explore Portfolio <FiArrowUpRight />
        </a>
      </aside>
    </section>
  </div>
);

export default GGGroupPage;
