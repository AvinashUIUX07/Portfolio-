// ─────────────────────────────────────────────────────────────
//  Everything you see on the site is edited here.
//  Items marked TODO are placeholders: replace them with your own.
//  To use a real picture, put it in /public and set `image: "/my-file.jpg"`.
// ─────────────────────────────────────────────────────────────

export type VisualKind =
  | "seller" | "homes" | "system" | "dashboard" | "shop" | "darksite"
  | "animation" | "prototype" | "website" | "verify";

export type Project = {
  /** Short label for the Featured Projects index. */
  name?: string;
  title: string;
  tag?: string;
  category?: string;
  description?: string;
  scope?: string[];
  /** Placeholder artwork, used until `image` is set. */
  visual: VisualKind;
  image?: string;
  href?: string;
  /** The large circle that follows the cursor. */
  cursor: { label: string; color: string; dark?: boolean; icon?: "arrow" | "clock" | "lock" };
};

export type Photo = { image?: string; alt: string };

export const profile = {
  firstName: "Avinash",
  name: "Avinash Nalawade",
  initials: "AN",
  role: "Product Designer", // TODO
  status: "Currently working @Devgroupcompanies",
  location: "", // TODO: your city. The headline line is hidden while empty.
  rotatingRoles: ["Product Designer", "Framer Developer", "Vibe Coder"], // TODO
  tagline: "Designing for both user needs and business goals.",
  email: "avinashnalawade2004@gmail.com",
  phone: "9137272180",
  resumeUrl: "https://drive.google.com/file/d/1hR1pksT58VyxCVHXi6f1xU8Ztnp9weub/view?usp=sharing",
  avatar: "/profile-bw.jpg" as string | undefined,
  portrait: "/profile-bw.jpg" as string | undefined,
  copyrightYear: 2026,
};

export const socials = [
  { icon: "linkedin", label: "LinkedIn", href: "https://www.linkedin.com/" }, // TODO
  { icon: "instagram", label: "Instagram", href: "https://www.instagram.com/" }, // TODO
  { icon: "behance", label: "Behance", href: "https://www.behance.net/" }, // TODO
  { icon: "mail", label: "Email", href: `mailto:${profile.email}` },
] as const;

export const nav = [
  { label: "Featured Projects", href: "#projects" },
  { label: "Work Experience", href: "#experience" },
  { label: "My Toolkit", href: "#toolkit" },
];

// TODO
export const ticker = [
  { lead: "BCA", rest: "Sahyog College of IT & Management" },
  { lead: "8 months", rest: "of experience" },
  { lead: "2", rest: "paid internships completed" },
  { lead: "Currently", rest: "Devgroupcompanies" },
  { lead: "Previously", rest: "Saksham AI" },
  { lead: "Previously", rest: "SlashRTC" },
];

export const sections = {
  projects: {
    title: "Featured Projects",
    text: "A selection of my recent best work — from designing for B2B platforms and building a comprehensive design system to refining UIs and delivering real client projects.",
  },
  experience: {
    title: "Work Experience",
    text: "From the first wireframe to the final line of code. Here is where I have been designing and building.",
  },
  about: {
    title: "A Bit About Me",
    text: "A Little About Me – What I Do, My Skills & Education",
  },
};

// TODO: sample projects
export const projects: Project[] = [
  {
    name: "Crave",
    title: "Designed Crave, a Food Delivery App, from Sign Up to Live Order Tracking",
    tag: "Mobile App", category: "Food Delivery", visual: "shop", image: "/screen.png",
    description: "Crave helps people find food by cuisine, explore restaurants and dishes, add them to the basket and follow the rider live on a map. I designed the screens and connected them into a clickable prototype, so the full ordering flow can be tried before development.",
    scope: ["UI Design", "UX Design", "User Flows", "Wireframing", "Prototyping"],
    cursor: { label: "View Prototype", color: "#ff6b35" },
  },
  {
    name: "City Cabs",
    title: "City Cabs, a Short Ride Booking App UI Inspired by Rapido",
    tag: "Mobile App", category: "Ride Booking", visual: "homes", image: "/rading app.png",
    description: "A short app UI, partly modelled on the Rapido riding app. Sign up with a phone number, search where to go, pick a bike or cab and book the ride. The screens are connected with prototyping, so the flow can be clicked through.",
    scope: ["UI Design", "Prototyping"],
    cursor: { label: "View Prototype", color: "#ff4141" },
  },
  {
    name: "Vintale",
    title: "Vintale, a Wine Store Website with a Bold, Editorial Look",
    tag: "Website Design", category: "Online Wine Store", visual: "system", image: "/website.png",
    description: "A website design for Vintale, a wine brand. It has a large hero with an offer, a collection of bottles with prices, the story behind the wine and quick highlights such as delivery, easy returns and secure payment.",
    scope: ["Web Design", "UI Design", "Visual Design", "Prototyping"],
    cursor: { label: "View Prototype", color: "#c9244c" },
  },
  {
    name: "Moon",
    title: "Moon, a Smoothie Bowl Website Where the Whole Page Changes Colour with the Flavour",
    tag: "Website Design", category: "Food Brand", visual: "shop", image: "/case/moon/berry.jpg",
    description: "A website design for Moon, a smoothie bowl brand. Visitors pick a bowl from four thumbnails and the headline, description, large photo and background colour change with it.",
    scope: ["Web Design", "UI Design", "Visual Design", "Prototyping"],
    cursor: { label: "View Prototype", color: "#c90a84" },
  },
  {
    name: "Valence",
    title: "Valence, a Fashion Shopping App with an Editorial Black and White Look",
    tag: "Mobile App", category: "Fashion Store", visual: "shop", image: "/valence.jpg",
    description: "A mobile app design for a fashion label. Shoppers can browse the collection, open a product, pick a size, add it to the bag and check out, with a profile and order history.",
    scope: ["UI Design", "Visual Design", "User Flows", "Prototyping"],
    cursor: { label: "View Prototype", color: "#111111" },
  },
  {
    name: "Brainwave.io",
    title: "Brainwave.io, a Furniture and Interior Store Website",
    tag: "Website Design", category: "Furniture Store", visual: "dashboard", image: "/brainwave.png",
    description: "A website design for a furniture and interior store. Visitors can browse by room, explore products with prices and ratings, add them to the cart and read customer reviews.",
    scope: ["Web Design", "UI Design", "Visual Design"],
    cursor: { label: "View Design", color: "#4a3aef" },
  },
  {
    name: "Planto",
    title: "Planto, a Plant Store Website UI in a Calm Dark Theme",
    tag: "Website UI", category: "Plant Store", visual: "shop", image: "/planto.webp",
    description: "A UI design for an online plant store. It covers the home page, trending and top-selling plants with prices, customer reviews and a footer with newsletter sign-up.",
    scope: ["Web Design", "UI Design", "Visual Design"],
    cursor: { label: "View Design", color: "#3d8b37" },
  },
  {
    name: "LankaStay",
    title: "LankaStay, a Hotel Booking Website with Owner and Admin Dashboards",
    tag: "Website Design", category: "Hotel Booking", visual: "darksite", image: "/xyz.png",
    description: "A website design for booking stays in Sri Lanka. Guests can search hotels, view details, book and pay in steps, while hotel owners and admins manage bookings from their own dashboards.",
    scope: ["Web Design", "UI Design", "Dashboard Design"],
    cursor: { label: "View Design", color: "#1a45f0" },
  },
  {
    name: "Dealport",
    title: "Dealport, a Deals and Shopping Marketplace Website",
    tag: "Website Design", category: "Online Marketplace", visual: "website", image: "/case/dealport/hero.jpg",
    description: "A home page design for a shopping marketplace. It has a sale banner, category picks, trending and best selling products, limited time deals and customer reviews.",
    scope: ["Web Design", "UI Design", "Visual Design"],
    cursor: { label: "View Design", color: "#2f8f5b" },
  },
  {
    name: "Slick",
    title: "Slick, a Sneaker Store Website with a Clean, Bold Layout",
    tag: "Website Design", category: "Footwear Store", visual: "website", image: "/case/slick/hero.jpg",
    description: "A website design for a sneaker brand, with a large product hero, popular shoes, a campaign banner, best sellers by type and customer reviews.",
    scope: ["Web Design", "UI Design", "Visual Design"],
    cursor: { label: "View Design", color: "#ff8b93" },
  },
  {
    name: "Pet-First",
    title: "Pet-First, a Playful Pet Care Website",
    tag: "Website Design", category: "Pet Care", visual: "website", image: "/case/pet-first/hero.jpg",
    description: "A website design for a pet care service, with pet categories, services, a pet parenting section, customer reviews and a newsletter sign up.",
    scope: ["Web Design", "UI Design", "Visual Design"],
    cursor: { label: "View Design", color: "#ee5d04" },
  },
];

/** Newest first. */
export const experience: {
  company: string; role: string; current?: boolean; headline: string; points: string[]; tools?: string[];
  /** Big words on the coloured panel. */
  highlights: string[];
  /** Pictures of the work. When there are any, they replace the coloured panel. */
  images?: Photo[];
}[] = [
  {
    company: "Devgroupcompanies",
    role: "UI/UX Designer & Frontend Developer · Sep 2026 – Present",
    current: true,
    headline: "Designing it. Building it.",
    points: [
      "I wear both hats: UI/UX designer and frontend developer.",
      "Working on the e-commerce websites Macwala.com, DevAudioVideo and VIPfarm.",
      "Handle their design and frontend for both desktop and mobile views.",
      "I also work here as a vibe coder, using AI tools to design and build faster.",
    ],
    tools: ["Figma", "HTML", "CSS", "JavaScript", "React.js", "WordPress", "Photoshop", "Claude", "ChatGPT", "Gemini", "Stitch"],
    highlights: ["Macwala.com", "DevAudioVideo", "VIPfarm"],
  },
  {
    company: "Saksham AI",
    role: "UI/UX Designer & Frontend Developer · Jan – Sep 2026",
    headline: "From a Figma frame to a working product.",
    points: [
      "Designed the screens, then turned them into frontend code, with AI and vibe coding in the workflow.",
      "Created the Saksham website.",
      "Worked on the Healio app.",
    ],
    tools: ["Figma", "Stitch", "Claude", "ChatGPT", "Gemini", "HTML", "CSS", "JavaScript", "React.js"],
    highlights: ["Saksham Website", "Healio App", "Vibe Coding"],
  },
  {
    company: "slashRTC",
    role: "UI/UX Developer (Internship) · Sep – Dec 2025",
    headline: "Where my UI/UX journey began.",
    points: [
      "Internship as a UI/UX developer, at the meeting point of design and code.",
      "Worked with HTML, CSS, JavaScript and React.js.",
      "Used vanilla JavaScript for testing.",
    ],
    tools: ["HTML", "CSS", "JavaScript", "React.js", "Vanilla JS"],
    highlights: ["UI", "UX", "Code"],
  },
];

export type Tool = { name: string; icon?: string; text: string; ai?: boolean };

/** Shown around the wheel in the toolkit. A tool without an icon gets a star. */
export const tools: Tool[] = [
  { name: "Figma", icon: "/tools/figma.svg", text: "Screens, user flows and clickable prototypes." },
  { name: "Framer", icon: "/tools/framer.svg", text: "Building and publishing websites visually." },
  { name: "Photoshop", icon: "/tools/photoshop.svg", text: "Editing images and visuals." },
  { name: "Illustrator", icon: "/tools/illustrator.svg", text: "Icons and vector artwork." },
  { name: "HTML", icon: "/tools/html5.svg", text: "Structure for web pages." },
  { name: "CSS", icon: "/tools/css3.svg", text: "Layout, colour and responsive styling." },
  { name: "JavaScript", icon: "/tools/javascript.svg", text: "Interactions on the web." },
  { name: "React.js", icon: "/tools/react.svg", text: "Component-based interfaces." },
  { name: "Linux", icon: "/tools/linux.svg", text: "Everyday command line work." },
  { name: "VS Code", icon: "/tools/vscode.svg", text: "My code editor." },
  { name: "Claude", icon: "/tools/claude.svg", text: "Planning ideas and vibe coding the interface.", ai: true },
  { name: "ChatGPT", icon: "/tools/chatgpt.svg", text: "Discussing goals, users and features.", ai: true },
  { name: "Gemini", icon: "/tools/gemini.svg", text: "Shaping ideas into pages and flows.", ai: true },
  { name: "Stitch", text: "Generating layout ideas to compare.", ai: true },
  { name: "Lovable", icon: "/tools/lovable.svg", text: "Turning designs into clickable versions.", ai: true },
  { name: "Cursor", icon: "/tools/cursor.svg", text: "AI code editor.", ai: true },
];



/** The "How I Use AI" steps. */
export const aiProcess = {
  title: "How I Use AI to Design Websites & Apps",
  intro: "AI helps me move from an idea to a working screen faster. I still make the decisions and check the result.",
  steps: [
    { title: "Understand the idea", points: ["ChatGPT to question the idea and list features", "Claude to plan the pages and user flows", "Gemini to compare different approaches"], tools: "ChatGPT · Claude · Gemini", text: "I discuss the goal, the users and the main features, then turn them into a list of pages and user flows." },
    { title: "Explore designs", points: ["Write a simple prompt for each screen in Stitch", "Generate a few layout options side by side", "Keep what works and drop the rest"], tools: "Stitch", text: "I describe each screen in plain words and generate layout ideas to compare." },
    { title: "Design the UI", points: ["Figma: wireframes, then reusable components and styles", "Auto layout so screens adapt to different sizes", "Photoshop for images, Illustrator for icons"], tools: "Figma · Photoshop · Illustrator", text: "I pick the best direction and refine the colours, fonts, spacing, icons and images." },
    { title: "Build a prototype", points: ["Connect the screens into a clickable flow", "Try the main journey from start to finish", "Fix confusing steps before writing code"], tools: "Lovable", text: "I turn the design into a clickable version so the flow can be tried early." },
    { title: "Vibe code it", points: ["Describe the screen to Claude in plain words", "Build it section by section in React.js", "Read the code, then tune the HTML, CSS and JavaScript"], tools: "Claude · React.js · HTML · CSS · JavaScript", text: "I build the real interface with AI assistance, reviewing and adjusting the code as I go." },
    { title: "Test and improve", points: ["Check layouts on desktop and phone", "Fix spacing, overflow and broken interactions", "Polish animations and recheck before sharing"], tools: "Browser · Mobile", text: "I check it on desktop and phone, fix problems and polish the details." },
  ],
};

export const about = {
  intro: `Hiii, I’m ${profile.name}. I have 8 months of experience and I’m currently working at Devgroupcompanies.`,
  paragraphs: [
    "I can both design and develop the frontend. I create the UI in Figma and then build it as a responsive website using HTML, CSS, JavaScript and React.js.",
    "I started my career at SlashRTC, then worked at Saksham AI, and I now work at Devgroupcompanies.",
    "I have completed 2 paid internships.",
    "I hold a BCA from Sahyog College of IT & Management.",
  ],
};

/** Shown under "How I Use AI": where AI helps, where it slows me down, and how I fix it. */
export const aiReality = {
  title: "Fast With AI, and Where It Slows Me Down",
  fast: [
    "Turning a rough idea into a page list and user flow.",
    "Trying several layout options before picking one.",
    "Writing the first version of HTML, CSS and React components.",
    "Finding the likely cause of an error or a broken layout.",
  ],
  slow: [
    "Vague prompts give generic results, and I end up redoing them.",
    "AI code can look right but break on a real screen.",
    "Fixing one thing can change something else.",
    "In long chats the AI can lose track of the design.",
  ],
  problems: [
    { problem: "The page looks fine on desktop but breaks on mobile.", fix: "I check phone widths after every section and fix spacing, text size and overflow early." },
    { problem: "Images or icons do not show.", fix: "I check the file path and name, and make sure the file is really in the project." },
    { problem: "The AI design does not match my Figma.", fix: "I give the exact colours, fonts and spacing, and build one section at a time." },
    { problem: "A new change breaks an old section.", fix: "I make small changes, test each one and use Git so I can go back." },
    { problem: "On WordPress stores, a theme or plugin style overrides my CSS.", fix: "I inspect the element in the browser, find the rule that wins and override only that part." },
  ],
};
