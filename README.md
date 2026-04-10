# Personal Portfolio — React + TypeScript

A clean, minimal personal portfolio website built with React and TypeScript. Features smooth animations, a responsive layout, and an easily customizable data file.

## Tech Stack

- **React 18** with **TypeScript**
- **Framer Motion** — page and scroll animations
- **Lucide React** — icons
- **Google Fonts** — DM Serif Display + DM Sans

## Project Structure

```
src/
├── data.ts                  # All personal content — edit this first
├── index.css                # Design tokens (colors, fonts, spacing)
├── App.tsx                  # Root component
└── components/
    ├── Navbar.tsx           # Sticky nav with smooth scroll
    ├── Hero.tsx             # Landing section
    ├── Experience.tsx       # Work & internship timeline
    ├── Projects.tsx         # Project cards
    ├── Skills.tsx           # Grouped skill tags
    └── Contact.tsx          # Contact section & footer
```

## Getting Started

### Prerequisites

- Node.js 16+
- npm or yarn

### Installation

```bash
# Clone or unzip the project
cd portfolio

# Install dependencies
npm install

# Start development server
npm start
```

The app runs at `http://localhost:3000`.

### Build for Production

```bash
npm run build
```

Output goes to the `build/` folder, ready to deploy.

## Customization

### 1. Update your personal info

Open `src/data.ts` and fill in your details:

```ts
export const personal = {
  name: "Your Name",
  email: "your.email@example.com",
  linkedin: "https://linkedin.com/in/yourprofile",
  github: "https://github.com/yourgithub",
  // ...
};
```

Also update `experiences`, `projects`, and `skills` arrays in the same file.

### 2. Change the theme

All colors are CSS variables in `src/index.css` under `:root`. Change the values there to switch themes:

```css
:root {
  --bg: #f0f4f8;
  --accent: #0077b6;
  /* ... */
}
```

### 3. Add a profile photo

Place your image in `src/assets/` and import it in `Hero.tsx`:

```tsx
import photo from "../assets/photo.jpg";
// then use <img src={photo} alt="Your Name" />
```

## Deployment

### Vercel (recommended)

1. Push the project to a GitHub repository
2. Go to [vercel.com](https://vercel.com) and import the repo
3. Vercel auto-detects Create React App — click Deploy

### Netlify

1. Run `npm run build`
2. Drag the `build/` folder into [netlify.com/drop](https://app.netlify.com/drop)

### GitHub Pages

```bash
npm install --save-dev gh-pages
```

Add to `package.json`:
```json
"homepage": "https://yourusername.github.io/portfolio",
"scripts": {
  "predeploy": "npm run build",
  "deploy": "gh-pages -d build"
}
```

Then run:
```bash
npm run deploy
```

## License

This project is available under GNU General Public License v3.0