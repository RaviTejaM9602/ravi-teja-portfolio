/* =========================================================
   EDIT YOUR CONTENT HERE — every section reads from this file
   ========================================================= */

export const profile = {
  name: "Ravi Teja",
  initials: "RM",
  domain: "Raviteja",
  email: "Kannaravi183@gmail.com",
  github: "https://github.com/RaviTejaM9602",
  linkedin: "https://linkedin.com/in/your-profile",
  resume: "/resume.pdf",         // put resume.pdf in the /public folder
  photo: "",                     // e.g. "/photo.png" in /public; empty shows initials
  status: "Open to new projects & roles",
  location: "Based in YOUR CITY (timezone) and flexible with hours",
  intro:
    "Write one or two sentences about what you do and who you help. Keep it specific: the kind of products you build, the tools you love, and what makes your work different.",
  // Contact form: create a free form at formspree.io and paste its ID here.
  // Leave empty to open the visitor's email app instead.
  formspreeId: "",
};

// Words that cycle in the hero headline
export const roles = ["Frontend Developer", "Aspiring AI Engineer", "Problem Solver"];

// Floating labels around your photo (top/left/right/bottom are CSS positions)
export const heroChips = [
  { icon: "⚛️", label: "React", style: { top: "4%", left: "12%" } },
  { icon: "🟦", label: "TypeScript", style: { top: "10%", right: 0 } },
  { icon: "🐍", label: "Python", style: { top: "40%", left: "-4%" } },
  { icon: "⚡", label: "FastAPI", style: { top: "46%", right: "-6%" } },
  { icon: "🐘", label: "PostgreSQL", style: { bottom: "12%", left: "2%" } },
  { icon: "✨", label: "LLMs", style: { bottom: "4%", right: "10%" } },
];

export const about = {
  headline: "A short, punchy headline about you",
  subtitle: "One sentence that sums up how you work and what you care about.",
  story:
    "A few sentences of your story: where you started, what you've shipped, and what you're focused on now. Mention real results where you can (users, speed, revenue, clients).",
  tags: ["React", "Node.js", "Python", "SQL", "AI"],
  cards: [
    { icon: "🧱", title: "Strength one", text: "What you're great at, in one or two lines." },
    { icon: "🤖", title: "Strength two", text: "A second area of skill or focus." },
    { icon: "🚀", title: "How you work", text: "Your approach: speed, quality, communication." },
    { icon: "📚", title: "Currently learning", text: "What you're levelling up on right now." },
  ],
};

// category: "web" or "ai" (add more and they'll appear as filter buttons)
// image: path in /public, e.g. "/projects/store.png". Empty shows the emoji.
// live: true shows a "Live" badge, false shows "Demo"
export const projects = [
  { title: "Project One", subtitle: "E-commerce store", category: "web", live: true, image: "", emoji: "🛍️",
    desc: "Problem it solved → what you built → the result it achieved.", metric: "Load time: ~1.5s", url: "#" },
  { title: "Project Two", subtitle: "Landing page", category: "web", live: false, image: "", emoji: "🎨",
    desc: "Problem it solved → what you built → the result it achieved.", metric: "Lighthouse: 98", url: "#" },
  { title: "Project Three", subtitle: "Booking site", category: "web", live: false, image: "", emoji: "📅",
    desc: "Problem it solved → what you built → the result it achieved.", metric: "4-step booking flow", url: "#" },
  { title: "Project Four", subtitle: "Document Q&A chatbot", category: "ai", live: false, image: "", emoji: "📄",
    desc: "Problem it solved → what you built → the result it achieved.", metric: "Answer time: ~3s", url: "#" },
  { title: "Project Five", subtitle: "Research agent", category: "ai", live: false, image: "", emoji: "🔎",
    desc: "Problem it solved → what you built → the result it achieved.", metric: "Cited reports", url: "#" },
  { title: "Project Six", subtitle: "Workflow automation", category: "ai", live: true, image: "", emoji: "⚙️",
    desc: "Problem it solved → what you built → the result it achieved.", metric: "Saves ~5 hrs/week", url: "#" },
];

export const services = {
  featured: {
    icon: "🌐",
    title: "Websites & Web Apps",
    text: "Business sites, landing pages, online stores, dashboards and internal tools, from design to deployment.",
    tags: ["React", "Next.js", "Node", "SEO"],
  },
  items: [
    { icon: "💬", title: "AI Chatbots", text: "Assistants that answer from your own documents, with sources.", tags: ["RAG", "Vector DB"] },
    { icon: "⚙️", title: "Automation", text: "Workflows that connect your tools and save hours each week.", tags: ["APIs", "n8n"] },
    { icon: "🔌", title: "API Integrations", text: "Hook third-party services and AI models into your product.", tags: ["REST", "Webhooks"] },
    { icon: "🛠️", title: "Custom Tools", text: "Internal tools shaped around how your team actually works.", tags: ["Python", "Docker"] },
  ],
};

export const stack = {
  Frontend: { caption: "Fast, polished interfaces", items: [["⚛️", "React"], ["🟦", "TypeScript"], ["🟨", "JavaScript"], ["🧡", "HTML5"], ["🎨", "CSS3"], ["⚡", "Vite"]] },
  Backend: { caption: "Reliable APIs and services", items: [["🐍", "Python"], ["⚡", "FastAPI"], ["🟩", "Node.js"], ["🚂", "Express"]] },
  AI: { caption: "LLM-powered features", items: [["✨", "OpenAI / Claude"], ["🦜", "LangChain"], ["📚", "RAG"], ["🧭", "Vector DBs"]] },
  Database: { caption: "Storing data the right way", items: [["🐘", "PostgreSQL"], ["🍃", "MongoDB"], ["🔥", "Firebase"], ["🧱", "Redis"]] },
  Tools: { caption: "Shipping and collaborating", items: [["🐙", "Git & GitHub"], ["🐳", "Docker"], ["▲", "Vercel"], ["🧪", "Postman"]] },
};

export const perks = [
  "You talk to me directly, start to finish",
  "Scope and timeline agreed before work starts",
  "Support after launch",
  profile.location,
  "Taking on new work now",
];

export const navLinks = ["home", "about", "work", "services", "stack", "contact"];
