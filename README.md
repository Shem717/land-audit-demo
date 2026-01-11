# LandVerify Demo

**The "Carfax for Land"** — An AI-powered due diligence engine for rural real estate.

## 🎯 Overview

This is an interactive prototype demonstrating how AI and geospatial data can transform the chaotic land-buying process into a streamlined, data-driven experience.

### Key Features

- **Automated Risk Assessment**: Analyzes legal access, zoning compliance, and infrastructure costs
- **Confidence Scoring**: Weighted algorithm (Access 35% + Zoning 25% + Infrastructure 40%)
- **Field Scout Integration**: Simulates drone reconnaissance and local verification
- **Premium UI**: Dark-mode glassmorphism design with smooth animations

## 🚀 Live Demo

[View Demo](https://landverify-demo.vercel.app) *(will be live after deployment)*

## 💻 Local Development

```bash
# Clone the repository
git clone https://github.com/YOUR_USERNAME/landverify-demo.git

# Open in browser
open index.html
```

## 🛠️ Tech Stack

- **Frontend**: Vanilla HTML/CSS/JavaScript
- **Design**: Custom glassmorphism with CSS backdrop-filter
- **Fonts**: Inter & Outfit from Google Fonts
- **Deployment**: Vercel

## 📊 How It Works

1. **Input**: User pastes a Land.com listing URL
2. **Analysis**: Mock engine simulates API calls to:
   - Regrid (parcel data)
   - Zoneomics (zoning codes)
   - USGS (infrastructure mapping)
3. **Results**: Displays confidence score, risk breakdown, and cost estimates
4. **Action**: User can proceed to scout booking or restart

## 🔮 Future Roadmap

- [ ] Real API integrations (Regrid, Zoneomics)
- [ ] LLM-powered zoning analysis (Gemini 1.5 Flash)
- [ ] Actual scout marketplace with Stripe payments
- [ ] PDF report generation

## 📄 License

MIT

---

Built with ❤️ using Antigravity Agent
