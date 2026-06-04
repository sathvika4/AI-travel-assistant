import React, { useState } from "react";

const contactInfo = [
  { icon: "📧", label: "Email", value: "support@travelassistant.com" },
  { icon: "📞", label: "Phone", value: "+1 234 567 890" },
  { icon: "🕐", label: "Hours", value: "Mon–Fri, 9am–6pm EST" },
];

function Contact() {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [submitted, setSubmitted] = useState(false);
  const [focused, setFocused] = useState(null);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(formData);
    setSubmitted(true);
    setFormData({ name: "", email: "", message: "" });
    setTimeout(() => setSubmitted(false), 6000);
  };

  return (
    <div>
      {/* Hero */}
      <div
        className="page-hero"
        style={{ backgroundImage: "url('https://images.unsplash.com/photo-1423345893049-ebc45a243a48?w=1600&q=80')" }}
      >
        <div className="page-hero-content">
          <h1>💌 Get in Touch</h1>
          <p>Questions, feedback, or your next dream trip idea? We'd love to hear from you.</p>
        </div>
      </div>

      <section className="section">
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "40px", maxWidth: "960px", margin: "0 auto", alignItems: "start" }}>

          {/* Form Card */}
          <div style={{
            background: "var(--clr-surface)",
            border: "1px solid var(--clr-border)",
            borderRadius: "var(--radius-xl)",
            padding: "36px",
            boxShadow: "var(--shadow-md)",
          }}>
            <h2 style={{ fontWeight: 700, fontSize: "1.2rem", marginBottom: "24px", color: "var(--clr-text)" }}>Send a Message</h2>

            {/* Success Banner */}
            {submitted && (
              <div style={{
                marginBottom: "20px",
                padding: "14px 18px",
                background: "rgba(34,197,94,0.12)",
                border: "1px solid rgba(34,197,94,0.3)",
                borderRadius: "var(--radius-md)",
                color: "#86efac",
                fontWeight: 500,
                fontSize: "0.9rem",
                display: "flex",
                alignItems: "center",
                gap: "10px",
              }}>
                <span style={{ fontSize: "1.2rem" }}>✅</span>
                Thanks for reaching out! We'll get back to you soon.
              </div>
            )}

            <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
              <div className="form-group">
                <label className="form-label">Your Name</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  onFocus={() => setFocused("name")}
                  onBlur={() => setFocused(null)}
                  placeholder="Jane Doe"
                  required
                  className="form-input"
                />
              </div>

              <div className="form-group">
                <label className="form-label">Email Address</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  onFocus={() => setFocused("email")}
                  onBlur={() => setFocused(null)}
                  placeholder="jane@example.com"
                  required
                  className="form-input"
                />
              </div>

              <div className="form-group">
                <label className="form-label">Message</label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  onFocus={() => setFocused("message")}
                  onBlur={() => setFocused(null)}
                  placeholder="Tell us about your dream trip or question..."
                  rows="5"
                  required
                  className="form-input"
                  style={{ resize: "vertical" }}
                />
              </div>

              <button type="submit" className="btn btn-primary" style={{ padding: "13px 24px", justifyContent: "center", fontSize: "0.95rem" }}>
                ✈️ &nbsp; Send Message
              </button>
            </form>
          </div>

          {/* Contact Info */}
          <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
            <h2 style={{ fontWeight: 700, fontSize: "1.2rem", color: "var(--clr-text)", marginBottom: "8px" }}>Contact Info</h2>
            <p style={{ color: "var(--clr-muted)", fontSize: "0.92rem", lineHeight: 1.7, marginBottom: "8px" }}>
              We're always happy to chat about your next adventure. Reach out through the form or directly via the info below.
            </p>

            {contactInfo.map((item, i) => (
              <div key={i} style={{
                display: "flex",
                alignItems: "center",
                gap: "16px",
                background: "var(--clr-surface)",
                border: "1px solid var(--clr-border)",
                borderRadius: "var(--radius-lg)",
                padding: "18px 20px",
                transition: "border-color 0.2s, transform 0.2s",
              }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = "rgba(14,165,233,0.3)"; e.currentTarget.style.transform = "translateX(4px)"; }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = "var(--clr-border)"; e.currentTarget.style.transform = "none"; }}
              >
                <div style={{ fontSize: "1.6rem", flexShrink: 0 }}>{item.icon}</div>
                <div>
                  <div style={{ fontSize: "0.75rem", fontWeight: 600, color: "var(--clr-muted)", textTransform: "uppercase", letterSpacing: "0.07em", marginBottom: "2px" }}>{item.label}</div>
                  <div style={{ fontWeight: 500, color: "var(--clr-text)", fontSize: "0.9rem" }}>{item.value}</div>
                </div>
              </div>
            ))}

            {/* Social / extra note */}
            <div style={{ marginTop: "8px", padding: "20px", background: "rgba(14,165,233,0.06)", border: "1px solid rgba(14,165,233,0.15)", borderRadius: "var(--radius-lg)" }}>
              <p style={{ color: "var(--clr-muted)", fontSize: "0.88rem", lineHeight: 1.7 }}>
                🌍 &nbsp; We typically respond within <strong style={{ color: "var(--clr-text)" }}>24 hours</strong>. For urgent travel inquiries, please call us directly.
              </p>
            </div>
          </div>
        </div>

        {/* Responsive tweaks */}
        <style>{`
          @media (max-width: 700px) {
            .contact-grid { grid-template-columns: 1fr !important; }
          }
        `}</style>
      </section>
    </div>
  );
}

export default Contact;
