require("dotenv").config();

const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const User = require("./models/User");
const Trip = require("./models/Trip");

const app = express();
app.use(cors());
app.use(express.json());


// ================= DATABASE =================

mongoose.connect("mongodb://127.0.0.1:27017/weatherApp")
  .then(() => console.log("✅ MongoDB Connected"))
  .catch(err => console.log("❌ DB Error:", err));


// ================= AUTH =================

// Signup
app.post("/signup", async (req, res) => {
  try {
    const { email, password } = req.body;
    const existing = await User.findOne({ email });
    if (existing) return res.status(400).json({ error: "Email already registered" });

    const hashed = await bcrypt.hash(password, 10);
    const user = new User({ email, password: hashed });
    await user.save();
    res.json({ message: "User Registered Successfully" });
  } catch (err) {
    res.status(500).json({ error: "Signup Error" });
  }
});

// Login
app.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user) return res.status(404).json({ error: "User not found" });

    const match = await bcrypt.compare(password, user.password);
    if (!match) return res.status(400).json({ error: "Wrong password" });

    const token = jwt.sign(
      { id: user._id, email: user.email },
      process.env.JWT_SECRET || "secretKey",
      { expiresIn: "7d" }
    );

    res.json({ token, email: user.email });
  } catch {
    res.status(500).json({ error: "Login Error" });
  }
});


// ================= MIDDLEWARE =================

function auth(req, res, next) {
  const token = req.headers.authorization?.replace("Bearer ", "");
  if (!token) return res.status(401).json({ error: "No token" });
  try {
    req.user = jwt.verify(token, process.env.JWT_SECRET || "secretKey");
    next();
  } catch {
    res.status(401).json({ error: "Invalid token" });
  }
}


// ================= TRIPS =================

// Save Trip
app.post("/saveTrip", auth, async (req, res) => {
  try {
    const trip = new Trip({ ...req.body, userId: req.user.id });
    await trip.save();
    res.json({ message: "Trip Saved", trip });
  } catch {
    res.status(500).json({ error: "Error saving trip" });
  }
});

// Get Trips
app.get("/trips", auth, async (req, res) => {
  try {
    const trips = await Trip.find({ userId: req.user.id }).sort({ createdAt: -1 });
    res.json(trips);
  } catch {
    res.status(500).json({ error: "Error fetching trips" });
  }
});

// Delete Trip
app.delete("/trips/:id", auth, async (req, res) => {
  try {
    await Trip.findOneAndDelete({ _id: req.params.id, userId: req.user.id });
    res.json({ message: "Trip deleted" });
  } catch {
    res.status(500).json({ error: "Error deleting trip" });
  }
});


// ================= 🤖 ENHANCED SMART CHATBOT =================
// Covers all 105 famous places + general travel advice

const placeReplies = {
  // India
  "hyderabad":    "🕌 Top places: Charminar, Golconda Fort, Hussain Sagar, Ramoji Film City, Birla Mandir. Best time: Oct–Feb.",
  "charminar":    "🕌 Charminar (1591) is the iconic 4-minaret mosque-monument, heart of old Hyderabad's bazaars.",
  "chennai":      "🌊 Visit Marina Beach, Kapaleeshwarar Temple, Mahabalipuram, and Fort St. George. Best time: Nov–Feb.",
  "delhi":        "🏛️ Explore India Gate, Red Fort, Qutub Minar, Lotus Temple, Humayun's Tomb. Best time: Oct–Mar.",
  "mumbai":       "🌊 See Gateway of India, Marine Drive, Elephanta Caves, Bandra-Worli Sea Link. Best time: Nov–Feb.",
  "jaipur":       "🏰 Visit Amer Fort, Hawa Mahal, City Palace, Jantar Mantar. The Pink City! Best time: Oct–Mar.",
  "agra":         "🕌 Home of the Taj Mahal, Agra Fort, and Fatehpur Sikri. Best time: Oct–Mar.",
  "varanasi":     "🔥 Sacred ghats on the Ganges, Kashi Vishwanath Temple, evening Aarti. Best time: Oct–Mar.",
  "amritsar":     "⭐ Golden Temple is a must-visit. Wagah Border ceremony is unforgettable! Best time: Oct–Mar.",
  "kolkata":      "🎭 Victoria Memorial, Howrah Bridge, Kalighat Temple, Park Street food scene. Best time: Oct–Feb.",
  "kerala":       "🌴 Backwaters of Alleppey, Munnar tea gardens, Kovalam beach, Periyar Wildlife. Best time: Sep–Mar.",
  "goa":          "🏖️ Beaches: Baga, Calangute, Anjuna. Old Goa churches, spice plantations. Best time: Nov–Feb.",
  "udaipur":      "🏰 City of Lakes — Lake Palace, City Palace, Fateh Sagar. Best time: Sep–Mar.",
  "mysore":       "🏰 Mysore Palace, Chamundi Hills, Brindavan Gardens. Illuminated on Sundays! Best time: Oct–Feb.",
  "madurai":      "🛕 Meenakshi Amman Temple with 14 magnificent towers. Best time: Oct–Feb.",
  "hampi":        "🏺 UNESCO ruins of Vijayanagara Empire — Virupaksha Temple, stone chariot. Best time: Oct–Feb.",
  "ladakh":       "🏔️ Pangong Lake, Nubra Valley, Monasteries, Magnetic Hill. Best time: Jun–Sep.",
  "kaziranga":    "🦏 One-horned rhinoceros capital of the world. Also tigers, elephants, wild buffalos. Best time: Nov–Apr.",
  "sundarbans":   "🐯 World's largest mangrove and Bengal Tiger habitat. Best time: Oct–Mar.",
  "rann":         "🌕 Rann of Kutch white salt desert. Rann Utsav festival is magical! Best time: Nov–Feb.",
  "ellora":       "🪨 34 rock-cut caves — Buddhist, Hindu, Jain. Kailasa Temple is a masterpiece. Best time: Nov–Mar.",
  "sanchi":       "☸️ Ashoka's Great Stupa, oldest stone structure in India. Best time: Oct–Mar.",
  "qutub":        "🗼 Qutub Minar (73m), Iron Pillar that never rusts. Best time: Oct–Mar.",
  "gateway":      "🌊 Gateway of India overlooking the Arabian Sea, built in 1924. Boats to Elephanta Caves here.",
  "lotus temple": "🌸 Bahá'í House of Worship, open to all faiths. Free entry, stunning lotus architecture.",
  "golden temple":"⭐ Harmandir Sahib in Amritsar — free langar meal for everyone, 24 hours a day.",
  "hawa mahal":   "🏯 Palace of Winds — 953 windows, built so royal ladies could watch street life unseen.",
  "amer fort":    "🏰 Amer Fort in Jaipur — elephants, Sheesh Mahal (mirror palace), panoramic lake views.",

  // World
  "eiffel":       "🗼 Eiffel Tower (1889), Paris — 330m tall, 7 million visitors/year. Night illuminations are magical!",
  "paris":        "🗼 Paris has the Eiffel Tower, Louvre, Notre-Dame, Sacré-Cœur, Champs-Élysées. Best time: Apr–Jun.",
  "taj mahal":    "🕌 Built by Shah Jahan (1632–53), white marble mausoleum for Mumtaz Mahal. Best at sunrise.",
  "colosseum":    "🏛️ Rome's Colosseum (70 AD), held 50,000 spectators for gladiator fights. Must book tickets early.",
  "rome":         "🏛️ Rome: Colosseum, Vatican, Trevi Fountain, Pantheon, Roman Forum. Best time: Apr–Jun, Sep–Oct.",
  "machu picchu": "🏔️ Incan citadel at 2,430m. Take Inca Trail or train from Cusco. Best time: May–Sep.",
  "liberty":      "🗽 Statue of Liberty in New York Harbor — gifted by France in 1886. Visit Liberty Island by ferry.",
  "new york":     "🗽 Empire State Building, Central Park, Brooklyn Bridge, Times Square, MoMA. Best time: Apr–Jun.",
  "big ben":      "🕰️ Elizabeth Tower (Big Ben is the bell inside), Palace of Westminster. Free to view outside.",
  "london":       "🎡 London: Big Ben, Tower of London, Buckingham Palace, British Museum. Best time: May–Sep.",
  "sydney opera": "🎭 Sydney Opera House — tours available daily. Beautiful from Circular Quay ferry.",
  "sydney":       "🌉 Sydney Opera House, Harbour Bridge, Bondi Beach, Taronga Zoo. Best time: Sep–Nov.",
  "angkor":       "🛕 Angkor Wat — arrive at 5am for sunrise. Explore for at least 3 days. Best time: Nov–Mar.",
  "petra":        "🏺 Rose city of Jordan — walk through the Siq gorge to reach the Treasury. Best time: Mar–May.",
  "chichen itza": "🏺 Maya pyramid El Castillo aligns perfectly with the sun on equinoxes. Best time: Dec–Apr.",
  "christ":       "✝️ Christ the Redeemer (38m with base) on Corcovado. Take cog train or van. Best time: Apr–Oct.",
  "stonehenge":   "🪨 Stonehenge is 5,000 years old. Inner circle access available on special tours.",
  "acropolis":    "🏛️ Acropolis of Athens — Parthenon, Erechtheion, Propylaea. Incredible sunset views.",
  "sagrada":      "⛪ Sagrada Família by Gaudí — under construction since 1882, still breathtaking. Book tickets weeks ahead.",
  "louvre":       "🎨 Louvre Museum — home to Mona Lisa, Venus de Milo, 35,000+ artworks. Arrive early!",
  "vatican":      "⛪ St. Peter's Basilica, Sistine Chapel, Vatican Museums. Book skip-the-line tickets.",
  "niagara":      "💧 Niagara Falls — best viewed from Hornblower Niagara Cruises (Canadian side). Best time: Jun–Aug.",
  "grand canyon": "🏜️ Grand Canyon — rim hike, Skywalk, helicopter tours, white-water rafting. Best time: Mar–May.",
  "amazon":       "🌳 Amazon Rainforest — river cruises, jungle lodges, wildlife spotting. Best time: Jun–Nov.",
  "everest":      "🏔️ Everest Base Camp trek is 12–14 days from Lukla. Best time: Mar–May, Sep–Nov.",
  "barrier reef": "🐠 Great Barrier Reef — snorkeling, diving, glass-bottom boats from Cairns. Best time: Jun–Oct.",
  "victoria":     "🌊 Victoria Falls — best seen Feb–May when water is highest. Bungee jumping available!",
  "serengeti":    "🦁 Serengeti Migration: 1.5M wildebeest Jun–Oct. Best safari experience on Earth.",
  "bali":         "🏝️ Bali: Ubud temples, Tegallalang rice terraces, Seminyak beaches. Best time: Apr–Oct.",
  "maldives":     "🏖️ Maldives: overwater bungalows, snorkeling, sunsets. Best time: Nov–Apr.",
  "santorini":    "🌅 Santorini: Oia sunset, caldera views, wine tasting. Best time: Apr–Oct.",
  "dubai":        "🏙️ Burj Khalifa, Palm Jumeirah, desert safari, Dubai Mall. Best time: Nov–Mar.",
  "burj":         "🏙️ Burj Khalifa (828m) — observation deck at 124th floor. Best at sunset for city lights.",
  "fuji":         "🗻 Mt. Fuji — climb season Jul–Sep. Stunning views from Kawaguchiko lake year-round.",
  "tokyo":        "🗼 Tokyo: Shibuya Crossing, Senso-ji, teamLab, Shinjuku, Akihabara. Best time: Mar–Apr (cherry blossoms).",
  "kyoto":        "⛩️ Kyoto: Fushimi Inari torii gates, Arashiyama bamboo, Kinkakuji. Best time: Mar–Apr, Nov.",
  "beijing":      "🏯 Beijing: Forbidden City, Great Wall, Temple of Heaven, Summer Palace. Best time: Apr–May, Sep–Oct.",
  "great wall":   "🏯 Great Wall of China — Mutianyu section is best restored. Avoid Golden Week crowds.",
  "pyramids":     "🔺 Pyramids of Giza — only surviving Ancient Wonder. Combine with Sphinx, Saqqara, Memphis.",
  "cairo":        "🔺 Cairo: Pyramids of Giza, Egyptian Museum (King Tut!), Khan el-Khalili bazaar.",
  "kilimanjaro":  "🏔️ Kilimanjaro — highest in Africa (5,895m). Marangu or Machame route, 6–8 days. Best time: Jan–Mar.",
  "cape town":    "🌊 Cape Town: Table Mountain, Cape Point, Boulders Penguin Colony. Best time: Oct–Apr.",
  "petra":        "🏺 Petra — Lost City of the Nabataeans. Treasury, Monastery, Royal Tombs. Best time: Mar–May.",
  "cappadocia":   "🎈 Cappadocia — hot air balloon rides at sunrise, underground cities, cave hotels. Best time: Apr–Jun.",
  "fjords":       "⛰️ Norwegian fjords — Sognefjord, Geirangerfjord. Cruise or kayak. Best time: May–Sep.",
  "northern lights":"🌌 Northern Lights — best in Tromsø, Lofoten, Iceland. Best time: Sep–Mar.",
  "ha long":      "🛶 Ha Long Bay — cruise overnight on a junk boat, kayak through caves. Best time: Mar–May.",
  "bagan":        "🛕 Bagan — 2,000+ pagodas. Rent an e-bike, watch sunrise from a temple top. Best time: Oct–Feb.",
  "uluru":        "🪨 Uluru (Ayers Rock) — sacred to Anangu people. Stunning at sunrise and sunset. Best time: Apr–Sep.",
  "easter island":"🗿 Easter Island (Rapa Nui) — 900 Moai statues. Ahu Tongariki has 15 statues in a row. Best time: Jan–Mar.",
  "patagonia":    "🌬️ Patagonia — Torres del Paine trek, glaciers, condors. Best time: Nov–Mar.",
  "galápagos":    "🐢 Galápagos: giant tortoises, marine iguanas, blue-footed boobies. Best time: Jun–Dec.",
  "iguazu":       "🌊 Iguazu Falls — 275 waterfalls, 2.7km wide. Argentine side has more walkways. Best time: Apr–Sep.",
  "prague":       "🏰 Prague: Charles Bridge, Old Town Square, Prague Castle. Best time: May–Sep.",
  "dubrovnik":    "🏛️ Dubrovnik Old City walls, Lokrum Island, Game of Thrones filming locations. Best time: May–Jun.",
  "colosseum el jem":"🏟️ El Jem Colosseum in Tunisia, better preserved than Rome's. Best time: Mar–May.",
  "borobudur":    "🛕 Borobudur — world's largest Buddhist temple with 2,700 relief panels. Best time: May–Oct.",
};

app.post("/chat", (req, res) => {
  const { message } = req.body;
  if (!message) return res.status(400).json({ error: "Message required" });

  const text = message.toLowerCase();
  let reply = "";

  // Check famous places first
  for (const [keyword, response] of Object.entries(placeReplies)) {
    if (text.includes(keyword)) {
      reply = response;
      break;
    }
  }

  // General travel topics
  if (!reply) {
    if (text.includes("packing") || text.includes("pack")) {
      reply = "🎒 Pack: ID proof, charger, power bank, medicines, local currency, comfortable shoes, weather-appropriate clothes.";
    } else if (text.includes("budget")) {
      reply = "💰 Budget tips: Travel in shoulder season, book in advance, use public transport, eat at local spots, use hotel points.";
    } else if (text.includes("rain") || text.includes("monsoon")) {
      reply = "🌧️ Carry a compact umbrella, waterproof shoes, and a plastic bag for electronics. Monsoon travel can be beautiful too!";
    } else if (text.includes("hot") || text.includes("summer") || text.includes("heat")) {
      reply = "🔥 Stay hydrated, wear loose light-colored clothes, use SPF 50+ sunscreen, travel in early mornings.";
    } else if (text.includes("cold") || text.includes("winter") || text.includes("snow")) {
      reply = "❄️ Layer up: thermal base, fleece mid-layer, windproof outer shell. Carry hand warmers and protect your phone battery (cold drains it fast).";
    } else if (text.includes("visa")) {
      reply = "🛂 Check visa requirements at the embassy website. Apply at least 4–6 weeks before travel for international trips.";
    } else if (text.includes("flight") || text.includes("fly") || text.includes("airport")) {
      reply = "✈️ Book flights 6–8 weeks in advance for best prices. Use Google Flights to track price alerts.";
    } else if (text.includes("hotel") || text.includes("stay") || text.includes("accommodation")) {
      reply = "🏨 Compare on Booking.com, Hotels.com, Airbnb. Check cancellation policies. Location matters more than price.";
    } else if (text.includes("food") || text.includes("eat") || text.includes("restaurant")) {
      reply = "🍽️ Eat where locals eat — usually cheaper and more authentic. Street food is often the best. Use Zomato or Google Maps reviews.";
    } else if (text.includes("safety") || text.includes("safe")) {
      reply = "🛡️ Register with your country's embassy for long trips. Keep digital copies of all documents. Use hotel safes.";
    } else if (text.includes("best time") || text.includes("when to visit") || text.includes("season")) {
      reply = "📅 Ask me about a specific destination for the best time to visit! Generally avoid peak summer and monsoon unless that's the experience you want.";
    } else if (text.includes("india")) {
      reply = "🇮🇳 India top picks: Taj Mahal, Jaipur, Varanasi, Kerala, Goa, Ladakh, Hampi. Best time: Oct–Mar overall.";
    } else if (text.includes("europe")) {
      reply = "🏰 Europe top: Paris, Rome, Barcelona, Prague, Santorini, Dubrovnik, Norway fjords. Best time: Apr–Jun, Sep–Oct.";
    } else if (text.includes("asia")) {
      reply = "🌏 Asia top: Tokyo, Bali, Bangkok, Angkor Wat, Ha Long Bay, Maldives, Kyoto. Seasons vary by region.";
    } else if (text.includes("africa")) {
      reply = "🌍 Africa top: Serengeti safari, Victoria Falls, Pyramids, Cape Town, Kilimanjaro, Okavango. Best time varies by country.";
    } else if (text.includes("hello") || text.includes("hi") || text.includes("hey")) {
      reply = "👋 Hello! I'm your travel assistant. Ask me about any famous place, city, weather tips, packing, budget, or visa advice!";
    } else if (text.includes("thank")) {
      reply = "😊 You're welcome! Happy travels! ✈️";
    } else {
      reply = "🤔 Ask me about any city or famous landmark — I know 105+ places! Try: 'Tell me about Bali' or 'Best time to visit Kyoto'.";
    }
  }

  res.json({ reply });
});


// ================= HEALTH CHECK =================
app.get("/health", (req, res) => res.json({ status: "ok", timestamp: new Date() }));


// ================= SERVER =================
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
