import React, { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, Link, useLocation } from "react-router-dom";
import Home from "./pages/Home";
import Destinations from "./pages/Destinations";
import TripPlanner from "./pages/tripplanner.jsx";
import IndiaExplorer from "./pages/IndiaExplorer.jsx";
import About from "./pages/About";
import Contact from "./pages/Contact";
import "./index.css";

const NAV_LINKS = [
  { to: "/", label: "Home" },
  { to: "/destinations", label: "Destinations" },
  { to: "/india", label: "🇮🇳 India" },
  { to: "/trip-planner", label: "Trip Planner" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
];

function NavBar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close menu on route change
  useEffect(() => { setMenuOpen(false); }, [location]);

  return (
    <nav style={{
      position: "sticky",
      top: 0,
      zIndex: 1000,
      backdropFilter: "blur(16px)",
      WebkitBackdropFilter: "blur(16px)",
      backgroundColor: scrolled ? "rgba(15,23,42,0.92)" : "rgba(15,23,42,0.75)",
      borderBottom: "1px solid rgba(255,255,255,0.07)",
      transition: "background-color 0.3s ease",
      boxShadow: scrolled ? "0 4px 20px rgba(0,0,0,0.4)" : "none",
    }}>
      <div style={{
        maxWidth: "1200px",
        margin: "0 auto",
        padding: "0 24px",
        height: "64px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
      }}>
        {/* Logo */}
        <Link to="/" style={{ display: "flex", alignItems: "center", gap: "10px", fontWeight: 800, fontSize: "1.2rem", color: "#fff", letterSpacing: "-0.02em" }}>
          <span style={{ fontSize: "1.4rem" }}>✈️</span>
          <span>Travel<span style={{ color: "var(--clr-primary)" }}>Assistant</span></span>
        </Link>

        {/* Desktop Links */}
        <div style={{ display: "flex", gap: "4px", alignItems: "center" }} className="nav-desktop">
          {NAV_LINKS.map(({ to, label }) => {
            const active = location.pathname === to;
            return (
              <Link key={to} to={to} style={{
                padding: "8px 16px",
                borderRadius: "var(--radius-xl)",
                fontSize: "0.9rem",
                fontWeight: active ? 600 : 500,
                color: active ? "var(--clr-primary)" : "var(--clr-muted)",
                background: active ? "rgba(14,165,233,0.1)" : "transparent",
                transition: "all 0.2s ease",
              }}
                onMouseEnter={e => { if (!active) { e.currentTarget.style.color = "#fff"; e.currentTarget.style.background = "rgba(255,255,255,0.05)"; } }}
                onMouseLeave={e => { if (!active) { e.currentTarget.style.color = "var(--clr-muted)"; e.currentTarget.style.background = "transparent"; } }}
              >
                {label}
              </Link>
            );
          })}
        </div>

        {/* Mobile Hamburger */}
        <button
          onClick={() => setMenuOpen(o => !o)}
          style={{
            display: "none",
            background: "transparent",
            border: "none",
            color: "var(--clr-text)",
            fontSize: "1.5rem",
            padding: "4px 8px",
            lineHeight: 1,
          }}
          className="nav-hamburger"
          aria-label="Toggle menu"
        >
          {menuOpen ? "✕" : "☰"}
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div style={{
          background: "rgba(15,23,42,0.97)",
          borderTop: "1px solid rgba(255,255,255,0.07)",
          padding: "12px 24px 20px",
          display: "flex",
          flexDirection: "column",
          gap: "4px",
        }}>
          {NAV_LINKS.map(({ to, label }) => {
            const active = location.pathname === to;
            return (
              <Link key={to} to={to} style={{
                padding: "12px 16px",
                borderRadius: "var(--radius-md)",
                fontSize: "1rem",
                fontWeight: active ? 600 : 500,
                color: active ? "var(--clr-primary)" : "var(--clr-text)",
                background: active ? "rgba(14,165,233,0.1)" : "transparent",
              }}>
                {label}
              </Link>
            );
          })}
        </div>
      )}

      {/* Responsive style injection */}
      <style>{`
        @media (max-width: 680px) {
          .nav-desktop { display: none !important; }
          .nav-hamburger { display: block !important; }
        }
      `}</style>
    </nav>
  );
}

function App() {
  return (
    <Router>
      <div style={{ display: "flex", flexDirection: "column", minHeight: "100vh" }}>
        <NavBar />
        <main style={{ flex: 1 }}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/destinations" element={<Destinations />} />
            <Route path="/trip-planner" element={<TripPlanner />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </main>
        <footer className="app-footer">
          © {new Date().getFullYear()} <span>TravelAssistant</span> — Explore. Dream. Discover.
        </footer>
      </div>
    </Router>
  );
}

export default App;
