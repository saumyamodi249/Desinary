<div align="center">

# 🛋️ Desinary

### **Imagine your space. Design it effortlessly.**

*An AI-inspired interior design web app with curated room showcases, smooth carousels, and fluid animations.*

<p>
  <img src="https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=black" />
  <img src="https://img.shields.io/badge/Vite-8-646CFF?style=for-the-badge&logo=vite&logoColor=white" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwindcss&logoColor=white" />
  <img src="https://img.shields.io/badge/Motion-0055FF?style=for-the-badge&logo=framer&logoColor=white" />
  <img src="https://img.shields.io/badge/Swiper-6332F6?style=for-the-badge&logo=swiper&logoColor=white" />
</p>

</div>

---

## ✨ Features

### Design Showcase
- **Curated interior sections** — editorial landing layout tailored for discovering room concepts and modern styles
- **Responsive design** — adapted cleanly across mobile, tablet, and desktop viewports

### Motion & Interactions
- **Interactive carousels** — touch-friendly sliders and galleries powered by **Swiper**
- **Fluid page animations** — scroll and entrance transitions built with **Motion**

### Architecture
- **Modular structure** — separated into `animation`, `component`, `data`, `hooks`, and `utils`
- **Fast tooling** — powered by **Vite 8** bundling and **Oxlint** linting
---

## 🗂️ Project Structure

```text
└── src/
    ├── App.jsx                           # Root app component & routing
    ├── index.css                         # Tailwind CSS theme tokens & global styles
    ├── main.jsx                          # React entry point
    ├── animation/
    │   ├── AboutUs.js                    # Motion animation config (About Us)
    │   ├── Common.js                     # Motion animation config (Common)
    │   ├── ContactUs.js                  # Motion animation config (Contact Us)
    │   ├── Home.js                       # Motion animation config (Home)
    │   └── Portfolio.js                  # Motion animation config (Portfolio)
    ├── component/
    │   ├── AboutUs/
    │   │   ├── AboutUsPage.jsx           # About Us Page component
    │   │   ├── Hero.jsx                  # Hero component
    │   │   ├── InvestmentBanner.jsx      # Investment Banner component
    │   │   ├── Team.jsx                  # Team component
    │   │   └── VisionMissionStory.jsx    # Vision Mission Story component
    │   ├── Common/
    │   │   ├── Footer.jsx                # Footer component
    │   │   ├── Navbar.jsx                # Navbar component
    │   │   └── PageTransition.jsx        # Page Transition component
    │   ├── ContactUs/
    │   │   ├── Contact.jsx               # Contact component
    │   │   ├── ContactUsPage.jsx         # Contact Us Page component
    │   │   └── Location.jsx              # Location component
    │   ├── Home/
    │   │   ├── BeforeAfter.jsx           # Before After component
    │   │   ├── FAQ.jsx                   # FAQ component
    │   │   ├── Features.jsx              # Features component
    │   │   ├── Hero.jsx                  # Hero component
    │   │   ├── HomePage.jsx              # Home Page component
    │   │   ├── Journey.jsx               # Journey component
    │   │   ├── MeetDesinary.jsx          # Meet Desinary component
    │   │   ├── Testimonials.jsx          # Testimonials component
    │   │   └── TransformBanner.jsx       # Transform Banner component
    │   └── Portfolio/
    │       ├── PortfolioPage.jsx         # Portfolio Page component
    │       └── Portfolioshow.jsx         # Portfolioshow component
    ├── data/
    │   ├── AboutUs.js                    # Static data (About Us)
    │   ├── Common.js                     # Static data (Common)
    │   ├── ContactUs.js                  # Static data (Contact Us)
    │   ├── Home.js                       # Static data (Home)
    │   └── Portfolio.js                  # Static data (Portfolio)
    ├── hooks/
    │   ├── AboutUs.js                    # Custom hook (About Us)
    │   ├── Common.js                     # Custom hook (Common)
    │   ├── ContactUs.js                  # Custom hook (Contact Us)
    │   ├── Home.js                       # Custom hook (Home)
    │   └── Portfolio.js                  # Custom hook (Portfolio)
    └── utils/
        ├── AboutUs.js                    # Helper utilities (About Us)
        ├── Common.js                     # Helper utilities (Common)
        ├── ContactUs.js                  # Helper utilities (Contact Us)
        ├── Home.js                       # Helper utilities (Home)
        └── Portfolio.js                  # Helper utilities (Portfolio)

public/                             # Static images, icons & media assets
```

---

## 🔧 Installation & Setup

### 1️⃣ Clone Repository

``bash
git clone https://github.com/saumyamodi249/Desinary.git
cd Desinary
``

### 2️⃣ Install Dependencies

``bash
npm install
``

### 3️⃣ Run the Project

``bash
npm run dev
``

---

## License

Desinary is **licensed** under the [MIT License](LICENSE).
---

<div align="center">

Built by **Saumya Modi** · [@saumyamodi249](https://github.com/saumyamodi249)

</div>