import React, { useState } from "react";
import axios from "axios";
import { jsPDF } from "jspdf";

// ── Weather icon map ─────────────────────────────────────────
const WEATHER_ICONS = {
  clear: "☀️", clouds: "☁️", rain: "🌧️", drizzle: "🌦️",
  thunderstorm: "⛈️", snow: "❄️", mist: "🌫️", smoke: "🌫️", haze: "🌫️", fog: "🌫️",
};
function getWeatherIcon(desc = "") {
  const d = desc.toLowerCase();
  for (const [k, v] of Object.entries(WEATHER_ICONS)) if (d.includes(k)) return v;
  return "🌤️";
}

// ── Attraction type labels ───────────────────────────────────
const ATTRACTION_TYPE_LABEL = {
  attraction: "Attraction", museum: "Museum", viewpoint: "Viewpoint",
  monument: "Monument", park: "Park", zoo: "Zoo", theme_park: "Theme Park",
  gallery: "Gallery", ruins: "Historic Site", castle: "Castle",
};
function getAttractionType(tags = {}) {
  if (tags.tourism && ATTRACTION_TYPE_LABEL[tags.tourism]) return ATTRACTION_TYPE_LABEL[tags.tourism];
  if (tags.historic && ATTRACTION_TYPE_LABEL[tags.historic]) return ATTRACTION_TYPE_LABEL[tags.historic];
  if (tags.leisure && ATTRACTION_TYPE_LABEL[tags.leisure]) return ATTRACTION_TYPE_LABEL[tags.leisure];
  return "Point of Interest";
}
function getAttractionEmoji(tags = {}) {
  const t = tags.tourism || tags.historic || tags.leisure || "";
  const map = { museum: "🏛️", viewpoint: "🔭", park: "🌳", zoo: "🦁", theme_park: "🎡", gallery: "🖼️", monument: "🗽", castle: "🏰", ruins: "🏺" };
  return map[t] || "📍";
}

// ── Weather-based activity suggestions ───────────────────────
function getActivitySuggestion(avgTemp, desc = "") {
  const d = desc.toLowerCase();
  if (d.includes("rain") || d.includes("thunder") || d.includes("drizzle"))
    return { text: "Perfect for museums & indoor galleries", emoji: "🏛️", type: "indoor" };
  if (d.includes("snow")) return { text: "Winter wonderland sightseeing", emoji: "❄️", type: "scenic" };
  if (avgTemp > 28) return { text: "Beach, pools & outdoor dining", emoji: "🏖️", type: "outdoor" };
  if (avgTemp > 20) return { text: "Ideal for city walks & open markets", emoji: "🚶", type: "outdoor" };
  if (avgTemp > 12) return { text: "Great for sightseeing & day trips", emoji: "🗺️", type: "sightseeing" };
  return { text: "Cozy cafes, spas & indoor culture", emoji: "☕", type: "indoor" };
}

// ── PDF helpers (latin-safe strip) ───────────────────────────
const safe = (str = "") => str.replace(/[^\x00-\x7F]/g, "").trim() || "—";

function TripPlanner() {
  const [trip, setTrip] = useState({ from: "", to: "", startDate: "", endDate: "" });
  const [weather, setWeather] = useState(null);
  const [attractions, setAttractions] = useState([]);
  const [loading, setLoading] = useState(false);
  const [attractionsLoading, setAttractionsLoading] = useState(false);
  const [step, setStep] = useState(""); // status text while loading
  const [destinations, setDestinations] = useState([]);
  const [showFromSug, setShowFromSug] = useState(false);
  const [showToSug, setShowToSug] = useState(false);
  const [filteredFrom, setFilteredFrom] = useState([]);
  const [filteredTo, setFilteredTo] = useState([]);

  // Load backend destinations for autocomplete
  React.useEffect(() => {
    axios.get("http://localhost:8080/api/destinations")
      .then(r => setDestinations(r.data))
      .catch(() => { });
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setTrip(t => ({ ...t, [name]: value }));
    if (value.length > 0) {
      const f = destinations.filter(d =>
        d.name.toLowerCase().includes(value.toLowerCase()) ||
        d.country.toLowerCase().includes(value.toLowerCase())
      );
      if (name === "from") { setFilteredFrom(f); setShowFromSug(true); }
      else if (name === "to") { setFilteredTo(f); setShowToSug(true); }
    } else {
      if (name === "from") setShowFromSug(false);
      if (name === "to") setShowToSug(false);
    }
  };

  const selectDest = (name, field) => {
    setTrip(t => ({ ...t, [field]: name }));
    if (field === "from") setShowFromSug(false);
    if (field === "to") setShowToSug(false);
  };

  // ── 1. Fetch coordinates via OWM Geocoding API (CORS-friendly, same key) ──
  const getCoords = async (place) => {
    const apiKey = "b3946f86f77b4157ba687c955ae8567e";
    const r = await axios.get("https://api.openweathermap.org/geo/1.0/direct", {
      params: { q: place, limit: 1, appid: apiKey },
    });
    if (!r.data.length) throw new Error(`"${place}" not found. Try a major city name.`);
    const { lat, lon, name, country } = r.data[0];
    return { lat, lon, displayName: `${name}, ${country}` };
  };

  // ── 2. Fetch 10-day weather (falls back to 5-day if needed) ─
  const getWeather = async (lat, lon) => {
    const apiKey = "b3946f86f77b4157ba687c955ae8567e";
    // Try paid 16-day daily forecast first
    try {
      const r = await axios.get("https://api.openweathermap.org/data/2.5/forecast/daily", {
        params: { lat, lon, cnt: 10, units: "metric", appid: apiKey },
      });
      return { type: "daily", data: r.data.list };
    } catch {
      // Fall back to free 3-hour, 5-day forecast → aggregate into daily
      const r = await axios.get("https://api.openweathermap.org/data/2.5/forecast", {
        params: { lat, lon, units: "metric", appid: apiKey },
      });
      const byDay = {};
      r.data.list.forEach(item => {
        const day = item.dt_txt.slice(0, 10);
        if (!byDay[day]) byDay[day] = { temps: [], desc: item.weather[0].description, items: [] };
        byDay[day].temps.push(item.main.temp);
        byDay[day].items.push(item);
      });
      const daily = Object.entries(byDay).slice(0, 5).map(([date, d]) => ({
        dt: new Date(date).getTime() / 1000,
        temp: { day: d.temps.reduce((a, b) => a + b, 0) / d.temps.length, min: Math.min(...d.temps), max: Math.max(...d.temps) },
        weather: [{ description: d.desc }],
      }));
      return { type: "3hour_agg", data: daily };
    }
  };

  // ── 3. Fetch attractions from Overpass (GET avoids CORS preflight) ─────────
  const getAttractions = async (lat, lon) => {
    const query = `[out:json][timeout:30];(node["tourism"="attraction"](around:20000,${lat},${lon});node["tourism"="museum"](around:20000,${lat},${lon});node["tourism"="viewpoint"](around:20000,${lat},${lon});node["tourism"="theme_park"](around:20000,${lat},${lon});node["tourism"="zoo"](around:20000,${lat},${lon});node["tourism"="gallery"](around:20000,${lat},${lon});node["historic"="monument"](around:20000,${lat},${lon});node["historic"="castle"](around:20000,${lat},${lon});node["historic"="ruins"](around:20000,${lat},${lon});node["leisure"="park"](around:10000,${lat},${lon}););out 40;`;

    const r = await axios.get(
      `https://overpass-api.de/api/interpreter?data=${encodeURIComponent(query)}`
    );

    // Filter: must have a name, deduplicate
    const seen = new Set();
    return (r.data.elements || [])
      .filter(el => {
        const name = el.tags?.name;
        if (!name || seen.has(name)) return false;
        seen.add(name);
        return true;
      })
      .slice(0, 30)
      .map(el => ({
        name: el.tags.name,
        type: getAttractionType(el.tags),
        emoji: getAttractionEmoji(el.tags),
        tags: el.tags,
        website: el.tags?.website || el.tags?.["contact:website"] || null,
      }));
  };

  // ── 4. Plan trip (weather + attractions) ───────────────────
  const planTrip = async () => {
    if (!trip.to) return alert("Enter a destination!");
    if (!trip.startDate) return alert("Select a departure date!");
    setLoading(true);
    setAttractions([]);
    setWeather(null);
    setStep("📍 Finding coordinates…");

    try {
      const coords = await getCoords(trip.to);
      const { lat, lon } = coords;

      setStep("🌤️ Fetching 10-day weather…");
      const weatherResult = await getWeather(lat, lon);
      setWeather({ ...weatherResult, coords });

      setStep("🗺️ Discovering local attractions…");
      setAttractionsLoading(true);
      try {
        const places = await getAttractions(lat, lon);
        setAttractions(places);
      } catch (e) {
        console.warn("Overpass fetch failed:", e);
        setAttractions([]);
      }
      setAttractionsLoading(false);
    } catch (err) {
      console.error(err);
      setWeather({ error: err.message || "Failed to fetch data" });
    }

    setLoading(false);
    setStep("");
  };

  // ── 5. Build itinerary (days × weather + attractions) ──────
  const buildItinerary = () => {
    if (!weather?.data) return [];
    // Fallback to today if user hasn't picked a date
    const parsedStart = trip.startDate ? new Date(trip.startDate + "T00:00:00") : new Date();
    const startDate = isNaN(parsedStart) ? new Date() : parsedStart;
    const parsedEnd = trip.endDate ? new Date(trip.endDate + "T00:00:00") : null;
    const endDate = parsedEnd && !isNaN(parsedEnd) ? parsedEnd : null;

    // Calculate trip length from dates if provided, else use weather data length
    let numDays = weather.data.length;
    if (endDate) {
      const diff = Math.round((endDate - startDate) / (1000 * 60 * 60 * 24)) + 1;
      numDays = Math.min(Math.max(diff, 1), weather.data.length);
    }

    return weather.data.slice(0, numDays).map((item, i) => {
      const date = new Date(startDate);
      date.setDate(startDate.getDate() + i);
      const avgTemp = item.temp?.day ?? item.temp;
      const desc = item.weather[0].description;
      const activity = getActivitySuggestion(avgTemp, desc);

      // Assign 2 attractions per day, cycling through the list
      const dayAttractions = attractions.length > 0
        ? [
          attractions[(i * 2) % attractions.length],
          attractions.length > 1 ? attractions[(i * 2 + 1) % attractions.length] : null,
        ].filter(Boolean)
        : [];

      return {
        date: date.toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric", year: "numeric" }),
        shortDate: date.toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" }),
        desc,
        icon: getWeatherIcon(desc),
        avgTemp: Math.round(avgTemp),
        tempMin: Math.round(item.temp?.min ?? avgTemp - 3),
        tempMax: Math.round(item.temp?.max ?? avgTemp + 3),
        activity,
        places: dayAttractions,
        dayNum: i + 1,
      };
    });
  };

  // ── 6. Download PDF ─────────────────────────────────────────
  const downloadPDF = () => {
    const itinerary = buildItinerary();
    if (!itinerary.length) return alert("Generate your itinerary first!");

    const doc = new jsPDF({ unit: "mm", format: "a4" });
    const W = 210, margin = 14;
    let y = 0;

    const newPage = () => { doc.addPage(); y = 20; };
    const checkY = (needed = 20) => { if (y + needed > 275) newPage(); };

    // ─ Cover page ─────────────────────────────────────────────
    doc.setFillColor(15, 23, 42);
    doc.rect(0, 0, W, 297, "F");

    doc.setTextColor(255, 255, 255);
    doc.setFontSize(28);
    doc.setFont("helvetica", "bold");
    doc.text("TRAVEL ITINERARY", W / 2, 80, { align: "center" });

    doc.setFontSize(18);
    doc.setFont("helvetica", "normal");
    doc.setTextColor(56, 189, 248);
    const routeText = `${safe(trip.from) || "Origin"} -> ${safe(trip.to)}`;
    doc.text(routeText, W / 2, 100, { align: "center" });

    doc.setTextColor(148, 163, 184);
    doc.setFontSize(11);
    doc.text(`${trip.startDate}${trip.endDate ? "  to  " + trip.endDate : ""}`, W / 2, 115, { align: "center" });
    doc.text(`${itinerary.length} days  |  ${attractions.length} places to visit`, W / 2, 124, { align: "center" });

    doc.setDrawColor(14, 165, 233);
    doc.setLineWidth(0.5);
    doc.line(margin, 135, W - margin, 135);

    doc.setTextColor(255, 255, 255);
    doc.setFontSize(9);
    doc.text("Generated by Travel Assistant", W / 2, 280, { align: "center" });

    // ─ Page 2: Places to Visit ───────────────────────────────
    doc.addPage();
    y = 20;

    doc.setFillColor(15, 23, 42);
    doc.rect(0, 0, W, 20, "F");
    doc.setTextColor(255, 255, 255);
    doc.setFontSize(13);
    doc.setFont("helvetica", "bold");
    doc.text("PLACES TO VISIT", margin, 14);

    doc.setTextColor(14, 165, 233);
    doc.setFontSize(9);
    doc.text(`${safe(trip.to)} — ${attractions.length} discovered attractions`, W - margin, 14, { align: "right" });

    y = 28;

    if (attractions.length === 0) {
      doc.setTextColor(148, 163, 184);
      doc.setFontSize(10);
      doc.text("No attraction data available for this destination.", margin, y);
    } else {
      const colW = (W - margin * 2 - 8) / 2;
      attractions.forEach((place, idx) => {
        const col = idx % 2;
        const row = Math.floor(idx / 2);
        const x = margin + col * (colW + 8);
        const rowY = y + row * 22;

        checkY(22);

        doc.setFillColor(30, 41, 59);
        doc.roundedRect(x, rowY, colW, 18, 2, 2, "F");
        doc.setDrawColor(38, 51, 72);
        doc.roundedRect(x, rowY, colW, 18, 2, 2, "S");

        doc.setFont("helvetica", "bold");
        doc.setFontSize(9);
        doc.setTextColor(226, 232, 240);
        const nameClipped = safe(place.name).substring(0, 30) + (safe(place.name).length > 30 ? "…" : "");
        doc.text(nameClipped, x + 4, rowY + 7);

        doc.setFont("helvetica", "normal");
        doc.setFontSize(7.5);
        doc.setTextColor(14, 165, 233);
        doc.text(safe(place.type), x + 4, rowY + 13);
      });

      const totalRows = Math.ceil(attractions.length / 2);
      y += totalRows * 22 + 10;
    }

    // ─ Day-by-day itinerary pages ────────────────────────────
    itinerary.forEach((day) => {
      doc.addPage();

      // Day header bar
      doc.setFillColor(14, 165, 233);
      doc.rect(0, 0, W, 22, "F");
      doc.setTextColor(255, 255, 255);
      doc.setFontSize(13);
      doc.setFont("helvetica", "bold");
      doc.text(`Day ${day.dayNum}  —  ${safe(day.shortDate)}`, margin, 15);
      doc.setFontSize(9);
      doc.setFont("helvetica", "normal");
      doc.text(safe(trip.to), W - margin, 15, { align: "right" });

      y = 32;
      doc.setFillColor(15, 23, 42);
      doc.rect(0, 22, W, 297 - 22, "F");

      // Weather block
      doc.setFillColor(30, 41, 59);
      doc.roundedRect(margin, y, W - margin * 2, 30, 3, 3, "F");

      doc.setTextColor(226, 232, 240);
      doc.setFontSize(11);
      doc.setFont("helvetica", "bold");
      doc.text("Weather Forecast", margin + 6, y + 10);

      doc.setFont("helvetica", "normal");
      doc.setFontSize(9);
      doc.setTextColor(148, 163, 184);
      const descText = day.desc.charAt(0).toUpperCase() + day.desc.slice(1);
      doc.text(descText, margin + 6, y + 18);

      doc.setTextColor(56, 189, 248);
      doc.setFontSize(14);
      doc.setFont("helvetica", "bold");
      doc.text(`${day.avgTemp}  C`, W - margin - 10, y + 14, { align: "right" });

      doc.setTextColor(148, 163, 184);
      doc.setFontSize(8);
      doc.setFont("helvetica", "normal");
      doc.text(`Low: ${day.tempMin} C   High: ${day.tempMax} C`, W - margin - 10, y + 22, { align: "right" });

      y += 38;

      // Activity suggestion
      doc.setFillColor(14, 165, 233, 0.15);
      doc.setFillColor(10, 40, 70);
      doc.roundedRect(margin, y, W - margin * 2, 18, 3, 3, "F");
      doc.setTextColor(56, 189, 248);
      doc.setFontSize(9);
      doc.setFont("helvetica", "bold");
      doc.text("Today's Vibe:", margin + 6, y + 7);
      doc.setFont("helvetica", "normal");
      doc.setTextColor(148, 163, 184);
      doc.text(safe(day.activity.text), margin + 42, y + 7);

      y += 26;

      // Places to visit
      doc.setTextColor(226, 232, 240);
      doc.setFontSize(10);
      doc.setFont("helvetica", "bold");
      doc.text("Suggested Places to Visit", margin, y);
      y += 8;

      if (day.places.length === 0) {
        doc.setFillColor(30, 41, 59);
        doc.roundedRect(margin, y, W - margin * 2, 16, 3, 3, "F");
        doc.setFont("helvetica", "normal");
        doc.setFontSize(9);
        doc.setTextColor(148, 163, 184);
        doc.text("Explore the local area at your own pace!", margin + 6, y + 10);
        y += 22;
      } else {
        day.places.forEach((place) => {
          doc.setFillColor(30, 41, 59);
          doc.roundedRect(margin, y, W - margin * 2, 22, 3, 3, "F");
          doc.setDrawColor(14, 165, 233);
          doc.setLineWidth(0.3);
          doc.line(margin, y, margin, y + 22);

          doc.setFont("helvetica", "bold");
          doc.setFontSize(10);
          doc.setTextColor(226, 232, 240);
          doc.text(safe(place.name).substring(0, 50), margin + 6, y + 9);

          doc.setFont("helvetica", "normal");
          doc.setFontSize(8);
          doc.setTextColor(14, 165, 233);
          doc.text(safe(place.type), margin + 6, y + 16);

          if (place.website) {
            doc.setTextColor(100, 150, 200);
            const siteText = safe(place.website).substring(0, 50);
            doc.text(siteText, W - margin - 4, y + 16, { align: "right" });
          }

          y += 28;
        });
      }

      // Free time note
      y += 4;
      doc.setFontSize(8);
      doc.setTextColor(100, 116, 139);
      doc.setFont("helvetica", "italic");
      doc.text("* Allow time for local dining, shopping, and spontaneous discoveries!", margin, y);
    });

    // ─ Final page: Travel tips ────────────────────────────────
    doc.addPage();
    doc.setFillColor(15, 23, 42);
    doc.rect(0, 0, W, 297, "F");

    doc.setFillColor(14, 165, 233);
    doc.rect(0, 0, W, 22, "F");
    doc.setTextColor(255, 255, 255);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(13);
    doc.text("TRAVEL TIPS & REMINDERS", margin, 15);

    const tips = [
      ["Book accommodation early", "Popular destinations fill up fast — reserve in advance."],
      ["Travel insurance", "Always protect your trip with comprehensive travel insurance."],
      ["Local currency", "Carry some local cash for markets, taxis, and small vendors."],
      ["Transport apps", "Download Google Maps offline for your destination before you go."],
      ["Local SIM card", "Pick up a local SIM or eSIM at the airport for cheaper data."],
      ["Document copies", "Keep digital copies of your passport, insurance, and bookings."],
    ];

    y = 32;
    tips.forEach(([title, body]) => {
      doc.setFillColor(30, 41, 59);
      doc.roundedRect(margin, y, W - margin * 2, 24, 3, 3, "F");
      doc.setFillColor(14, 165, 233);
      doc.circle(margin + 8, y + 12, 3, "F");

      doc.setFont("helvetica", "bold");
      doc.setFontSize(9);
      doc.setTextColor(226, 232, 240);
      doc.text(safe(title), margin + 14, y + 9);

      doc.setFont("helvetica", "normal");
      doc.setFontSize(8);
      doc.setTextColor(148, 163, 184);
      doc.text(safe(body), margin + 14, y + 17);
      y += 30;
    });

    doc.setTextColor(100, 116, 139);
    doc.setFontSize(8);
    doc.text(`© ${new Date().getFullYear()} Travel Assistant — Have an amazing trip!`, W / 2, 280, { align: "center" });

    doc.save(`TravelAssistant_${safe(trip.to)}_${trip.startDate}.pdf`);
  };

  const itinerary = buildItinerary();
  const dropdownStyle = {
    position: "absolute", top: "calc(100% + 4px)", left: 0, right: 0,
    backgroundColor: "var(--clr-surface)", border: "1px solid var(--clr-border)",
    borderRadius: "var(--radius-md)", maxHeight: "220px", overflowY: "auto",
    zIndex: 1000, boxShadow: "var(--shadow-lg)",
  };

  return (
    <div>
      {/* Hero */}
      <div className="page-hero" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=1600&q=80')" }}>
        <div className="page-hero-content">
          <h1>✈️ Trip Planner</h1>
          <p>10-day weather, local attraction discovery, and a detailed PDF itinerary — all in one click.</p>
        </div>
      </div>

      <section className="section">
        {/* Main Form Card */}
        <div style={{ background: "var(--clr-surface)", border: "1px solid var(--clr-border)", borderRadius: "var(--radius-xl)", padding: "40px", maxWidth: "860px", margin: "0 auto", boxShadow: "var(--shadow-md)" }}>
          <h2 style={{ fontWeight: 700, fontSize: "1.3rem", marginBottom: "28px", color: "var(--clr-text)" }}>Plan Your Route</h2>

          {/* Route row */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr auto 1fr", gap: "12px", alignItems: "center", marginBottom: "20px" }}>
            {/* From */}
            <div className="form-group" style={{ position: "relative" }}>
              <label className="form-label">From</label>
              <input type="text" name="from" placeholder="Origin city" value={trip.from} onChange={handleChange}
                onFocus={() => trip.from && setShowFromSug(true)} onBlur={() => setTimeout(() => setShowFromSug(false), 150)}
                className="form-input" />
              {showFromSug && filteredFrom.length > 0 && (
                <div style={dropdownStyle}>
                  {filteredFrom.map((d, i) => (
                    <div key={i} onMouseDown={() => selectDest(d.name, "from")}
                      style={{ padding: "10px 14px", cursor: "pointer", borderBottom: i < filteredFrom.length - 1 ? "1px solid var(--clr-border)" : "none", fontSize: "0.9rem", color: "var(--clr-text)" }}
                      onMouseEnter={e => e.currentTarget.style.background = "var(--clr-surface-2)"}
                      onMouseLeave={e => e.currentTarget.style.background = "transparent"}>
                      📍 {d.name}, {d.country}
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div style={{ textAlign: "center", fontSize: "1.3rem", color: "var(--clr-primary)", paddingTop: "22px", userSelect: "none" }}>→</div>

            {/* To */}
            <div className="form-group" style={{ position: "relative" }}>
              <label className="form-label">To</label>
              <input type="text" name="to" placeholder="Destination city" value={trip.to} onChange={handleChange}
                onFocus={() => trip.to && setShowToSug(true)} onBlur={() => setTimeout(() => setShowToSug(false), 150)}
                className="form-input" />
              {showToSug && filteredTo.length > 0 && (
                <div style={dropdownStyle}>
                  {filteredTo.map((d, i) => (
                    <div key={i} onMouseDown={() => selectDest(d.name, "to")}
                      style={{ padding: "10px 14px", cursor: "pointer", borderBottom: i < filteredTo.length - 1 ? "1px solid var(--clr-border)" : "none", fontSize: "0.9rem", color: "var(--clr-text)" }}
                      onMouseEnter={e => e.currentTarget.style.background = "var(--clr-surface-2)"}
                      onMouseLeave={e => e.currentTarget.style.background = "transparent"}>
                      📍 {d.name}, {d.country}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Date row */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px", marginBottom: "28px" }}>
            <div className="form-group">
              <label className="form-label">Departure Date</label>
              <input type="date" name="startDate" value={trip.startDate} onChange={handleChange} className="form-input" style={{ colorScheme: "dark" }} />
            </div>
            <div className="form-group">
              <label className="form-label">Return Date</label>
              <input type="date" name="endDate" value={trip.endDate} onChange={handleChange} className="form-input" style={{ colorScheme: "dark" }} />
            </div>
          </div>

          {/* Buttons */}
          <div style={{ display: "flex", flexWrap: "wrap", gap: "12px", alignItems: "center" }}>
            <button onClick={planTrip} disabled={loading} className="btn btn-primary" style={{ opacity: loading ? 0.7 : 1, fontSize: "0.95rem", padding: "12px 28px" }}>
              {loading ? `⏳ ${step}` : "🗺️ Plan My Trip"}
            </button>
            <button onClick={() => window.open(`https://www.google.com/travel/flights?q=Flights+from+${encodeURIComponent(trip.from)}+to+${encodeURIComponent(trip.to)}`, "_blank")}
              className="btn btn-success" disabled={!trip.from || !trip.to}>
              ✈️ Book Flights
            </button>
            <button onClick={downloadPDF} disabled={!itinerary.length} className="btn btn-accent" style={{ opacity: !itinerary.length ? 0.5 : 1 }}>
              📄 Download PDF
            </button>
          </div>

          {/* Loading dots */}
          {loading && (
            <div style={{ marginTop: "16px", display: "flex", alignItems: "center", gap: "10px", color: "var(--clr-primary)", fontSize: "0.88rem" }}>
              <span style={{ animation: "pulse 1s ease-in-out infinite" }}>●</span>
              <span>{step}</span>
            </div>
          )}
        </div>

        {/* Error */}
        {weather?.error && (
          <div style={{ maxWidth: "860px", margin: "16px auto 0", padding: "16px 20px", background: "rgba(239,68,68,0.1)", border: "1px solid rgba(239,68,68,0.3)", borderRadius: "var(--radius-md)", color: "#fca5a5", fontWeight: 500 }}>
            ⚠️ {weather.error}
          </div>
        )}

        {/* Weather fallback notice */}
        {weather?.type === "3hour_agg" && (
          <div style={{ maxWidth: "860px", margin: "12px auto 0", padding: "12px 16px", background: "rgba(245,158,11,0.08)", border: "1px solid rgba(245,158,11,0.2)", borderRadius: "var(--radius-md)", color: "#fbbf24", fontSize: "0.85rem" }}>
            ℹ️ Showing 5-day forecast (10-day requires an upgraded OpenWeatherMap plan). Upgrading your API key unlocks the full 10-day view.
          </div>
        )}

        {/* Attractions section */}
        {(attractions.length > 0 || attractionsLoading) && (
          <div style={{ maxWidth: "860px", margin: "32px auto 0" }}>
            <h3 style={{ fontWeight: 700, fontSize: "1.1rem", marginBottom: "16px", color: "var(--clr-text)" }}>
              📍 Places to Visit in <span style={{ color: "var(--clr-primary)" }}>{trip.to}</span>
              <span style={{ fontSize: "0.8rem", fontWeight: 400, color: "var(--clr-muted)", marginLeft: "10px" }}>{attractions.length} attractions discovered</span>
            </h3>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))", gap: "10px" }}>
              {attractionsLoading && !attractions.length
                ? Array.from({ length: 8 }).map((_, i) => (
                  <div key={i} style={{ height: "66px", borderRadius: "var(--radius-md)", background: "var(--clr-surface)", border: "1px solid var(--clr-border)", animation: "pulse 1.5s ease-in-out infinite" }} />
                ))
                : attractions.map((place, i) => (
                  <div key={i} style={{
                    background: "var(--clr-surface)", border: "1px solid var(--clr-border)",
                    borderRadius: "var(--radius-md)", padding: "12px 14px",
                    transition: "border-color 0.2s, transform 0.2s",
                  }}
                    onMouseEnter={e => { e.currentTarget.style.borderColor = "rgba(14,165,233,0.4)"; e.currentTarget.style.transform = "translateY(-2px)"; }}
                    onMouseLeave={e => { e.currentTarget.style.borderColor = "var(--clr-border)"; e.currentTarget.style.transform = "none"; }}>
                    <div style={{ fontSize: "1.2rem", marginBottom: "4px" }}>{place.emoji}</div>
                    <div style={{ fontWeight: 600, fontSize: "0.85rem", color: "var(--clr-text)", marginBottom: "2px", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{place.name}</div>
                    <div style={{ fontSize: "0.72rem", color: "var(--clr-primary)" }}>{place.type}</div>
                  </div>
                ))
              }
            </div>
          </div>
        )}

        {/* Day-by-day Itinerary */}
        {itinerary.length > 0 && (
          <div style={{ maxWidth: "860px", margin: "32px auto 0" }}>
            <h3 style={{ fontWeight: 700, fontSize: "1.1rem", marginBottom: "20px", color: "var(--clr-text)" }}>
              📅 {itinerary.length}-Day Itinerary: <span style={{ color: "var(--clr-primary)" }}>{trip.from || "Origin"} → {trip.to}</span>
            </h3>
            <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
              {itinerary.map((day, i) => (
                <div key={i} style={{ background: "var(--clr-surface)", border: "1px solid var(--clr-border)", borderRadius: "var(--radius-lg)", overflow: "hidden", transition: "border-color 0.2s" }}
                  onMouseEnter={e => e.currentTarget.style.borderColor = "rgba(14,165,233,0.25)"}
                  onMouseLeave={e => e.currentTarget.style.borderColor = "var(--clr-border)"}>

                  {/* Day header */}
                  <div style={{ display: "grid", gridTemplateColumns: "auto 1fr auto", gap: "16px", alignItems: "center", padding: "16px 20px", borderBottom: "1px solid var(--clr-border)" }}>
                    <div style={{ fontSize: "2rem", width: "48px", textAlign: "center" }}>{day.icon}</div>
                    <div>
                      <div style={{ fontWeight: 700, fontSize: "0.95rem", color: "var(--clr-text)" }}>Day {day.dayNum} — {day.shortDate}</div>
                      <div style={{ color: "var(--clr-muted)", fontSize: "0.82rem", textTransform: "capitalize", marginTop: "2px" }}>{day.desc}</div>
                      <div style={{ marginTop: "6px", display: "inline-flex", alignItems: "center", gap: "5px", fontSize: "0.78rem", padding: "3px 10px", background: "rgba(14,165,233,0.1)", borderRadius: "999px", color: "var(--clr-primary)", border: "1px solid rgba(14,165,233,0.2)" }}>
                        {day.activity.emoji} {day.activity.text}
                      </div>
                    </div>
                    <div style={{ textAlign: "right", flexShrink: 0 }}>
                      <div style={{ fontWeight: 800, fontSize: "1.3rem", color: "var(--clr-text)" }}>{day.avgTemp}°C</div>
                      <div style={{ fontSize: "0.75rem", color: "var(--clr-muted)" }}>{day.tempMin}° / {day.tempMax}°</div>
                    </div>
                  </div>

                  {/* Places for this day */}
                  {day.places.length > 0 && (
                    <div style={{ padding: "14px 20px", display: "flex", flexWrap: "wrap", gap: "10px" }}>
                      {day.places.map((place, pi) => (
                        <div key={pi} style={{ display: "flex", alignItems: "center", gap: "8px", background: "var(--clr-surface-2)", border: "1px solid var(--clr-border)", borderRadius: "var(--radius-md)", padding: "8px 14px" }}>
                          <span style={{ fontSize: "1rem" }}>{place.emoji}</span>
                          <div>
                            <div style={{ fontWeight: 600, fontSize: "0.85rem", color: "var(--clr-text)" }}>{place.name}</div>
                            <div style={{ fontSize: "0.72rem", color: "var(--clr-primary)" }}>{place.type}</div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}
      </section>

      <style>{`
        @keyframes pulse { 0%,100%{opacity:0.5} 50%{opacity:1} }
      `}</style>
    </div>
  );
}

export default TripPlanner;
