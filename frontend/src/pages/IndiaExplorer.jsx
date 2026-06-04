import React, { useState, useEffect } from "react";
import axios from "axios";

// ── All 36 Indian States & UTs ─────────────────────────────
const INDIA_STATES = [
    // Major Tourist States
    { name: "Rajasthan", capital: "Jaipur", region: "North", emoji: "🏯", desc: "Land of Maharajas — forts, palaces, deserts", img: "https://images.unsplash.com/photo-1599661046289-e31897846e41?w=800&q=80", tag: "Royalty" },
    { name: "Kerala", capital: "Thiruvananthapuram", region: "South", emoji: "🌴", desc: "God's Own Country — backwaters, spice gardens, beaches", img: "https://images.unsplash.com/photo-1593693411515-c20261bcad6e?w=800&q=80", tag: "Nature" },
    { name: "Goa", capital: "Panaji", region: "West", emoji: "🏖️", desc: "Beach paradise — Portuguese heritage, nightlife, seafood", img: "https://images.unsplash.com/photo-1587922546307-776227941871?w=800&q=80", tag: "Beaches" },
    { name: "Uttar Pradesh", capital: "Lucknow", region: "North", emoji: "🕌", desc: "Taj Mahal, Varanasi ghats, the spiritual heartland", img: "https://images.unsplash.com/photo-1564507592333-c60657eea523?w=800&q=80", tag: "Heritage" },
    { name: "Himachal Pradesh", capital: "Shimla", region: "North", emoji: "🏔️", desc: "Snow-capped Himalayas — Shimla, Manali, Dharamsala", img: "https://images.unsplash.com/photo-1526772662000-3f88f10405ff?w=800&q=80", tag: "Mountains" },
    { name: "Karnataka", capital: "Bengaluru", region: "South", emoji: "🏛️", desc: "Hampi ruins, Mysore palace, Coorg coffee estates", img: "https://images.unsplash.com/photo-1580392203673-dfb4bcfbe8f5?w=800&q=80", tag: "Culture" },
    { name: "Tamil Nadu", capital: "Chennai", region: "South", emoji: "🛕", desc: "Dravidian temples, Marina Beach, classical dance", img: "https://images.unsplash.com/photo-1582004531453-74f3a07d3046?w=800&q=80", tag: "Temples" },
    { name: "Maharashtra", capital: "Mumbai", region: "West", emoji: "🌆", desc: "Mumbai dreams, Ajanta-Ellora caves, hill stations", img: "https://images.unsplash.com/photo-1570168007204-dfb528c6958f?w=800&q=80", tag: "Urban" },
    { name: "West Bengal", capital: "Kolkata", region: "East", emoji: "🎭", desc: "City of Joy — Howrah Bridge, Darjeeling tea gardens", img: "https://images.unsplash.com/photo-1596524430615-b46475ddff6e?w=800&q=80", tag: "Culture" },
    { name: "Uttarakhand", capital: "Dehradun", region: "North", emoji: "🔱", desc: "Rishikesh, Haridwar, Valley of Flowers, Char Dham", img: "https://images.unsplash.com/photo-1566397820931-3a3f15975ad8?w=800&q=80", tag: "Spiritual" },
    { name: "Gujarat", capital: "Ahmedabad", region: "West", emoji: "🦁", desc: "Rann of Kutch, Gir lions, Somnath temple, Dwarka", img: "https://images.unsplash.com/photo-1609920658906-8223bd289001?w=800&q=80", tag: "Diverse" },
    { name: "Punjab", capital: "Chandigarh", region: "North", emoji: "🔰", desc: "Golden Temple Amritsar, Wagah Border, vibrant culture", img: "https://images.unsplash.com/photo-1651672539219-5d2c5be47c9c?w=800&q=80", tag: "Heritage" },
    { name: "Telangana", capital: "Hyderabad", region: "South", emoji: "🌸", desc: "Charminar, Golconda Fort, iconic biryani", img: "https://images.unsplash.com/photo-1630938697040-f5c39d76fe93?w=800&q=80", tag: "History" },
    { name: "Odisha", capital: "Bhubaneswar", region: "East", emoji: "🌊", desc: "Konark Sun Temple, Jagannath Puri, tribal arts", img: "https://images.unsplash.com/photo-1621517895462-7e8b09e46bec?w=800&q=80", tag: "Temples" },
    { name: "Andhra Pradesh", capital: "Amaravati", region: "South", emoji: "☀️", desc: "Tirupati temple, pristine beaches, spicy cuisine", img: "https://images.unsplash.com/photo-1561658868-7ad32b75a2f0?w=800&q=80", tag: "Spiritual" },
    { name: "Madhya Pradesh", capital: "Bhopal", region: "Central", emoji: "🐅", desc: "Khajuraho temples, Kanha tiger reserve, Sanchi Stupa", img: "https://images.unsplash.com/photo-1598393403672-63a4d0e3e9dc?w=800&q=80", tag: "Wildlife" },
    { name: "Assam", capital: "Dispur", region: "Northeast", emoji: "🦏", desc: "Kaziranga rhinos, Brahmaputra river, Majuli island", img: "https://images.unsplash.com/photo-1625125478736-7e4ae3cbb475?w=800&q=80", tag: "Wildlife" },
    { name: "Meghalaya", capital: "Shillong", region: "Northeast", emoji: "☁️", desc: "Scotland of the East — living root bridges, waterfalls", img: "https://images.unsplash.com/photo-1630169073010-6bdb00c66c5b?w=800&q=80", tag: "Nature" },
    { name: "Sikkim", capital: "Gangtok", region: "Northeast", emoji: "🏔️", desc: "Kanchenjunga views, Buddhist monasteries, orchids", img: "https://images.unsplash.com/photo-1585938389612-a552a28d6914?w=800&q=80", tag: "Mountains" },
    { name: "Bihar", capital: "Patna", region: "East", emoji: "☸️", desc: "Bodh Gaya — birthplace of Buddhism, Nalanda ruins", img: "https://images.unsplash.com/photo-1609766857984-8f1ad5745c3c?w=800&q=80", tag: "Spiritual" },
    { name: "Arunachal Pradesh", capital: "Itanagar", region: "Northeast", emoji: "🌿", desc: "Tawang monastery, tribal culture, pristine valleys", img: "https://images.unsplash.com/photo-1617139786194-2e77e16d0b57?w=800&q=80", tag: "Adventure" },
    { name: "Jharkhand", capital: "Ranchi", region: "East", emoji: "🌳", desc: "Betla national park, Hundru falls, tribal festivals", img: "https://images.unsplash.com/photo-1444723121867-7a241cacace9?w=800&q=80", tag: "Nature" },
    { name: "Chhattisgarh", capital: "Raipur", region: "Central", emoji: "🏺", desc: "Bastar waterfalls, tribal art, dense forests", img: "https://images.unsplash.com/photo-1448375240586-882707db888b?w=800&q=80", tag: "Tribal" },
    { name: "Manipur", capital: "Imphal", region: "Northeast", emoji: "💃", desc: "Loktak lake, classical dance, unique floating islands", img: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=800&q=80", tag: "Culture" },
    { name: "Nagaland", capital: "Kohima", region: "Northeast", emoji: "🦅", desc: "Hornbill festival, warrior tribes, pristine forests", img: "https://images.unsplash.com/photo-1448375240586-882707db888b?w=800&q=80", tag: "Tribal" },
    { name: "Tripura", capital: "Agartala", region: "Northeast", emoji: "🏯", desc: "Ujjayanta Palace, Neermahal water palace, bamboo crafts", img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&q=80", tag: "Culture" },
    { name: "Mizoram", capital: "Aizawl", region: "Northeast", emoji: "🌺", desc: "Bamboo groves, Phawngpui Blue Mountain, Tlawng river", img: "https://images.unsplash.com/photo-1501854140801-50d01698950b?w=800&q=80", tag: "Nature" },
    { name: "Haryana", capital: "Chandigarh", region: "North", emoji: "🌾", desc: "Kurukshetra — Bhagavad Gita birthplace, Sultanpur", img: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80", tag: "Heritage" },

    // Union Territories
    { name: "Delhi", capital: "New Delhi", region: "North", emoji: "🏛️", desc: "Red Fort, India Gate, Chandni Chowk, Lotus Temple", img: "https://images.unsplash.com/photo-1587474260584-136574528ed5?w=800&q=80", tag: "Capital" },
    { name: "Jammu & Kashmir", capital: "Srinagar", region: "North", emoji: "🏔️", desc: "Dal Lake houseboats, Gulmarg snow, mountain meadows", img: "https://images.unsplash.com/photo-1567157577867-05ccb1388e66?w=800&q=80", tag: "Paradise" },
    { name: "Ladakh", capital: "Leh", region: "North", emoji: "🏜️", desc: "Pangong Lake, Nubra Valley, ancient Buddhist monasteries", img: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80", tag: "Adventure" },
    { name: "Puducherry", capital: "Puducherry", region: "South", emoji: "🇫🇷", desc: "French Quarter, Auroville, pristine beaches", img: "https://images.unsplash.com/photo-1580567726003-9e9949a33af7?w=800&q=80", tag: "French" },
    { name: "Andaman & Nicobar", capital: "Port Blair", region: "Islands", emoji: "🐠", desc: "Crystal-clear waters, coral reefs, Cellular Jail", img: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=800&q=80", tag: "Islands" },
    { name: "Lakshadweep", capital: "Kavaratti", region: "Islands", emoji: "🏝️", desc: "India's only coral atolls — pristine lagoons, diving", img: "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?w=800&q=80", tag: "Islands" },
    { name: "Chandigarh", capital: "Chandigarh", region: "North", emoji: "🌳", desc: "Le Corbusier's planned city — Rock Garden, Sukhna Lake", img: "https://images.unsplash.com/photo-1523906834658-6e24ef2386f9?w=800&q=80", tag: "Modern" },
    { name: "Dadra & Nagar Haveli", capital: "Silvassa", region: "West", emoji: "🌿", desc: "Tribal culture, Dudhni lake, dense wildlife forests", img: "https://images.unsplash.com/photo-1448375240586-882707db888b?w=800&q=80", tag: "Nature" },
];

const REGIONS = ["All", "North", "South", "East", "West", "Central", "Northeast", "Islands"];

// ── Overpass: fetch attractions for a state ─────────────────
async function fetchPlacesForState(stateName) {
    // Use Wikidata to get lat/lon of the capital city, then Overpass around it
    // First geocode the state using OWM
    const apiKey = "b3946f86f77b4157ba687c955ae8567e";
    const geoRes = await axios.get("https://api.openweathermap.org/geo/1.0/direct", {
        params: { q: `${stateName}, India`, limit: 1, appid: apiKey },
    });
    if (!geoRes.data.length) throw new Error("Not found");
    const { lat, lon } = geoRes.data[0];

    const query = `[out:json][timeout:30];(node["tourism"="attraction"](around:80000,${lat},${lon});node["tourism"="museum"](around:80000,${lat},${lon});node["tourism"="viewpoint"](around:80000,${lat},${lon});node["historic"="monument"](around:80000,${lat},${lon});node["historic"="castle"](around:80000,${lat},${lon});node["historic"="ruins"](around:80000,${lat},${lon});node["tourism"="theme_park"](around:80000,${lat},${lon});node["tourism"="zoo"](around:80000,${lat},${lon});node["leisure"="park"](around:30000,${lat},${lon});node["tourism"="gallery"](around:80000,${lat},${lon}););out 50;`;

    const overpassRes = await axios.get(
        `https://overpass-api.de/api/interpreter?data=${encodeURIComponent(query)}`
    );

    const seen = new Set();
    return (overpassRes.data.elements || [])
        .filter(el => {
            const name = el.tags?.name;
            if (!name || seen.has(name)) return false;
            seen.add(name);
            return true;
        })
        .slice(0, 24);
}

const ATTRACTION_EMOJI = { museum: "🏛️", viewpoint: "🔭", park: "🌳", zoo: "🦁", theme_park: "🎡", gallery: "🖼️", monument: "🗽", castle: "🏰", ruins: "🏺", attraction: "📍" };
function getEmoji(tags = {}) {
    return ATTRACTION_EMOJI[tags.tourism] || ATTRACTION_EMOJI[tags.historic] || ATTRACTION_EMOJI[tags.leisure] || "📍";
}
function getType(tags = {}) {
    if (tags.tourism) return tags.tourism.replace(/_/g, " ");
    if (tags.historic) return tags.historic;
    if (tags.leisure) return tags.leisure;
    return "Point of Interest";
}

function IndiaExplorer() {
    const [activeRegion, setActiveRegion] = useState("All");
    const [search, setSearch] = useState("");
    const [selectedState, setSelectedState] = useState(null);
    const [places, setPlaces] = useState([]);
    const [placesLoading, setPlacesLoading] = useState(false);
    const [placesError, setPlacesError] = useState(null);

    const filtered = INDIA_STATES.filter(s => {
        const matchRegion = activeRegion === "All" || s.region === activeRegion;
        const matchSearch = !search || s.name.toLowerCase().includes(search.toLowerCase()) || s.tag.toLowerCase().includes(search.toLowerCase());
        return matchRegion && matchSearch;
    });

    const selectState = async (state) => {
        setSelectedState(state);
        setPlaces([]);
        setPlacesError(null);
        setPlacesLoading(true);
        try {
            const results = await fetchPlacesForState(state.name);
            setPlaces(results);
        } catch (e) {
            setPlacesError("Could not load attractions. Try again.");
        }
        setPlacesLoading(false);
    };

    const closePanel = () => { setSelectedState(null); setPlaces([]); setPlacesError(null); };

    return (
        <div>
            {/* Hero */}
            <div className="page-hero" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=1600&q=80')" }}>
                <div className="page-hero-content">
                    <div style={{ display: "inline-block", background: "rgba(255,153,51,0.15)", border: "1px solid rgba(255,153,51,0.4)", borderRadius: "999px", padding: "6px 18px", fontSize: "0.82rem", fontWeight: 700, color: "#fb923c", letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: "16px" }}>
                        🇮🇳 Incredible India
                    </div>
                    <h1>Explore All Indian States</h1>
                    <p>All 28 states + 8 Union Territories — click any state to discover real local attractions via OpenStreetMap live data.</p>
                </div>
            </div>

            <section className="section">
                {/* Header + Search */}
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", flexWrap: "wrap", gap: "16px", marginBottom: "24px" }}>
                    <div>
                        <p style={{ color: "#fb923c", fontWeight: 600, fontSize: "0.82rem", letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: "4px" }}>Live Attraction Data</p>
                        <h2 className="section-title" style={{ margin: 0 }}>Indian States & Territories</h2>
                        <p style={{ color: "var(--clr-muted)", fontSize: "0.88rem", marginTop: "4px" }}>{filtered.length} states/UTs — click any card to explore local attractions</p>
                    </div>
                    <input type="text" placeholder="🔍  Search state or tag…" value={search} onChange={e => setSearch(e.target.value)}
                        className="form-input" style={{ width: "240px", padding: "10px 16px" }} />
                </div>

                {/* Region Filter */}
                <div style={{ display: "flex", gap: "8px", flexWrap: "wrap", marginBottom: "32px" }}>
                    {REGIONS.map(r => (
                        <button key={r} onClick={() => setActiveRegion(r)} style={{
                            padding: "6px 16px", borderRadius: "999px", fontSize: "0.82rem", fontWeight: 600, cursor: "pointer", letterSpacing: "0.02em",
                            border: activeRegion === r ? "1.5px solid rgba(251,146,60,0.5)" : "1.5px solid var(--clr-border)",
                            background: activeRegion === r ? "rgba(251,146,60,0.1)" : "transparent",
                            color: activeRegion === r ? "#fb923c" : "var(--clr-muted)", transition: "all 0.2s",
                        }}>{r}</button>
                    ))}
                </div>

                {/* State Grid */}
                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(270px, 1fr))", gap: "20px" }}>
                    {filtered.map((state, i) => (
                        <div key={i} onClick={() => selectState(state)} style={{
                            background: "var(--clr-surface)", border: selectedState?.name === state.name ? "1.5px solid rgba(251,146,60,0.5)" : "1px solid var(--clr-border)",
                            borderRadius: "var(--radius-lg)", overflow: "hidden", cursor: "pointer",
                            transition: "transform 0.25s, box-shadow 0.25s, border-color 0.2s",
                        }}
                            onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-5px)"; e.currentTarget.style.boxShadow = "0 12px 40px rgba(0,0,0,0.35)"; e.currentTarget.querySelector("img").style.transform = "scale(1.07)"; }}
                            onMouseLeave={e => { e.currentTarget.style.transform = "none"; e.currentTarget.style.boxShadow = "none"; e.currentTarget.querySelector("img").style.transform = "scale(1)"; }}>

                            {/* Image */}
                            <div style={{ position: "relative", height: "170px", overflow: "hidden" }}>
                                <img src={state.img} alt={state.name} style={{ width: "100%", height: "100%", objectFit: "cover", transition: "transform 0.5s ease" }}
                                    onError={e => { e.target.src = "https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=800&q=80"; }} />
                                <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(15,23,42,0.6) 0%, transparent 70%)" }} />
                                {/* Region badge */}
                                <div style={{ position: "absolute", top: "10px", left: "10px", padding: "3px 10px", background: "rgba(251,146,60,0.15)", border: "1px solid rgba(251,146,60,0.3)", borderRadius: "999px", fontSize: "0.7rem", fontWeight: 700, color: "#fb923c", backdropFilter: "blur(6px)", letterSpacing: "0.06em", textTransform: "uppercase" }}>
                                    {state.region}
                                </div>
                                <div style={{ position: "absolute", top: "10px", right: "10px", fontSize: "1.5rem", filter: "drop-shadow(0 1px 3px rgba(0,0,0,0.5))" }}>{state.emoji}</div>
                            </div>

                            {/* Content */}
                            <div style={{ padding: "16px 18px 18px" }}>
                                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "4px" }}>
                                    <h3 style={{ fontWeight: 700, fontSize: "1.05rem", color: "var(--clr-text)", margin: 0 }}>{state.name}</h3>
                                    <span style={{ fontSize: "0.7rem", fontWeight: 700, padding: "2px 8px", borderRadius: "999px", background: "rgba(251,146,60,0.12)", color: "#fb923c", border: "1px solid rgba(251,146,60,0.25)", flexShrink: 0, marginLeft: "8px" }}>
                                        {state.tag}
                                    </span>
                                </div>
                                <p style={{ color: "var(--clr-muted)", fontSize: "0.78rem", margin: "0 0 12px" }}>🏛️ Capital: {state.capital}</p>
                                <p style={{ color: "var(--clr-text-2, #94a3b8)", fontSize: "0.8rem", margin: "0 0 14px", lineHeight: 1.5 }}>{state.desc}</p>
                                <div style={{ display: "inline-flex", alignItems: "center", gap: "5px", fontSize: "0.78rem", fontWeight: 600, color: "#fb923c", padding: "5px 12px", border: "1px solid rgba(251,146,60,0.3)", borderRadius: "999px", background: "rgba(251,146,60,0.08)" }}>
                                    🗺️ Explore Attractions
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* State Detail Panel */}
                {selectedState && (
                    <div style={{ marginTop: "48px", background: "var(--clr-surface)", border: "1px solid rgba(251,146,60,0.3)", borderRadius: "var(--radius-xl)", overflow: "hidden" }}>
                        {/* Panel header */}
                        <div style={{ background: "linear-gradient(135deg, rgba(251,146,60,0.15) 0%, rgba(14,165,233,0.08) 100%)", padding: "28px 32px", borderBottom: "1px solid rgba(251,146,60,0.2)", display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: "12px" }}>
                            <div>
                                <div style={{ fontSize: "2rem", marginBottom: "6px" }}>{selectedState.emoji}</div>
                                <h2 style={{ fontWeight: 800, fontSize: "1.5rem", color: "var(--clr-text)", margin: "0 0 4px" }}>{selectedState.name}</h2>
                                <p style={{ color: "var(--clr-muted)", fontSize: "0.88rem", margin: 0 }}>🏛️ {selectedState.capital} &nbsp;·&nbsp; {selectedState.region} India</p>
                                <p style={{ color: "var(--clr-text)", fontSize: "0.9rem", margin: "8px 0 0", maxWidth: "500px" }}>{selectedState.desc}</p>
                            </div>
                            <button onClick={closePanel} style={{ background: "rgba(148,163,184,0.1)", border: "1px solid var(--clr-border)", borderRadius: "var(--radius-md)", padding: "8px 16px", color: "var(--clr-muted)", cursor: "pointer", fontSize: "0.85rem", fontWeight: 600 }}>
                                ✕ Close
                            </button>
                        </div>

                        {/* Attractions */}
                        <div style={{ padding: "28px 32px" }}>
                            <h3 style={{ fontWeight: 700, fontSize: "1rem", color: "var(--clr-text)", marginBottom: "4px" }}>
                                📍 Attractions in {selectedState.name}
                                <span style={{ marginLeft: "10px", fontSize: "0.8rem", fontWeight: 400, color: "var(--clr-muted)" }}>
                                    {placesLoading ? "Loading from OpenStreetMap…" : `${places.length} places found`}
                                </span>
                            </h3>
                            <p style={{ color: "var(--clr-muted)", fontSize: "0.8rem", margin: "0 0 20px" }}>Live data via OpenStreetMap / Overpass API — always current, no API key required</p>

                            {placesLoading && (
                                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(180px, 1fr))", gap: "10px" }}>
                                    {Array.from({ length: 12 }).map((_, i) => (
                                        <div key={i} style={{ height: "60px", borderRadius: "var(--radius-md)", background: "var(--clr-surface)", border: "1px solid var(--clr-border)", animation: "pulse 1.5s ease-in-out infinite" }} />
                                    ))}
                                </div>
                            )}

                            {placesError && (
                                <div style={{ padding: "16px 20px", background: "rgba(239,68,68,0.08)", border: "1px solid rgba(239,68,68,0.25)", borderRadius: "var(--radius-md)", color: "#fca5a5", fontSize: "0.88rem" }}>
                                    ⚠️ {placesError}
                                </div>
                            )}

                            {!placesLoading && !placesError && places.length === 0 && (
                                <div style={{ textAlign: "center", padding: "40px 20px", color: "var(--clr-muted)" }}>
                                    <div style={{ fontSize: "2.5rem", marginBottom: "12px" }}>🏞️</div>
                                    <p>No structured attraction data on OpenStreetMap for this area yet.<br />
                                        <a href={`https://www.google.com/search?q=${encodeURIComponent("tourist places " + selectedState.name + " India")}`} target="_blank" rel="noreferrer" style={{ color: "#fb923c" }}>Search Google for {selectedState.name} attractions →</a>
                                    </p>
                                </div>
                            )}

                            {!placesLoading && places.length > 0 && (
                                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(190px, 1fr))", gap: "10px" }}>
                                    {places.map((place, i) => (
                                        <a key={i}
                                            href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent((place.tags?.name || "") + ", " + selectedState.name + ", India")}`}
                                            target="_blank" rel="noopener noreferrer" style={{ textDecoration: "none" }}>
                                            <div style={{ background: "var(--clr-surface)", border: "1px solid var(--clr-border)", borderRadius: "var(--radius-md)", padding: "12px 14px", transition: "border-color 0.2s, transform 0.2s" }}
                                                onMouseEnter={e => { e.currentTarget.style.borderColor = "rgba(251,146,60,0.4)"; e.currentTarget.style.transform = "translateY(-2px)"; }}
                                                onMouseLeave={e => { e.currentTarget.style.borderColor = "var(--clr-border)"; e.currentTarget.style.transform = "none"; }}>
                                                <div style={{ fontSize: "1.1rem", marginBottom: "4px" }}>{getEmoji(place.tags)}</div>
                                                <div style={{ fontWeight: 600, fontSize: "0.83rem", color: "var(--clr-text)", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis", marginBottom: "2px" }}>{place.tags?.name}</div>
                                                <div style={{ fontSize: "0.7rem", color: "#fb923c", textTransform: "capitalize" }}>{getType(place.tags)}</div>
                                            </div>
                                        </a>
                                    ))}
                                </div>
                            )}

                            {/* Plan trip CTA */}
                            <div style={{ marginTop: "28px", padding: "20px 24px", background: "rgba(14,165,233,0.05)", border: "1px solid rgba(14,165,233,0.15)", borderRadius: "var(--radius-lg)", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "12px" }}>
                                <div>
                                    <p style={{ fontWeight: 700, color: "var(--clr-text)", margin: "0 0 4px" }}>Ready to visit {selectedState.name}?</p>
                                    <p style={{ color: "var(--clr-muted)", fontSize: "0.85rem", margin: 0 }}>Open the Trip Planner for weather, full itinerary & PDF</p>
                                </div>
                                <a href={`/trip-planner`} style={{ textDecoration: "none" }}>
                                    <button className="btn btn-primary" style={{ fontSize: "0.88rem" }}>✈️ Plan a Trip to {selectedState.name}</button>
                                </a>
                            </div>
                        </div>
                    </div>
                )}
            </section>

            <style>{`@keyframes pulse{0%,100%{opacity:0.6}50%{opacity:1}}`}</style>
        </div>
    );
}

export default IndiaExplorer;
