# Portfolio (React + Vite)

## Run it on your computer

You need [Node.js](https://nodejs.org) (version 18 or newer).

```bash
npm install     # first time only
npm run dev     # opens at http://localhost:5173
```

## Make it yours

Almost everything is in **`src/data.js`**: your name, links, intro, projects, services, tech stack and contact details.

- **Photo:** put `photo.png` in `public/` and set `photo: "/photo.png"` in `data.js`.
- **Resume:** put `resume.pdf` in `public/`.
- **Project screenshots:** put them in `public/projects/` and set `image: "/projects/name.png"`.
- **Contact form:** create a free form at [formspree.io](https://formspree.io), then paste its ID into `formspreeId`. Without it, the form opens the visitor's email app.
- **Colours and fonts:** change the variables at the top of `src/index.css` (`--accent-1`, `--accent-2`, and so on).

## Project structure

```
src/
  data.js            ← all your content
  index.css          ← all styles
  App.jsx            ← puts the sections in order
  components/
    Header.jsx       nav bar, scroll progress, mobile menu
    Hero.jsx         intro + typing effect + photo
    About.jsx
    Work.jsx         project cards with filter buttons
    Services.jsx
    Stack.jsx        tabbed tech stack
    Contact.jsx      form + email copy button
    Footer.jsx
    Reveal.jsx       fade-in-on-scroll wrapper
    SectionHead.jsx  section titles
    Socials.jsx, Icons.jsx
```

## Put it online (free)

1. Push this folder to a GitHub repository.
2. Go to [vercel.com](https://vercel.com), click **Add New → Project**, and import the repository.
3. Vercel detects Vite automatically. Click **Deploy**.

To build it yourself: `npm run build` creates a `dist/` folder you can host anywhere.
