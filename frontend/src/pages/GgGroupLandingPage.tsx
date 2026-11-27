import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import './GgGroupLandingPage.css';

const CubeLandscape: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext('2d');
    if (!canvas || !context) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let frameId = 0;
    let lastFrame = 0;

    const draw = (time: number): void => {
      const width = canvas.clientWidth;
      const height = canvas.clientHeight;
      if (!width || !height) return;

      const mobile = width < 680;
      const pixelRatio = Math.min(window.devicePixelRatio || 1, mobile ? 1 : 1.5);
      const pixelWidth = Math.round(width * pixelRatio);
      const pixelHeight = Math.round(height * pixelRatio);

      if (canvas.width !== pixelWidth || canvas.height !== pixelHeight) {
        canvas.width = pixelWidth;
        canvas.height = pixelHeight;
      }

      context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
      context.clearRect(0, 0, width, height);

      const glow = context.createRadialGradient(
        width * 0.71,
        height * 0.7,
        0,
        width * 0.71,
        height * 0.7,
        width * 0.53,
      );
      glow.addColorStop(0, 'rgba(255, 76, 35, 0.12)');
      glow.addColorStop(0.52, 'rgba(176, 52, 27, 0.045)');
      glow.addColorStop(1, 'rgba(0, 0, 0, 0)');
      context.fillStyle = glow;
      context.fillRect(0, 0, width, height);

      const rows = mobile ? 12 : 17;
      const targetColumns = mobile ? 26 : 40;
      const horizon = height * (mobile ? 0.44 : 0.4);
      const phase = time * 0.00022;

      const drawFace = (points: [number, number][], color: string): void => {
        context.beginPath();
        context.moveTo(points[0][0], points[0][1]);
        for (let index = 1; index < points.length; index += 1) {
          context.lineTo(points[index][0], points[index][1]);
        }
        context.closePath();
        context.fillStyle = color;
        context.fill();
        context.strokeStyle = 'rgba(220, 220, 220, 0.045)';
        context.lineWidth = 0.55;
        context.stroke();
      };

      for (let row = 0; row < rows; row += 1) {
        const depth = row / (rows - 1);
        const perspective = 0.56 + depth * 0.84;
        const tileWidth = Math.max(6, (width / targetColumns) * perspective);
        const tileHeight = tileWidth * 0.25;
        const cellWidth = tileWidth * 0.94;
        const spread = width * (0.72 + depth * 0.88);
        const startX = (width - spread) / 2 - tileWidth;
        const baseline = horizon + Math.pow(depth, 1.58) * height * 0.7;
        const columns = Math.ceil(spread / tileWidth) + 3;

        for (let column = 0; column < columns; column += 1) {
          const x = startX + column * tileWidth;
          const centerX = x + cellWidth / 2;
          const normalizedX = centerX / width;
          const rightMound = Math.exp(
            -Math.pow((normalizedX - 0.76) / 0.3, 2)
            - Math.pow((depth - 0.67) / 0.35, 2),
          );
          const leftMound = Math.exp(
            -Math.pow((normalizedX - 0.25) / 0.22, 2)
            - Math.pow((depth - 0.82) / 0.22, 2),
          );
          const variation = (Math.sin(column * 1.71 + row * 2.3) + 1) / 2;
          const blockHeight = tileWidth
            * (0.1 + depth * 0.16 + rightMound * depth * 0.42 + leftMound * depth * 0.25 + variation * depth * 0.12);
          const offsetX = tileHeight * 0.78;
          const top = baseline - blockHeight;
          const topFace: [number, number][] = [
            [x - offsetX, top - tileHeight],
            [x + cellWidth - offsetX, top - tileHeight],
            [x + cellWidth, top],
            [x, top],
          ];
          const frontFace: [number, number][] = [
            [x, top],
            [x + cellWidth, top],
            [x + cellWidth, baseline],
            [x, baseline],
          ];
          const sideFace: [number, number][] = [
            [x + cellWidth, top],
            [x + cellWidth - offsetX, top - tileHeight],
            [x + cellWidth - offsetX, baseline - tileHeight],
            [x + cellWidth, baseline],
          ];

          drawFace(topFace, `rgba(39, 39, 40, ${0.48 + depth * 0.34})`);
          drawFace(frontFace, `rgba(20, 20, 21, ${0.7 + depth * 0.26})`);
          drawFace(sideFace, `rgba(30, 29, 29, ${0.62 + depth * 0.3})`);

          const orangeLight = (
            rightMound * 0.21 + leftMound * 0.08
          ) * (0.72 + Math.sin(phase + column * 0.11 + row * 0.16) * 0.28);
          if (orangeLight > 0.012) {
            drawFace(topFace, `rgba(255, 79, 35, ${orangeLight})`);
            drawFace(frontFace, `rgba(238, 63, 28, ${orangeLight * 0.42})`);
          }
        }
      }
    };

    const animate = (time: number): void => {
      if (time - lastFrame >= 33) {
        draw(time);
        lastFrame = time;
      }
      if (!reducedMotion.matches) {
        frameId = window.requestAnimationFrame(animate);
      }
    };

    const start = (): void => {
      window.cancelAnimationFrame(frameId);
      draw(performance.now());
      if (!reducedMotion.matches) {
        frameId = window.requestAnimationFrame(animate);
      }
    };

    window.addEventListener('resize', start, { passive: true });
    reducedMotion.addEventListener('change', start);
    start();

    return () => {
      window.cancelAnimationFrame(frameId);
      window.removeEventListener('resize', start);
      reducedMotion.removeEventListener('change', start);
    };
  }, []);

  return <canvas ref={canvasRef} className="gg-hero-canvas" aria-hidden="true" />;
};

const GgGroupLandingPage: React.FC = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = (): void => setMenuOpen(false);

  return (
    <main className="gg-landing" id="top">
      <section className="gg-hero" aria-labelledby="gg-hero-title">
        <div className="gg-hero-art" aria-hidden="true">
          <CubeLandscape />
        </div>
        <div className="gg-hero-shade" aria-hidden="true" />

        <header className="gg-header">
          <Link className="gg-brand" to="/" aria-label="G.G GROUP Inc. home">
            <span className="gg-brand-mark">G.</span>
            <span className="gg-brand-name">G.G GROUP <small>INC.</small></span>
          </Link>
          <span className="gg-header-divider" aria-hidden="true" />
          <span className="gg-header-descriptor">GLOBAL TECHNOLOGY &amp; INNOVATION</span>
          <span className="gg-header-accent" aria-hidden="true" />
          <button
            className={`gg-menu-toggle${menuOpen ? ' is-open' : ''}`}
            type="button"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            aria-controls="gg-site-menu"
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span />
            <span />
          </button>
          <nav className="gg-site-menu" id="gg-site-menu" aria-label="Page sections" hidden={!menuOpen}>
            <a href="#about" onClick={closeMenu}>About</a>
            <a href="#focus" onClick={closeMenu}>What we do</a>
            <a href="#direction" onClick={closeMenu}>Our direction</a>
            <a href="#product" onClick={closeMenu}>Our product</a>
          </nav>
        </header>

        <p className="gg-hero-intro">
          G.G GROUP Inc. develops innovative digital solutions and technology products
          designed to solve real-world problems and create meaningful impact.
        </p>

        <div className="gg-hero-copy">
          <p className="gg-eyebrow"><span /> GLOBAL TECHNOLOGY &amp; INNOVATION</p>
          <h1 id="gg-hero-title">Building Technology.<br /><span>Creating Impact.</span></h1>
          <p className="gg-hero-company">G.G GROUP Inc.</p>
        </div>
        <span className="gg-hero-index" aria-hidden="true">01 / 05</span>
      </section>

      <section className="gg-section gg-about" id="about" aria-labelledby="gg-about-title">
        <div className="gg-section-label"><span>01</span> ABOUT G.G GROUP</div>
        <div className="gg-about-copy">
          <h2 id="gg-about-title">Technology built<br />with purpose.</h2>
          <p>
            A technology company focused on creating modern software, digital
            experiences and innovative solutions that help people and businesses
            work smarter.
          </p>
        </div>
      </section>

      <section className="gg-section gg-focus" id="focus" aria-labelledby="gg-focus-title">
        <div className="gg-section-heading">
          <div className="gg-section-label"><span>02</span> OUR FOCUS</div>
          <h2 id="gg-focus-title">What we do</h2>
        </div>
        <div className="gg-focus-grid">
          <article><span>01</span><h3>Software &amp; Web Development</h3></article>
          <article><span>02</span><h3>Digital Products &amp; Platforms</h3></article>
          <article><span>03</span><h3>Technology Innovation</h3></article>
          <article><span>04</span><h3>Strategic Digital Solutions</h3></article>
        </div>
      </section>

      <section className="gg-section gg-direction" id="direction" aria-labelledby="gg-direction-title">
        <div className="gg-section-label"><span>03</span> VISION &amp; DIRECTION</div>
        <div className="gg-direction-grid">
          <article>
            <h2 id="gg-direction-title">Our vision</h2>
            <p>Build technology that makes a meaningful difference and can reach a global audience.</p>
          </article>
          <article>
            <h2>Our mission</h2>
            <p>Develop reliable, modern and accessible digital solutions that help people work smarter.</p>
          </article>
          <article>
            <h2>Our direction</h2>
            <p>Develop useful products, continuously improve technology and address real needs.</p>
          </article>
        </div>
      </section>

      <section className="gg-section gg-product" id="product" aria-labelledby="gg-product-title">
        <div className="gg-section-label"><span>04</span> OUR FIRST PRODUCT</div>
        <div className="gg-product-card">
          <div>
            <p className="gg-product-kicker">A G.G GROUP digital product</p>
            <h2 id="gg-product-title">G.G Strategy</h2>
          </div>
          <p>
            A productivity and strategy management application designed to help
            people plan their work and organize their day.
          </p>
          <span className="gg-product-symbol" aria-hidden="true">G.</span>
        </div>
      </section>

      <section className="gg-cta-section" aria-labelledby="gg-cta-title">
        <p className="gg-eyebrow"><span /> G.G GROUP INC.</p>
        <h2 id="gg-cta-title">Make your next move<br />with intention.</h2>
        <Link className="gg-primary-cta" to="/login">
          Strategy your day <span aria-hidden="true">↗</span>
        </Link>
      </section>

      <footer className="gg-footer">
        <Link className="gg-footer-brand" to="/">G.G GROUP Inc.</Link>
        <span>GLOBAL TECHNOLOGY &amp; INNOVATION</span>
      </footer>
    </main>
  );
};

export default GgGroupLandingPage;
