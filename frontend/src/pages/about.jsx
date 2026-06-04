import React from "react";

const features = [
  { icon: "🌐", title: "Global Reach", text: "Discover thousands of destinations around the world with just a few clicks." },
  { icon: "🧭", title: "Smart Planning", text: "AI-based suggestions help you craft your perfect itinerary." },
  { icon: "☀️", title: "Weather Insights", text: "Check local weather and plan your adventures accordingly." },
  { icon: "💬", title: "Local Tips", text: "Get recommendations from local travelers and authentic experiences." },
];

function About() {
  return (
    <div>
      {/* Hero */}
      <div
        className="page-hero"
        style={{ height: "420px", backgroundImage: "url('https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1600&q=80')" }}
      >
        <div className="page-hero-content animate-fade-up">
          <h1>About Travel Assistant 🌍</h1>
          <p>Your trusted travel companion — helping you plan, explore, and create unforgettable journeys.</p>
        </div>
      </div>

      {/* Mission */}
      <section className="section" style={{ textAlign: "center" }}>
        <p style={{ color: "var(--clr-primary)", fontWeight: 600, fontSize: "0.85rem", letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: "12px" }}>Why We Exist</p>
        <h2 className="section-title" style={{ fontSize: "2rem", marginBottom: "24px" }}>Our Mission</h2>
        <div style={{
          maxWidth: "720px",
          margin: "0 auto",
          padding: "32px 36px",
          background: "var(--clr-surface)",
          border: "1px solid var(--clr-border)",
          borderLeft: "4px solid var(--clr-primary)",
          borderRadius: "var(--radius-lg)",
          textAlign: "left",
          fontSize: "1.05rem",
          lineHeight: 1.8,
          color: "var(--clr-muted)",
        }}>
          We believe travel should be simple, inspiring, and tailored to your lifestyle.
          Travel Assistant uses smart tools and real-time data to help you explore destinations,
          discover hidden gems, and make every journey stress-free — so you can focus on
          what matters: the experience.
        </div>
      </section>

      {/* Features */}
      <section style={{ background: "var(--clr-surface)", borderTop: "1px solid var(--clr-border)", borderBottom: "1px solid var(--clr-border)", padding: "64px 32px" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
          <p style={{ color: "var(--clr-primary)", fontWeight: 600, fontSize: "0.85rem", letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: "8px", textAlign: "center" }}>What We Offer</p>
          <h2 className="section-title" style={{ textAlign: "center", marginBottom: "4px" }}>Core Features</h2>
          <p className="section-subtitle" style={{ textAlign: "center" }}>Everything you need for a perfect trip.</p>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))", gap: "20px", marginTop: "36px" }}>
            {features.map((item, i) => (
              <div
                key={i}
                style={{
                  background: "var(--clr-bg)",
                  borderRadius: "var(--radius-lg)",
                  padding: "28px 24px",
                  border: "1px solid var(--clr-border)",
                  textAlign: "center",
                  transition: "transform 0.25s, box-shadow 0.25s, border-color 0.25s",
                }}
                onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-4px)"; e.currentTarget.style.boxShadow = "var(--shadow-glow)"; e.currentTarget.style.borderColor = "rgba(14,165,233,0.3)"; }}
                onMouseLeave={e => { e.currentTarget.style.transform = "none"; e.currentTarget.style.boxShadow = "none"; e.currentTarget.style.borderColor = "var(--clr-border)"; }}
              >
                <div style={{ fontSize: "2.5rem", marginBottom: "16px" }}>{item.icon}</div>
                <h3 style={{ fontWeight: 700, marginBottom: "10px", color: "var(--clr-text)" }}>{item.title}</h3>
                <p style={{ color: "var(--clr-muted)", fontSize: "0.9rem", lineHeight: 1.65 }}>{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Vision */}
      <section className="section" style={{ textAlign: "center" }}>
        <p style={{ color: "var(--clr-primary)", fontWeight: 600, fontSize: "0.85rem", letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: "8px" }}>Looking Ahead</p>
        <h2 className="section-title" style={{ fontSize: "2rem", marginBottom: "14px" }}>Our Vision</h2>
        <p style={{ color: "var(--clr-muted)", maxWidth: "620px", margin: "0 auto 36px", fontSize: "1rem", lineHeight: 1.8 }}>
          To become your go-to digital travel companion — combining the power of technology
          with a human touch to help you travel smarter and explore further.
        </p>
        <div style={{ maxWidth: "800px", margin: "0 auto", borderRadius: "var(--radius-xl)", overflow: "hidden", position: "relative", boxShadow: "var(--shadow-lg)" }}>
          <img
            src="https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=1200&q=80"
            alt="Beautiful landscape representing our vision"
            style={{ width: "100%", height: "340px", objectFit: "cover" }}
          />
          <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(15,23,42,0.6) 0%, transparent 50%)" }} />
          <div style={{ position: "absolute", bottom: "20px", left: "50%", transform: "translateX(-50%)", color: "rgba(255,255,255,0.85)", fontSize: "0.9rem", fontStyle: "italic", whiteSpace: "nowrap" }}>
            "The world is a book, and those who do not travel read only one page."
          </div>
        </div>
      </section>
    </div>
  );
}

export default About;
