import React, { useState } from "react";

export default function App() {
  const [showGame, setShowGame] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const features = [
    {
      icon: "🍎",
      title: "Collect Apples",
      description: "Collect apples to grow your worm and earn points.",
    },
    {
      icon: "🪱",
      title: "Grow Your Worm",
      description: "Plan your movements carefully as your worm grows.",
    },
    {
      icon: "🧩",
      title: "Solve Puzzles",
      description: "Use your brain to overcome obstacles and tricky levels.",
    },
    {
      icon: "🏆",
      title: "Earn Rewards",
      description: "Complete challenges and unlock exciting rewards.",
    },
  ];

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  return (
    <div style={styles.app}>
      <style>{`
        * { box-sizing: border-box; margin: 0; padding: 0; }
        html { scroll-behavior: smooth; }
        body { font-family: Arial, sans-serif; background: #101820; }
        button { cursor: pointer; font-family: inherit; }
        .nav-links { display: flex; gap: 30px; align-items: center; }
        .nav-links button {
          color: #dce6dc; background: none; border: none;
          font-size: 14px; font-weight: 600;
        }
        .nav-links button:hover { color: #a8e063; }
        .primary-btn {
          background: #a8e063; color: #142313; border: none;
          border-radius: 10px; padding: 15px 25px;
          font-size: 15px; font-weight: 800;
          transition: .2s;
        }
        .primary-btn:hover { transform: translateY(-3px); background: #c1f17b; }
        .feature-card {
          background: #1b2a28; border: 1px solid #30413b;
          border-radius: 18px; padding: 28px; transition: .2s;
        }
        .feature-card:hover { transform: translateY(-5px); border-color: #a8e063; }
        .mobile-toggle { display: none; }
        @media(max-width: 700px) {
          .nav-links {
            display: none; position: absolute; top: 72px; left: 0;
            width: 100%; padding: 22px; background: #172321;
            flex-direction: column; align-items: flex-start;
          }
          .nav-links.open { display: flex; }
          .mobile-toggle { display: block; }
          .hero-layout { flex-direction: column !important; text-align: center; }
          .hero-title { font-size: 43px !important; }
          .feature-grid { grid-template-columns: 1fr !important; }
          .hero-art { width: 100% !important; }
          .section-title { font-size: 30px !important; }
        }
      `}</style>

      {/* NAVBAR */}
      <header style={styles.navbar}>
        <div style={styles.logo}>
          <span style={{ fontSize: 28 }}>🐛</span>
          <span>
            APPLE WORM <span style={{ color: "#a8e063" }}>ADVENTURE</span>
          </span>
        </div>

        <nav className={`nav-links ${menuOpen ? "open" : ""}`}>
          <button onClick={() => scrollTo("home")}>Home</button>
          <button onClick={() => scrollTo("features")}>Features</button>
          <button onClick={() => scrollTo("how-to-play")}>How to Play</button>
          <button onClick={() => scrollTo("about")}>About</button>
          <button className="primary-btn" onClick={() => setShowGame(true)}>
            Play Now →
          </button>
        </nav>

        <button
          className="mobile-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          style={styles.menuButton}
        >
          ☰
        </button>
      </header>

      {/* HERO */}
      <main>
        <section id="home" style={styles.hero}>
          <div className="hero-layout" style={styles.heroLayout}>
            <div style={{ flex: 1 }}>
              <div style={styles.tag}>🎮 THINK • MOVE • GROW</div>

              <h1 className="hero-title" style={styles.heroTitle}>
                A LITTLE <span style={{ color: "#a8e063" }}>WORM.</span>
                <br />A BIG <span style={{ color: "#ffb84d" }}>ADVENTURE.</span>
              </h1>

              <p style={styles.heroText}>
                Enter a world of exciting puzzles! Collect apples, grow your
                worm, avoid obstacles and find your way to the portal.
              </p>

              <div style={styles.heroButtons}>
                <button
                  className="primary-btn"
                  onClick={() => setShowGame(true)}
                >
                  ▶ Start Adventure
                </button>
                <button
                  onClick={() => scrollTo("how-to-play")}
                  style={styles.secondaryBtn}
                >
                  Learn How to Play
                </button>
              </div>

              <div style={styles.stats}>
                <div>
                  <strong>50+</strong>
                  <span>Levels planned</span>
                </div>
                <div>
                  <strong>∞</strong>
                  <span>Fun & puzzles</span>
                </div>
                <div>
                  <strong>🍎</strong>
                  <span>Collect apples</span>
                </div>
              </div>
            </div>

            {/* GAME PREVIEW */}
            <div className="hero-art" style={styles.gamePreview}>
              <div style={styles.previewTop}>
                <span>LEVEL 01</span>
                <span>🍎 03 / 05</span>
              </div>

              <div style={styles.board}>
                {Array.from({ length: 49 }).map((_, i) => {
                  const worm = [22, 23, 24];
                  const apples = [10, 39];
                  return (
                    <div
                      key={i}
                      style={{
                        ...styles.cell,
                        background: worm.includes(i)
                          ? "#a8e063"
                          : apples.includes(i)
                            ? "#ffb84d"
                            : "#263b35",
                        borderRadius: worm.includes(i) ? 8 : 4,
                      }}
                    >
                      {i === 22
                        ? "👀"
                        : worm.includes(i)
                          ? ""
                          : apples.includes(i)
                            ? "🍎"
                            : ""}
                    </div>
                  );
                })}
              </div>

              <div style={styles.previewBottom}>
                <span>🪱 Your adventure begins here!</span>
                <span>⭐ ⭐ ☆</span>
              </div>
            </div>
          </div>
        </section>

        {/* FEATURES */}
        <section id="features" style={styles.section}>
          <p style={styles.eyebrow}>WHAT'S WAITING FOR YOU?</p>
          <h2 className="section-title" style={styles.sectionTitle}>
            EXPLORE THE <span style={{ color: "#a8e063" }}>ADVENTURE</span>
          </h2>
          <p style={styles.sectionText}>
            Every move matters. Every apple counts.
          </p>

          <div className="feature-grid" style={styles.featureGrid}>
            {features.map((feature, index) => (
              <div className="feature-card" key={index}>
                <div style={styles.featureIcon}>{feature.icon}</div>
                <h3 style={styles.featureTitle}>{feature.title}</h3>
                <p style={styles.featureText}>{feature.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* HOW TO PLAY */}
        <section id="how-to-play" style={styles.howSection}>
          <p style={styles.eyebrow}>READY TO PLAY?</p>
          <h2 className="section-title" style={styles.sectionTitle}>
            HOW TO <span style={{ color: "#a8e063" }}>PLAY</span>
          </h2>

          <div style={styles.steps}>
            <div style={styles.step}>
              <span>01</span>
              <h3>Move</h3>
              <p>Control your worm and explore the puzzle grid.</p>
            </div>
            <div style={styles.step}>
              <span>02</span>
              <h3>Collect</h3>
              <p>Eat apples to grow longer and increase your score.</p>
            </div>
            <div style={styles.step}>
              <span>03</span>
              <h3>Escape</h3>
              <p>Avoid obstacles and reach the portal to win.</p>
            </div>
          </div>
        </section>

        {/* ABOUT */}
        <section id="about" style={styles.about}>
          <h2>YOUR ADVENTURE STARTS HERE.</h2>
          <p>
            A puzzle adventure where strategy, patience and smart moves lead to
            victory.
          </p>
          <button className="primary-btn" onClick={() => setShowGame(true)}>
            Let's Play! →
          </button>
        </section>
      </main>

      {/* FOOTER */}
      <footer style={styles.footer}>
        <div style={styles.logo}>🐛 APPLE WORM ADVENTURE</div>
        <p>© 2026 Apple Worm Adventure. All rights reserved.</p>
        <p>Made with ❤️ for puzzle lovers.</p>
      </footer>

      {/* DEMO MODAL */}
      {showGame && (
        <div style={styles.overlay}>
          <div style={styles.modal}>
            <button style={styles.close} onClick={() => setShowGame(false)}>
              ✕
            </button>
            <div style={{ fontSize: 50 }}>🪱🍎</div>
            <h2>Adventure Coming Soon!</h2>
            <p>
              The game engine is under development. Get ready to collect apples
              and solve puzzles!
            </p>
            <button className="primary-btn" onClick={() => setShowGame(false)}>
              Back to Home
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

const styles = {
  app: { background: "#101820", color: "#f4f7ed", minHeight: "100vh" },
  navbar: {
    height: 76,
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    padding: "0 7%",
    background: "#172321",
    borderBottom: "1px solid #30413b",
    position: "sticky",
    top: 0,
    zIndex: 10,
  },
  logo: {
    display: "flex",
    alignItems: "center",
    gap: 10,
    fontWeight: 900,
    fontSize: 14,
    letterSpacing: 1,
  },
  menuButton: {
    background: "none",
    border: "none",
    color: "white",
    fontSize: 26,
  },
  hero: {
    padding: "90px 7%",
    background: "radial-gradient(ellipse at 80% 40%, #263d32 0%, #101820 60%)",
  },
  heroLayout: { display: "flex", alignItems: "center", gap: 55 },
  tag: {
    color: "#a8e063",
    fontWeight: 800,
    fontSize: 12,
    letterSpacing: 3,
    marginBottom: 25,
  },
  heroTitle: {
    fontSize: 58,
    lineHeight: 1.13,
    fontWeight: 1000,
    letterSpacing: -2,
  },
  heroText: {
    color: "#b3c1b6",
    lineHeight: 1.8,
    fontSize: 16,
    maxWidth: 490,
    marginTop: 22,
  },
  heroButtons: { display: "flex", flexWrap: "wrap", gap: 15, marginTop: 30 },
  secondaryBtn: {
    background: "transparent",
    border: "1px solid #65776b",
    color: "white",
    borderRadius: 10,
    padding: "15px 22px",
    fontWeight: 700,
  },
  stats: { display: "flex", gap: 35, marginTop: 55, flexWrap: "wrap" },
  gamePreview: {
    flex: 1,
    maxWidth: 440,
    background: "#1b2a28",
    border: "1px solid #486047",
    borderRadius: 22,
    padding: 20,
    boxShadow: "0 20px 60px #0006",
  },
  previewTop: {
    display: "flex",
    justifyContent: "space-between",
    color: "#a8e063",
    fontWeight: 800,
    fontSize: 13,
    marginBottom: 15,
  },
  board: {
    display: "grid",
    gridTemplateColumns: "repeat(7, 1fr)",
    gap: 5,
    padding: 10,
    background: "#14201d",
    borderRadius: 12,
  },
  cell: {
    aspectRatio: "1",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    fontSize: 17,
  },
  previewBottom: {
    display: "flex",
    justifyContent: "space-between",
    gap: 10,
    color: "#b3c1b6",
    fontSize: 11,
    marginTop: 15,
  },
  section: { padding: "85px 7%", textAlign: "center" },
  eyebrow: {
    color: "#a8e063",
    fontSize: 12,
    fontWeight: 800,
    letterSpacing: 3,
    marginBottom: 15,
  },
  sectionTitle: { fontSize: 39, fontWeight: 900 },
  sectionText: { color: "#9cac9f", marginTop: 15 },
  featureGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(4, 1fr)",
    gap: 20,
    marginTop: 45,
  },
  featureIcon: { fontSize: 38, marginBottom: 20 },
  featureTitle: { fontSize: 19, marginBottom: 12 },
  featureText: { color: "#aebcb0", lineHeight: 1.7, fontSize: 14 },
  howSection: {
    padding: "80px 7%",
    textAlign: "center",
    background: "#172321",
  },
  steps: {
    display: "grid",
    gridTemplateColumns: "repeat(3, 1fr)",
    gap: 25,
    marginTop: 45,
  },
  step: { padding: 25, border: "1px solid #30413b", borderRadius: 15 },
  step: { padding: 25, border: "1px solid #30413b", borderRadius: 15 },
  stepNumber: { color: "#a8e063" },
  step: { padding: 25, border: "1px solid #30413b", borderRadius: 15 },
  about: { textAlign: "center", padding: "85px 7%" },
  aboutTitle: { fontSize: 35 },
  about: { textAlign: "center", padding: "85px 7%" },
  footer: {
    textAlign: "center",
    padding: 30,
    background: "#172321",
    borderTop: "1px solid #30413b",
    color: "#93a397",
    fontSize: 12,
    lineHeight: 2,
  },
  overlay: {
    position: "fixed",
    inset: 0,
    zIndex: 20,
    background: "#000b",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
  },
  modal: {
    background: "#1b2a28",
    border: "1px solid #a8e063",
    borderRadius: 20,
    padding: 35,
    textAlign: "center",
    maxWidth: 400,
    width: "100%",
  },
  close: {
    float: "right",
    background: "none",
    border: "none",
    color: "white",
    fontSize: 20,
  },
};
