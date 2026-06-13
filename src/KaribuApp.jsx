import React, { useState, useEffect, useMemo } from "react";
import {
  Search, MapPin, Bell, Heart, ChevronRight, ChevronLeft, Star,
  Phone, MessageCircle, Navigation, Globe, Clock, Check,
  Compass, Bookmark, Briefcase, User, Sparkles, Filter,
  Scissors, UtensilsCrossed, Car, Coffee, Shirt, Pill,
  Dumbbell, Landmark, ShoppingBag, Wine, ShoppingCart, Stethoscope,
  Wifi, Banknote, Plane, Mountain, ArrowUpRight, Shield, TrendingUp,
} from "lucide-react";

// ---------- DATA ----------
const categories = [
  { key: "salons", label: "Salons & Nails", Icon: Scissors },
  { key: "restaurants", label: "Restaurants", Icon: UtensilsCrossed },
  { key: "rides", label: "Rides & Taxis", Icon: Car },
  { key: "cafes", label: "Coffee & Cafés", Icon: Coffee },
  { key: "laundry", label: "Laundry", Icon: Shirt },
  { key: "pharmacy", label: "Pharmacy", Icon: Pill },
  { key: "fitness", label: "Gym & Spa", Icon: Dumbbell },
  { key: "banking", label: "ATM & Banking", Icon: Landmark },
  { key: "grocery", label: "Groceries", Icon: ShoppingCart },
  { key: "nightlife", label: "Nightlife", Icon: Wine },
  { key: "shopping", label: "Shopping", Icon: ShoppingBag },
  { key: "health", label: "Clinics", Icon: Stethoscope },
];

const visitorEssentials = [
  { label: "SIM & Data", sub: "Safaricom, Airtel", Icon: Wifi },
  { label: "Forex", sub: "Best rates today", Icon: Banknote },
  { label: "Safaris", sub: "Day trips & multi-day", Icon: Mountain },
  { label: "Airport", sub: "JKIA transfers", Icon: Plane },
];

const recommended = [
  {
    id: "posh",
    name: "Posh Palace Salon",
    category: "Salons & Nails",
    hood: "Westlands",
    rating: 4.8,
    reviews: 412,
    price: "KSh 1,500–6,000",
    openNow: true,
    badge: "Karibu Recommended",
    tags: ["Gel nails", "Braids", "Pedicure"],
    distanceKm: 2.3,
    image: "posh",
    about:
      "A Westlands favourite for 12 years — known for meticulous gel work, warm hospitality, and a team of senior stylists who understand all hair textures. English, Swahili, and French spoken.",
    services: [
      { name: "Classic manicure", price: "KSh 1,500" },
      { name: "Gel manicure with art", price: "KSh 3,500" },
      { name: "Spa pedicure", price: "KSh 2,800" },
      { name: "Box braids (medium)", price: "KSh 6,000" },
      { name: "Blow-dry & style", price: "KSh 2,200" },
    ],
    hours: "Mon–Sat 8:30am – 8:00pm · Sun 10am – 6pm",
    phone: "+254 722 000 000",
    whatsapp: "+254 722 000 000",
    mpesa: "Till 5589007",
  },
  {
    id: "talisman",
    name: "The Talisman",
    category: "Restaurants",
    hood: "Karen",
    rating: 4.7,
    reviews: 1284,
    price: "KSh 2,500–5,000 pp",
    openNow: true,
    badge: "Karibu Recommended",
    tags: ["Pan-Asian", "Garden seating", "Date night"],
    distanceKm: 11.4,
    image: "talisman",
  },
  {
    id: "artcaffe",
    name: "Artcaffe Westgate",
    category: "Coffee & Cafés",
    hood: "Westlands",
    rating: 4.4,
    reviews: 2103,
    price: "KSh 500–1,800",
    openNow: true,
    badge: null,
    tags: ["All-day brunch", "Wi-Fi", "Pastries"],
    distanceKm: 2.1,
    image: "artcaffe",
  },
];

const salonsList = [
  {
    id: "posh",
    name: "Posh Palace Salon",
    hood: "Westlands",
    rating: 4.8,
    reviews: 412,
    price: "KSh 1,500–6,000",
    openNow: true,
    badge: "Karibu Recommended",
    distanceKm: 2.3,
    tagline: "Gel specialists · multilingual team",
  },
  {
    id: "ashleys",
    name: "Ashleys",
    hood: "Lavington",
    rating: 4.6,
    reviews: 891,
    price: "KSh 1,200–5,500",
    openNow: true,
    badge: "Karibu Recommended",
    distanceKm: 4.7,
    tagline: "Full-service · kids welcome",
  },
  {
    id: "labeaute",
    name: "La Beauté",
    hood: "Kilimani",
    rating: 4.5,
    reviews: 287,
    price: "KSh 2,000–7,000",
    openNow: true,
    badge: "Verified",
    distanceKm: 3.2,
    tagline: "Brazilian blowout · nail artistry",
  },
  {
    id: "sayuri",
    name: "Sayuri Nail Bar",
    hood: "Westlands",
    rating: 4.9,
    reviews: 163,
    price: "KSh 2,500–4,500",
    openNow: false,
    badge: "Verified",
    distanceKm: 1.8,
    tagline: "Nails only · appointment preferred",
  },
  {
    id: "zuri",
    name: "Zuri Beauty Lounge",
    hood: "Karen",
    rating: 4.3,
    reviews: 512,
    price: "KSh 1,000–4,000",
    openNow: true,
    badge: null,
    distanceKm: 9.8,
    tagline: "Walk-ins · affordable",
  },
  {
    id: "goldenscissors",
    name: "Golden Scissors",
    hood: "CBD",
    rating: 4.1,
    reviews: 734,
    price: "KSh 800–3,000",
    openNow: true,
    badge: null,
    distanceKm: 5.6,
    tagline: "Budget-friendly · central",
  },
];

const reviewsSample = [
  {
    name: "Sarah M.",
    country: "🇩🇪 Visiting from Berlin",
    rating: 5,
    date: "3 days ago",
    text:
      "Absolutely the best nail salon experience I've had in Nairobi. Booked via WhatsApp, they confirmed in 2 minutes. Agnes did my gel set — it's now 3 weeks old and no chips. They'll be my place every time I'm back.",
  },
  {
    name: "Jon A.",
    country: "🇺🇸 New to Nairobi",
    rating: 5,
    date: "1 week ago",
    text:
      "Came here on the recommendation of my AirBnB host. Secure parking, clean, and the staff walked me through every step since it was my first time getting a proper pedicure. Paid with M-Pesa, done in 45 minutes.",
  },
  {
    name: "Priya R.",
    country: "🇰🇪 Kileleshwa",
    rating: 4,
    date: "2 weeks ago",
    text:
      "Consistent quality over the 4 years I've been coming here. The newer stylist still learning but the senior team is world-class. A bit pricey but worth it for special occasions.",
  },
];

// ---------- IMAGE PLACEHOLDERS (SVG) ----------
const HeroImage = ({ variant = "posh" }) => {
  // Warm-toned SVG placeholders so the prototype looks polished offline
  const palettes = {
    posh: ["#E8B89E", "#B8472E", "#3A2418"],
    talisman: ["#C9A76B", "#6F4E1F", "#1F1A11"],
    artcaffe: ["#E4D5B8", "#A48253", "#2C2317"],
    default: ["#E8B89E", "#B8472E", "#2A3D2B"],
  };
  const p = palettes[variant] || palettes.default;
  return (
    <svg viewBox="0 0 400 240" className="w-full h-full" preserveAspectRatio="xMidYMid slice">
      <defs>
        <linearGradient id={`g-${variant}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={p[0]} />
          <stop offset="60%" stopColor={p[1]} />
          <stop offset="100%" stopColor={p[2]} />
        </linearGradient>
        <pattern id={`pat-${variant}`} x="0" y="0" width="24" height="24" patternUnits="userSpaceOnUse">
          <path d="M0 12 L12 0 L24 12 L12 24 Z" fill="none" stroke={p[0]} strokeOpacity="0.18" strokeWidth="0.8" />
        </pattern>
      </defs>
      <rect width="400" height="240" fill={`url(#g-${variant})`} />
      <rect width="400" height="240" fill={`url(#pat-${variant})`} />
      <circle cx="320" cy="60" r="80" fill={p[0]} fillOpacity="0.3" />
      <circle cx="80" cy="200" r="110" fill={p[2]} fillOpacity="0.25" />
    </svg>
  );
};

// ---------- HELPERS ----------
const StarRow = ({ rating, size = 14 }) => (
  <span className="inline-flex items-center gap-0.5">
    {[1, 2, 3, 4, 5].map((i) => (
      <Star
        key={i}
        size={size}
        className={i <= Math.round(rating) ? "fill-current" : ""}
        style={{ color: i <= Math.round(rating) ? "#D4A341" : "#D7CFC4" }}
      />
    ))}
  </span>
);

const Badge = ({ kind, children }) => {
  const styles = {
    recommended: { bg: "#FBF4E0", border: "#D4A341", color: "#7A5A10" },
    verified: { bg: "#EBEFE9", border: "#5C7A5E", color: "#2A3D2B" },
    open: { bg: "#EFF5EC", border: "#7A9A6F", color: "#2A3D2B" },
    closed: { bg: "#F3EEE9", border: "#B8A999", color: "#6B5B4A" },
  };
  const s = styles[kind] || styles.verified;
  return (
    <span
      className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium"
      style={{ backgroundColor: s.bg, border: `1px solid ${s.border}`, color: s.color }}
    >
      {kind === "recommended" && <Sparkles size={11} />}
      {kind === "verified" && <Check size={11} />}
      {children}
    </span>
  );
};

// ---------- STYLE BLOCK ----------
const GlobalStyles = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap');
    .font-serif-d { font-family: 'Instrument Serif', 'Georgia', serif; font-weight: 400; letter-spacing: -0.01em; }
    .font-sans-d { font-family: 'Plus Jakarta Sans', system-ui, sans-serif; }
    .bg-ivory { background-color: #F7F1E8; }
    .bg-ivory-2 { background-color: #F1E9DB; }
    .bg-clay { background-color: #B8472E; }
    .bg-clay-soft { background-color: #F3D9CF; }
    .bg-forest { background-color: #2A3D2B; }
    .bg-forest-soft { background-color: #EBEFE9; }
    .bg-ochre { background-color: #D4A341; }
    .bg-ochre-soft { background-color: #FBF4E0; }
    .bg-ink { background-color: #1C1613; }
    .text-clay { color: #B8472E; }
    .text-forest { color: #2A3D2B; }
    .text-ochre { color: #D4A341; }
    .text-ochre-d { color: #7A5A10; }
    .text-ink { color: #1C1613; }
    .text-stone-w { color: #8B8378; }
    .border-ink-10 { border-color: rgba(28,22,19,0.10); }
    .border-ink-20 { border-color: rgba(28,22,19,0.20); }
    .border-clay { border-color: #B8472E; }
    .border-ochre { border-color: #D4A341; }

    .phone-shadow { box-shadow: 0 40px 80px -20px rgba(40,25,15,0.35), 0 20px 40px -10px rgba(40,25,15,0.20); }

    .kitenge-bg {
      background-image:
        radial-gradient(circle at 25% 30%, rgba(184,71,46,0.06) 0%, transparent 40%),
        radial-gradient(circle at 75% 70%, rgba(42,61,43,0.05) 0%, transparent 40%);
    }

    .fade-in { animation: fadeIn 0.32s ease-out; }
    @keyframes fadeIn { from { opacity: 0; transform: translateY(6px); } to { opacity: 1; transform: translateY(0); } }

    .scroll-x { scrollbar-width: none; -ms-overflow-style: none; }
    .scroll-x::-webkit-scrollbar { display: none; }

    .hide-scroll::-webkit-scrollbar { display: none; }
    .hide-scroll { scrollbar-width: none; }

    .greeting-cycle { animation: greetingFade 9s ease-in-out infinite; }
    @keyframes greetingFade {
      0%, 22% { opacity: 1; }
      28%, 72% { opacity: 0.4; }
      78%, 100% { opacity: 1; }
    }

    .pulse-dot {
      animation: pulseDot 2s ease-in-out infinite;
    }
    @keyframes pulseDot {
      0%, 100% { opacity: 1; }
      50% { opacity: 0.4; }
    }
  `}</style>
);

// ---------- SCREEN: DISCOVER ----------
const DiscoverScreen = ({ go }) => {
  const placeholders = [
    "nails in Westlands",
    "airport transfer tonight",
    "best nyama choma",
    "pharmacy open now",
    "forex bureau near me",
  ];
  const [phIndex, setPhIndex] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setPhIndex((i) => (i + 1) % placeholders.length), 2400);
    return () => clearInterval(t);
  }, []);

  return (
    <div className="fade-in">
      {/* Top bar */}
      <div className="px-5 pt-4 pb-2 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-clay flex items-center justify-center">
            <span className="font-serif-d text-xl" style={{ color: "#F7F1E8", lineHeight: 1 }}>K</span>
          </div>
          <span className="font-serif-d text-xl text-ink">Karibu</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full border border-ink-10 bg-ivory-2">
            <MapPin size={12} className="text-clay" />
            <span className="text-xs font-medium text-ink">Nairobi</span>
          </div>
          <button className="w-8 h-8 rounded-full border border-ink-10 flex items-center justify-center">
            <Bell size={15} className="text-ink" />
          </button>
        </div>
      </div>

      {/* Greeting */}
      <div className="px-5 pt-4 pb-3">
        <div className="font-serif-d text-3xl text-ink leading-tight">
          <span className="greeting-cycle inline-block">Karibu,</span> traveller.
        </div>
        <div className="font-serif-d italic text-xl text-stone-w leading-tight mt-0.5">
          What do you need today?
        </div>
      </div>

      {/* Search */}
      <div className="px-5 pb-5">
        <button
          onClick={() => go("search")}
          className="w-full flex items-center gap-2.5 bg-white border border-ink-10 rounded-xl px-4 py-3.5 text-left"
        >
          <Search size={17} className="text-stone-w" />
          <span className="text-sm text-stone-w">
            Try "<span className="text-ink">{placeholders[phIndex]}</span>"
          </span>
        </button>
      </div>

      {/* Visitor essentials */}
      <div className="px-5 pb-6">
        <div className="flex items-baseline justify-between mb-3">
          <h3 className="font-serif-d text-lg text-ink">For visitors</h3>
          <span className="text-xs text-stone-w uppercase tracking-wider">Karibu picks</span>
        </div>
        <div className="grid grid-cols-4 gap-2">
          {visitorEssentials.map(({ label, sub, Icon }) => (
            <button
              key={label}
              className="flex flex-col items-center text-center px-1 py-3 rounded-xl bg-forest-soft border border-ink-10"
            >
              <div className="w-9 h-9 rounded-full bg-forest flex items-center justify-center mb-1.5">
                <Icon size={16} color="#F7F1E8" />
              </div>
              <span className="text-[11px] font-semibold text-ink leading-tight">{label}</span>
              <span className="text-[9px] text-stone-w leading-tight mt-0.5">{sub}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Category grid */}
      <div className="px-5 pb-6">
        <h3 className="font-serif-d text-lg text-ink mb-3">Browse services</h3>
        <div className="grid grid-cols-4 gap-2.5">
          {categories.map(({ key, label, Icon }) => (
            <button
              key={key}
              onClick={() => go("category", { key, label })}
              className="flex flex-col items-center text-center py-2.5 rounded-xl border border-ink-10 hover:bg-ivory-2 transition"
            >
              <Icon size={18} className="text-clay mb-1.5" />
              <span className="text-[10px] font-medium text-ink leading-tight px-1">{label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Karibu Recommended carousel */}
      <div className="pb-6">
        <div className="px-5 flex items-baseline justify-between mb-3">
          <div>
            <h3 className="font-serif-d text-lg text-ink">Karibu Recommended</h3>
            <p className="text-xs text-stone-w">Trusted by visitors · verified monthly</p>
          </div>
          <button className="text-xs text-clay font-semibold flex items-center gap-0.5">
            See all <ChevronRight size={13} />
          </button>
        </div>
        <div className="flex gap-3 overflow-x-auto scroll-x px-5 pb-1">
          {recommended.map((b) => (
            <button
              key={b.id}
              onClick={() => go("business", b)}
              className="flex-shrink-0 w-60 rounded-2xl overflow-hidden border border-ink-10 bg-white text-left"
            >
              <div className="h-32 relative">
                <HeroImage variant={b.image} />
                {b.badge && (
                  <div className="absolute top-2 left-2">
                    <Badge kind="recommended">Karibu Recommended</Badge>
                  </div>
                )}
              </div>
              <div className="p-3">
                <div className="flex items-start justify-between gap-2">
                  <h4 className="font-semibold text-sm text-ink leading-tight">{b.name}</h4>
                  <div className="flex items-center gap-0.5 flex-shrink-0">
                    <Star size={12} className="fill-current text-ochre" />
                    <span className="text-xs font-semibold text-ink">{b.rating}</span>
                  </div>
                </div>
                <div className="text-xs text-stone-w mt-0.5">
                  {b.category} · {b.hood}
                </div>
                <div className="text-xs text-ink mt-1 font-medium">{b.price}</div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Tourist favourites */}
      <div className="px-5 pb-6">
        <h3 className="font-serif-d text-lg text-ink mb-3">Visitors are loving</h3>
        <div className="space-y-2.5">
          {[
            { name: "Mama Oliech's", cat: "Seafood · Fish specialist", hood: "Parklands", rating: 4.7, reviews: 890 },
            { name: "Connect Coffee Roasters", cat: "Specialty coffee", hood: "Lavington", rating: 4.8, reviews: 412 },
            { name: "Nairobi National Park Safari", cat: "Day trip · Wildlife", hood: "Pickup city-wide", rating: 4.9, reviews: 1203 },
          ].map((b, i) => (
            <button
              key={i}
              className="w-full flex items-center gap-3 p-2.5 rounded-xl border border-ink-10 bg-white text-left"
            >
              <div className="w-12 h-12 rounded-lg overflow-hidden flex-shrink-0">
                <HeroImage variant={["posh", "talisman", "artcaffe"][i]} />
              </div>
              <div className="flex-1 min-w-0">
                <h4 className="font-semibold text-sm text-ink truncate">{b.name}</h4>
                <p className="text-xs text-stone-w truncate">{b.cat} · {b.hood}</p>
                <div className="flex items-center gap-1 mt-0.5">
                  <StarRow rating={b.rating} size={11} />
                  <span className="text-xs text-ink font-medium">{b.rating}</span>
                  <span className="text-xs text-stone-w">({b.reviews})</span>
                </div>
              </div>
              <ChevronRight size={16} className="text-stone-w flex-shrink-0" />
            </button>
          ))}
        </div>
      </div>

      {/* Own a business CTA */}
      <div className="px-5 pb-6">
        <button
          onClick={() => go("business_signup")}
          className="w-full rounded-2xl p-5 text-left relative overflow-hidden border border-ink-10"
          style={{ backgroundColor: "#2A3D2B" }}
        >
          <div
            className="absolute inset-0 opacity-15"
            style={{
              backgroundImage:
                "repeating-linear-gradient(45deg, #D4A341 0 1px, transparent 1px 14px)",
            }}
          />
          <div className="relative">
            <div className="text-ochre text-xs font-semibold uppercase tracking-wider mb-1">
              For businesses
            </div>
            <h4 className="font-serif-d text-2xl text-white leading-tight mb-1">
              Be found by thousands<br />of visitors weekly
            </h4>
            <p className="text-xs" style={{ color: "#D7CFC4" }}>
              List free · Upgrade for featured placement
            </p>
            <div className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-ochre">
              See pricing <ArrowUpRight size={14} />
            </div>
          </div>
        </button>
      </div>
    </div>
  );
};

// ---------- SCREEN: CATEGORY ----------
const CategoryScreen = ({ payload, go, back }) => {
  const hoods = ["All Nairobi", "Westlands", "Karen", "Kilimani", "Lavington", "CBD", "Parklands"];
  const [activeHood, setActiveHood] = useState("All Nairobi");
  const [activeSort, setActiveSort] = useState("Recommended");

  const filtered = useMemo(() => {
    let list = [...salonsList];
    if (activeHood !== "All Nairobi") list = list.filter((s) => s.hood === activeHood);
    if (activeSort === "Closest") list.sort((a, b) => a.distanceKm - b.distanceKm);
    if (activeSort === "Top rated") list.sort((a, b) => b.rating - a.rating);
    if (activeSort === "Open now") list = list.filter((s) => s.openNow);
    return list;
  }, [activeHood, activeSort]);

  return (
    <div className="fade-in pb-4">
      {/* Top bar */}
      <div className="sticky top-0 bg-ivory z-10 px-5 pt-4 pb-3 border-b border-ink-10">
        <div className="flex items-center justify-between mb-3">
          <button onClick={back} className="w-8 h-8 rounded-full border border-ink-10 flex items-center justify-center">
            <ChevronLeft size={17} className="text-ink" />
          </button>
          <h2 className="font-serif-d text-lg text-ink">{payload?.label || "Services"}</h2>
          <button className="w-8 h-8 rounded-full border border-ink-10 flex items-center justify-center">
            <Filter size={15} className="text-ink" />
          </button>
        </div>

        {/* Neighborhood chips */}
        <div className="flex gap-1.5 overflow-x-auto scroll-x">
          {hoods.map((h) => (
            <button
              key={h}
              onClick={() => setActiveHood(h)}
              className={`px-3 py-1.5 rounded-full text-xs font-medium whitespace-nowrap border transition ${
                activeHood === h
                  ? "bg-ink text-white border-ink"
                  : "border-ink-10 text-ink bg-white"
              }`}
            >
              {h}
            </button>
          ))}
        </div>
      </div>

      {/* Sort row */}
      <div className="px-5 pt-3 pb-2 flex items-center gap-1.5 overflow-x-auto scroll-x">
        <span className="text-xs text-stone-w pr-1">Sort:</span>
        {["Recommended", "Closest", "Top rated", "Open now"].map((s) => (
          <button
            key={s}
            onClick={() => setActiveSort(s)}
            className={`px-2.5 py-1 rounded-full text-xs font-medium whitespace-nowrap transition ${
              activeSort === s
                ? "bg-clay text-white"
                : "bg-ivory-2 text-ink"
            }`}
          >
            {s}
          </button>
        ))}
      </div>

      {/* List */}
      <div className="px-5 pt-2 space-y-3">
        {filtered.map((s) => (
          <button
            key={s.id}
            onClick={() => go("business", recommended.find((r) => r.id === s.id) || { ...recommended[0], ...s, image: "posh" })}
            className="w-full flex gap-3 p-2.5 rounded-2xl border border-ink-10 bg-white text-left"
          >
            <div className="w-20 h-20 rounded-xl overflow-hidden flex-shrink-0 relative">
              <HeroImage variant="posh" />
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-start justify-between gap-2">
                <h4 className="font-semibold text-sm text-ink leading-tight">{s.name}</h4>
                {s.openNow ? (
                  <span className="flex items-center gap-1 text-[10px] font-semibold text-forest flex-shrink-0">
                    <span className="w-1.5 h-1.5 rounded-full bg-forest pulse-dot" />
                    Open
                  </span>
                ) : (
                  <span className="text-[10px] font-semibold text-stone-w flex-shrink-0">Closed</span>
                )}
              </div>
              <p className="text-xs text-stone-w mt-0.5">{s.tagline}</p>
              <div className="flex items-center gap-1 mt-1">
                <StarRow rating={s.rating} size={11} />
                <span className="text-xs text-ink font-medium">{s.rating}</span>
                <span className="text-xs text-stone-w">({s.reviews})</span>
                <span className="text-xs text-stone-w">·</span>
                <span className="text-xs text-stone-w">{s.hood}</span>
                <span className="text-xs text-stone-w">·</span>
                <span className="text-xs text-stone-w">{s.distanceKm} km</span>
              </div>
              <div className="flex items-center gap-1.5 mt-1.5">
                {s.badge === "Karibu Recommended" && <Badge kind="recommended">Recommended</Badge>}
                {s.badge === "Verified" && <Badge kind="verified">Verified</Badge>}
                <span className="text-[11px] text-ink font-medium">{s.price}</span>
              </div>
            </div>
          </button>
        ))}
        {filtered.length === 0 && (
          <div className="text-center py-10 text-sm text-stone-w">
            No businesses match those filters.
          </div>
        )}
      </div>
    </div>
  );
};

// ---------- SCREEN: BUSINESS DETAIL ----------
const BusinessScreen = ({ payload, back }) => {
  const b = payload || recommended[0];
  const [saved, setSaved] = useState(false);

  // Fall back to full data if the payload was a lightweight list item
  const full = { ...recommended[0], ...b };

  return (
    <div className="fade-in pb-6">
      {/* Hero */}
      <div className="relative h-52">
        <HeroImage variant={full.image || "posh"} />
        <div className="absolute inset-0" style={{ background: "linear-gradient(180deg, rgba(0,0,0,0.30) 0%, transparent 35%, transparent 65%, rgba(0,0,0,0.45) 100%)" }} />
        <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
          <button
            onClick={back}
            className="w-9 h-9 rounded-full flex items-center justify-center backdrop-blur"
            style={{ backgroundColor: "rgba(247,241,232,0.85)" }}
          >
            <ChevronLeft size={18} className="text-ink" />
          </button>
          <button
            onClick={() => setSaved(!saved)}
            className="w-9 h-9 rounded-full flex items-center justify-center backdrop-blur"
            style={{ backgroundColor: "rgba(247,241,232,0.85)" }}
          >
            <Heart
              size={18}
              className={saved ? "fill-current text-clay" : "text-ink"}
            />
          </button>
        </div>
        {full.badge === "Karibu Recommended" && (
          <div className="absolute bottom-3 left-4">
            <Badge kind="recommended">Karibu Recommended</Badge>
          </div>
        )}
      </div>

      {/* Name block */}
      <div className="px-5 pt-4 pb-4 border-b border-ink-10">
        <h1 className="font-serif-d text-3xl text-ink leading-tight">{full.name}</h1>
        <p className="text-sm text-stone-w mt-0.5">{full.category} · {full.hood}</p>
        <div className="flex items-center gap-2 mt-2">
          <StarRow rating={full.rating} size={14} />
          <span className="text-sm font-semibold text-ink">{full.rating}</span>
          <span className="text-sm text-stone-w">({full.reviews} reviews)</span>
        </div>
        <div className="flex items-center gap-3 mt-2 text-xs">
          <span className="flex items-center gap-1 text-forest font-semibold">
            <span className="w-1.5 h-1.5 rounded-full bg-forest pulse-dot" />
            Open · Closes 8pm
          </span>
          <span className="text-stone-w">·</span>
          <span className="text-ink font-medium">{full.price}</span>
          <span className="text-stone-w">·</span>
          <span className="text-stone-w">2.3 km away</span>
        </div>
      </div>

      {/* Action row */}
      <div className="px-5 py-4 grid grid-cols-4 gap-2 border-b border-ink-10">
        {[
          { label: "Call", Icon: Phone, color: "#2A3D2B" },
          { label: "WhatsApp", Icon: MessageCircle, color: "#2A3D2B" },
          { label: "Directions", Icon: Navigation, color: "#B8472E" },
          { label: "Website", Icon: Globe, color: "#2A3D2B" },
        ].map(({ label, Icon, color }) => (
          <button
            key={label}
            className="flex flex-col items-center py-2 rounded-xl border border-ink-10"
          >
            <Icon size={17} color={color} />
            <span className="text-[11px] font-medium text-ink mt-1">{label}</span>
          </button>
        ))}
      </div>

      {/* About */}
      <div className="px-5 py-4 border-b border-ink-10">
        <h3 className="font-serif-d text-lg text-ink mb-1.5">About</h3>
        <p className="text-sm text-ink leading-relaxed">{full.about}</p>
        <div className="flex flex-wrap gap-1.5 mt-3">
          {full.tags?.map((t) => (
            <span
              key={t}
              className="px-2.5 py-0.5 rounded-full bg-ivory-2 text-xs text-ink border border-ink-10"
            >
              {t}
            </span>
          ))}
        </div>
      </div>

      {/* Services */}
      <div className="px-5 py-4 border-b border-ink-10">
        <h3 className="font-serif-d text-lg text-ink mb-2">Services & prices</h3>
        <div className="space-y-1.5">
          {full.services?.map((s, i) => (
            <div key={i} className="flex items-center justify-between py-1.5 border-b border-ink-10 last:border-0">
              <span className="text-sm text-ink">{s.name}</span>
              <span className="text-sm font-semibold text-ink">{s.price}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Hours + payment */}
      <div className="px-5 py-4 border-b border-ink-10 space-y-3">
        <div className="flex items-start gap-3">
          <Clock size={17} className="text-stone-w flex-shrink-0 mt-0.5" />
          <div>
            <div className="text-sm font-semibold text-ink">Hours</div>
            <div className="text-sm text-stone-w">{full.hours}</div>
          </div>
        </div>
        <div className="flex items-start gap-3">
          <Banknote size={17} className="text-stone-w flex-shrink-0 mt-0.5" />
          <div>
            <div className="text-sm font-semibold text-ink">Payment</div>
            <div className="text-sm text-stone-w">M-Pesa {full.mpesa} · Visa · Cash (KSh / USD)</div>
          </div>
        </div>
      </div>

      {/* Reviews */}
      <div className="px-5 py-4">
        <div className="flex items-baseline justify-between mb-3">
          <h3 className="font-serif-d text-lg text-ink">Reviews</h3>
          <button className="text-xs text-clay font-semibold">Write a review</button>
        </div>
        <div className="space-y-3">
          {reviewsSample.map((r, i) => (
            <div key={i} className="p-3 rounded-xl bg-ivory-2 border border-ink-10">
              <div className="flex items-center justify-between mb-1">
                <div>
                  <div className="text-sm font-semibold text-ink">{r.name}</div>
                  <div className="text-[11px] text-stone-w">{r.country}</div>
                </div>
                <div className="text-right">
                  <StarRow rating={r.rating} size={12} />
                  <div className="text-[11px] text-stone-w mt-0.5">{r.date}</div>
                </div>
              </div>
              <p className="text-xs text-ink leading-relaxed mt-1.5">{r.text}</p>
            </div>
          ))}
        </div>
        <button className="mt-3 w-full py-2.5 text-sm font-semibold text-clay border border-clay rounded-xl">
          See all 412 reviews
        </button>
      </div>
    </div>
  );
};

// ---------- SCREEN: BUSINESS SIGNUP / PRICING ----------
const BusinessSignupScreen = ({ back }) => {
  const tiers = [
    {
      name: "Free Listing",
      price: "KSh 0",
      cadence: "forever",
      color: "#E8E1D3",
      textColor: "#1C1613",
      features: [
        "Name, contact, hours, location",
        "Appear in search results",
        "Customer reviews enabled",
      ],
      cta: "List for free",
      highlight: false,
    },
    {
      name: "Verified",
      price: "KSh 2,500",
      cadence: "per month",
      color: "#EBEFE9",
      textColor: "#2A3D2B",
      features: [
        "Verified badge · builds trust",
        "Priority in search results",
        "Photo gallery (up to 15)",
        "Analytics dashboard",
        "WhatsApp & M-Pesa integration",
      ],
      cta: "Get Verified",
      highlight: false,
    },
    {
      name: "Karibu Recommended",
      price: "KSh 7,500",
      cadence: "per month",
      color: "#FBF4E0",
      textColor: "#7A5A10",
      features: [
        "Gold Recommended badge",
        "Featured on home carousel",
        "Top 3 placement in category",
        "Review response tools",
        "Monthly performance report",
        "Dedicated account manager",
      ],
      cta: "Become Recommended",
      highlight: true,
    },
  ];

  return (
    <div className="fade-in pb-6">
      {/* Hero */}
      <div className="relative bg-forest px-5 pt-5 pb-7 text-white overflow-hidden">
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              "repeating-linear-gradient(45deg, #D4A341 0 1px, transparent 1px 14px)",
          }}
        />
        <div className="relative">
          <div className="flex items-center justify-between mb-5">
            <button
              onClick={back}
              className="w-8 h-8 rounded-full flex items-center justify-center"
              style={{ backgroundColor: "rgba(247,241,232,0.15)" }}
            >
              <ChevronLeft size={17} color="#F7F1E8" />
            </button>
            <span className="text-xs font-semibold text-ochre uppercase tracking-wider">For Businesses</span>
            <span className="w-8" />
          </div>
          <h1 className="font-serif-d text-3xl leading-tight">
            Be the place visitors<br />
            <span className="italic">can't stop</span> recommending.
          </h1>
          <p className="text-sm mt-2" style={{ color: "#D7CFC4" }}>
            Get discovered by tourists, expats, and newcomers searching for trusted services in Kenya.
          </p>

          <div className="flex gap-4 mt-4">
            <div>
              <div className="font-serif-d text-2xl text-ochre">28k+</div>
              <div className="text-[10px] uppercase tracking-wider" style={{ color: "#D7CFC4" }}>Monthly visitors</div>
            </div>
            <div>
              <div className="font-serif-d text-2xl text-ochre">2.4k</div>
              <div className="text-[10px] uppercase tracking-wider" style={{ color: "#D7CFC4" }}>Listed businesses</div>
            </div>
            <div>
              <div className="font-serif-d text-2xl text-ochre">41%</div>
              <div className="text-[10px] uppercase tracking-wider" style={{ color: "#D7CFC4" }}>Bookings uplift*</div>
            </div>
          </div>
        </div>
      </div>

      {/* Tiers */}
      <div className="px-5 pt-5 pb-2">
        <h3 className="font-serif-d text-xl text-ink mb-3">Choose your plan</h3>
        <div className="space-y-3">
          {tiers.map((t) => (
            <div
              key={t.name}
              className={`rounded-2xl p-4 border ${t.highlight ? "border-ochre" : "border-ink-10"}`}
              style={{ backgroundColor: t.color }}
            >
              {t.highlight && (
                <div className="flex items-center justify-between mb-2">
                  <Badge kind="recommended">Most Popular</Badge>
                  <TrendingUp size={15} style={{ color: t.textColor }} />
                </div>
              )}
              <div className="flex items-baseline justify-between mb-1">
                <h4 className="font-serif-d text-xl" style={{ color: t.textColor }}>{t.name}</h4>
              </div>
              <div className="flex items-baseline gap-1 mb-3">
                <span className="font-serif-d text-3xl" style={{ color: t.textColor }}>{t.price}</span>
                <span className="text-xs" style={{ color: t.textColor, opacity: 0.7 }}>/ {t.cadence}</span>
              </div>
              <ul className="space-y-1.5 mb-4">
                {t.features.map((f) => (
                  <li key={f} className="flex items-start gap-2 text-xs" style={{ color: t.textColor }}>
                    <Check size={13} className="flex-shrink-0 mt-0.5" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
              <button
                className={`w-full py-2.5 rounded-xl text-sm font-semibold ${
                  t.highlight ? "bg-ochre text-ink" : "bg-ink text-white"
                }`}
              >
                {t.cta}
              </button>
            </div>
          ))}
        </div>
        <p className="text-[10px] text-stone-w mt-3 leading-relaxed">
          * Average reported uplift from Recommended businesses in the first 90 days. All prices inclusive of 16% VAT. M-Pesa and card billing. Cancel anytime.
        </p>
      </div>

      {/* Trust row */}
      <div className="mx-5 mt-5 p-4 rounded-2xl bg-ivory-2 border border-ink-10">
        <div className="flex items-start gap-3">
          <Shield size={18} className="text-forest flex-shrink-0 mt-0.5" />
          <div>
            <div className="font-semibold text-sm text-ink">Verified businesses only</div>
            <p className="text-xs text-stone-w mt-0.5">
              Every Verified and Recommended listing goes through a manual review by our Nairobi team. We check registration, location, and a sample of recent reviews before approval.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

// ---------- SCREEN: SEARCH (lightweight) ----------
const SearchScreen = ({ back, go }) => {
  const [q, setQ] = useState("");
  const suggestions = [
    "Nails in Westlands",
    "Airport transfer to JKIA",
    "Best Ethiopian food",
    "24-hour pharmacy Kilimani",
    "Gym day pass",
    "Kenyan SIM card",
  ];
  return (
    <div className="fade-in">
      <div className="px-5 pt-4 pb-3 flex items-center gap-2 border-b border-ink-10">
        <button onClick={back} className="w-8 h-8 flex items-center justify-center">
          <ChevronLeft size={18} className="text-ink" />
        </button>
        <div className="flex-1 flex items-center gap-2 bg-white border border-ink-10 rounded-xl px-3 py-2.5">
          <Search size={15} className="text-stone-w" />
          <input
            autoFocus
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="What are you looking for?"
            className="flex-1 bg-transparent text-sm text-ink outline-none font-sans-d"
          />
        </div>
      </div>
      <div className="px-5 pt-4">
        <h4 className="text-xs font-semibold text-stone-w uppercase tracking-wider mb-2">Popular searches</h4>
        <div className="space-y-1">
          {suggestions
            .filter((s) => s.toLowerCase().includes(q.toLowerCase()))
            .map((s) => (
              <button
                key={s}
                onClick={() => go("category", { key: "salons", label: "Nails & Salons" })}
                className="w-full flex items-center gap-3 py-2.5 px-2 rounded-lg hover:bg-ivory-2 text-left"
              >
                <Search size={14} className="text-stone-w" />
                <span className="text-sm text-ink">{s}</span>
              </button>
            ))}
        </div>
      </div>
    </div>
  );
};

// ---------- SCREEN: PLACEHOLDER ----------
const PlaceholderScreen = ({ title, message }) => (
  <div className="fade-in flex flex-col items-center justify-center h-full text-center px-8 py-20">
    <div className="w-14 h-14 rounded-full bg-ivory-2 flex items-center justify-center mb-4">
      <Bookmark size={22} className="text-clay" />
    </div>
    <h2 className="font-serif-d text-2xl text-ink mb-1">{title}</h2>
    <p className="text-sm text-stone-w max-w-xs">{message}</p>
  </div>
);

// ---------- BOTTOM NAV ----------
const BottomNav = ({ active, go }) => {
  const items = [
    { key: "discover", label: "Discover", Icon: Compass },
    { key: "search", label: "Search", Icon: Search },
    { key: "saved", label: "Saved", Icon: Bookmark },
    { key: "business_signup", label: "Business", Icon: Briefcase },
    { key: "profile", label: "Profile", Icon: User },
  ];
  return (
    <div className="border-t border-ink-10 bg-ivory grid grid-cols-5">
      {items.map(({ key, label, Icon }) => (
        <button
          key={key}
          onClick={() => go(key)}
          className="flex flex-col items-center py-2.5"
        >
          <Icon size={19} className={active === key ? "text-clay" : "text-stone-w"} />
          <span
            className={`text-[10px] mt-0.5 ${
              active === key ? "text-clay font-semibold" : "text-stone-w"
            }`}
          >
            {label}
          </span>
        </button>
      ))}
    </div>
  );
};

// ---------- APP ----------
export default function Karibu() {
  const [stack, setStack] = useState([{ screen: "discover", payload: null }]);
  const current = stack[stack.length - 1];

  const go = (screen, payload = null) => {
    setStack((s) => [...s, { screen, payload }]);
  };
  const back = () => {
    setStack((s) => (s.length > 1 ? s.slice(0, -1) : s));
  };
  const goTab = (key) => {
    setStack([{ screen: key, payload: null }]);
  };

  const renderScreen = () => {
    switch (current.screen) {
      case "discover":
        return <DiscoverScreen go={go} />;
      case "category":
        return <CategoryScreen payload={current.payload} go={go} back={back} />;
      case "business":
        return <BusinessScreen payload={current.payload} back={back} />;
      case "business_signup":
        return <BusinessSignupScreen back={back} />;
      case "search":
        return <SearchScreen back={back} go={go} />;
      case "saved":
        return (
          <PlaceholderScreen
            title="Your saved places"
            message="Tap the heart on any business to save it here for later. Great for building a short-list before a trip."
          />
        );
      case "profile":
        return (
          <PlaceholderScreen
            title="Your profile"
            message="Sign in to sync your saved places across devices and leave reviews."
          />
        );
      default:
        return <DiscoverScreen go={go} />;
    }
  };

  const activeTab = ["discover", "search", "saved", "business_signup", "profile"].includes(current.screen)
    ? current.screen
    : stack[0]?.screen || "discover";

  return (
    <>
      <GlobalStyles />
      <div className="min-h-screen font-sans-d text-ink kitenge-bg" style={{ backgroundColor: "#EEE5D3" }}>
        <div className="max-w-6xl mx-auto px-4 py-8 md:py-12 flex flex-col md:flex-row gap-8 items-start justify-center">
          {/* Left copy (desktop only) */}
          <div className="hidden md:block md:w-80 md:pt-10 md:sticky md:top-12">
            <div className="inline-flex items-center gap-2 mb-4">
              <div className="w-9 h-9 rounded-full bg-clay flex items-center justify-center">
                <span className="font-serif-d text-xl" style={{ color: "#F7F1E8", lineHeight: 1 }}>K</span>
              </div>
              <span className="font-serif-d text-2xl text-ink">Karibu</span>
            </div>
            <h1 className="font-serif-d text-5xl leading-none text-ink mb-3">
              A local guide,<br />
              <span className="italic text-clay">for newcomers.</span>
            </h1>
            <p className="text-sm text-ink leading-relaxed mb-4" style={{ maxWidth: "28ch" }}>
              Services discovery for tourists, expats, and anyone new to Kenya. Find the right salon, the right driver, the right nyama choma — without asking five strangers first.
            </p>
            <div className="space-y-2 text-sm text-ink">
              <div className="flex items-start gap-2">
                <Check size={15} className="text-clay mt-0.5 flex-shrink-0" />
                <span>12 service categories across Nairobi & Mombasa</span>
              </div>
              <div className="flex items-start gap-2">
                <Check size={15} className="text-clay mt-0.5 flex-shrink-0" />
                <span>M-Pesa, WhatsApp, and multilingual signals</span>
              </div>
              <div className="flex items-start gap-2">
                <Check size={15} className="text-clay mt-0.5 flex-shrink-0" />
                <span>Tiered subscription model for businesses</span>
              </div>
            </div>
            <div className="mt-5 pt-5 border-t border-ink-10 text-xs text-stone-w">
              Tap through the prototype → home, category listing, business detail, and the "For Business" pricing flow are all interactive.
            </div>
          </div>

          {/* Phone frame */}
          <div className="w-full max-w-sm mx-auto md:mx-0">
            <div
              className="relative rounded-[2.5rem] border-4 border-ink phone-shadow overflow-hidden"
              style={{ backgroundColor: "#F7F1E8", height: "820px" }}
            >
              {/* Status bar */}
              <div className="px-6 pt-2.5 pb-1 flex items-center justify-between text-[11px] font-semibold text-ink">
                <span>9:41</span>
                <div className="flex items-center gap-1">
                  <span>●●●</span>
                  <span>📶</span>
                  <span>🔋</span>
                </div>
              </div>

              {/* Notch */}
              <div className="absolute left-1/2 -translate-x-1/2 top-1.5 w-20 h-5 bg-ink rounded-b-2xl" />

              {/* Screen content (scrollable) */}
              <div className="overflow-y-auto hide-scroll" style={{ height: "calc(820px - 88px)" }}>
                {renderScreen()}
              </div>

              {/* Bottom nav */}
              <div className="absolute bottom-0 left-0 right-0">
                <BottomNav active={activeTab} go={goTab} />
              </div>
            </div>
            <div className="text-center mt-4 text-[11px] text-stone-w">
              Tap any category, recommended card, or the "For Business" tile. Use bottom nav to switch tabs.
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
