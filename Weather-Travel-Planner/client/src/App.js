import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";
import "./App.css";

const API = "http://localhost:5000";
const OWM = "ff5ea89894482a989e0c902111ca4d69";

// ─────────────────────────────────────────────
// 105 FAMOUS PLACES
// ─────────────────────────────────────────────
const FAMOUS_PLACES = [
  {id:1,name:"Eiffel Tower",city:"Paris",country:"France",cat:"Monument",emoji:"🗼",desc:"Iron lattice tower built 1889, symbol of France. 7M visitors/year.",continent:"Europe"},
  {id:2,name:"Taj Mahal",city:"Agra",country:"India",cat:"Monument",emoji:"🕌",desc:"White marble mausoleum built 1632–53 by Shah Jahan. Best at sunrise.",continent:"Asia"},
  {id:3,name:"Great Wall of China",city:"Beijing",country:"China",cat:"Monument",emoji:"🏯",desc:"Ancient wall stretching 21,000 km across northern China.",continent:"Asia"},
  {id:4,name:"Colosseum",city:"Rome",country:"Italy",cat:"Monument",emoji:"🏛️",desc:"Ancient amphitheater built 70 AD, held 50,000 spectators.",continent:"Europe"},
  {id:5,name:"Machu Picchu",city:"Cusco",country:"Peru",cat:"Heritage",emoji:"🏔️",desc:"15th-century Incan citadel set in the Andes at 2,430m.",continent:"South America"},
  {id:6,name:"Statue of Liberty",city:"New York",country:"USA",cat:"Monument",emoji:"🗽",desc:"Neoclassical sculpture gifted by France in 1886.",continent:"North America"},
  {id:7,name:"Big Ben",city:"London",country:"UK",cat:"Monument",emoji:"🕰️",desc:"Iconic clock tower at the Palace of Westminster.",continent:"Europe"},
  {id:8,name:"Sydney Opera House",city:"Sydney",country:"Australia",cat:"Culture",emoji:"🎭",desc:"UNESCO performing arts center with iconic shell roofs.",continent:"Oceania"},
  {id:9,name:"Angkor Wat",city:"Siem Reap",country:"Cambodia",cat:"Heritage",emoji:"🛕",desc:"World's largest religious monument, built 12th century.",continent:"Asia"},
  {id:10,name:"Petra",city:"Ma'an",country:"Jordan",cat:"Heritage",emoji:"🏺",desc:"Rose-red city carved into rock, capital of the Nabataeans.",continent:"Asia"},
  {id:11,name:"Chichen Itza",city:"Yucatan",country:"Mexico",cat:"Heritage",emoji:"🏺",desc:"Pre-Columbian Maya city, El Castillo aligns with the sun.",continent:"North America"},
  {id:12,name:"Christ the Redeemer",city:"Rio de Janeiro",country:"Brazil",cat:"Monument",emoji:"✝️",desc:"Art deco statue of Jesus Christ, 38m tall with base.",continent:"South America"},
  {id:13,name:"Stonehenge",city:"Wiltshire",country:"UK",cat:"Heritage",emoji:"🪨",desc:"Prehistoric standing stones monument, 3000 BC.",continent:"Europe"},
  {id:14,name:"Acropolis of Athens",city:"Athens",country:"Greece",cat:"Heritage",emoji:"🏛️",desc:"Ancient citadel with the Parthenon and stunning sunset views.",continent:"Europe"},
  {id:15,name:"Sagrada Família",city:"Barcelona",country:"Spain",cat:"Culture",emoji:"⛪",desc:"Gaudí's unfinished basilica under construction since 1882.",continent:"Europe"},
  {id:16,name:"Louvre Museum",city:"Paris",country:"France",cat:"Culture",emoji:"🎨",desc:"World's largest art museum — home to the Mona Lisa.",continent:"Europe"},
  {id:17,name:"Vatican City",city:"Vatican",country:"Vatican",cat:"Culture",emoji:"⛪",desc:"Seat of the Pope — St. Peter's Basilica & Sistine Chapel.",continent:"Europe"},
  {id:18,name:"Niagara Falls",city:"Ontario",country:"Canada",cat:"Nature",emoji:"💧",desc:"Three waterfalls on Canada–USA border, 3,160 tonnes/sec.",continent:"North America"},
  {id:19,name:"Grand Canyon",city:"Arizona",country:"USA",cat:"Nature",emoji:"🏜️",desc:"Steep-sided canyon carved by the Colorado River, 446 km long.",continent:"North America"},
  {id:20,name:"Amazon Rainforest",city:"Manaus",country:"Brazil",cat:"Nature",emoji:"🌳",desc:"World's largest tropical rainforest, 5.5 million km².",continent:"South America"},
  {id:21,name:"Mount Everest",city:"Solukhumbu",country:"Nepal",cat:"Nature",emoji:"🏔️",desc:"World's highest mountain at 8,849m above sea level.",continent:"Asia"},
  {id:22,name:"Great Barrier Reef",city:"Queensland",country:"Australia",cat:"Nature",emoji:"🐠",desc:"World's largest coral reef system, over 2,300 km long.",continent:"Oceania"},
  {id:23,name:"Sahara Desert",city:"North Africa",country:"Algeria",cat:"Nature",emoji:"🏜️",desc:"World's largest hot desert at 9.2 million km².",continent:"Africa"},
  {id:24,name:"Victoria Falls",city:"Livingstone",country:"Zambia",cat:"Nature",emoji:"🌊",desc:"Largest waterfall by flow volume — 'The Smoke that Thunders'.",continent:"Africa"},
  {id:25,name:"Serengeti",city:"Arusha",country:"Tanzania",cat:"Nature",emoji:"🦁",desc:"Greatest wildlife migration — 1.5M wildebeest annually.",continent:"Africa"},
  {id:26,name:"Bali",city:"Denpasar",country:"Indonesia",cat:"Beach",emoji:"🏝️",desc:"Island of temples, rice terraces, beaches and surf.",continent:"Asia"},
  {id:27,name:"Maldives",city:"Malé",country:"Maldives",cat:"Beach",emoji:"🏖️",desc:"Overwater bungalows and turquoise Indian Ocean lagoons.",continent:"Asia"},
  {id:28,name:"Santorini",city:"Thira",country:"Greece",cat:"Beach",emoji:"🌅",desc:"Volcanic island with white-washed buildings and blue domes.",continent:"Europe"},
  {id:29,name:"Amalfi Coast",city:"Salerno",country:"Italy",cat:"Beach",emoji:"⛵",desc:"Dramatic UNESCO coastline along Italy's Sorrentine Peninsula.",continent:"Europe"},
  {id:30,name:"Copacabana",city:"Rio de Janeiro",country:"Brazil",cat:"Beach",emoji:"🏄",desc:"World-famous 4 km beach in Rio de Janeiro.",continent:"South America"},
  {id:31,name:"Burj Khalifa",city:"Dubai",country:"UAE",cat:"Modern",emoji:"🏙️",desc:"World's tallest building at 828m in Downtown Dubai.",continent:"Asia"},
  {id:32,name:"Tokyo Tower",city:"Tokyo",country:"Japan",cat:"Modern",emoji:"📡",desc:"Red-and-white communications tower inspired by Eiffel.",continent:"Asia"},
  {id:33,name:"Empire State Building",city:"New York",country:"USA",cat:"Modern",emoji:"🏙️",desc:"102-floor Art Deco skyscraper, once world's tallest.",continent:"North America"},
  {id:34,name:"Golden Gate Bridge",city:"San Francisco",country:"USA",cat:"Modern",emoji:"🌉",desc:"Iconic suspension bridge spanning the Golden Gate strait.",continent:"North America"},
  {id:35,name:"Space Needle",city:"Seattle",country:"USA",cat:"Modern",emoji:"📡",desc:"Futuristic tower built for the 1962 World's Fair, 184m.",continent:"North America"},
  {id:36,name:"One World Trade Center",city:"New York",country:"USA",cat:"Modern",emoji:"🏙️",desc:"Freedom Tower — 541m, main building of rebuilt WTC.",continent:"North America"},
  {id:37,name:"Petronas Towers",city:"Kuala Lumpur",country:"Malaysia",cat:"Modern",emoji:"🏙️",desc:"Twin towers — world's tallest 1998–2004.",continent:"Asia"},
  {id:38,name:"Lotus Temple",city:"New Delhi",country:"India",cat:"Culture",emoji:"🌸",desc:"Bahá'í temple shaped like a blooming lotus — free entry.",continent:"Asia"},
  {id:39,name:"Golden Temple",city:"Amritsar",country:"India",cat:"Culture",emoji:"⭐",desc:"Holiest Sikh gurdwara — free langar meal for all, 24/7.",continent:"Asia"},
  {id:40,name:"Hagia Sophia",city:"Istanbul",country:"Turkey",cat:"Heritage",emoji:"🕌",desc:"537 AD masterpiece — cathedral, mosque, now mosque again.",continent:"Europe"},
  {id:41,name:"Alhambra",city:"Granada",country:"Spain",cat:"Heritage",emoji:"🏰",desc:"Moorish palace and fortress, pinnacle of Islamic architecture.",continent:"Europe"},
  {id:42,name:"Neuschwanstein Castle",city:"Bavaria",country:"Germany",cat:"Heritage",emoji:"🏰",desc:"Fairy-tale castle built by Ludwig II, inspired Disney.",continent:"Europe"},
  {id:43,name:"Mont Saint-Michel",city:"Normandy",country:"France",cat:"Heritage",emoji:"🏯",desc:"Island abbey rising from tidal flats — medieval wonder.",continent:"Europe"},
  {id:44,name:"Pyramids of Giza",city:"Cairo",country:"Egypt",cat:"Heritage",emoji:"🔺",desc:"Last surviving Ancient Wonder of the World.",continent:"Africa"},
  {id:45,name:"Great Sphinx",city:"Giza",country:"Egypt",cat:"Heritage",emoji:"🦁",desc:"Limestone sphinx, 73m long — guardian of the pyramids.",continent:"Africa"},
  {id:46,name:"Banff National Park",city:"Alberta",country:"Canada",cat:"Nature",emoji:"🌲",desc:"Canada's oldest national park — turquoise lakes and peaks.",continent:"North America"},
  {id:47,name:"Yellowstone",city:"Wyoming",country:"USA",cat:"Nature",emoji:"🌋",desc:"World's first national park, home to Old Faithful geyser.",continent:"North America"},
  {id:48,name:"Fjords of Norway",city:"Flåm",country:"Norway",cat:"Nature",emoji:"⛰️",desc:"Dramatic glacial inlets — Sognefjord, Geirangerfjord.",continent:"Europe"},
  {id:49,name:"Northern Lights",city:"Tromsø",country:"Norway",cat:"Nature",emoji:"🌌",desc:"Aurora borealis — nature's most breathtaking light show.",continent:"Europe"},
  {id:50,name:"Galápagos Islands",city:"Puerto Ayora",country:"Ecuador",cat:"Nature",emoji:"🐢",desc:"Darwin's living laboratory — giant tortoises, marine iguanas.",continent:"South America"},
  {id:51,name:"Iguazu Falls",city:"Misiones",country:"Argentina",cat:"Nature",emoji:"🌊",desc:"275 waterfalls, 2.7km wide — larger than Niagara.",continent:"South America"},
  {id:52,name:"Ha Long Bay",city:"Quảng Ninh",country:"Vietnam",cat:"Nature",emoji:"🛶",desc:"UNESCO bay with 1,600+ limestone islands and karst peaks.",continent:"Asia"},
  {id:53,name:"Zhangjiajie",city:"Hunan",country:"China",cat:"Nature",emoji:"🏔️",desc:"Pillar mountains that inspired the film Avatar.",continent:"Asia"},
  {id:54,name:"Cappadocia",city:"Nevşehir",country:"Turkey",cat:"Nature",emoji:"🎈",desc:"Fairy chimneys, cave hotels, hot air balloons at sunrise.",continent:"Asia"},
  {id:55,name:"Pamukkale",city:"Denizli",country:"Turkey",cat:"Nature",emoji:"🤍",desc:"White travertine terraces with natural thermal pools.",continent:"Asia"},
  {id:56,name:"Mount Fuji",city:"Shizuoka",country:"Japan",cat:"Nature",emoji:"🗻",desc:"Japan's highest peak at 3,776m — active stratovolcano.",continent:"Asia"},
  {id:57,name:"Bagan",city:"Mandalay",country:"Myanmar",cat:"Heritage",emoji:"🛕",desc:"Ancient city of 2,000+ pagodas. Sunrise views are epic.",continent:"Asia"},
  {id:58,name:"Borobudur",city:"Magelang",country:"Indonesia",cat:"Heritage",emoji:"🛕",desc:"World's largest Buddhist temple, 9th century, 2,700 reliefs.",continent:"Asia"},
  {id:59,name:"Fushimi Inari",city:"Kyoto",country:"Japan",cat:"Culture",emoji:"⛩️",desc:"Thousands of vermilion torii gates climbing Mt. Inari.",continent:"Asia"},
  {id:60,name:"Shibuya Crossing",city:"Tokyo",country:"Japan",cat:"Modern",emoji:"🚶",desc:"World's busiest pedestrian crossing — 3,000 people at once.",continent:"Asia"},
  {id:61,name:"Forbidden City",city:"Beijing",country:"China",cat:"Heritage",emoji:"🏯",desc:"Imperial palace complex used 1420–1912, 980 buildings.",continent:"Asia"},
  {id:62,name:"Terracotta Army",city:"Xi'an",country:"China",cat:"Heritage",emoji:"⚔️",desc:"8,000 life-size terracotta soldiers of Emperor Qin Shi Huang.",continent:"Asia"},
  {id:63,name:"Potala Palace",city:"Lhasa",country:"China",cat:"Heritage",emoji:"🏯",desc:"Former winter residence of the Dalai Lama, 13 stories.",continent:"Asia"},
  {id:64,name:"Hawa Mahal",city:"Jaipur",country:"India",cat:"Heritage",emoji:"🏯",desc:"Palace of Winds — 953 windows, pink sandstone facade.",continent:"Asia"},
  {id:65,name:"Hampi",city:"Karnataka",country:"India",cat:"Heritage",emoji:"🏺",desc:"UNESCO ruins of Vijayanagara Empire — stone chariot, temples.",continent:"Asia"},
  {id:66,name:"Kerala Backwaters",city:"Alleppey",country:"India",cat:"Nature",emoji:"🌴",desc:"Houseboat cruises through serene lagoons and canals.",continent:"Asia"},
  {id:67,name:"Meenakshi Temple",city:"Madurai",country:"India",cat:"Culture",emoji:"🛕",desc:"Historic temple with 14 colorful towering gopurams.",continent:"Asia"},
  {id:68,name:"Varanasi Ghats",city:"Varanasi",country:"India",cat:"Culture",emoji:"🔥",desc:"World's oldest living city — sacred Ganges ghats, Ganga Aarti.",continent:"Asia"},
  {id:69,name:"Leh-Ladakh",city:"Ladakh",country:"India",cat:"Nature",emoji:"🏔️",desc:"High-altitude cold desert, monasteries, Pangong Lake.",continent:"Asia"},
  {id:70,name:"Sundarbans",city:"West Bengal",country:"India",cat:"Nature",emoji:"🐯",desc:"World's largest mangrove, Bengal tigers and Irrawaddy dolphins.",continent:"Asia"},
  {id:71,name:"Kaziranga",city:"Assam",country:"India",cat:"Nature",emoji:"🦏",desc:"UNESCO park — home to 2/3 of world's one-horned rhinoceroses.",continent:"Asia"},
  {id:72,name:"Ellora Caves",city:"Aurangabad",country:"India",cat:"Heritage",emoji:"🪨",desc:"34 rock-cut caves — Buddhist, Hindu, Jain faiths together.",continent:"Asia"},
  {id:73,name:"Mysore Palace",city:"Mysore",country:"India",cat:"Heritage",emoji:"🏰",desc:"Seat of the Wadiyars, lit by 100,000 bulbs on Sundays.",continent:"Asia"},
  {id:74,name:"Rann of Kutch",city:"Gujarat",country:"India",cat:"Nature",emoji:"🌕",desc:"World's largest salt desert. Rann Utsav festival is magical.",continent:"Asia"},
  {id:75,name:"Jim Corbett Park",city:"Uttarakhand",country:"India",cat:"Nature",emoji:"🐯",desc:"India's oldest national park (1936) — Bengal tiger reserve.",continent:"Asia"},
  {id:76,name:"Gateway of India",city:"Mumbai",country:"India",cat:"Monument",emoji:"🌊",desc:"Arch monument over the Arabian Sea, built 1924.",continent:"Asia"},
  {id:77,name:"Amer Fort",city:"Jaipur",country:"India",cat:"Heritage",emoji:"🏰",desc:"Majestic fort-palace built 1592, Sheesh Mahal mirror room.",continent:"Asia"},
  {id:78,name:"Qutub Minar",city:"New Delhi",country:"India",cat:"Heritage",emoji:"🗼",desc:"UNESCO minaret, world's tallest brick minaret at 73m.",continent:"Asia"},
  {id:79,name:"Charminar",city:"Hyderabad",country:"India",cat:"Heritage",emoji:"🕌",desc:"Four-minaret mosque-monument, heart of Hyderabad since 1591.",continent:"Asia"},
  {id:80,name:"Brihadeeswarar Temple",city:"Thanjavur",country:"India",cat:"Culture",emoji:"🛕",desc:"Great Living Chola Temple — 1,000-year-old masterpiece.",continent:"Asia"},
  {id:81,name:"Sanchi Stupa",city:"Madhya Pradesh",country:"India",cat:"Heritage",emoji:"☸️",desc:"Oldest stone structure in India, commissioned by Emperor Ashoka.",continent:"Asia"},
  {id:82,name:"Rock Fort Temple",city:"Tiruchirappalli",country:"India",cat:"Culture",emoji:"⛰️",desc:"7th-century temple atop an 83m rock. Stunning views.",continent:"Asia"},
  {id:83,name:"Mount Kilimanjaro",city:"Arusha",country:"Tanzania",cat:"Nature",emoji:"🏔️",desc:"Africa's highest peak at 5,895m — world's tallest free-standing mountain.",continent:"Africa"},
  {id:84,name:"Okavango Delta",city:"Ngamiland",country:"Botswana",cat:"Nature",emoji:"🐘",desc:"UNESCO inland delta, world's largest — elephants, lions, hippos.",continent:"Africa"},
  {id:85,name:"Kruger National Park",city:"Limpopo",country:"South Africa",cat:"Nature",emoji:"🦒",desc:"One of Africa's largest game reserves — Big Five.",continent:"Africa"},
  {id:86,name:"Pyramids at Meroë",city:"Nile State",country:"Sudan",cat:"Heritage",emoji:"🔺",desc:"200 Kushite pyramids — lesser known but equally stunning.",continent:"Africa"},
  {id:87,name:"Easter Island",city:"Rapa Nui",country:"Chile",cat:"Heritage",emoji:"🗿",desc:"Remote island with 900 Moai statues — Ahu Tongariki has 15.",continent:"South America"},
  {id:88,name:"Patagonia",city:"Santa Cruz",country:"Argentina",cat:"Nature",emoji:"🌬️",desc:"Glaciers, condors, Torres del Paine — end of the world.",continent:"South America"},
  {id:89,name:"Iguazu Falls Argentina",city:"Misiones",country:"Argentina",cat:"Nature",emoji:"🌊",desc:"Argentine side — best panoramic walkways and Garganta del Diablo.",continent:"South America"},
  {id:90,name:"Tikal",city:"Petén",country:"Guatemala",cat:"Heritage",emoji:"🏯",desc:"Major Maya city, 4th century — Temples I and IV are iconic.",continent:"North America"},
  {id:91,name:"Havana Old Town",city:"Havana",country:"Cuba",cat:"Heritage",emoji:"🎺",desc:"UNESCO site — colonial architecture, classic cars, live salsa.",continent:"North America"},
  {id:92,name:"Antelope Canyon",city:"Arizona",country:"USA",cat:"Nature",emoji:"🌄",desc:"Slot canyon with light beams, sandstone waves. Navajo land.",continent:"North America"},
  {id:93,name:"Zion National Park",city:"Utah",country:"USA",cat:"Nature",emoji:"🌲",desc:"Red-rock canyons, Angels Landing hike, Narrows slot canyon.",continent:"North America"},
  {id:94,name:"Banff Lake Louise",city:"Alberta",country:"Canada",cat:"Nature",emoji:"💎",desc:"Glacially-fed turquoise lake backed by snow-capped peaks.",continent:"North America"},
  {id:95,name:"Fiordland NZ",city:"Southland",country:"New Zealand",cat:"Nature",emoji:"⛰️",desc:"Milford Sound and Doubtful Sound — spectacular fiord country.",continent:"Oceania"},
  {id:96,name:"Uluru",city:"Northern Territory",country:"Australia",cat:"Heritage",emoji:"🪨",desc:"Sacred Aboriginal sandstone monolith — breathtaking at sunset.",continent:"Oceania"},
  {id:97,name:"Bora Bora",city:"Society Islands",country:"French Polynesia",cat:"Beach",emoji:"🏝️",desc:"Overwater bungalows, turquoise lagoon, dormant volcano.",continent:"Oceania"},
  {id:98,name:"Lake Baikal",city:"Irkutsk",country:"Russia",cat:"Nature",emoji:"🧊",desc:"World's deepest lake at 1,642m — 20% of Earth's fresh water.",continent:"Asia"},
  {id:99,name:"Prague Castle",city:"Prague",country:"Czech Republic",cat:"Heritage",emoji:"🏰",desc:"World's largest ancient castle — St. Vitus Cathedral inside.",continent:"Europe"},
  {id:100,name:"Dubrovnik Old City",city:"Dubrovnik",country:"Croatia",cat:"Heritage",emoji:"🏛️",desc:"UNESCO 'Pearl of the Adriatic' — walk the medieval walls.",continent:"Europe"},
  {id:101,name:"Pura Besakih",city:"Bali",country:"Indonesia",cat:"Culture",emoji:"🛕",desc:"Bali's holiest and largest Hindu temple complex.",continent:"Asia"},
  {id:102,name:"Li River",city:"Guilin",country:"China",cat:"Nature",emoji:"🛶",desc:"Karst mountain landscape on the 20 yuan note.",continent:"Asia"},
  {id:103,name:"Timbuktu",city:"Mopti",country:"Mali",cat:"Heritage",emoji:"📚",desc:"Ancient crossroads of trans-Saharan trade, 100,000+ manuscripts.",continent:"Africa"},
  {id:104,name:"Trans-Siberian Railway",city:"Moscow",country:"Russia",cat:"Modern",emoji:"🚂",desc:"World's longest railway — 9,289 km, 8 time zones.",continent:"Europe"},
  {id:105,name:"Colosseum of El Jem",city:"El Jem",country:"Tunisia",cat:"Heritage",emoji:"🏟️",desc:"Third largest Roman amphitheater — better preserved than Rome's.",continent:"Africa"},
];

const CATEGORIES = ["All","Monument","Heritage","Nature","Beach","Culture","Modern"];
const CAT_COLORS = {
  Monument:"#3b82f6", Heritage:"#f59e0b", Nature:"#22c55e",
  Beach:"#f97316", Culture:"#a855f7", Modern:"#06b6d4", All:"#6366f1"
};

// ─────────────────────────────────────────────
// FAMOUS PLACES COMPONENT
// ─────────────────────────────────────────────
function FamousPlacesPage({ onCitySelect }) {
  const [search, setSearch] = useState("");
  const [activeCat, setActiveCat] = useState("All");
  const [selected, setSelected] = useState(null);
  const [favs, setFavs] = useState(() => JSON.parse(localStorage.getItem("favPlaces") || "[]"));
  const [viewMode, setViewMode] = useState("grid"); // grid | list

  const filtered = FAMOUS_PLACES.filter(p => {
    const matchCat = activeCat === "All" || p.cat === activeCat;
    const q = search.toLowerCase();
    return matchCat && (!q || p.name.toLowerCase().includes(q) ||
      p.city.toLowerCase().includes(q) || p.country.toLowerCase().includes(q) ||
      p.continent.toLowerCase().includes(q) || p.cat.toLowerCase().includes(q));
  });

  const toggleFav = (id) => {
    const updated = favs.includes(id) ? favs.filter(f => f !== id) : [...favs, id];
    setFavs(updated);
    localStorage.setItem("favPlaces", JSON.stringify(updated));
  };

  return (
    <div className="places-page">
      <div className="places-header">
        <h2>🗺️ Famous Places</h2>
        <span className="places-badge">{filtered.length} / {FAMOUS_PLACES.length}</span>
        <div className="view-toggle">
          <button className={viewMode==="grid"?"vt-active":""} onClick={()=>setViewMode("grid")}>⊞</button>
          <button className={viewMode==="list"?"vt-active":""} onClick={()=>setViewMode("list")}>☰</button>
        </div>
      </div>

      <input className="places-search" value={search}
        onChange={e => setSearch(e.target.value)}
        placeholder="🔍  Search name, city, country, continent..." />

      <div className="places-cats">
        {CATEGORIES.map(c => (
          <button key={c} className={`cat-pill ${activeCat===c?"cat-active":""}`}
            style={activeCat===c?{background:CAT_COLORS[c],borderColor:CAT_COLORS[c]}:{}}
            onClick={() => setActiveCat(c)}>
            {c}
          </button>
        ))}
      </div>

      <div className="places-stats">
        {[
          ["🌍", filtered.length, "Places"],
          ["🏳️", [...new Set(filtered.map(p=>p.country))].length, "Countries"],
          ["🌐", [...new Set(filtered.map(p=>p.continent))].length, "Continents"],
          ["❤️", favs.length, "Saved"],
        ].map(([icon,val,lbl]) => (
          <div key={lbl} className="pstat">
            <div className="pstat-icon">{icon}</div>
            <div className="pstat-num">{val}</div>
            <div className="pstat-lbl">{lbl}</div>
          </div>
        ))}
      </div>

      <AnimatePresence>
        {selected && (
          <motion.div className="place-detail"
            initial={{opacity:0,y:-12}} animate={{opacity:1,y:0}} exit={{opacity:0,y:-12}}>
            <div className="pd-top">
              <span className="pd-emoji">{selected.emoji}</span>
              <div className="pd-info">
                <h3>{selected.name}</h3>
                <p>📍 {selected.city}, {selected.country} &nbsp;·&nbsp; {selected.continent}</p>
                <span className="pd-cat" style={{background:CAT_COLORS[selected.cat]+"33",color:CAT_COLORS[selected.cat]}}>
                  {selected.cat}
                </span>
              </div>
              <button className="pd-close" onClick={()=>setSelected(null)}>✕</button>
            </div>
            <p className="pd-desc">{selected.desc}</p>
            <div className="pd-actions">
              <button className="pd-btn primary" onClick={()=>onCitySelect(selected.city)}>
                🌤 Check Weather
              </button>
              <button className={`pd-btn ${favs.includes(selected.id)?"fav-active":""}`}
                onClick={()=>toggleFav(selected.id)}>
                {favs.includes(selected.id)?"❤️ Saved":"🤍 Save"}
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {filtered.length === 0
        ? <div className="places-empty">No places found. Try a different search or category.</div>
        : viewMode === "grid"
          ? <div className="places-grid">
              {filtered.map(p => (
                <motion.div key={p.id} className={`place-card ${selected?.id===p.id?"place-selected":""}`}
                  whileHover={{y:-3}} onClick={()=>setSelected(selected?.id===p.id?null:p)}>
                  <div className="pc-emoji">{p.emoji}</div>
                  <div className="pc-name">{p.name}</div>
                  <div className="pc-loc">📍 {p.city}, {p.country}</div>
                  <span className="pc-cat" style={{background:CAT_COLORS[p.cat]+"33",color:CAT_COLORS[p.cat]}}>{p.cat}</span>
                  {favs.includes(p.id) && <span className="pc-fav">❤️</span>}
                </motion.div>
              ))}
            </div>
          : <div className="places-list">
              {filtered.map(p => (
                <div key={p.id} className={`place-list-row ${selected?.id===p.id?"place-selected":""}`}
                  onClick={()=>setSelected(selected?.id===p.id?null:p)}>
                  <span className="plr-emoji">{p.emoji}</span>
                  <div className="plr-info">
                    <span className="plr-name">{p.name}</span>
                    <span className="plr-loc">{p.city}, {p.country} · {p.continent}</span>
                  </div>
                  <span className="pc-cat" style={{background:CAT_COLORS[p.cat]+"33",color:CAT_COLORS[p.cat]}}>{p.cat}</span>
                  {favs.includes(p.id) && <span>❤️</span>}
                </div>
              ))}
            </div>
      }
    </div>
  );
}

// ─────────────────────────────────────────────
// TRIPS PAGE
// ─────────────────────────────────────────────
function TripsPage({ weather, token }) {
  const [trips, setTrips] = useState([]);
  const [tripCity, setTripCity] = useState(weather?.name || "");
  const [tripDays, setTripDays] = useState("");
  const [tripBudget, setTripBudget] = useState("");
  const [tripNotes, setTripNotes] = useState("");
  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState("");

  useEffect(() => {
    if (token) fetchTrips();
  }, [token]);

  const fetchTrips = async () => {
    try {
      const res = await fetch(`${API}/trips`, { headers: { Authorization: `Bearer ${token}` } });
      const data = await res.json();
      if (Array.isArray(data)) setTrips(data);
    } catch {}
  };

  const saveTrip = async () => {
    if (!tripCity || !tripDays) { setMsg("City and days are required."); return; }
    setSaving(true);
    try {
      await fetch(`${API}/saveTrip`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
        body: JSON.stringify({ city: tripCity, days: +tripDays, budget: +tripBudget, notes: tripNotes, weather: weather?.weather?.[0]?.main || "" })
      });
      setMsg("✅ Trip saved!");
      setTripCity(""); setTripDays(""); setTripBudget(""); setTripNotes("");
      fetchTrips();
    } catch { setMsg("❌ Error saving trip"); }
    setSaving(false);
  };

  const deleteTrip = async (id) => {
    try {
      await fetch(`${API}/trips/${id}`, { method: "DELETE", headers: { Authorization: `Bearer ${token}` } });
      setTrips(trips.filter(t => t._id !== id));
    } catch {}
  };

  const totalBudget = trips.reduce((sum, t) => sum + (t.budget * t.days || 0), 0);

  return (
    <div>
      {!token && <div className="card" style={{textAlign:"center",color:"#f97316"}}>🔐 Please log in to save and view trips.</div>}

      <div className="card">
        <h3 style={{marginBottom:"14px"}}>➕ Plan New Trip</h3>
        <div className="trip-form">
          <input placeholder="City / Destination" value={tripCity} onChange={e=>setTripCity(e.target.value)} />
          <input placeholder="Days" type="number" min="1" value={tripDays} onChange={e=>setTripDays(e.target.value)} />
          <input placeholder="Budget per day (₹)" type="number" value={tripBudget} onChange={e=>setTripBudget(e.target.value)} />
          <input placeholder="Notes (optional)" value={tripNotes} onChange={e=>setTripNotes(e.target.value)} style={{width:"95%"}} />
        </div>
        {tripDays && tripBudget && <p className="trip-total">Total: ₹{(+tripDays * +tripBudget).toLocaleString()}</p>}
        {msg && <p style={{color:msg.includes("✅")?"#22c55e":"#f87171",fontSize:"13px"}}>{msg}</p>}
        <button className="save-btn" onClick={saveTrip} disabled={saving}>
          {saving ? "Saving..." : "💾 Save Trip"}
        </button>
      </div>

      {trips.length > 0 && (
        <div className="card">
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:"14px"}}>
            <h3>🗂️ My Trips ({trips.length})</h3>
            <span style={{fontSize:"13px",color:"#94a3b8"}}>Total budget: ₹{totalBudget.toLocaleString()}</span>
          </div>
          <div className="trips-grid">
            {trips.map(t => (
              <div key={t._id} className="trip-card">
                <div className="tc-city">🏙️ {t.city}</div>
                <div className="tc-detail">📅 {t.days} days &nbsp;·&nbsp; ₹{(t.days*t.budget).toLocaleString()}</div>
                {t.weather && <div className="tc-detail">🌤 {t.weather}</div>}
                {t.notes && <div className="tc-notes">{t.notes}</div>}
                <button className="tc-delete" onClick={()=>deleteTrip(t._id)}>🗑 Remove</button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

// ─────────────────────────────────────────────
// AUTH COMPONENT
// ─────────────────────────────────────────────
function AuthPage({ onLogin }) {
  const [mode, setMode] = useState("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [msg, setMsg] = useState("");
  const [loading, setLoading] = useState(false);

  const submit = async () => {
    if (!email || !password) { setMsg("Fill all fields."); return; }
    setLoading(true); setMsg("");
    try {
      const res = await fetch(`${API}/${mode}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password })
      });
      const data = await res.json();
      if (data.token) {
        localStorage.setItem("token", data.token);
        localStorage.setItem("email", data.email);
        onLogin(data.token, data.email);
        setMsg("✅ Logged in!");
      } else if (data.message) {
        setMsg("✅ " + data.message + " — now log in.");
        setMode("login");
      } else {
        setMsg("❌ " + (data.error || "Error"));
      }
    } catch { setMsg("❌ Server error. Is the backend running?"); }
    setLoading(false);
  };

  return (
    <div className="card auth-card">
      <h3>🔐 {mode === "login" ? "Login" : "Sign Up"}</h3>
      <input type="email" placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} />
      <input type="password" placeholder="Password" value={password} onChange={e=>setPassword(e.target.value)}
        onKeyDown={e=>e.key==="Enter"&&submit()} />
      {msg && <p style={{color:msg.includes("✅")?"#22c55e":"#f87171",fontSize:"13px"}}>{msg}</p>}
      <button className="save-btn" onClick={submit} disabled={loading}>
        {loading ? "..." : mode === "login" ? "Login" : "Sign Up"}
      </button>
      <p style={{fontSize:"13px",color:"#94a3b8",marginTop:"10px",cursor:"pointer"}}
        onClick={()=>{setMode(mode==="login"?"signup":"login");setMsg("")}}>
        {mode==="login"?"Don't have an account? Sign up →":"Have an account? Login →"}
      </p>
    </div>
  );
}

// ─────────────────────────────────────────────
// MAIN APP
// ─────────────────────────────────────────────
function App() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [forecast, setForecast] = useState([]);
  const [chat, setChat] = useState([]);
  const [msg, setMsg] = useState("");
  const [darkMode, setDarkMode] = useState(false);
  const [history, setHistory] = useState([]);
  const [favCities, setFavCities] = useState([]);
  const [page, setPage] = useState("weather");
  const [loading, setLoading] = useState(false);
  const [token, setToken] = useState(() => localStorage.getItem("token") || "");
  const [userEmail, setUserEmail] = useState(() => localStorage.getItem("email") || "");

  useEffect(() => {
    const hour = new Date().getHours();
    if (hour >= 19 || hour < 6) setDarkMode(true);
    setHistory(JSON.parse(localStorage.getItem("history") || "[]"));
    setFavCities(JSON.parse(localStorage.getItem("favCities") || "[]"));
  }, []);

  const getWeatherByCoords = async (lat, lon) => {
    setLoading(true);
    try {
      const r1 = await fetch(`https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${OWM}&units=metric`);
      const d1 = await r1.json();
      setWeather(d1); setCity(d1.name);
      const r2 = await fetch(`https://api.openweathermap.org/data/2.5/forecast?lat=${lat}&lon=${lon}&appid=${OWM}&units=metric`);
      const d2 = await r2.json();
      setForecast(d2.list.filter((_,i)=>i%8===0));
    } catch { alert("Location error"); }
    setLoading(false);
  };

  const getWeather = async (overrideCity) => {
    const target = (overrideCity || city).trim();
    if (!target) return;
    if (overrideCity) setCity(overrideCity);
    setLoading(true);
    try {
      const r1 = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${target}&appid=${OWM}&units=metric`);
      const d1 = await r1.json();
      if (d1.cod === 200) {
        setWeather(d1); setCity(d1.name);
        const r2 = await fetch(`https://api.openweathermap.org/data/2.5/forecast?q=${target}&appid=${OWM}&units=metric`);
        const d2 = await r2.json();
        setForecast(d2.list.filter((_,i)=>i%8===0));
        const h = [...new Set([...history, d1.name])].slice(-10);
        setHistory(h); localStorage.setItem("history", JSON.stringify(h));
        setPage("weather");
      } else {
        const gr = await fetch(`https://api.openweathermap.org/geo/1.0/direct?q=${target}&limit=1&appid=${OWM}`);
        const gd = await gr.json();
        if (gd.length > 0) await getWeatherByCoords(gd[0].lat, gd[0].lon);
        else alert("City not found");
      }
    } catch { alert("Weather error"); }
    setLoading(false);
  };

  const getPacking = () => {
    if (!weather) return [];
    const t = weather.main.temp, c = weather.weather[0].main;
    if (t > 35) return ["💧 Water bottle","🧢 Sun cap","🧴 Sunscreen SPF50","😎 Sunglasses"];
    if (t < 15) return ["🧥 Warm jacket","🧣 Scarf & gloves","🧤 Thermal layers"];
    if (c.includes("Rain")) return ["☔ Umbrella","🥾 Waterproof shoes","🎒 Dry bag"];
    return ["👕 Comfortable clothes","👟 Walking shoes"];
  };

  const getAlert = () => {
    if (!weather) return "";
    const t = weather.main.temp;
    if (t > 42) return "🔥 Extreme Heat Alert! Avoid outdoor activity.";
    if (t > 38) return "☀️ Heat Warning — stay hydrated.";
    if (t < 5) return "🥶 Extreme Cold Alert!";
    if (t < 10) return "❄️ Cold Warning — wear layers.";
    return "";
  };

  const addFavCity = () => {
    if (!city || favCities.includes(city)) return;
    const updated = [...favCities, city];
    setFavCities(updated);
    localStorage.setItem("favCities", JSON.stringify(updated));
  };

  const removeFavCity = (c) => {
    const updated = favCities.filter(f => f !== c);
    setFavCities(updated);
    localStorage.setItem("favCities", JSON.stringify(updated));
  };

  const startVoice = () => {
    if (!window.webkitSpeechRecognition) { alert("Voice not supported"); return; }
    const rec = new window.webkitSpeechRecognition();
    rec.onresult = (e) => setCity(e.results[0][0].transcript);
    rec.start();
  };

  const sendChat = async () => {
    if (!msg.trim()) return;
    const userMsg = msg;
    setMsg("");
    const id = Date.now();
    setChat(prev => [...prev, { id, user: userMsg, bot: "typing" }]);
    try {
      const res = await fetch(`${API}/chat`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: userMsg })
      });
      const data = await res.json();
      setChat(prev => prev.map(c => c.id === id ? { ...c, bot: data.reply || "No response" } : c));
    } catch {
      setChat(prev => prev.map(c => c.id === id ? { ...c, bot: "❌ Server offline. Start the backend!" } : c));
    }
  };

  const handleLogin = (t, e) => { setToken(t); setUserEmail(e); };
  const handleLogout = () => {
    setToken(""); setUserEmail("");
    localStorage.removeItem("token"); localStorage.removeItem("email");
  };

  const NAV = [
    ["weather","🌤","Weather"],["forecast","📊","Forecast"],
    ["places","🗺️","Famous Places"],["trips","✈️","My Trips"],
    ["history","🕘","History"],["favorites","❤️","Favorites"],
    ["chat","🤖","AI Chat"],
    token ? ["account","👤","Account"] : ["login","🔐","Login"],
  ];

  return (
    <div className={`app ${darkMode?"dark":""}`}>
      <div className="sidebar">
        <h2>🌍 Planner</h2>
        {NAV.map(([pg, icon, label]) => (
          <button key={pg} className={page===pg?"active-nav":""} onClick={()=>setPage(pg)}>
            {icon} {label}
          </button>
        ))}
        <button onClick={()=>setDarkMode(!darkMode)} style={{marginTop:"auto"}}>
          {darkMode?"☀️ Light":"🌙 Dark"}
        </button>
      </div>

      <motion.div className="main" initial={{opacity:0}} animate={{opacity:1}}>
        <h1>🌍 Weather Travel Planner</h1>
        {loading && <div className="loading-bar"><div className="loading-fill" /></div>}

        {/* WEATHER */}
        {page === "weather" && (
          <div className="card">
            <div className="search-row">
              <input value={city} onChange={e=>setCity(e.target.value)}
                onKeyDown={e=>e.key==="Enter"&&getWeather()}
                placeholder="Enter city name..." className="city-input" />
              <button className="btn-primary" onClick={()=>getWeather()}>Search</button>
              <button onClick={()=>navigator.geolocation.getCurrentPosition(p=>getWeatherByCoords(p.coords.latitude,p.coords.longitude))}>📍</button>
              <button onClick={startVoice}>🎤</button>
            </div>

            {weather && (
              <motion.div initial={{opacity:0,y:10}} animate={{opacity:1,y:0}}>
                <div className="weather-hero">
                  <div>
                    <h2>{weather.name}, {weather.sys?.country}</h2>
                    <div className="temp-big">{Math.round(weather.main.temp)}°C</div>
                    <p style={{color:"#94a3b8"}}>{weather.weather[0].description}</p>
                    {getAlert() && <div className="alert-box">{getAlert()}</div>}
                  </div>
                  <div className="weather-grid">
                    {[
                      ["💧","Humidity",weather.main.humidity+"%"],
                      ["💨","Wind",weather.wind.speed+"m/s"],
                      ["👁️","Visibility",(weather.visibility/1000).toFixed(1)+"km"],
                      ["🌡️","Feels like",Math.round(weather.main.feels_like)+"°C"],
                    ].map(([ic,lbl,val])=>(
                      <div key={lbl} className="weather-stat">
                        <span>{ic}</span><span>{val}</span><span className="ws-lbl">{lbl}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <iframe width="100%" height="220"
                  src={`https://www.google.com/maps?q=${weather.name}&output=embed`} title="map" />

                <div style={{display:"flex",alignItems:"center",gap:"10px",marginTop:"14px"}}>
                  <h4>🎒 Packing List</h4>
                </div>
                <div className="packing-grid">
                  {getPacking().map((p,i)=><span key={i} className="pack-item">{p}</span>)}
                </div>

                <button className="btn-secondary" onClick={addFavCity}>❤️ Save City</button>
              </motion.div>
            )}
          </div>
        )}

        {/* FORECAST */}
        {page === "forecast" && (
          <div className="card">
            <h3 style={{marginBottom:"16px"}}>📊 5-Day Temperature Forecast</h3>
            {forecast.length > 0
              ? <ResponsiveContainer width="100%" height={260}>
                  <LineChart data={forecast}>
                    <XAxis dataKey="dt_txt" tickFormatter={v=>v.slice(5,10)} stroke="#94a3b8" />
                    <YAxis stroke="#94a3b8" tickFormatter={v=>v+"°"} />
                    <Tooltip formatter={v=>[Math.round(v)+"°C","Temp"]} labelFormatter={l=>l.slice(0,10)} />
                    <Line type="monotone" dataKey="main.temp" stroke="#6366f1" strokeWidth={2.5} dot={{r:4,fill:"#6366f1"}} />
                  </LineChart>
                </ResponsiveContainer>
              : <p style={{color:"#64748b"}}>Search a city first to see the forecast.</p>}
            <div className="forecast-cards">
              {forecast.map((f,i)=>(
                <div key={i} className="fc-card">
                  <div className="fc-date">{f.dt_txt.slice(5,10)}</div>
                  <div className="fc-temp">{Math.round(f.main.temp)}°</div>
                  <div className="fc-desc">{f.weather[0].main}</div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* FAMOUS PLACES */}
        {page === "places" && (
          <FamousPlacesPage onCitySelect={(c)=>{setCity(c);getWeather(c);}} />
        )}

        {/* TRIPS */}
        {page === "trips" && (
          <TripsPage weather={weather} token={token} />
        )}

        {/* HISTORY */}
        {page === "history" && (
          <div className="card">
            <h3 style={{marginBottom:"14px"}}>🕘 Search History</h3>
            {history.length === 0
              ? <p style={{color:"#64748b"}}>No history yet. Search some cities!</p>
              : <div className="history-grid">
                  {[...history].reverse().map((h,i)=>(
                    <button key={i} className="hist-btn" onClick={()=>{setCity(h);getWeather(h);}}>
                      📍 {h}
                    </button>
                  ))}
                </div>
            }
            {history.length > 0 &&
              <button className="btn-secondary" style={{marginTop:"12px"}} onClick={()=>{setHistory([]);localStorage.removeItem("history");}}>
                🗑 Clear History
              </button>
            }
          </div>
        )}

        {/* FAVORITES */}
        {page === "favorites" && (
          <div className="card">
            <h3 style={{marginBottom:"14px"}}>❤️ Favourite Cities</h3>
            {favCities.length === 0
              ? <p style={{color:"#64748b"}}>No favourites yet. Save cities from the Weather page.</p>
              : <div className="history-grid">
                  {favCities.map((f,i)=>(
                    <div key={i} className="fav-row">
                      <button className="hist-btn" onClick={()=>{setCity(f);getWeather(f);}}>❤️ {f}</button>
                      <button className="tc-delete" onClick={()=>removeFavCity(f)}>✕</button>
                    </div>
                  ))}
                </div>
            }
          </div>
        )}

        {/* CHAT */}
        {page === "chat" && (
          <div className="card">
            <h3 style={{marginBottom:"10px"}}>🤖 Travel AI Assistant</h3>
            <p style={{fontSize:"12px",color:"#64748b",marginBottom:"12px"}}>
              Ask about 105+ famous places, packing, budget, best time to visit, visa, flights...
            </p>
            <div className="chatbox">
              {chat.length === 0 && (
                <div className="chat-hint">
                  Try: "Tell me about Bali" · "Best time to visit Kyoto" · "Packing for cold weather"
                </div>
              )}
              {chat.map((c)=>(
                <div key={c.id} className="chat-row">
                  <div className="bubble user-bubble">{c.user}</div>
                  <div className={`bubble bot-bubble ${c.bot==="typing"?"typing":""}`}>
                    {c.bot === "typing" ? "● ● ●" : c.bot}
                  </div>
                </div>
              ))}
            </div>
            <div className="chat-input-row">
              <input value={msg} onChange={e=>setMsg(e.target.value)}
                onKeyDown={e=>e.key==="Enter"&&sendChat()}
                placeholder="Ask anything about travel..." className="chat-input" />
              <button className="btn-primary" onClick={sendChat}>Send</button>
            </div>
          </div>
        )}

        {/* LOGIN */}
        {page === "login" && !token && (
          <AuthPage onLogin={handleLogin} />
        )}

        {/* ACCOUNT */}
        {page === "account" && token && (
          <div className="card auth-card">
            <div style={{fontSize:"40px",textAlign:"center",marginBottom:"10px"}}>👤</div>
            <h3 style={{textAlign:"center"}}>Account</h3>
            <p style={{textAlign:"center",color:"#94a3b8"}}>{userEmail}</p>
            <button className="btn-secondary" style={{width:"100%",marginTop:"16px"}} onClick={handleLogout}>
              🚪 Logout
            </button>
          </div>
        )}

      </motion.div>
    </div>
  );
}

export default App;
