// Data untuk halaman-halaman baru (About, Yachts, Destinations, Blog, Gallery, FAQ, dst).
// Setiap gambar punya dua sumber: foto HD dari Unsplash (remote) dan aset template di public/img.
// Komponen <Picture /> mencoba remote dulu, lalu lokal, lalu gradient laut (tidak pernah ada gambar rusak).

const unsplashUrl = (photoId, width = 1400) => `https://unsplash.com/photos/${photoId}/download?w=${width}`;

// helper: buat objek gambar { remoteUrl, localName }
const picture = (unsplashPhotoId, localName, width) => ({
  remoteUrl: unsplashPhotoId ? unsplashUrl(unsplashPhotoId, width) : null,
  localName,
});

// ---------- Banner halaman (aset lokal beresolusi tinggi 1920px) ----------
export const pageBanners = {
  about: picture("86wR5GZJZdQ", "hero1"),
  services: picture("h2_OMqGcAHU", "hero2"),
  gallery: picture("kALqjIawiv0", "video"),
  faq: picture("FjZALH6Oy1c", "testi-two-bg"),
  yachts: picture("XZOO6QHub60", "hero1"),
  destinations: picture("2rpNZqFxEYs", "hero2"),
  destinationDetails: picture("XZOO6QHub60", "hero1"),
  blog: picture("XZOO6QHub60", "hero1"),
  contact: picture("KiS25n89ph4", "testi-two-bg"),
  notFound: picture("vGtbF7XrfBw", "hero1"),
};

// ---------- Yachts (6 kartu, mengikuti halaman Our Yachts di template) ----------
const templateListingSpecs = { location: "Central Croatia", guests: 12, beds: 6, cabins: 2, bathrooms: 1, pricePerWeek: 7500 };

export const yachts = [
  {
    ...templateListingSpecs,
    slug: "manhattan-sky-tour",
    name: "Manhattan Sky Tour",
    lengthInMeters: 32,
    topSpeedInKnots: 24,
    crewCount: 5,
    builtYear: 2021,
    picture: picture("86wR5GZJZdQ", "fleet1"),
    gallery: [picture("h2_OMqGcAHU", "fleet2"), picture("XZOO6QHub60", "fleet3")],
  },
  {
    ...templateListingSpecs,
    slug: "rock-mexico",
    name: "Rock, Mexico",
    lengthInMeters: 28,
    topSpeedInKnots: 42,
    crewCount: 4,
    builtYear: 2023,
    picture: picture("h2_OMqGcAHU", "fleet2"),
    gallery: [picture("86wR5GZJZdQ", "fleet1"), picture("vGtbF7XrfBw", "fleet3")],
  },
  {
    ...templateListingSpecs,
    slug: "seine-river-evenigo",
    name: "Seine River Evenigo",
    lengthInMeters: 24,
    topSpeedInKnots: 16,
    crewCount: 4,
    builtYear: 2019,
    picture: picture("kALqjIawiv0", "fleet3"),
    gallery: [picture("KiS25n89ph4", "fleet1"), picture("PGUijxeAx0k", "fleet2")],
  },
  {
    ...templateListingSpecs,
    slug: "manhattan-sky-tourr",
    name: "Manhattan Sky Tourr",
    lengthInMeters: 30,
    topSpeedInKnots: 30,
    crewCount: 5,
    builtYear: 2022,
    picture: picture("XZOO6QHub60", "fleet1"),
    gallery: [picture("7_pV3CQlIkk", "fleet2"), picture("jdSfkLcXleU", "fleet3")],
  },
  {
    ...templateListingSpecs,
    slug: "tour-in-new-yorko",
    name: "Tour in New Yorko",
    lengthInMeters: 18,
    topSpeedInKnots: 12,
    crewCount: 2,
    builtYear: 2018,
    picture: picture("FjZALH6Oy1c", "fleet2"),
    gallery: [picture("KiS25n89ph4", "fleet1"), picture("7_pV3CQlIkk", "fleet3")],
  },
  {
    ...templateListingSpecs,
    slug: "rome-italy",
    name: "Rome, Italy",
    lengthInMeters: 15,
    topSpeedInKnots: 14,
    crewCount: 2,
    builtYear: 2020,
    picture: picture("PGUijxeAx0k", "fleet3"),
    gallery: [picture("jdSfkLcXleU", "fleet1"), picture("FjZALH6Oy1c", "fleet2")],
  },
];

export const yachtAmenities = [
  { label: "Air conditioning", icon: "fa-snowflake" },
  { label: "Free Wifi", icon: "fa-wifi" },
  { label: "TV And Music", icon: "fa-tv" },
  { label: "Sun deck", icon: "fa-sun" },
  { label: "Water toys", icon: "fa-person-swimming" },
  { label: "Private chef", icon: "fa-utensils" },
];

// ---------- Destinations ----------
export const destinationRegions = ["All", "Europe", "Asia", "Middle East"];

export const destinations = [
  {
    slug: "switzerland",
    name: "Switzerland",
    region: "Europe",
    tagline: "Alpine lakes with mirror-calm water",
    bestSeason: "June - September",
    tripDuration: "5 - 7 days",
    startingPrice: 320,
    picture: picture("YHcBeTwLLow", "dest1"),
    highlights: ["Lake Geneva sunset cruise", "Lucerne old town stopover", "Private lakeside dinners"],
  },
  {
    slug: "united-kingdom",
    name: "United Kingdom",
    region: "Europe",
    tagline: "Coastal castles and the Solent",
    bestSeason: "May - September",
    tripDuration: "4 - 6 days",
    startingPrice: 280,
    picture: picture("7_pV3CQlIkk", "dest2"),
    highlights: ["Isle of Wight regatta week", "Cornish coast anchorages", "Harbour pubs and fresh seafood"],
  },
  {
    slug: "bangladesh",
    name: "Bangladesh",
    region: "Asia",
    tagline: "River deltas and mangrove forests",
    bestSeason: "November - February",
    tripDuration: "3 - 5 days",
    startingPrice: 150,
    picture: picture("jdSfkLcXleU", "dest3"),
    highlights: ["Sundarbans mangrove cruise", "Cox's Bazar beach stops", "Local river-market visits"],
  },
  {
    slug: "thailand",
    name: "Thailand",
    region: "Asia",
    tagline: "Limestone cliffs and turquoise bays",
    bestSeason: "November - April",
    tripDuration: "5 - 10 days",
    startingPrice: 220,
    picture: picture("2rpNZqFxEYs", "dest4"),
    highlights: ["Phi Phi island hopping", "Phang Nga Bay kayaking", "Snorkelling over coral reefs"],
  },
  {
    slug: "singapore",
    name: "Singapore",
    region: "Asia",
    tagline: "Skyline cruising from the marina",
    bestSeason: "February - April",
    tripDuration: "2 - 4 days",
    startingPrice: 350,
    picture: picture("h2_OMqGcAHU", "dest5"),
    highlights: ["Marina Bay night skyline", "Southern Islands day trip", "Rooftop-style yacht parties"],
  },
  {
    slug: "dubai-desert",
    name: "Dubai Desert",
    region: "Middle East",
    tagline: "Gulf waters beside golden dunes",
    bestSeason: "October - April",
    tripDuration: "3 - 5 days",
    startingPrice: 400,
    picture: picture("86wR5GZJZdQ", "dest6"),
    highlights: ["Palm Jumeirah sunset", "Dubai Marina dinner cruise", "Desert safari add-on"],
  },
  {
    slug: "middle-east",
    name: "Middle East",
    region: "Middle East",
    tagline: "Ancient ports, modern luxury",
    bestSeason: "October - March",
    tripDuration: "7 - 10 days",
    startingPrice: 380,
    picture: picture("XZOO6QHub60", "dest7"),
    highlights: ["Red Sea diving stops", "Historic harbour towns", "Guided cultural shore tours"],
  },
];

// ---------- Blog ----------
export const blogCategories = ["All", "Boat Trip", "Yacht News", "Travel Guide"];

const sharedPostParagraphs = [
  "Vestibulum eu quam nec neque pellentesque efficitur id eget nisl. Proin porta est convallis lacus blandit pretium sed non enim. Maecenas lacinia non orci at aliquam, and the harbour lights began to flicker as the evening settled in.",
  "Chartering a yacht is less about the boat and more about the rhythm of the days: a slow breakfast on deck, a swim before lunch, and an anchorage chosen for the sunset rather than the schedule.",
  "Our captains plan every route around the weather, the guests, and the places worth lingering in. If you have a favourite bay or a first-time sailor on board, tell the crew and the itinerary will adapt.",
];

const blogDetailPhotoNames = {
  "bahamas-announce-new-yacht-charter-tax": ["86wR5GZJZdQ", "blog1"],
  "superyacht-set-to-join-the-charter-fleet": ["XZOO6QHub60", "blog2"],
  "explorer-yacht-unveils-exciting-itinerary": ["2rpNZqFxEYs", "blog3"],
  "enjoy-the-view-of-the-shore-from-a-yacht": ["KiS25n89ph4", "blog4"],
  "deserts-in-canada-arizonas-arid-artistic-desert-oasis": ["jdSfkLcXleU", "blog5"],
  "jungles-in-australia-vermonts-rugged-retro-ski-mountain": ["PGUijxeAx0k", "blog6"],
};

export const blogPosts = [
  { slug: "bahamas-announce-new-yacht-charter-tax", title: "Bahamas announce new yacht charter tax", category: "Yacht News", publishedOn: "Nov 12, 2026", author: "James Estrada", readingMinutes: 4, excerpt: "A look at what the new charter levy means for guests booking a week in the islands.", picture: picture(null, "blog1") },
  { slug: "superyacht-set-to-join-the-charter-fleet", title: "Superyacht set to join the charter fleet", category: "Yacht News", publishedOn: "Nov 03, 2026", author: "Albert Keys", readingMinutes: 5, excerpt: "A 45 metre newcomer adds six cabins and a spa deck to our fleet next season.", picture: picture(null, "blog2") },
  { slug: "explorer-yacht-unveils-exciting-itinerary", title: "Explorer yacht unveils exciting itinerary", category: "Boat Trip", publishedOn: "Oct 21, 2026", author: "Anthony Allen", readingMinutes: 6, excerpt: "Ten days between limestone islands, with time set aside for snorkelling and street food.", picture: picture(null, "blog3") },
  { slug: "enjoy-the-view-of-the-shore-from-a-yacht", title: "Enjoy the view of the shore from a yacht", category: "Boat Trip", publishedOn: "Oct 09, 2026", author: "Micah Click", readingMinutes: 3, excerpt: "Why the best photographs of a coastline are taken a few hundred metres offshore.", picture: picture(null, "blog4") },
  { slug: "deserts-in-canada-arizonas-arid-artistic-desert-oasis", title: "Deserts in Canada: Arizona's arid, artistic desert oasis", category: "Travel Guide", publishedOn: "Sep 28, 2026", author: "James Estrada", readingMinutes: 7, excerpt: "Pairing a lakeside charter with a few days inland for a trip with two landscapes.", picture: picture(null, "blog5") },
  { slug: "jungles-in-australia-vermonts-rugged-retro-ski-mountain", title: "Jungles in Australia: Vermont's rugged, retro ski mountain", category: "Travel Guide", publishedOn: "Sep 15, 2026", author: "Albert Keys", readingMinutes: 5, excerpt: "Planning a river-and-rainforest week without losing the comforts of life on board.", picture: picture(null, "blog6") },
]
  // Kartu memakai foto asli template (blog1..blog6); halaman detail memakai foto HD yang lebih besar
  .map((post) => ({
    ...post,
    paragraphs: sharedPostParagraphs,
    detailPicture: picture(...blogDetailPhotoNames[post.slug]),
  }));

// ---------- Gallery ----------
export const galleryCategories = ["All", "Yachts", "Destinations", "Events"];

export const galleryItems = [
  { id: "g-01", title: "Morning at the marina", category: "Yachts", picture: picture("86wR5GZJZdQ", "fleet1") },
  { id: "g-02", title: "Sunset on the Riviera", category: "Yachts", picture: picture("h2_OMqGcAHU", "fleet2") },
  { id: "g-03", title: "Island hopping", category: "Destinations", picture: picture("2rpNZqFxEYs", "dest4") },
  { id: "g-04", title: "Aerial coastline", category: "Destinations", picture: picture("XZOO6QHub60", "g1") },
  { id: "g-05", title: "Regatta day", category: "Events", picture: picture("7_pV3CQlIkk", "g2") },
  { id: "g-06", title: "Sailing the Adriatic", category: "Yachts", picture: picture("PGUijxeAx0k", "fleet3") },
  { id: "g-07", title: "Phi Phi lagoon", category: "Destinations", picture: picture("GiCf1VWZ3f8", "g3") },
  { id: "g-08", title: "Captain's welcome dinner", category: "Events", picture: picture(null, "ex1") },
  { id: "g-09", title: "Greek fleet in formation", category: "Events", picture: picture("kALqjIawiv0", "g4") },
  { id: "g-10", title: "Croatian anchorage", category: "Destinations", picture: picture("KiS25n89ph4", "ex2") },
  { id: "g-11", title: "Lone sailboat", category: "Yachts", picture: picture("FjZALH6Oy1c", "ex3") },
  { id: "g-12", title: "Open water", category: "Yachts", picture: picture("jdSfkLcXleU", "ex4") },
];

// ---------- Services ----------
export const serviceOffers = [
  { title: "Yacht Charter", icon: "fa-anchor", text: "Skippered or bareboat charters on motor yachts, sailing yachts and catamarans, from a half day to a full month." },
  { title: "Crew & Captain", icon: "fa-user-tie", text: "Licensed captains, chefs and deckhands who know every anchorage on the route and plan around your pace." },
  { title: "Event Planning", icon: "fa-people-group", text: "Weddings, corporate days and birthday cruises with catering, music and decoration handled on board." },
  { title: "Yacht Management", icon: "fa-shuffle", text: "Owners can list their vessel with us. We take care of maintenance, crew, insurance and bookings." },
  { title: "Route Planning", icon: "fa-compass", text: "Custom itineraries across more than 120 destinations, with weather and berth planning included." },
  { title: "24/7 Support", icon: "fa-headset", text: "A shore team available around the clock, from the first enquiry to the moment you step back on the dock." },
];

export const processSteps = [
  { title: "Tell us your plan", text: "Pick dates, group size and the kind of trip you want." },
  { title: "Choose your yacht", text: "We shortlist boats that fit your route and budget." },
  { title: "Confirm and pay", text: "Reserve with a deposit and receive a full trip brief." },
  { title: "Set sail", text: "Meet your crew at the marina and leave the rest to us." },
];

// ---------- FAQ ----------
export const faqCategories = ["All", "Booking", "On Board", "Payments"];

export const faqEntries = [
  { id: "faq-01", category: "Booking", question: "How far in advance should I book a yacht?", answer: "For peak season (June to September and December to January) we recommend booking three to six months ahead. Off-peak trips can often be arranged within two weeks." },
  { id: "faq-02", category: "Booking", question: "Can I change the date after I have booked?", answer: "Yes. Dates can be moved free of charge up to 30 days before departure, subject to the yacht's availability on the new dates." },
  { id: "faq-03", category: "Booking", question: "Do I need a licence to charter?", answer: "Not with a skippered charter, which includes a licensed captain. Bareboat charters require a recognised competence certificate and sailing resume." },
  { id: "faq-04", category: "On Board", question: "Is food included in the price?", answer: "Fuel, crew and basic provisioning are included. A private chef, special menus and premium drinks can be added to any trip." },
  { id: "faq-05", category: "On Board", question: "Can I bring children or pets?", answer: "Children of all ages are welcome and every yacht carries child-sized life jackets. Pets are allowed on selected vessels; please ask when booking." },
  { id: "faq-06", category: "On Board", question: "What happens if the weather turns bad?", answer: "Your captain monitors forecasts daily and may change the route or stay in a sheltered bay. If a trip is cancelled for safety, you can reschedule or receive a refund." },
  { id: "faq-07", category: "Payments", question: "What payment methods do you accept?", answer: "We accept major credit cards, bank transfer and secure online payment. A 30% deposit confirms your booking, with the balance due 14 days before departure." },
  { id: "faq-08", category: "Payments", question: "Is a security deposit required?", answer: "Bareboat charters require a refundable security deposit. Skippered charters usually do not, unless extra equipment is rented." },
];

// ---------- About ----------
export const aboutMilestones = [
  { year: "2012", title: "First yacht, first guests", text: "TripZap began with one sailing yacht and a captain who loved showing people his home coast." },
  { year: "2016", title: "Expanded to Asia", text: "Routes in Thailand and Singapore opened, and the fleet grew to twelve vessels." },
  { year: "2020", title: "Management service", text: "Owners started listing their yachts with us for maintenance, crewing and booking." },
  { year: "2025", title: "120+ destinations", text: "Today more than 900 yachts can be booked through our platform worldwide." },
];

export const aboutValues = [
  "Licensed, experienced captains on every trip",
  "Transparent prices with no hidden port fees",
  "Boats inspected before every departure",
  "Flexible dates and a 24/7 support team",
];

// ---------- Contact ----------
export const contactChannels = [
  { icon: "fa-location-dot", label: "Location", value: "2976 Sunrise Avenue, Las Vegas" },
  { icon: "fa-envelope", label: "Email", value: "example@mail.com" },
  { icon: "fa-phone", label: "Phone", value: "+8 91230 456 789" },
  { icon: "fa-clock", label: "Opening hours", value: "Mon - Sat, 08:00 - 18:00" },
];

export const contactSubjects = ["General question", "Yacht booking", "Event planning", "List my yacht"];
