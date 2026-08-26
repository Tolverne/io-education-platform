import ioLogo from "../assets/io-logo-mark.svg";
import "./LandingPage.css";

const capabilities = [
  {
    number: "01",
    title: "Teacher capability",
    body: "Professional learning and university-partnered pathways that build deep disciplinary knowledge and the pedagogical confidence to teach emerging ideas well.",
  },
  {
    number: "02",
    title: "Curriculum innovation",
    body: "Rigorous school-level curriculum translating contemporary mathematics, science and technology into coherent, teachable learning experiences.",
  },
  {
    number: "03",
    title: "Learning technology",
    body: "Purpose-built tools, simulations and learning environments that help teachers and students explore difficult ideas with clarity.",
  },
];

const approach = [
  ["01", "Emerging knowledge", "Identify ideas that will matter to students in the world they are entering."],
  ["02", "Teacher expertise", "Build genuine subject knowledge before asking teachers to translate it for students."],
  ["03", "Curriculum", "Turn complex ideas into rigorous, age-appropriate sequences, tasks and experiences."],
  ["04", "Classrooms", "Pilot with teachers and students in real school contexts."],
  ["05", "Evidence", "Learn from implementation, outcomes and feedback."],
  ["06", "Scale", "Create repeatable programs that can move across schools and sectors."],
];

export default function LandingPage() {
  return (
    <div className="io-site">
      <header className="io-nav-shell">
        <nav className="io-nav" aria-label="Primary navigation">
          <a className="io-brand" href="#top" aria-label="IO Education home">
            <img src={ioLogo} alt="" className="io-brand-mark" />
            <span>IO Education</span>
          </a>

          <div className="io-nav-links">
            <a href="#work">Our work</a>
            <a href="#approach">Approach</a>
            <a href="#initiative">Initiative</a>
          </div>

          <a className="io-nav-cta" href="#partner">Partner with us</a>
        </nav>
      </header>

      <main id="top">
        <section className="io-hero io-section">
          <div className="io-hero-grid io-container">
            <div className="io-hero-copy">
              <p className="io-eyebrow">Education for an emerging world</p>
              <h1>
                Bringing emerging knowledge
                <span> into the classroom.</span>
              </h1>
              <p className="io-hero-lead">
                IO Education develops curriculum, teacher capability and learning
                experiences connecting contemporary mathematics, science and
                technology with secondary education.
              </p>

              <div className="io-hero-actions">
                <a className="io-button io-button-primary" href="#work">
                  Explore our work <span aria-hidden="true">↘</span>
                </a>
                <a className="io-button io-button-ghost" href="#partner">
                  Partner with us
                </a>
              </div>
            </div>

            <div className="io-hero-visual" aria-hidden="true">
              <div className="io-orbit io-orbit-one" />
              <div className="io-orbit io-orbit-two" />
              <div className="io-orbit io-orbit-three" />
              <div className="io-node io-node-a" />
              <div className="io-node io-node-b" />
              <div className="io-node io-node-c" />
              <div className="io-visual-mark-wrap">
                <img src={ioLogo} alt="" className="io-visual-mark" />
              </div>
            </div>
          </div>

          <div className="io-container io-hero-foot">
            <span>MATHEMATICS</span><i />
            <span>ARTIFICIAL INTELLIGENCE</span><i />
            <span>QUANTUM</span><i />
            <span>DATA</span><i />
            <span>EMERGING SCIENCE</span>
          </div>
        </section>

        <section className="io-section io-problem">
          <div className="io-container io-split-heading">
            <p className="io-section-label">The challenge</p>
            <div>
              <h2>Technology is moving faster than curriculum.</h2>
              <p>
                Artificial intelligence, quantum technology and data-driven
                systems increasingly shape society and industry. Yet the
                mathematical and scientific ideas behind them remain difficult
                to bring into secondary classrooms, while teachers have few
                structured pathways to build the expertise required to teach
                them with confidence.
              </p>
            </div>
          </div>
        </section>

        <section className="io-section io-work" id="work">
          <div className="io-container">
            <div className="io-section-intro">
              <p className="io-section-label">What we do</p>
              <h2>From new knowledge to real learning.</h2>
              <p>
                We work across the parts of the system that have to move
                together if emerging knowledge is to reach students well.
              </p>
            </div>

            <div className="io-capability-grid">
              {capabilities.map((item) => (
                <article className="io-capability-card" key={item.number}>
                  <span className="io-card-number">{item.number}</span>
                  <div className="io-card-rule" />
                  <h3>{item.title}</h3>
                  <p>{item.body}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="io-section io-initiative" id="initiative">
          <div className="io-container io-initiative-card">
            <div className="io-initiative-meta">
              <span className="io-status-dot" />
              Current initiative · consultation and development
            </div>

            <div className="io-initiative-layout">
              <div>
                <p className="io-section-label">Flagship initiative</p>
                <h2>Emerging Technology Teacher Capability Initiative</h2>
              </div>
              <div className="io-initiative-copy">
                <p>
                  IO Education is developing a teacher-first model for bringing
                  the mathematics underpinning artificial intelligence, data
                  science and quantum technology into secondary education.
                </p>
                <p>
                  The long-term goal is a university-partnered postgraduate
                  pathway for practising teachers, connected directly to school
                  implementation and evidence.
                </p>
              </div>
            </div>

            <div className="io-pathway" aria-label="Initiative pathway">
              {[
                "Teacher capability",
                "University credential",
                "School pilots",
                "Evidence",
                "Scalable curriculum",
              ].map((step, index, items) => (
                <div className="io-pathway-item" key={step}>
                  <div>
                    <span>0{index + 1}</span>
                    <strong>{step}</strong>
                  </div>
                  {index < items.length - 1 && <b aria-hidden="true">→</b>}
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="io-section io-approach" id="approach">
          <div className="io-container">
            <div className="io-section-intro io-section-intro-wide">
              <p className="io-section-label">Our approach</p>
              <h2>A pathway from emerging research to scalable classrooms.</h2>
            </div>

            <div className="io-approach-list">
              {approach.map(([number, title, body]) => (
                <div className="io-approach-row" key={number}>
                  <span>{number}</span>
                  <h3>{title}</h3>
                  <p>{body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="io-section io-partner" id="partner">
          <div className="io-container io-partner-panel">
            <p className="io-section-label">Work with IO Education</p>
            <h2>Building this will take a community.</h2>
            <p className="io-partner-lead">
              We are currently speaking with educators, schools, universities,
              researchers and organisations interested in preparing students
              for emerging technological fields.
            </p>
            <a className="io-button io-button-light" href="mailto:hello@ioeducation.com.au">
              Start a conversation <span aria-hidden="true">↗</span>
            </a>
          </div>
        </section>
      </main>

      <footer className="io-footer">
        <div className="io-container io-footer-grid">
          <div className="io-footer-brand">
            <img src={ioLogo} alt="IO Education" />
            <div>
              <strong>IO Education</strong>
              <span>Education for an emerging world.</span>
            </div>
          </div>

          <div className="io-footer-links">
            <a href="mailto:hello@ioeducation.com.au">Contact</a>
            <a href="/app" title="Experimental IO Education learning platform">
              Learning platform
            </a>
          </div>

          <p className="io-footer-meta">Brisbane, Australia · © 2026 IO Education</p>
        </div>
      </footer>
    </div>
  );
}
