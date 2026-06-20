# 🌿 EcoTrace — Carbon Footprint Awareness Platform

> **Challenge 3 Submission** — Carbon Footprint Awareness Platform

A web application that helps individuals understand, track, and reduce their personal carbon footprint through interactive tools and personalized insights.

## 🔗 Live Demo

<!-- Replace with your deployed URL -->
[View Live →](https://your-deployment-url.vercel.app)

## ✨ Features

### 📊 Real-time Carbon Tracker
- Interactive sliders for 5 daily activity categories: **driving, flights, food, energy, shopping**
- Live emissions calculation using science-backed emission factors
- Visual gauge showing footprint level (green / amber / red)
- Per-category breakdown bars
- Comparison against India average (~5 kg/day), global average (~13 kg/day), and Paris Agreement target (~5.5 kg/day)

### 📈 Weekly Insights
- 7-day emissions chart with above/below-target color coding
- Personalized insight cards: best day analysis, top emission source, weekend spike detection
- Monthly and annual footprint projections
- Gap analysis vs. Paris Agreement goal (2.0 T/year)

### ✅ Action Checklist
- 6 high-impact daily actions ranked by CO₂ savings
- Tap-to-mark completion with live running total
- Real-world equivalents (e.g., "≈ driving 24 km avoided")
- Impact bars showing relative effectiveness of each action

### 📚 Methodology Transparency
- Emission factors cited from IPCC, CEA India, MoRTH, and Poore & Nemecek (2018)

## 🧮 Emission Factors Used

| Category | Factor | Source |
|----------|--------|--------|
| Car driving | 0.21 kg CO₂/km | MoRTH India 2023 |
| Flying | 1.53 kg CO₂/hr | IPCC (0.255 kg/passenger-km) |
| Meat meal | 3.3 kg CO₂/meal | Poore & Nemecek, Science 2018 |
| Home energy | 0.716 kg CO₂/kWh | CEA India 2024 |
| Shopping | 0.40 kg CO₂/₹100 | Embodied carbon averages |

## 🛠️ Tech Stack

- **HTML5** — semantic, accessible markup
- **CSS3** — custom properties, responsive grid/flex, no frameworks
- **Vanilla JavaScript** — zero dependencies for core functionality
- **Chart.js 4.4** (CDN) — weekly trend chart
- **Google Fonts** — Space Grotesk + Space Mono
- **Canvas API** — hero visualization + emissions gauge

## ♿ Accessibility

- Semantic HTML with ARIA labels and roles throughout
- `aria-live` regions for dynamic content updates
- Keyboard-navigable interactive elements
- `prefers-reduced-motion` support
- Color is never the sole indicator of status (text labels always accompany)
- Minimum contrast ratios maintained

## 📁 Project Structure

```
carbon-footprint/
├── index.html          # Main application
├── css/
│   └── style.css       # All styles, responsive
├── js/
│   └── app.js          # Tracker logic, charts, animations
└── README.md
```

## 🚀 Deployment

### Option 1: Vercel (Recommended — fastest)
```bash
npm i -g vercel
vercel --prod
```

### Option 2: Netlify
Drag-and-drop the project folder to [netlify.com/drop](https://netlify.com/drop)

### Option 3: GitHub Pages
1. Push to GitHub
2. Settings → Pages → Deploy from branch `main` / `root`

## 🏃 Run Locally

No build step required — plain HTML/CSS/JS.

```bash
# Option A: Python
python3 -m http.server 8000

# Option B: Node
npx serve .

# Option C: VS Code Live Server extension
```

Then open `http://localhost:8000`

## 📐 Design Decisions

- **Space Grotesk + Space Mono** pair — the monospace face gives data a technical, precise feel; the grotesk keeps the UI warm and approachable
- **Forest green palette** — visually connected to nature without resorting to cliché clip-art greens
- **Dark result panel** — the footprint number lives on a dark background to give it weight and focus
- **Amber/red warning colors** — used sparingly and only where truly above target, not as decoration

## 📄 License

MIT — free to use, fork, and adapt.

---

*Built for the Carbon Footprint Awareness Platform challenge. Emission data is for educational estimation purposes.*
