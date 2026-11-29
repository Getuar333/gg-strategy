import React from 'react';
import {
  FiArrowUpRight,
  FiCrosshair,
  FiEye,
  FiMail,
  FiMapPin,
  FiPhone,
} from 'react-icons/fi';
import founderPhoto from '../assets/profile-gggroup.jpg?url';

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
      <div className="gg-hero-animation" aria-label="G.G Group visual">
        <div className="gg-hero-orbit gg-hero-orbit--outer" />
        <div className="gg-hero-orbit gg-hero-orbit--middle" />
        <div className="gg-hero-core">
          <span>G.G</span>
          <small>Group</small>
        </div>
        <i className="gg-hero-node gg-hero-node--one" />
        <i className="gg-hero-node gg-hero-node--two" />
        <i className="gg-hero-node gg-hero-node--three" />
      </div>
    </header>

    <section className="gg-company-overview" aria-labelledby="overview-title">
      <div className="gg-overview-heading">
        <span aria-hidden="true" />
        <h2 id="overview-title">COMPANY <strong>OVERVIEW</strong></h2>
      </div>
      <div className="gg-overview-layout">
        <div className="gg-overview-mark" aria-label="G.G GROUP overview">
          <div className="gg-overview-ring gg-overview-ring--outer" />
          <div className="gg-overview-ring gg-overview-ring--middle" />
          <div className="gg-overview-ring gg-overview-ring--inner">
            <p>G.G Group, Inc.</p>
            <h3>Building Technology</h3>
          </div>
        </div>
        <div className="gg-overview-details">
          <article className="gg-overview-detail gg-overview-detail--mission">
            <div className="gg-overview-detail-icon"><FiCrosshair aria-hidden="true" /></div>
            <div>
              <h3>Mission</h3>
              <p>To ensure that every individual has access to our projects.</p>
            </div>
          </article>
          <article className="gg-overview-detail gg-overview-detail--vision">
            <div className="gg-overview-detail-icon"><FiEye aria-hidden="true" /></div>
            <div>
              <h3>Vision</h3>
              <p>Striving to offer you projects that are good and safe for users, in every instance of use.</p>
            </div>
          </article>
          <article className="gg-overview-detail gg-overview-detail--values">
            <div className="gg-overview-detail-icon"><FiMapPin aria-hidden="true" /></div>
            <div>
              <h3>Values</h3>
              <ul>
                <li>Integrity</li>
                <li>Accountability</li>
                <li>Honesty</li>
              </ul>
            </div>
          </article>
        </div>
      </div>
    </section>

    <section className="gg-directions" aria-labelledby="directions-title">
      <div className="gg-group-section-heading">
        <p>Company structure</p>
        <h2 id="directions-title">Two complementary directions</h2>
      </div>
      <div className="gg-direction-grid">
        <article className="gg-direction-card gg-direction-card--strategy">
          <div className="gg-direction-icon"><FiEye aria-hidden="true" /></div>
          <p className="gg-direction-label">Our Vision</p>
          <h3>G.G Strategy</h3>
          <p>
            The existing productivity and strategy management application, designed as the first digital product of G.G Group.
          </p>
        </article>

        <article className="gg-direction-card gg-direction-card--holding">
          <div className="gg-direction-icon"><FiCrosshair aria-hidden="true" /></div>
          <p className="gg-direction-label">Our Mission</p>
          <h3>G.G Holding</h3>
          <p>
            A strategic business and investment direction within G.G Group, focused on long-term planning and opportunities rather than an established investment institution.
          </p>
        </article>
      </div>
    </section>

    <section className="gg-founder" aria-labelledby="founder-title">
      <div className="gg-founder-brand">G.G <span>Group</span></div>
      <div className="gg-founder-layout">
        <div className="gg-founder-photo-wrap">
          <div className="gg-founder-photo-orbit" aria-hidden="true" />
          <img src={founderPhoto} alt="Getuar Gashi, founder of G.G Group Inc." />
        </div>
        <div className="gg-founder-panel">
          <p className="gg-founder-eyebrow">Leadership</p>
          <h2 id="founder-title">Meet<br />Our Founder</h2>
          <p className="gg-founder-summary">
            Getuar initiated G.G Group from an interest in technology, software development,
            innovation and building digital products that solve real problems.
          </p>
          <strong className="gg-founder-name">{personalInformation.firstName} {personalInformation.lastName}</strong>
          <span className="gg-founder-role">Founder of G.G Group Inc.</span>
        </div>
      </div>
      <div className="gg-founder-bottom">
        <div className="gg-contact-list">
          <a href={`tel:${personalInformation.phone}`}><FiPhone /> <span><small>Phone</small>{personalInformation.phone}</span></a>
          <a href={`mailto:${personalInformation.email}`}><FiMail /> <span><small>Email</small>{personalInformation.email}</span></a>
          <p><FiMapPin /> <span><small>Location</small>{personalInformation.location}</span></p>
          <a href={personalInformation.linkedin} target="_blank" rel="noreferrer">
            <span className="gg-linkedin-mark">in</span>
            <span><small>LinkedIn</small>View LinkedIn profile</span>
          </a>
        </div>
        <aside className="gg-portfolio-callout">
          <div>
            <p>Explore the Founder&apos;s Portfolio</p>
            <span>Discover personal projects, technical skills and the journey behind G.G Group.</span>
          </div>
          <a href={personalInformation.portfolio} target="_blank" rel="noreferrer">
            Explore Portfolio <FiArrowUpRight />
          </a>
        </aside>
      </div>
    </section>
  </div>
);

export default GGGroupPage;
