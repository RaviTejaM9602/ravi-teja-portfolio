/* =========================================================
   EDIT YOUR CONTENT HERE — every section reads from this file
   ========================================================= */

export const profile = {
  name: "Ravi Teja",
  initials: "RM",
  domain: "Raviteja",
  email: "Kannaravi183@gmail.com",
  github: "https://github.com/RaviTejaM9602",
  linkedin: "https://www.linkedin.com/in/ravi-teja-666623309/",
  resume: import.meta.env.BASE_URL + "Ravi_Teja_Mekala_CV.docx",
  photo: import.meta.env.BASE_URL + "profile.jpeg",
  location: "Based in Rugby, UK (GMT). Happy to work across time zones with remote or hybrid teams.",
  intro:
    `I'm a frontend developer who builds fast, 
     clean web apps with React and TypeScript. I'm now bringing AI into that work, connecting apps to LLMs through REST APIs to turn ideas into smart, usable products.`,
  formspreeId: "mnpvddab",
};

// Words that cycle in the hero headline
export const roles = ["Frontend Developer", "Aspiring AI Engineer", "Problem Solver"];

// Floating labels around your photo (top/left/right/bottom are CSS positions)
export const heroChips = [
  { icon: "⚛️", label: "React", style: { top: "4%", left: "12%" } },
  { icon: "🟦", label: "TypeScript", style: { top: "10%", right: 0 } },
  { icon: "🐍", label: "Javascript", style: { top: "40%", left: "-4%" } },
  { icon: "⚡", label: "RestAPI", style: { top: "46%", right: "-6%" } },
  { icon: "🐘", label: "PostgreSQL", style: { bottom: "12%", left: "2%" } },
  { icon: "✨", label: "LLMs", style: { bottom: "4%", right: "10%" } },
];

export const about = {
  headline: "I build web apps people enjoy using",
  subtitle: "I care about clean code, fast interfaces and products that solve real problems.",
  story:
    "I started out building websites with HTML, CSS and JavaScript, and fell in love with turning designs into smooth, working products. Since then I've built React apps with Node.js and SQL backends, focused on speed and good user experience. Now I'm adding AI to my toolkit, connecting apps to LLMs to build smarter features.",
  tags: ["React", "TypeScript", "JavaScript", "Node.js", "SQL", "REST APIs", "LLMs"],
  cards: [
    { icon: "🧱", title: "Frontend craft", text: "Responsive, accessible React interfaces that look sharp and load fast." },
    { icon: "🤖", title: "AI-powered features", text: "Bringing LLMs into real products through clean API integrations." },
    { icon: "🚀", title: "How I work", text: "Ship early, iterate quickly and keep everyone in the loop." },
    { icon: "📚", title: "Currently learning", text: "AI engineering: prompt design, RAG and building with LLM APIs." },
  ],
};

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
