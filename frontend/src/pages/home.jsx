import React from "react";
import { Link } from "react-router-dom";

const destinations = [
  { title: "Beaches", img: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&q=80", emoji: "🏖️" },
  { title: "Mountains", img: "https://images.unsplash.com/photo-1501786223405-6d024d7e3da5?w=800&q=80", emoji: "⛰️" },
  { title: "Cities", img: "https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?w=800&q=80", emoji: "🌆" },
  { title: "Deserts", img: "https://images.unsplash.com/photo-1509316785289-025f5b846b35?w=800&q=80", emoji: "🏜️" },
];

const features = [
  { icon: "🌦️", title: "Weather Insights", desc: "Plan with real-time forecasts and 10-day outlooks for any destination." },
  { icon: "✈️", title: "Flight Search", desc: "Jump directly to Google Flights with your route pre-filled and ready." },
  { icon: "📋", title: "PDF Itinerary", desc: "Download a beautifully formatted trip plan in one click." },
  { icon: "🗺️", title: "Destination Maps", desc: "Explore locations on Google Maps with a single tap." },
  { icon: "🤖", title: "Smart Suggestions", desc: "AI-powered activity recommendations based on weather and travel dates." },
  { icon: "🌍", title: "Global Reach", desc: "Thousands of destinations worldwide — from hidden gems to iconic landmarks." },
];

function Home() {
  return (
    <div>
      {/* ── Hero ── */}
      <section style={{
        position: "relative",
        height: "calc(100vh - 64px)",
        minHeight: "480px",
        backgroundImage: "url('https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=1600&q=80')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        textAlign: "center",
        overflow: "hidden",
      }}>
        {/* Overlay */}
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to bottom, rgba(15,23,42,0.5) 0%, rgba(15,23,42,0.8) 100%)" }} />

        {/* Content */}
        <div style={{ position: "relative", zIndex: 1, padding: "0 24px", maxWidth: "760px" }} className="animate-fade-up">
          <div style={{ display: "inline-block", padding: "6px 16px", borderRadius: "999px", background: "rgba(14,165,233,0.18)", border: "1px solid rgba(14,165,233,0.4)", color: "var(--clr-primary)", fontSize: "0.85rem", fontWeight: 600, marginBottom: "24px", letterSpacing: "0.05em" }}>
            ✈️ &nbsp; YOUR TRAVEL COMPANION
          </div>
          <h1 style={{ fontSize: "clamp(2.2rem, 7vw, 4.5rem)", fontWeight: 800, color: "#fff", lineHeight: 1.1, marginBottom: "20px", letterSpacing: "-0.03em" }}>
            Explore the World<br />
            <span style={{ background: "linear-gradient(135deg, #0ea5e9, #38bdf8)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
              Without Limits
            </span>
          </h1>
          <p style={{ fontSize: "1.15rem", color: "rgba(255,255,255,0.75)", marginBottom: "36px", lineHeight: 1.7 }}>
            Discover destinations, check weather forecasts, book flights, and<br />download your personalized itinerary — all in one place.
          </p>
          <div style={{ display: "flex", gap: "14px", justifyContent: "center", flexWrap: "wrap" }}>
            <Link to="/trip-planner" className="btn btn-primary" style={{ fontSize: "1rem", padding: "14px 30px" }}>
              🗺️ &nbsp; Plan Your Trip
            </Link>
            <Link to="/destinations" className="btn" style={{ fontSize: "1rem", padding: "14px 30px", background: "rgba(255,255,255,0.1)", color: "#fff", border: "1px solid rgba(255,255,255,0.2)" }}>
              🌍 &nbsp; Explore Destinations
            </Link>
          </div>
        </div>

        {/* Scroll indicator */}
        <div style={{ position: "absolute", bottom: "32px", left: "50%", transform: "translateX(-50%)", color: "rgba(255,255,255,0.5)", fontSize: "0.8rem", display: "flex", flexDirection: "column", alignItems: "center", gap: "8px", animation: "fadeIn 2s ease 1s both" }}>
          <span>Scroll to explore</span>
          <div style={{ width: "1px", height: "40px", background: "linear-gradient(to bottom, rgba(255,255,255,0.4), transparent)" }} />
        </div>
      </section>

      {/* ── Popular Destinations ── */}
      <section className="section">
        <p style={{ color: "var(--clr-primary)", fontWeight: 600, fontSize: "0.85rem", letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: "8px" }}>Inspiration Awaits</p>
        <h2 className="section-title">Popular Destination Types</h2>
        <p className="section-subtitle">From sun-kissed shores to snow-capped peaks — find your perfect escape.</p>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "20px" }}>
          {destinations.map((dest, i) => (
            <Link
              key={i}
              to="/destinations"
              style={{ textDecoration: "none", display: "block", borderRadius: "var(--radius-lg)", overflow: "hidden", position: "relative", height: "260px", cursor: "pointer" }}
              onMouseEnter={e => {
                e.currentTarget.querySelector("img").style.transform = "scale(1.08)";
                e.currentTarget.querySelector(".dest-overlay").style.background = "linear-gradient(to top, rgba(15,23,42,0.9) 0%, rgba(15,23,42,0.3) 100%)";
              }}
              onMouseLeave={e => {
                e.currentTarget.querySelector("img").style.transform = "scale(1)";
                e.currentTarget.querySelector(".dest-overlay").style.background = "linear-gradient(to top, rgba(15,23,42,0.75) 0%, rgba(15,23,42,0.1) 100%)";
              }}
            >
              <img src={dest.img} alt={dest.title} style={{ width: "100%", height: "100%", objectFit: "cover", transition: "transform 0.5s ease" }} />
              <div className="dest-overlay" style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(15,23,42,0.75) 0%, rgba(15,23,42,0.1) 100%)", transition: "background 0.3s ease" }} />
              <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, padding: "20px 18px" }}>
                <div style={{ fontSize: "1.6rem", marginBottom: "4px" }}>{dest.emoji}</div>
                <h3 style={{ color: "#fff", fontWeight: 700, fontSize: "1.1rem", margin: 0 }}>{dest.title}</h3>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* ── Features ── */}
      <section style={{ background: "var(--clr-surface)", borderTop: "1px solid var(--clr-border)", borderBottom: "1px solid var(--clr-border)", padding: "64px 32px" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
          <p style={{ color: "var(--clr-primary)", fontWeight: 600, fontSize: "0.85rem", letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: "8px" }}>Everything You Need</p>
          <h2 className="section-title">Why Travel Assistant?</h2>
          <p className="section-subtitle">All the tools for a stress-free journey, in one beautiful app.</p>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "20px", marginTop: "40px" }}>
            {features.map((f, i) => (
              <div key={i} style={{
                background: "var(--clr-bg)",
                border: "1px solid var(--clr-border)",
                borderRadius: "var(--radius-lg)",
                padding: "28px 24px",
                transition: "transform 0.25s, box-shadow 0.25s, border-color 0.25s",
              }}
                onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-4px)"; e.currentTarget.style.boxShadow = "var(--shadow-glow)"; e.currentTarget.style.borderColor = "rgba(14,165,233,0.3)"; }}
                onMouseLeave={e => { e.currentTarget.style.transform = "none"; e.currentTarget.style.boxShadow = "none"; e.currentTarget.style.borderColor = "var(--clr-border)"; }}
              >
                <div style={{ fontSize: "2rem", marginBottom: "14px" }}>{f.icon}</div>
                <h3 style={{ fontWeight: 700, fontSize: "1rem", marginBottom: "8px", color: "var(--clr-text)" }}>{f.title}</h3>
                <p style={{ color: "var(--clr-muted)", fontSize: "0.9rem", lineHeight: 1.65 }}>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA Banner ── */}
      <section className="section" style={{ textAlign: "center" }}>
        <div style={{
          background: "linear-gradient(135deg, rgba(14,165,233,0.12) 0%, rgba(56,189,248,0.06) 100%)",
          border: "1px solid rgba(14,165,233,0.2)",
          borderRadius: "var(--radius-xl)",
          padding: "60px 40px",
        }}>
          <h2 style={{ fontSize: "clamp(1.6rem, 4vw, 2.5rem)", fontWeight: 800, marginBottom: "14px" }}>Ready for Your Next Adventure?</h2>
          <p style={{ color: "var(--clr-muted)", fontSize: "1.05rem", marginBottom: "32px" }}>Start planning in minutes. No sign-up required.</p>
          <Link to="/trip-planner" className="btn btn-primary" style={{ fontSize: "1rem", padding: "14px 36px" }}>
            Get Started &rarr;
          </Link>
        </div>
      </section>
    </div>
  );
}

export default Home;
