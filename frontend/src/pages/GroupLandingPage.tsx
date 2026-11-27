import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  FiArrowDown,
  FiArrowRight,
  FiArrowUpRight,
  FiCalendar,
  FiCheckCircle,
  FiClock,
  FiCode,
  FiCompass,
  FiCpu,
  FiFileText,
  FiLayers,
  FiMail,
  FiMenu,
  FiTarget,
  FiX,
} from 'react-icons/fi';
import { useAuth } from '../context/AuthContext';
import './GroupLandingPage.css';

const navigation = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Vision & Mission', href: '#vision' },
  { label: 'What We Do', href: '#what-we-do' },
  { label: 'Our Product', href: '#product' },
  { label: 'Contact', href: '#contact' },
];

const focusAreas = [
  {
    number: '01',
    icon: FiCode,
    title: 'Technology & Software',
    description: 'Exploring practical software for the way people and businesses work.',
    details: ['Web applications', 'Digital platforms', 'Software solutions', 'Productivity tools'],
  },
  {
    number: '02',
    icon: FiCpu,
    title: 'Artificial Intelligence',
    description: 'Applying emerging intelligence to useful, real-world challenges.',
    details: ['AI-powered applications', 'Intelligent automation', 'Practical AI solutions'],
  },
  {
    number: '03',
    icon: FiLayers,
    title: 'Digital Products',
    description: 'Developing ideas for accessible, focused digital experiences.',
    details: ['SaaS platforms', 'Digital services', 'Productivity solutions'],
  },
  {
    number: '04',
    icon: FiCompass,
    title: 'Innovation & Strategy',
    description: 'Turning thoughtful opportunities into sustainable directions.',
    details: ['Opportunity discovery', 'Idea development', 'Sustainable digital businesses'],
  },
];

const principles = [
  'Think Beyond Limitations',
  'Build With Purpose',
  'Solve Real Problems',
  'Quality Over Quantity',
  'Innovate Continuously',
  'Create Meaningful Impact',
];

const ambitions = [
  'Develop innovative technology products',
  'Expand into new technology sectors',
  'Build sustainable digital businesses',
  'Reach international markets',
  'Create solutions with meaningful global impact',
];

const GroupLandingPage: React.FC = () => {
  const { isAuthenticated, loading } = useAuth();
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const revealItems = Array.from(document.querySelectorAll<HTMLElement>('[data-reveal]'));
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (reducedMotion || !('IntersectionObserver' in window)) {
      revealItems.forEach((item) => item.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver((entries, currentObserver) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          currentObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.14 });

    revealItems.forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, []);

  const closeMenu = (): void => setMenuOpen(false);

  return (
    <main className="gg-landing">
      <header className="gg-header">
        <div className="gg-header-inner">
          <a className="gg-wordmark" href="#home" onClick={closeMenu} aria-label="G.G GROUP home">
            <span className="gg-mark" aria-hidden="true">G.</span>
            <span className="gg-wordmark-copy"><strong>G.G GROUP</strong><small>GLOBAL TECHNOLOGY &amp; INNOVATION</small></span>
          </a>
          <button
            type="button"
            className="gg-menu-toggle"
            aria-expanded={menuOpen}
            aria-controls="gg-primary-navigation"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <FiX /> : <FiMenu />}
          </button>
          <nav id="gg-primary-navigation" className={`gg-nav${menuOpen ? ' is-open' : ''}`} aria-label="Main navigation">
            {navigation.map((item) => (
              <a key={item.href} href={item.href} onClick={closeMenu}>{item.label}</a>
            ))}
            {!loading && (isAuthenticated ? (
              <Link className="gg-nav-cta" to="/dashboard" onClick={closeMenu}>
                Open Workspace <FiArrowUpRight aria-hidden="true" />
              </Link>
            ) : (
              <>
                <Link className="gg-nav-cta" to="/login" onClick={closeMenu}>
                  Sign In <FiArrowUpRight aria-hidden="true" />
                </Link>
                <Link className="gg-nav-register" to="/register" onClick={closeMenu}>Create Account</Link>
              </>
            ))}
          </nav>
        </div>
      </header>

      <section id="home" className="gg-hero">
        <div className="gg-hero-grid" aria-hidden="true" />
        <div className="gg-hero-orbit gg-hero-orbit--one" aria-hidden="true" />
        <div className="gg-hero-orbit gg-hero-orbit--two" aria-hidden="true" />
        <div className="gg-hero-content">
          <p className="gg-hero-brand">G.G GROUP</p>
          <p className="gg-eyebrow"><span /> GLOBAL TECHNOLOGY &amp; INNOVATION</p>
          <h1>Building technology.<br /><em>Creating impact.</em></h1>
          <p className="gg-hero-intro">
            We build innovative digital products and technology-driven solutions with a vision to create
            meaningful impact and shape the future.
          </p>
          <div className="gg-hero-actions">
            <a className="gg-button gg-button--light" href="#about">Explore Our Vision <FiArrowRight aria-hidden="true" /></a>
            <a className="gg-button gg-button--quiet" href="#product">Discover Our Product <FiArrowDown aria-hidden="true" /></a>
          </div>
          <div className="gg-hero-note"><span className="gg-status-dot" /> An emerging technology vision, built with purpose.</div>
        </div>
        <div className="gg-hero-aside" aria-hidden="true">
          <span className="gg-hero-aside-line" />
          <span>IDEAS INTO<br />PRACTICAL IMPACT</span>
          <span className="gg-hero-aside-index">01 — 06</span>
        </div>
        <a className="gg-scroll-cue" href="#about" aria-label="Scroll to About G.G GROUP"><span>SCROLL TO EXPLORE</span><FiArrowDown aria-hidden="true" /></a>
      </section>

      <section id="about" className="gg-section gg-about">
        <div className="gg-section-inner gg-about-layout">
          <div className="gg-section-label" data-reveal><span>01</span> ABOUT G.G GROUP</div>
          <div className="gg-about-copy" data-reveal>
            <h2>A long-term vision.<br /><span>Ideas made useful.</span></h2>
            <p>
              G.G GROUP represents a long-term vision of building innovative technology businesses and
              digital products. Driven by creativity, strategic thinking, and a commitment to solving
              real-world challenges, the company aims to transform ideas into practical solutions.
            </p>
            <p className="gg-muted-note">An emerging technology brand with global ambitions—and a focus on building thoughtfully, one step at a time.</p>
          </div>
          <div className="gg-about-mark" data-reveal aria-hidden="true">
            <span className="gg-about-ring gg-about-ring--outer" />
            <span className="gg-about-ring gg-about-ring--inner" />
            <span className="gg-about-monogram">G<span>.</span>G</span>
            <span className="gg-about-caption">THOUGHTFUL BY DESIGN</span>
          </div>
        </div>
      </section>

      <section id="vision" className="gg-section gg-vision">
        <div className="gg-section-inner">
          <div className="gg-section-heading" data-reveal>
            <div className="gg-section-label"><span>02</span> DIRECTION &amp; PURPOSE</div>
            <h2>Guided by a clear<br /><em>reason to build.</em></h2>
          </div>
          <div className="gg-vision-grid">
            <article className="gg-vision-card" data-reveal>
              <span className="gg-card-kicker"><FiTarget aria-hidden="true" /> OUR VISION</span>
              <p>To build technology-driven businesses and innovative products that create meaningful impact and contribute to a more connected and advanced world.</p>
              <span className="gg-card-index">01 / VISION</span>
            </article>
            <article className="gg-vision-card gg-vision-card--mission" data-reveal>
              <span className="gg-card-kicker"><FiCompass aria-hidden="true" /> OUR MISSION</span>
              <p>To identify real-world challenges, transform ideas into practical technology solutions, and build products that deliver long-term value.</p>
              <span className="gg-card-index">02 / MISSION</span>
            </article>
          </div>
        </div>
      </section>

      <section id="what-we-do" className="gg-section gg-focus">
        <div className="gg-section-inner">
          <div className="gg-section-heading gg-section-heading--split" data-reveal>
            <div>
              <div className="gg-section-label"><span>03</span> WHAT WE DO</div>
              <h2>Curiosity, shaped<br /><em>into direction.</em></h2>
            </div>
            <p>Areas of focus and development for the future—not a list of services currently offered.</p>
          </div>
          <div className="gg-focus-grid">
            {focusAreas.map((area) => {
              const Icon = area.icon;
              return (
                <article className="gg-focus-card" key={area.number} data-reveal>
                  <div className="gg-focus-card-top"><span className="gg-focus-icon"><Icon aria-hidden="true" /></span><span>{area.number}</span></div>
                  <h3>{area.title}</h3>
                  <p>{area.description}</p>
                  <ul>{area.details.map((detail) => <li key={detail}>{detail}</li>)}</ul>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section id="product" className="gg-section gg-product">
        <div className="gg-section-inner gg-product-layout">
          <div className="gg-product-copy" data-reveal>
            <div className="gg-section-label"><span>04</span> OUR PRODUCT</div>
            <p className="gg-product-parent">G.G GROUP / G.G STRATEGY</p>
            <h2>One vision.<br /><em>A focused workspace.</em></h2>
            <p className="gg-product-description">
              G.G Strategy is an existing productivity and strategy management application associated
              with G.G GROUP. It helps people organize everyday work in one place.
            </p>
            <div className="gg-product-features">
              <span><FiCheckCircle aria-hidden="true" /> Tasks &amp; daily activities</span>
              <span><FiFileText aria-hidden="true" /> Notes</span>
              <span><FiCalendar aria-hidden="true" /> Meetings &amp; calendar</span>
              <span><FiClock aria-hidden="true" /> Clock Studio work &amp; break sessions</span>
            </div>
            <Link className="gg-button gg-button--light" to={isAuthenticated ? '/dashboard' : '/login'}>
              Explore G.G Strategy <FiArrowUpRight aria-hidden="true" />
            </Link>
            {!isAuthenticated && (
              <Link className="gg-product-register" to="/register">Create your account <FiArrowRight aria-hidden="true" /></Link>
            )}
          </div>
          <div className="gg-product-visual" data-reveal aria-label="Illustration of the G.G Strategy productivity workspace">
            <div className="gg-product-window">
              <div className="gg-window-bar"><span /><span /><span /><strong>G.G STRATEGY</strong><small>WORKSPACE</small></div>
              <div className="gg-window-content">
                <div className="gg-window-greeting"><span>YOUR WORKSPACE</span><strong>Make space for what matters.</strong></div>
                <div className="gg-window-cards">
                  <div className="gg-window-card gg-window-card--wide"><FiCheckCircle /><span>TASKS</span><i /><i /><i /></div>
                  <div className="gg-window-card"><FiCalendar /><span>PLANNING</span><b>Organize your time</b></div>
                  <div className="gg-window-card"><FiClock /><span>CLOCK STUDIO</span><b>Work, then reset</b></div>
                  <div className="gg-window-card gg-window-card--wide gg-window-card--notes"><FiFileText /><span>NOTES &amp; IDEAS</span><b>Keep your thinking close</b></div>
                </div>
              </div>
              <div className="gg-window-footer"><span /><span /><span /><span /></div>
            </div>
            <span className="gg-product-caption">AN EXISTING DIGITAL PRODUCT</span>
          </div>
        </div>
      </section>

      <section id="philosophy" className="gg-section gg-philosophy">
        <div className="gg-section-inner">
          <div className="gg-section-heading gg-section-heading--split" data-reveal>
            <div>
              <div className="gg-section-label"><span>05</span> OUR PHILOSOPHY</div>
              <h2>Principles behind<br /><em>every possibility.</em></h2>
            </div>
            <p>How we hope to think, build, and make decisions as the vision grows.</p>
          </div>
          <div className="gg-principles-grid">
            {principles.map((principle, index) => (
              <div className="gg-principle" key={principle} data-reveal>
                <span>0{index + 1}</span><strong>{principle}</strong><FiArrowUpRight aria-hidden="true" />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="direction" className="gg-section gg-direction">
        <div className="gg-section-inner gg-direction-layout">
          <div data-reveal>
            <div className="gg-section-label"><span>06</span> LONG-TERM DIRECTION</div>
            <h2>Ambition with<br /><em>room to grow.</em></h2>
            <p className="gg-direction-note">These are long-term ambitions, not claims about current achievements.</p>
          </div>
          <ul className="gg-ambitions" data-reveal>
            {ambitions.map((ambition, index) => (
              <li key={ambition}><span>0{index + 1}</span>{ambition}<FiArrowUpRight aria-hidden="true" /></li>
            ))}
          </ul>
        </div>
      </section>

      <section id="contact" className="gg-contact">
        <div className="gg-contact-orbit" aria-hidden="true" />
        <div className="gg-contact-inner" data-reveal>
          <div className="gg-section-label"><span>LET'S BUILD WITH PURPOSE</span></div>
          <h2>The next meaningful idea<br /><em>starts with a conversation.</em></h2>
          <p>G.G GROUP is at the beginning of its journey. We believe good technology starts by listening.</p>
          <a className="gg-button gg-button--light" href="mailto:getuat.gaming@gmail.com">
            <FiMail aria-hidden="true" /> Get in touch <FiArrowUpRight aria-hidden="true" />
          </a>
        </div>
      </section>

      <footer className="gg-footer">
        <div className="gg-footer-inner">
          <div className="gg-footer-brand">
            <a className="gg-wordmark" href="#home">
              <span className="gg-mark" aria-hidden="true">G.</span>
              <span className="gg-wordmark-copy"><strong>G.G GROUP</strong><small>GLOBAL TECHNOLOGY &amp; INNOVATION</small></span>
            </a>
            <p>An emerging technology vision focused on useful ideas and meaningful impact.</p>
          </div>
          <nav className="gg-footer-nav" aria-label="Footer navigation">
            {navigation.map((item) => <a key={item.href} href={item.href}>{item.label}</a>)}
            <Link to={isAuthenticated ? '/dashboard' : '/login'}>G.G Strategy</Link>
          </nav>
          <div className="gg-footer-contact">
            <span>CONTACT</span>
            <a href="mailto:getuat.gaming@gmail.com">getuat.gaming@gmail.com <FiArrowUpRight aria-hidden="true" /></a>
          </div>
        </div>
        <div className="gg-footer-bottom"><span>&copy; {new Date().getFullYear()} G.G GROUP</span><span>Building Technology. Creating Impact.</span></div>
      </footer>
    </main>
  );
};

export default GroupLandingPage;
