// Text and screens for each project's case study. The keys match the project names in content.ts.
// Only describes what the designs show: add your own research, problems faced and results here.

export type Screen = { image: string; title: string; text: string };
export type CaseStudy = {
  overview: string;
  goal: string;
  flow: string[];
  colors: string[];
  /** Single screens. The full board of screens is always shown after them. */
  screens?: Screen[];
  /** Figma embed link. The file must be shared as "Anyone with the link can view". */
  prototype?: string;
  /** Text of the case study board. DRAFT: check it against your own work. */
  story?: {
    tagline: string;
    intro: string;
    pains: string[];
    leads: string[];
    solution: string;
    features: { title: string; points: string[] }[];
    /** For example "3 Weeks". Hidden until you add it. */
    duration?: string;
  };
  /** Only the prototype projects have this. DRAFT text: check it against your own work. */
  detail?: {
    breakdown: string[][];
    users: string[];
    product: string[];
    takeaways: string[];
    /** Takeaways from your real meetings. Add them here. */
    meeting: string[];
  };
  /** DRAFT: written from the screens. Replace with the problems you really faced. */
  problems: { problem: string; fix: string }[];
  /** Phone screens sit side by side; website screens are wide. */
  phone?: boolean;
};

export const caseStudies: Record<string, CaseStudy> = {
  Crave: {
    story: {
      tagline: "Order less slowly, eat sooner",
      intro: "Hungry people often have to work through cluttered screens before they can order:",
      pains: ["Too many choices are shown at once.", "Every restaurant or cuisine page looks different.", "After ordering, it is unclear where the food is."],
      leads: ["Slow decisions", "Confusing journeys", "Repeated checking of the order"],
      solution: "Crave brings browsing, ordering and tracking into one simple, clear app.",
      features: [{"title": "Discovery", "points": ["Search and cuisines on the home screen", "Trending places and featured restaurants"]}, {"title": "Menu", "points": ["Filter chips to narrow the list", "Price and add button on every dish"]}, {"title": "Basket", "points": ["Dishes collected in one place", "A clear step from menu to order"]}, {"title": "Live Tracking", "points": ["Arrival time and order status", "Map and rider details together"]}],
    },
    detail: {
      breakdown: [["Product", "Food delivery mobile app."], ["Platform", "Phone."], ["My work", "UI, UX, user flows, wireframes and prototype."], ["Main task", "Find food, order it and track the delivery."]],
      users: ["Hungry people who want to order quickly.", "People who browse by cuisine before choosing.", "People who want to know when the food will arrive."],
      product: ["Cuisine pages share one layout.", "Prices and add buttons sit on each dish.", "Live tracking shows time, status, map and rider."],
      takeaways: ["Fewer choices per screen makes deciding easier.", "A repeated layout is quicker to learn.", "Delivery status should be visible without searching."],
      meeting: [],
    },
    problems: [
      { problem: "Too many choices on one home screen made it feel crowded.", fix: "Grouped it into search, cuisines, trending places and featured restaurants." },
      { problem: "Each cuisine page could have ended up looking different.", fix: "Used one shared layout, so people learn it once." },
    ],
    prototype: "https://embed.figma.com/proto/DnWJpHCVlvOiZ7yR1isA31/Wine-Website?node-id=471-16061&starting-point-node-id=471%3A8198&page-id=24%3A326&scaling=scale-down-width&content-scaling=fixed&hide-ui=1&footer=false&embed-host=portfolio",
    overview: "Crave is a food delivery app. People browse by cuisine, open a restaurant, add dishes to the basket and follow the rider on a live map.",
    goal: "Make ordering food feel quick and clear, from the first screen to the delivery at the door.",
    flow: ["Welcome", "Sign up / Sign in", "Home", "Cuisine", "Restaurant", "Basket", "Live tracking"],
    colors: ["#ff6b35", "#a83200", "#f3f6fd", "#14151c"],
    phone: true,
    screens: [
      { image: "/case/crave/home.jpg", title: "Home", text: "Search, cuisines, trending places and featured restaurants on one screen." },
      { image: "/case/crave/menu.jpg", title: "Category menu", text: "Filter chips narrow the list, and each dish has its price and an add button." },
      { image: "/case/crave/cuisine.jpg", title: "Cuisine page", text: "Every cuisine follows the same layout, so people learn it once." },
      { image: "/case/crave/tracking.jpg", title: "Live tracking", text: "Arrival time, order status, map and rider details together." },
    ],
  },
  "City Cabs": {
    prototype: "https://embed.figma.com/proto/DnWJpHCVlvOiZ7yR1isA31/Wine-Website?node-id=471-13615&starting-point-node-id=471%3A8198&page-id=24%3A326&scaling=scale-down-width&content-scaling=fixed&hide-ui=1&footer=false&embed-host=portfolio",
    story: {
      tagline: "Fewer taps, faster rides",
      intro: "Riders in a hurry want a cab or bike without extra steps:",
      pains: ["Long sign up forms delay the first booking.", "The destination is hard to enter quickly.", "Fare and arrival time are not easy to compare."],
      leads: ["Drop-off during sign up", "Slow booking", "Unsure ride choices"],
      solution: "City Cabs gets a rider from sign up to booking in a few taps.",
      features: [{"title": "Quick Sign Up", "points": ["Phone number only", "Large keypad and verification"]}, {"title": "Home", "points": ["Destination search first", "Other services below"]}, {"title": "Ride Choice", "points": ["Bike or cab options", "Fare and arrival time for each"]}, {"title": "Booking", "points": ["Route shown on the map", "One clear Book Ride action"]}],
    },
    detail: {
      breakdown: [["Product", "Short ride booking app."], ["Platform", "Phone."], ["My work", "UI design and prototype."], ["Main task", "Sign up and book a bike or cab."]],
      users: ["Daily commuters who need a ride fast.", "First time users signing up with a phone number.", "Riders comparing bike and cab fares."],
      product: ["Sign up asks only for a phone number.", "Destination search comes first on the home screen.", "Ride options show fare and arrival time."],
      takeaways: ["Every extra field delays a booking.", "The destination is the first thing a rider wants to enter.", "Fare and time need to be side by side."],
      meeting: [],
    },
    problems: [
      { problem: "A long sign up slows down a rider who wants to book quickly.", fix: "Asked only for the phone number, with a large keypad." },
      { problem: "Comparing bike and cab options needs several details at once.", fix: "Showed route, fare and arrival time together on one screen." },
    ],
    overview: "City Cabs is a short ride booking app UI, partly modelled on Rapido.",
    goal: "Let a rider sign up with a phone number and book a bike or cab in a few taps.",
    flow: ["Welcome", "Phone number", "Verification", "Where to go", "Choose ride", "Book ride"],
    colors: ["#ff4141", "#1d0303", "#58ff3f", "#ffffff"],
    phone: true,
    screens: [
      { image: "/case/city-cabs/welcome.jpg", title: "Welcome", text: "One clear action: Sign Up." },
      { image: "/case/city-cabs/phone.jpg", title: "Phone sign up", text: "Only the phone number is asked for, with a large keypad." },
      { image: "/case/city-cabs/home.jpg", title: "Home", text: "Destination search first, then other services." },
      { image: "/case/city-cabs/ride.jpg", title: "Choose a ride", text: "Route on the map with fare and arrival time for each option." },
    ],
  },
  Vintale: {
    prototype: "https://embed.figma.com/proto/DnWJpHCVlvOiZ7yR1isA31/Wine-Website?node-id=471-7575&starting-point-node-id=471%3A8198&page-id=24%3A326&scaling=scale-down-width&content-scaling=fixed&hide-ui=1&footer=false&embed-host=portfolio",
    story: {
      tagline: "A bold shelf for every bottle",
      intro: "Wine shoppers online often meet pages that are hard to scan:",
      pains: ["Bottles get lost in cluttered layouts.", "Prices and names are scattered.", "The brand feels like any other store."],
      leads: ["Weak first impression", "Hard comparison", "Less trust before buying"],
      solution: "Vintale presents the wines in an editorial layout that leads visitors to Shop Now.",
      features: [{"title": "Hero Offer", "points": ["Large headline and bottle", "A clear Shop Now button"]}, {"title": "Collection", "points": ["Bottles lined up together", "Name and price under each"]}, {"title": "Brand Story", "points": ["The story behind the wine", "Bold editorial visuals"]}, {"title": "Service Highlights", "points": ["Delivery and easy returns", "Secure payment"]}],
    },
    detail: {
      breakdown: [["Product", "Wine brand website."], ["Platform", "Website."], ["My work", "Web, UI and visual design, and prototype."], ["Main task", "Show the wines and lead to Shop Now."]],
      users: ["Visitors discovering the brand.", "Buyers comparing bottles and prices.", "People looking for a bottle as a gift."],
      product: ["A large hero carries the offer.", "Bottles are listed with name and price.", "Delivery, returns and secure payment are highlighted."],
      takeaways: ["One strong image draws attention better than many.", "Name and price under each bottle helps comparison.", "Trust points help before a purchase."],
      meeting: [],
    },
    problems: [
      { problem: "The wine bottles had to stand out without clutter.", fix: "Used a large headline, one hero bottle and a clear Shop Now button." },
      { problem: "Comparing bottles is hard when details are scattered.", fix: "Lined them up with name and price under each." },
    ],
    overview: "A website design for Vintale, a wine brand.",
    goal: "Present the wines in a bold, editorial way and lead visitors towards Shop Now.",
    flow: ["Hero offer", "Bottle collection", "Brand story", "Service highlights"],
    colors: ["#c9244c", "#ece5e0", "#d8d447", "#111111"],
    screens: [
      { image: "/case/vintale/hero.jpg", title: "Hero", text: "A large headline, the bottle, the offer and the Shop Now button." },
      { image: "/case/vintale/collection.jpg", title: "Collection", text: "Bottles lined up with price and name for easy comparison." },
    ],
  },
  "Brainwave.io": {
    problems: [
      { problem: "A large furniture range is hard to browse.", fix: "Added browsing by room." },
      { problem: "Shoppers need to trust a product before adding it to the cart.", fix: "Showed price, rating and customer reviews." },
    ],
    overview: "A website design for a furniture and interior store.",
    goal: "Help visitors browse by room and move from a product to the cart easily.",
    flow: ["Hero", "Browse by room", "Products", "Add to cart", "Customer reviews"],
    colors: ["#4a3aef", "#161c2d", "#68d585", "#f4f7fa"],
  },
  Planto: {
    problems: [
      { problem: "Text and plants could get lost on a dark background.", fix: "Used a calm dark green with white text and a bright green accent." },
      { problem: "Popular plants were easy to miss.", fix: "Gave trending and top selling plants their own sections." },
    ],
    overview: "A UI design for an online plant store in a calm dark theme.",
    goal: "Let the plants stand out and make the popular ones easy to find.",
    flow: ["Home", "Trending plants", "Top selling", "Customer reviews", "Newsletter"],
    colors: ["#1b2316", "#3d8b37", "#ffffff"],
  },
  LankaStay: {
    problems: [
      { problem: "Booking needs a lot of information from the guest.", fix: "Split it into steps: details, booking information, payment and confirmation." },
      { problem: "Guests, owners and admins need different things.", fix: "Designed separate screens and dashboards for them." },
    ],
    overview: "A website design for booking stays in Sri Lanka, with screens for guests, hotel owners and admins.",
    goal: "Make booking a stay a clear step by step task, and give owners and admins one place to manage it.",
    flow: ["Search", "Hotel details", "Booking information", "Payment", "Confirmation"],
    colors: ["#1a45f0", "#12235a", "#1abc9c", "#f7f9fc"],
  },
};

export const slugOf = (name: string) => name.toLowerCase().replace(/[^a-z0-9]+/g, "-");

// Shown on every case study. Change this if a project used something different.
export const toolsUsed = [
  { name: "Figma", use: "Screens, components and prototype." },
  { name: "Photoshop", use: "Editing images." },
  { name: "Illustrator", use: "Icons and vector artwork." },
];

export const aiUsed = [
  { name: "ChatGPT", icon: "/tools/chatgpt.svg", why: "To question the idea early and not miss any feature.", how: "I described the app and its users, then turned the answers into a feature list and user flow." },
  { name: "Claude", icon: "/tools/claude.svg", why: "To plan the pages and check that each step makes sense.", how: "I shared the feature list, planned the screens in order and fixed confusing steps before designing." },
  { name: "Gemini", icon: "/tools/gemini.svg", why: "To get a second opinion and compare approaches.", how: "I asked it for other ways to arrange a screen, compared them and kept what fit the design." },
];
