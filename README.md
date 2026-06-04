# Vishnu Vardhanan J — Portfolio

A dark-themed, scroll-smooth portfolio built with **Next.js 14** + **Tailwind CSS**.

## ✨ Features

- Dark theme with teal accent color system
- Animated particle canvas in Hero section
- Scroll-reveal animations on all sections
- Sticky responsive navbar with active section tracking
- Terminal-style About card
- Filterable Experience timeline
- Project cards with tech stack badges
- Animated skill bars
- Contact section with email/phone links
- Fully responsive (mobile → desktop)
- Custom scrollbar & text selection styles

## 🚀 Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Run development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### 3. Build for production

```bash
npm run build
npm start
```

## 📁 Project Structure

```
vishnu-portfolio/
├── app/
│   ├── globals.css       # Global styles & CSS vars
│   ├── layout.tsx        # Root layout with fonts
│   └── page.tsx          # Main page
├── components/
│   ├── Navbar.tsx        # Sticky nav with active tracking
│   ├── Hero.tsx          # Animated hero with canvas particles
│   ├── About.tsx         # About + terminal card
│   ├── Experience.tsx    # Work history cards
│   ├── Projects.tsx      # Project showcase grid
│   ├── Skills.tsx        # Skills grid + strength bars
│   ├── Contact.tsx       # Contact section
│   └── Footer.tsx        # Footer
├── hooks/
│   └── useScrollReveal.ts  # Intersection Observer hook
├── tailwind.config.ts
└── next.config.mjs
```

## 🎨 Design

- **Fonts**: Syne (display), DM Sans (body), JetBrains Mono (code)
- **Colors**: `#080c10` bg, `#00d4aa` accent, `#0ea5e9` accent2
- **Style**: Dark techno-minimal with grid overlay, glow effects & particle canvas

## 📬 Contact

Vishnu Vardhanan J  
vishnujegadhesh2615@gmail.com  
+91 9047085998  
Coimbatore, Tamil Nadu
