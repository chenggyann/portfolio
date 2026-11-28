export default function Hero() {
  return (
    <section className="hero shell" aria-labelledby="intro-title">
      <div className="hero-copy">
        <p className="eyebrow"><span aria-hidden="true" /> Software engineering · Melbourne</p>
        <h1 id="intro-title">Luke Lee<span>.</span></h1>
        <p className="hero-description">I build web and mobile apps, test systems and automate the work that ties them together.</p>
        <div className="hero-actions">
          <a className="button primary-button" href="#work">Explore my work</a>
          <a className="button plain-button" href="#contact">Get in touch</a>
        </div>
      </div>
      <div className="hero-figure" aria-hidden="true">
        <div className="figure-canvas">
          <div className="figure-grid" />
          <div className="wire wire-one" />
          <div className="wire wire-two" />
          <div className="wire wire-three" />
          <div className="core"><span>LL</span></div>
          <div className="node node-one"><i /> Applications</div>
          <div className="node node-two"><i /> Automation</div>
          <div className="node node-three"><i /> Testing</div>
        </div>
      </div>
    </section>
  );
}
