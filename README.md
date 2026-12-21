# Chintha Sivanandini — Personal Developer Portfolio

A futuristic, responsive personal developer portfolio built with **pure HTML5, CSS3, and Vanilla JavaScript (ES6+)** — zero frameworks, zero backend, and ready for GitHub Pages.

## Features

- Futuristic dark + neon glassmorphism theme (`#080B14`, `#101625`, `#00E5FF`, `#2878FF`, `#A855F7`)
- Sticky glass navigation bar with active section highlighting and responsive hamburger menu
- Hero section with animated orbital rings, floating HTML/CSS/JS symbols, particle background, and typing effect
- About Me section with profile summary card and replaceable profile photograph container
- Technical Skills cards for **HTML5**, **CSS3**, and **JavaScript** with cursor-tracking glow and learning status indicators
- Editable vertical Learning Journey timeline with scroll-linked progress rail
- Honest **Projects Coming Soon** showcase with reusable JavaScript data renderer (`projects: []`)
- Education card for **Kuppam Engineering College** (Expected Graduation: 2029)
- Configurable GitHub and LinkedIn profile links
- Frontend-validated Contact form using `mailto:` (clearly explaining there is no backend server)
- Download Resume button pointing to a replaceable PDF (`assets/resume/resume.pdf`)
- Accessibility-friendly semantic HTML, keyboard focus indicators, skip link, and `prefers-reduced-motion` support

## Folder Structure

```text
chinthasivanandini-portfolio/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── script.js
├── assets/
│   ├── images/
│   │   └── profile.jpg
│   ├── icons/
│   └── resume/
│       └── resume.pdf
└── README.md
```

## How to Customize

1. **Replace your profile photo:**
   Swap `assets/images/profile.jpg` with your own square portrait photograph (keep the filename `profile.jpg`, or update the `src` attributes in `index.html`).

2. **Replace your resume PDF:**
   Swap `assets/resume/resume.pdf` with your actual resume PDF, or change `PORTFOLIO_CONFIG.resume.path` in `js/script.js`.

3. **Add your GitHub, LinkedIn, and Email:**
   Open `js/script.js` and update the `PORTFOLIO_CONFIG` object at the top:
   - `contactEmail`: your email address for the `mailto:` contact form
   - `socials.github.url`: your GitHub profile URL
   - `socials.linkedin.url`: your LinkedIn profile URL

4. **Update your Learning Journey:**
   Edit `PORTFOLIO_CONFIG.journey` in `js/script.js` to add new stages or update descriptions and statuses.

5. **Add completed projects later:**
   Add objects to `PORTFOLIO_CONFIG.projects` in `js/script.js`. Once the array has one or more items, the site automatically replaces the "Coming Soon" display with your project cards.

```js
projects: [
  {
    title: "My First Project",
    description: "Short description of what I built and learned.",
    tags: ["HTML5", "CSS3", "JavaScript"],
    repoUrl: "https://github.com/your-username/project-repo",
    liveUrl: "https://your-username.github.io/project-repo/",
  },
]
```

## Deploying to GitHub Pages

1. Create a new repository on GitHub and push the contents of `chinthasivanandini-portfolio/` to the root of the `main` branch.
2. Go to **Settings → Pages**.
3. Under **Build and deployment**, select **Deploy from a branch**, choose `main` and `/ (root)`, then click **Save**.
4. Your portfolio will be live at `https://<your-username>.github.io/<repository-name>/`.
