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
  /** Every design, uncut, shown instead of the project picture in the case study board. */
  whole?: { image: string; width: number; height: number }[];
  /** The whole UI, shown at the bottom of projects that have no prototype. */
  full?: { image: string; width: number; height: number; /** Widest it is drawn, for small exports. */ shown?: number };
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
  Moon: {
    whole: [
      { image: "/case/moon/acai.jpg", width: 1512, height: 982 },
      { image: "/case/moon/green.jpg", width: 1512, height: 982 },
      { image: "/case/moon/kiwi.jpg", width: 1512, height: 982 },
      { image: "/case/moon/berry.jpg", width: 1512, height: 982 },
    ],
    prototype: "https://embed.figma.com/proto/DnWJpHCVlvOiZ7yR1isA31/Wine-Website?node-id=471-11409&starting-point-node-id=471%3A8198&page-id=24%3A326&scaling=scale-down-width&content-scaling=fixed&hide-ui=1&footer=false&embed-host=portfolio",
    overview: "Moon is a smoothie bowl brand. Its website shows one bowl at a time, large, with the whole page taking the colour of that flavour.",
    goal: "Make each bowl look fresh and let visitors compare flavours without leaving the screen.",
    flow: ["Home", "Pick a bowl", "Page changes colour", "Read the description", "Explore specialties"],
    colors: ["#dc74b5", "#9db363", "#e8ef7c", "#d77b95"],
    screens: [
      { image: "/case/moon/acai.jpg", title: "Acai Berry", text: "A magenta theme with the bowl as the main picture." },
      { image: "/case/moon/green.jpg", title: "Green Berry Banana", text: "The same layout in green, so only the flavour changes." },
      { image: "/case/moon/kiwi.jpg", title: "Kiwi Green", text: "A light lime theme with dark text." },
      { image: "/case/moon/berry.jpg", title: "Mixed Berry", text: "A berry pink theme to match the raspberry base." },
    ],
    problems: [
      { problem: "A list of bowls makes every flavour look the same.", fix: "Gave each bowl its own colour theme and a large photo." },
      { problem: "Comparing bowls on separate pages takes many clicks.", fix: "Put four thumbnails on the same screen with a line under the chosen one." },
    ],
    story: {
      tagline: "One bowl, one colour",
      intro: "Food websites often make it hard to feel the flavour before ordering:",
      pains: ["Small photos hide the ingredients.", "Every item is shown in the same plain style.", "Switching between items means loading new pages."],
      leads: ["Less appetite appeal", "Slow comparison", "A brand that is easy to forget"],
      solution: "Moon turns the whole screen into the chosen flavour and switches bowls in one click.",
      features: [
        { title: "Flavour Themes", points: ["Background colour matches the bowl", "One layout for every flavour"] },
        { title: "Bowl Picker", points: ["Four round thumbnails", "A line marks the chosen bowl"] },
        { title: "Hero", points: ["Large flavour name", "Short description of ingredients"] },
        { title: "Navigation", points: ["Home, Specialties, About Us, Contact", "Logo built around a fruit shape"] },
      ],
    },
    detail: {
      breakdown: [["Product", "Smoothie bowl brand website."], ["Platform", "Website."], ["My work", "Web, UI and visual design, and prototype."], ["Main task", "Show each bowl and let visitors switch between them."]],
      users: ["Visitors choosing a bowl by taste.", "Health minded people checking ingredients.", "New visitors meeting the brand."],
      product: ["Four flavours share one layout.", "Colour is the main sign of which bowl is open.", "Ingredients are written under each name."],
      takeaways: ["Colour can carry a flavour quickly.", "A fixed layout makes switching feel smooth.", "Text colour has to be checked on every background."],
      meeting: [],
    },
  },
  Valence: {
    whole: [
      { image: "/case/valence/all/01.jpg", width: 402, height: 848 },
      { image: "/case/valence/all/02.jpg", width: 402, height: 953 },
      { image: "/case/valence/all/03.jpg", width: 402, height: 953 },
      { image: "/case/valence/all/04.jpg", width: 402, height: 3482 },
      { image: "/case/valence/all/05.jpg", width: 402, height: 2172 },
      { image: "/case/valence/all/18.jpg", width: 402, height: 2172 },
      { image: "/case/valence/all/06.jpg", width: 402, height: 2172 },
      { image: "/case/valence/all/07.jpg", width: 402, height: 2172 },
      { image: "/case/valence/all/08.jpg", width: 402, height: 2172 },
      { image: "/case/valence/all/09.jpg", width: 402, height: 2172 },
      { image: "/case/valence/all/10.jpg", width: 402, height: 2172 },
      { image: "/case/valence/all/11.jpg", width: 402, height: 2172 },
      { image: "/case/valence/all/12.jpg", width: 402, height: 821 },
      { image: "/case/valence/all/13.jpg", width: 402, height: 2754 },
      { image: "/case/valence/all/14.jpg", width: 402, height: 2081 },
      { image: "/case/valence/all/15.jpg", width: 402, height: 953 },
      { image: "/case/valence/all/16.jpg", width: 402, height: 1232 },
      { image: "/case/valence/all/17.jpg", width: 402, height: 2272 },
    ],
    prototype: "https://embed.figma.com/proto/DnWJpHCVlvOiZ7yR1isA31/Wine-Website?node-id=471-13535&starting-point-node-id=471%3A8198&page-id=24%3A326&scaling=scale-down-width&content-scaling=fixed&hide-ui=1&footer=false&embed-host=portfolio",
    overview: "Valence is a fashion shopping app. Large photos, a serif logo and a black and white interface keep the attention on the clothes.",
    goal: "Make buying clothes on a phone feel like reading a fashion magazine, while the path to checkout stays clear.",
    flow: ["Splash", "Sign in or guest", "Discover", "Shop", "Product", "Shopping bag", "Checkout"],
    colors: ["#000000", "#ffffff", "#f9f7f7", "#8a8a8a"],
    phone: true,
    screens: [
      { image: "/case/valence/home.jpg", title: "Discover", text: "A seasonal story up front, with one clear button to new arrivals." },
      { image: "/case/valence/shop.jpg", title: "Shop", text: "Category chips, filter and sort above a two column product grid." },
      { image: "/case/valence/product.jpg", title: "Product", text: "A large photo with more views in a strip below it." },
      { image: "/case/valence/bag.jpg", title: "Shopping bag", text: "Change quantity or remove an item, with the subtotal at the end." },
      { image: "/case/valence/checkout.jpg", title: "Checkout", text: "Shipping, payment and order summary with a visible step bar." },
    ],
    problems: [
      { problem: "Busy shopping screens pull attention away from the clothes.", fix: "Used a black and white interface with large photos and plenty of space." },
      { problem: "One photo is not enough to judge a garment.", fix: "Added a strip of extra views under the main photo." },
      { problem: "Some people will not create an account just to look around.", fix: "Added Enter as Guest beside Sign In." },
    ],
    story: {
      tagline: "Architectural tailoring",
      intro: "Shopping for fashion on a phone often feels crowded and rushed:",
      pains: ["Offers and colours compete with the products.", "One small photo hides fit and fabric.", "Checkout asks for a lot at once."],
      leads: ["Less trust in the product", "Hesitation before buying", "Carts left unfinished"],
      solution: "Valence gives each piece space like a magazine page and keeps buying in a few clear steps.",
      features: [
        { title: "Discover", points: ["Seasonal drop banner", "Trending pieces and seasonal picks"] },
        { title: "Shop", points: ["Category chips, filter and sort", "Save to wishlist from the grid"] },
        { title: "Product", points: ["Extra views, size picker and size guide", "Style With suggestions"] },
        { title: "Bag and Checkout", points: ["Quantity control and subtotal", "Card or Apple Pay, with an order summary"] },
      ],
    },
    detail: {
      breakdown: [["Product", "Fashion shopping app."], ["Platform", "Phone."], ["My work", "UI design, visual design, user flows and prototype."], ["Main task", "Find a piece, pick a size and buy it."]],
      users: ["Shoppers who care about how a brand looks and feels.", "People who want to inspect a piece before buying.", "Returning members who track their orders."],
      product: ["Product pages share one layout.", "A bottom bar reaches Discover, Shop, Saved and Profile.", "Order history shows delivery status."],
      takeaways: ["A quiet interface lets photography lead.", "A repeated product layout is quick to learn.", "Empty states, like the wishlist, need designing too."],
      meeting: [],
    },
  },
  Dealport: {
    full: { image: "/case/dealport/full.jpg", width: 162, height: 512 },
    overview: "Dealport is a marketplace website that brings many product categories and offers onto one home page.",
    goal: "Help shoppers spot good deals quickly without the page feeling messy.",
    flow: ["Sale banner", "Categories", "Trending products", "Best sellers", "Limited time deals", "Customer reviews"],
    colors: ["#2f8f5b", "#0d3b3a", "#eaf7ea", "#ffffff"],
    screens: [
      { image: "/case/dealport/hero.jpg", title: "Hero", text: "Search, menu, sale banner and category picks." },
      { image: "/case/dealport/trending.jpg", title: "Trending", text: "Product cards with rating, price and Add to Cart." },
      { image: "/case/dealport/selling.jpg", title: "Best selling", text: "A grid of offer banners." },
      { image: "/case/dealport/deals.jpg", title: "Limited time deals", text: "Discounted products in one row." },
    ],
    problems: [
      { problem: "A marketplace has a lot to show on one page.", fix: "Split it into clearly titled sections with a View All button." },
      { problem: "Deals can get lost among regular products.", fix: "Gave limited time deals their own row." },
    ],
  },
  Slick: {
    full: { image: "/case/slick/full.jpg", width: 2160, height: 7033 },
    overview: "Slick is a sneaker store website that puts large shoe photos on a clean white layout.",
    goal: "Make the shoes the focus and let visitors reach best sellers quickly.",
    flow: ["Hero", "Store partners", "Popular products", "Campaign banner", "Best selling", "Customer reviews"],
    colors: ["#000000", "#ffffff", "#ff8b93", "#f2f2f2"],
    screens: [
      { image: "/case/slick/hero.jpg", title: "Hero", text: "Headline, Shop Now and the featured shoe." },
      { image: "/case/slick/popular.jpg", title: "Popular products", text: "A slider of trending shoes and a campaign banner." },
      { image: "/case/slick/selling.jpg", title: "Best selling", text: "Cards with old and new price." },
      { image: "/case/slick/reviews.jpg", title: "Reviews", text: "Customer ratings before the footer." },
    ],
    problems: [
      { problem: "Shoppers want to see only shoes meant for them.", fix: "Added Man, Woman, Boy and Child tabs above best sellers." },
      { problem: "A long product page can feel repetitive.", fix: "Broke it with a pink campaign banner and black brand strip." },
    ],
  },
  "Pet-First": {
    full: { image: "/case/pet-first/full.jpg", width: 2160, height: 6281 },
    overview: "Pet-First is a pet care website that uses warm colours, hand drawn shapes and large pet photos.",
    goal: "Feel friendly and trustworthy while helping owners find the right service.",
    flow: ["Hero", "Pet categories", "Our services", "Pet parenting", "Customer reviews", "Subscribe"],
    colors: ["#062f3f", "#ee5d04", "#fdbd10", "#189cab"],
    screens: [
      { image: "/case/pet-first/hero.jpg", title: "Hero", text: "A clear promise with Learn More and a large dog photo." },
      { image: "/case/pet-first/services.jpg", title: "Categories and services", text: "Pet types and service cards." },
      { image: "/case/pet-first/parenting.jpg", title: "Pet parenting", text: "Photo beside adoption, food and delivery points." },
      { image: "/case/pet-first/reviews.jpg", title: "Reviews", text: "A customer photo with their words." },
    ],
    problems: [
      { problem: "Pet services can look cold and clinical.", fix: "Used warm colours, doodles and real pet photos." },
      { problem: "Many pet types are hard to list as text.", fix: "Showed them as round photos, with the chosen one enlarged." },
    ],
  },
  "Brainwave.io": {
    screens: [{ image: "/case/brainwave-io/hero.jpg", title: "Hero", text: "Headline over a furnished room, with rooms to browse." }],
    full: { image: "/case/brainwave-io/full.jpg", width: 1200, height: 4608, shown: 720 },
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
    screens: [{ image: "/case/planto/hero.jpg", title: "Hero", text: "Headline, featured plant and Buy Now." }],
    full: { image: "/case/planto/full.jpg", width: 1100, height: 4523 },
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
    screens: [{ image: "/case/lankastay/hero.jpg", title: "Hero", text: "Search for a stay and see the most picked places." }],
    full: { image: "/case/lankastay/full.jpg", width: 1100, height: 11179 },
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
