import { useState } from "react";

const holisticServices = [
  {
    num: "01",
    title: "Allied health treatment",
    text: "Hands-on manual therapy targeting pain, mobility, and function.",
  },
  {
    num: "02",
    title: "Aged & NDIS care - in-home visits",
    text: "Allied health care brought directly to older Australians and those with disabilities, supporting independence, comfort, and quality of life.",
  },
  {
    num: "03",
    title: "Workplace training & presentations",
    text: "One-off sessions for organisations that want a focused presentation or training - practical tools to reduce injury risk, improve ergonomics, and help teams move and work more safely.",
  },
  {
    num: "04",
    title: "On-site workplace health support",
    text: "Regular attendance at your worksite - routine worksite checks, treatment when injuries arise, and continuity as part of your broader health and safety process.",
  },
];

const agedCareServices = [
  {
    num: "01",
    title: "In-home osteopathic assessment",
    text: "A thorough initial assessment of pain, mobility, lifestyle, and functional goals - conducted in the comfort of your client's home.",
  },
  {
    num: "02",
    title: "Tailored hands-on treatment",
    text: "Gentle, evidence-based manual therapy adapted to each client's age, condition, and care goals - never one-size-fits-all.",
  },
  {
    num: "03",
    title: "Exercise prescription & lifestyle guidance",
    text: "Targeted exercises and education to improve balance, strength, confidence in movement and overall health.",
  },
  {
    num: "04",
    title: "Coordination with care teams",
    text: "Clear, timely communication with case managers, GPs, and care coordinators to ensure integrated, cohesive support for every client.",
  },
];

const credentials = [
  "Registered osteopath — Osteopathy Australia",
  "Clinical experience across two Melbourne practices",
  "Injury prevention specialist — DHL, Coles & more",
  "In-home aged care provider",
  "Evidence-based preventative health practice",
];

const navLinks = [
  { href: "#care", label: "Care" },
  { href: "#aged-care", label: "Aged care" },
  { href: "#founder", label: "About" },
  { href: "#contact", label: "Contact" },
];

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <header className="site-header">
        <div className="site-header__inner">
          <a href="#" className="site-header__brand" onClick={closeMenu}>
            <img
              src="/logo.png"
              alt="Soma Studio"
              className="logo-img"
              width={180}
              height={48}
            />
          </a>
          <nav className="site-header__nav" aria-label="Primary">
            {navLinks.map(({ href, label }) => (
              <a key={href} href={href}>
                {label}
              </a>
            ))}
          </nav>
          <div className="site-header__cta">
            <a href="#contact" className="btn btn--solid hidden-mobile">
              Get in touch
            </a>
            <button
              type="button"
              className="nav-toggle"
              aria-expanded={menuOpen}
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              onClick={() => setMenuOpen((o) => !o)}
            >
              {menuOpen ? "Close" : "Menu"}
            </button>
          </div>
        </div>
      </header>

      <nav
        className={`mobile-nav${menuOpen ? " is-open" : ""}`}
        aria-label="Mobile"
        aria-hidden={!menuOpen}
      >
        {navLinks.map(({ href, label }) => (
          <a key={href} href={href} onClick={closeMenu}>
            {label}
          </a>
        ))}
        <a href="#contact" className="btn btn--solid" onClick={closeMenu}>
          Get in touch
        </a>
      </nav>

      <main>
        <section className="hero section--tight-top" id="top">
          <div className="hero__inner">
            <div className="hero__content">
              <p className="u-label" style={{ marginBottom: "1.5rem" }}>
                Allied health, reimagined
              </p>
              <div className="hero__taglines">
                <p>Move better.</p>
                <p>Feel stronger.</p>
                <p>Be your best self.</p>
              </div>
              <div className="hero__lead">
                <p>
                  Soma Studio looks beyond treating isolated symptoms. Our work
                  is holistic by design - clinical care woven with prevention,
                  education, and longer-term planning - so progress is felt in
                  how you move, feel, and age. The experience is calm and
                  considered: evidence-based allied health with the quiet
                  standard of a premium wellness setting.
                </p>
                <p>
                  Everything rests on one conviction: holistic care, offered at
                  the right moment, can reshape how well you live.
                </p>
              </div>
              <div className="hero__actions">
                <a href="#contact" className="btn btn--solid">
                  Start a conversation
                </a>
                <a href="#care" className="btn">
                  Explore our services
                </a>
              </div>
            </div>
            <div className="hero__media">
              <img
                src="/hero.jpg"
                alt="Serene spa and wellness setting"
                width={960}
                height={1200}
                loading="eager"
                fetchPriority="high"
              />
            </div>
          </div>
        </section>

        <section className="section section--muted" id="care">
          <div className="section__inner">
            <header className="section__intro">
              <p className="u-label" style={{ marginBottom: "1rem" }}>
                Care across every setting
              </p>
              <h2 className="u-heading-lg">
                Holistic care across every stage of life
              </h2>
              <p className="u-prose-wide" style={{ marginTop: "1.25rem" }}>
                From hands-on clinical treatment to preventative programs
                designed for organisations and aged care providers, Soma Studio
                takes a whole-person approach to health.
              </p>
            </header>
            <div className="service-grid">
              {holisticServices.map((s) => (
                <article key={s.num} className="service-card">
                  <div className="service-card__num">{s.num}</div>
                  <h3 className="service-card__title">{s.title}</h3>
                  <p>{s.text}</p>
                </article>
              ))}
            </div>
            <div style={{ marginTop: "2.5rem", textAlign: "center" }}>
              <a href="#contact" className="btn">
                Discuss your needs
              </a>
            </div>
          </div>
        </section>

        <section className="section" id="aged-care">
          <div className="section__inner">
            <div className="split-block">
              <div className="split-block__sticky">
                <p className="u-label" style={{ marginBottom: "1rem" }}>
                  Aged care
                </p>
                <h2 className="u-heading-lg" style={{ marginBottom: "1rem" }}>
                  Care that comes to you
                </h2>
                <p className="u-prose">
                  We understand that for many older Australians, accessing
                  quality allied health care is the barrier - not the desire for
                  it. Soma Studio eliminates that barrier by bringing expert
                  allied health care directly into the home.
                </p>
                <div style={{ marginTop: "2rem" }}>
                  <a href="#contact" className="btn btn--solid">
                    Book an in-home visit
                  </a>
                </div>
              </div>
              <div className="service-grid">
                {agedCareServices.map((s) => (
                  <article key={s.num} className="service-card">
                    <div className="service-card__num">{s.num}</div>
                    <h3 className="service-card__title">{s.title}</h3>
                    <p>{s.text}</p>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="section section--muted" id="founder">
          <div className="section__inner">
            <p className="u-label" style={{ marginBottom: "1rem" }}>
              About the founder
            </p>
            <h2 className="u-heading-lg" style={{ marginBottom: "2.5rem" }}>
              Meet Dr Charles Robinson
            </h2>
            <div className="founder">
              <div className="founder__profile">
                <figure className="founder__photo">
                  <img
                    src="/charlie.png"
                    alt="Charles Robinson, osteopath and founder of Soma Studio"
                    width={640}
                    height={800}
                    loading="lazy"
                    decoding="async"
                  />
                </figure>
                <aside className="founder__aside">
                  <p className="founder__name">Charles Robinson</p>
                  <p className="founder__role">
                    Osteopath · Founder, Soma Studio
                  </p>
                  <a href="#contact" className="btn">
                    Connect with Charles
                  </a>
                </aside>
              </div>
              <div className="founder__body u-prose-wide">
                <p>
                  Charles Robinson is an osteopath with a clinical background
                  spanning between multiple practices and years of hands-on
                  experience treating a broad range of musculoskeletal
                  conditions. His approach is grounded in evidence and guided by
                  a genuine belief that movement is medicine - at every age.
                </p>
                <p>
                  Beyond clinical practice, Charles has built a parallel career
                  as an injury prevention specialist and rehabilitation
                  consultant for some of Australia's largest employers -
                  including DHL, Visy and Coles - designing and delivering
                  programs that have meaningfully reduced workplace injury
                  rates, returned workers to original employment safely and
                  improved the physical resilience of thousands of workers.
                </p>
                <p>
                  It's this rare combination - the diagnostic precision of a
                  clinician and the systems thinking of a prevention specialist
                  - that Charles brings to Soma Studio. The practice was built
                  to bridge a longstanding gap in Australian allied health:
                  accessible, xproactive, holistic care that doesn't stop at the
                  clinic door.
                </p>
                <p>
                  Charles is particularly passionate about aged care. He
                  believes older Australians deserve the same quality of allied
                  health support as any other population, and that the home -
                  not a waiting room - is often the most powerful place to
                  deliver it.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="section section--dark" id="contact">
          <div className="section__inner">
            <div className="cta-finale">
              <h2 className="u-heading-lg">
                Ready to bring better care
                <br />
                to you or your clients?
              </h2>
              <p>
                Whether you&apos;re a care coordinator, case manager, or looking
                for allied health services for yourself or a loved one -
                we&apos;d love to talk.
              </p>
              <a
                href="mailto:drcharlesrobinsonosteopathy@gmail.com?subject=Enquiry%20from%20Soma%20Studio%20website"
                className="btn btn--inverse"
              >
                Email Soma Studio
              </a>
            </div>
          </div>
        </section>

        <footer className="site-footer section--dark">
          <div className="site-footer__inner">
            <img
              src="/logowhite.png"
              alt=""
              className="logo-img"
              width={160}
              height={42}
            />
            <p className="site-footer__meta">
              charles@somastudio.au · Melbourne, Australia
            </p>
          </div>
        </footer>
      </main>
    </>
  );
}
