import React, { useState, useEffect } from "react";
import axios from "axios";

// Tag map: maps country → descriptive tag
const TAG_MAP = {
  France: "Romance", Italy: "History", Spain: "Culture", Netherlands: "Art",
  "Czech Republic": "Architecture", Austria: "Music", Greece: "Scenic",
  Switzerland: "Nature", Portugal: "Seafaring", "United Kingdom": "Heritage",
  Japan: "Culture", Indonesia: "Wellness", Thailand: "Temples",
  Singapore: "Modern", "South Korea": "K-Culture", UAE: "Luxury",
  Maldives: "Beach", USA: "Urban", Brazil: "Festivals", Peru: "Ancient",
  Cuba: "Vintage", Mexico: "Colors", Argentina: "Tango", Canada: "Outdoors",
  Australia: "Adventure", "South Africa": "Wildlife", Morocco: "Markets",
  Egypt: "Ancient", Kenya: "Safari", India: "Heritage",
};

// Region Color Map
const REGION_COLOR = {
  Europe: { bg: "rgba(139,92,246,0.15)", color: "#a78bfa", border: "rgba(139,92,246,0.3)" },
  Asia: { bg: "rgba(249,115,22,0.15)", color: "#fb923c", border: "rgba(249,115,22,0.3)" },
  Americas: { bg: "rgba(34,197,94,0.15)", color: "#4ade80", border: "rgba(34,197,94,0.3)" },
  Africa: { bg: "rgba(234,179,8,0.15)", color: "#facc15", border: "rgba(234,179,8,0.3)" },
  Oceania: { bg: "rgba(14,165,233,0.15)", color: "#38bdf8", border: "rgba(14,165,233,0.3)" },
};

function getBadgeStyle(region) {
  return REGION_COLOR[region] || { bg: "rgba(148,163,184,0.15)", color: "#94a3b8", border: "rgba(148,163,184,0.3)" };
}

// Regions for filter buttons
const REGIONS = ["All", "Europe", "Asia", "Americas", "Africa", "Oceania"];

function Destinations() {
  const [destinations, setDestinations] = useState([]);
  const [enriched, setEnriched] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [activeRegion, setActiveRegion] = useState("All");
  const [search, setSearch] = useState("");

  // 1️⃣ Fetch from backend
  useEffect(() => {
    const fetchDestinations = async () => {
      setLoading(true);
      try {
        const res = await axios.get("http://localhost:8080/api/destinations");
        setDestinations(res.data);
      } catch (err) {
        console.error("Backend fetch failed, using fallback:", err);
        // Fallback list if backend is down
        setDestinations([
          { name: "Paris", country: "France", imageUrl: "https://images.unsplash.com/photo-1499856871958-5b9357b2c593?w=800&q=80" },
          { name: "Rome", country: "Italy", imageUrl: "https://images.unsplash.com/photo-1552832230-c0197dd311b5?w=800&q=80" },
          { name: "Barcelona", country: "Spain", imageUrl: "https://images.unsplash.com/photo-1539037116277-4db20889f2d4?w=800&q=80" },
          { name: "Amsterdam", country: "Netherlands", imageUrl: "https://images.unsplash.com/photo-1512470876302-972faa2aa9a4?w=800&q=80" },
          { name: "Prague", country: "Czech Republic", imageUrl: "https://images.unsplash.com/photo-1519677100203-a0e668c92439?w=800&q=80" },
          { name: "Vienna", country: "Austria", imageUrl: "https://images.unsplash.com/photo-1516550135131-fe3dcb0bedc4?w=800&q=80" },
          { name: "Santorini", country: "Greece", imageUrl: "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?w=800&q=80" },
          { name: "Lisbon", country: "Portugal", imageUrl: "https://images.unsplash.com/photo-1585208798174-6cedd86e019a?w=800&q=80" },
          { name: "London", country: "United Kingdom", imageUrl: "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?w=800&q=80" },
          { name: "Tokyo", country: "Japan", imageUrl: "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=800&q=80" },
          { name: "Bali", country: "Indonesia", imageUrl: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=800&q=80" },
          { name: "Bangkok", country: "Thailand", imageUrl: "https://images.unsplash.com/photo-1508009603885-50cf7c579365?w=800&q=80" },
          { name: "Singapore", country: "Singapore", imageUrl: "https://images.unsplash.com/photo-1508964942454-1a56651d54ac?w=800&q=80" },
          { name: "Seoul", country: "South Korea", imageUrl: "https://images.unsplash.com/photo-1601621915196-2621bfb0cd6e?w=800&q=80" },
          { name: "Dubai", country: "UAE", imageUrl: "https://images.unsplash.com/photo-1549921296-bc643ead1e65?w=800&q=80" },
          { name: "Maldives", country: "Maldives", imageUrl: "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?w=800&q=80" },
          { name: "New York", country: "USA", imageUrl: "https://images.unsplash.com/photo-1485871981521-5b1fd3805eee?w=800&q=80" },
          { name: "Rio de Janeiro", country: "Brazil", imageUrl: "https://images.unsplash.com/photo-1483729558449-99ef09a8c325?w=800&q=80" },
          { name: "Machu Picchu", country: "Peru", imageUrl: "https://images.unsplash.com/photo-1587595431973-160d0d94add1?w=800&q=80" },
          { name: "Mexico City", country: "Mexico", imageUrl: "https://images.unsplash.com/photo-1518638150340-f706e86654de?w=800&q=80" },
          { name: "Buenos Aires", country: "Argentina", imageUrl: "https://images.unsplash.com/photo-1589909202802-8f4aadce1849?w=800&q=80" },
          { name: "Vancouver", country: "Canada", imageUrl: "https://images.unsplash.com/photo-1559511260-66a654ae982a?w=800&q=80" },
          { name: "Sydney", country: "Australia", imageUrl: "https://images.unsplash.com/photo-1506973035872-a4a43a44a3f7?w=800&q=80" },
          { name: "Cape Town", country: "South Africa", imageUrl: "https://images.unsplash.com/photo-1580060839134-75a5edca2e99?w=800&q=80" },
          { name: "Marrakech", country: "Morocco", imageUrl: "https://images.unsplash.com/photo-1597211684565-dca64d72bdfe?w=800&q=80" },
          { name: "Cairo", country: "Egypt", imageUrl: "https://images.unsplash.com/photo-1553913861-c0fddf2619ee?w=800&q=80" },
          { name: "Nairobi", country: "Kenya", imageUrl: "https://images.unsplash.com/photo-1611348524140-53c9a25263d6?w=800&q=80" },
          { name: "Kyoto", country: "Japan", imageUrl: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=800&q=80" },
          { name: "Havana", country: "Cuba", imageUrl: "https://images.unsplash.com/photo-1500049242364-5f500807cdd7?w=800&q=80" },
          { name: "Zurich", country: "Switzerland", imageUrl: "https://images.unsplash.com/photo-1515488764276-beab7607c1e6?w=800&q=80" },
          // India
          { name: "Agra", country: "India", imageUrl: "https://images.unsplash.com/photo-1564507592333-c60657eea523?w=800&q=80" },
          { name: "Jaipur", country: "India", imageUrl: "https://images.unsplash.com/photo-1599661046289-e31897846e41?w=800&q=80" },
          { name: "Mumbai", country: "India", imageUrl: "https://images.unsplash.com/photo-1570168007204-dfb528c6958f?w=800&q=80" },
          { name: "Delhi", country: "India", imageUrl: "https://images.unsplash.com/photo-1587474260584-136574528ed5?w=800&q=80" },
          { name: "Goa", country: "India", imageUrl: "https://images.unsplash.com/photo-1587922546307-776227941871?w=800&q=80" },
          { name: "Varanasi", country: "India", imageUrl: "https://images.unsplash.com/photo-1561361058-c24e02aa752a?w=800&q=80" },
          { name: "Kerala", country: "India", imageUrl: "https://images.unsplash.com/photo-1593693411515-c20261bcad6e?w=800&q=80" },
          { name: "Udaipur", country: "India", imageUrl: "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?w=800&q=80" },
          { name: "Amritsar", country: "India", imageUrl: "https://images.unsplash.com/photo-1651672539219-5d2c5be47c9c?w=800&q=80" },
          { name: "Hyderabad", country: "India", imageUrl: "https://images.unsplash.com/photo-1630938697040-f5c39d76fe93?w=800&q=80" },
        ]);
      }
      setLoading(false);
    };
    fetchDestinations();
  }, []);

  // 2️⃣ Enrich with REST Countries API (flag emoji + region)
  useEffect(() => {
    if (!destinations.length) return;

    const enrichDestinations = async () => {
      try {
        // Fetch all countries from REST Countries API (free, no key needed)
        const res = await axios.get("https://restcountries.com/v3.1/all?fields=name,flag,region,subregion,cca2");
        const countryData = res.data;

        // Build a lookup map: country name → { flag, region }
        const lookup = {};
        countryData.forEach(c => {
          // Index by common name
          lookup[c.name.common.toLowerCase()] = { flag: c.flag, region: c.region };
          // Also index by official name
          if (c.name.official) lookup[c.name.official.toLowerCase()] = { flag: c.flag, region: c.region };
        });

        const merged = destinations.map(dest => {
          const key = dest.country.toLowerCase();
          const match = lookup[key] || {};
          return {
            ...dest,
            flag: match.flag || "🌍",
            region: match.region || "World",
            tag: TAG_MAP[dest.country] || "Explore",
          };
        });

        setEnriched(merged);
      } catch (err) {
        console.error("REST Countries API failed:", err);
        // Fallback: just use destinations without enrichment
        setEnriched(destinations.map(d => ({
          ...d,
          flag: "🌍",
          region: "World",
          tag: TAG_MAP[d.country] || "Explore",
        })));
      }
    };

    enrichDestinations();
  }, [destinations]);

  // 3️⃣ Filter by region and search
  const filtered = enriched.filter(d => {
    const matchRegion = activeRegion === "All" || d.region === activeRegion;
    const matchSearch = search === "" ||
      d.name.toLowerCase().includes(search.toLowerCase()) ||
      d.country.toLowerCase().includes(search.toLowerCase());
    return matchRegion && matchSearch;
  });

  return (
    <div>
      {/* Hero */}
      <div
        className="page-hero"
        style={{ backgroundImage: "url('https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=1600&q=80')" }}
      >
        <div className="page-hero-content">
          <h1>Explore Destinations</h1>
          <p>30+ handpicked locations enriched with live country data. Click any card to explore on Google Maps.</p>
        </div>
      </div>

      <section className="section">
        {/* Header + Search */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", flexWrap: "wrap", gap: "16px", marginBottom: "28px" }}>
          <div>
            <p style={{ color: "var(--clr-primary)", fontWeight: 600, fontSize: "0.85rem", letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: "4px" }}>Where Will You Go?</p>
            <h2 className="section-title" style={{ margin: 0 }}>Featured Destinations</h2>
            <p style={{ color: "var(--clr-muted)", fontSize: "0.9rem", marginTop: "4px" }}>
              {loading ? "Loading..." : `${filtered.length} destination${filtered.length !== 1 ? "s" : ""} found`}
            </p>
          </div>

          {/* Search */}
          <input
            type="text"
            placeholder="🔍  Search city or country…"
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="form-input"
            style={{ width: "260px", padding: "10px 16px" }}
          />
        </div>

        {/* Region Filters */}
        <div style={{ display: "flex", gap: "8px", flexWrap: "wrap", marginBottom: "36px" }}>
          {REGIONS.map(region => {
            const active = activeRegion === region;
            const style = region !== "All" ? getBadgeStyle(region) : {};
            return (
              <button
                key={region}
                onClick={() => setActiveRegion(region)}
                style={{
                  padding: "7px 18px",
                  borderRadius: "999px",
                  border: active
                    ? `1.5px solid ${region !== "All" ? style.border : "var(--clr-primary)"}`
                    : "1.5px solid var(--clr-border)",
                  background: active
                    ? (region !== "All" ? style.bg : "rgba(14,165,233,0.12)")
                    : "transparent",
                  color: active
                    ? (region !== "All" ? style.color : "var(--clr-primary)")
                    : "var(--clr-muted)",
                  fontSize: "0.83rem",
                  fontWeight: 600,
                  cursor: "pointer",
                  transition: "all 0.2s",
                  letterSpacing: "0.02em",
                }}
              >
                {region}
              </button>
            );
          })}
        </div>

        {/* Loading Skeleton */}
        {loading && (
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: "24px" }}>
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} style={{ height: "300px", borderRadius: "var(--radius-lg)", background: "var(--clr-surface)", border: "1px solid var(--clr-border)", animation: "pulse 1.5s ease-in-out infinite" }} />
            ))}
          </div>
        )}

        {/* No results */}
        {!loading && filtered.length === 0 && (
          <div style={{ textAlign: "center", padding: "80px 20px", color: "var(--clr-muted)" }}>
            <div style={{ fontSize: "3rem", marginBottom: "16px" }}>🌐</div>
            <p style={{ fontSize: "1.1rem" }}>No destinations found. Try a different search or filter.</p>
          </div>
        )}

        {/* Destination Grid */}
        {!loading && filtered.length > 0 && (
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: "24px" }}>
            {filtered.map((dest, i) => {
              const badgeStyle = dest.region !== "World" ? getBadgeStyle(dest.region) : {};
              return (
                <a
                  key={i}
                  href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(dest.name + " " + dest.country)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ textDecoration: "none", display: "block" }}
                >
                  <div
                    className="card"
                    onMouseEnter={e => {
                      e.currentTarget.style.transform = "translateY(-6px)";
                      e.currentTarget.style.boxShadow = "var(--shadow-lg)";
                      e.currentTarget.querySelector("img").style.transform = "scale(1.08)";
                    }}
                    onMouseLeave={e => {
                      e.currentTarget.style.transform = "none";
                      e.currentTarget.style.boxShadow = "none";
                      e.currentTarget.querySelector("img").style.transform = "scale(1)";
                    }}
                  >
                    {/* Image */}
                    <div style={{ position: "relative", height: "200px", overflow: "hidden" }}>
                      <img
                        src={dest.imageUrl}
                        alt={dest.name}
                        style={{ width: "100%", height: "100%", objectFit: "cover", transition: "transform 0.5s ease" }}
                        onError={e => { e.target.src = "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=800&q=80"; }}
                      />
                      {/* Gradient overlay */}
                      <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(15,23,42,0.5) 0%, transparent 60%)" }} />

                      {/* Region badge */}
                      <div style={{ position: "absolute", top: "12px", left: "12px" }}>
                        <span style={{
                          display: "inline-block",
                          padding: "3px 10px",
                          borderRadius: "999px",
                          fontSize: "0.72rem",
                          fontWeight: 700,
                          letterSpacing: "0.06em",
                          textTransform: "uppercase",
                          background: badgeStyle.bg || "rgba(148,163,184,0.2)",
                          color: badgeStyle.color || "#94a3b8",
                          border: `1px solid ${badgeStyle.border || "rgba(148,163,184,0.3)"}`,
                          backdropFilter: "blur(6px)",
                        }}>
                          {dest.region}
                        </span>
                      </div>

                      {/* Flag from REST Countries API */}
                      <div style={{ position: "absolute", top: "12px", right: "12px", fontSize: "1.6rem", lineHeight: 1, filter: "drop-shadow(0 1px 3px rgba(0,0,0,0.5))" }}>
                        {dest.flag}
                      </div>
                    </div>

                    {/* Content */}
                    <div style={{ padding: "18px 20px 20px" }}>
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "4px" }}>
                        <h3 style={{ fontWeight: 700, fontSize: "1.1rem", color: "var(--clr-text)", margin: 0 }}>{dest.name}</h3>
                        <span style={{
                          fontSize: "0.72rem", fontWeight: 700, padding: "3px 9px",
                          borderRadius: "999px", background: "rgba(14,165,233,0.12)",
                          color: "var(--clr-primary)", border: "1px solid rgba(14,165,233,0.25)",
                          flexShrink: 0, marginLeft: "8px"
                        }}>
                          {dest.tag}
                        </span>
                      </div>
                      <p style={{ color: "var(--clr-muted)", fontSize: "0.85rem", marginBottom: "16px" }}>📍 {dest.country}</p>
                      <div style={{
                        display: "inline-flex", alignItems: "center", gap: "6px",
                        fontSize: "0.82rem", fontWeight: 600, color: "var(--clr-primary)",
                        padding: "6px 14px", border: "1px solid rgba(14,165,233,0.3)",
                        borderRadius: "999px", background: "rgba(14,165,233,0.08)",
                      }}>
                        🗺️ &nbsp; View on Map
                      </div>
                    </div>
                  </div>
                </a>
              );
            })}
          </div>
        )}
      </section>

      <style>{`
        @keyframes pulse {
          0%, 100% { opacity: 0.6; }
          50% { opacity: 1; }
        }
      `}</style>
    </div>
  );
}

export default Destinations;
