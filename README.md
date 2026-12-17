![Project cover](assets/cover.png)

# 🌍 Sky — 3D Interactive Weather Globe & Landmark Explorer

An immersive, high-performance 3D weather web application built with **React 19**, **Three.js**, **react-globe.gl**, **Material-UI (MUI)**, and **Framer Motion**.

Explore global real-time weather with smooth camera fly-to animations, coordinate-to-geographic mapping, and dynamic scenic backgrounds highlighting the world's most famous cultural landmarks and oceanic wonders.

---

## 🌟 Key Features

- **🌐 Interactive 3D Earth Globe**: Smooth orbital controls, atmospheric glow rendering, automatic rotation, and dynamic location pulsing rings powered by Three.js and `react-globe.gl`.
- **🏛️ Cinematic Landmark Zoom & Dynamic Backdrops**: Selecting any country or sea triggers a smooth cinematic fly-to zoom into the coordinates and unveils a high-resolution scenic landmark photo background (preloaded from Wikimedia Commons).
- **🌤️ Real-Time Weather & 5-Day Forecast**: Fetches real-time temperature, "feels like", humidity, wind speed, pressure, and high/low extremes with 5-day daily forecasts via OpenWeatherMap API.
- **🎨 Custom Vector Weather Icons**: Crisp, standalone inline SVG weather icons mapped to all OpenWeather weather codes, ensuring zero external asset latency and reliable offline rendering.
- **🔍 Smart Multi-Language Search**: Search cities globally in English or Arabic, with quick-select chips for popular world metropolises and geolocation auto-detection.
- **🌡️ Unit Conversion**: Instant toggle between Celsius (°C) and Fahrenheit (°F) with local persistence.
- **📱 Fully Responsive Glassmorphic UI**: Modern frosted-glass dark theme styled with Material-UI and Framer Motion, optimized for desktops, tablets, and smartphones.

---

## 🛠️ Tech Stack

- **Frontend**: [React 19](https://react.dev/), [Vite](https://vitejs.dev/)
- **3D Graphics**: [Three.js](https://threejs.org/), [react-globe.gl](https://globe.gl/)
- **UI & Styling**: [Material-UI (MUI v7)](https://mui.com/), [Emotion](https://emotion.sh/)
- **Animations**: [Framer Motion](https://www.framer.com/motion/)
- **Data & APIs**:
  - OpenWeatherMap API (Weather & Forecast)
  - Wikimedia Commons & MediaWiki API (Landmark Visuals)
  - OpenWeather Geocoding & Reverse Geocoding API
- **HTTP Client**: [Axios](https://axios-http.com/)

---

## 🚀 Getting Started

### Prerequisites

- Node.js (v18 or higher recommended)
- npm or yarn

### Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/ga5e8je99/sky.git
   cd sky
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm run dev
   ```
   Open `http://localhost:5173` in your browser.

4. **Build for production:**
   ```bash
   npm run build
   ```

---

## 📸 Screenshots & Highlights

- **Global 3D Earth View**: Interactive globe with night-sky space background and atmospheric shader.
- **Landmark Discovery**: Direct zoom to iconic monuments (Giza Pyramids, Eiffel Tower, Big Ben, Mount Fuji, Burj Khalifa, Red Sea, etc.).
- **Glassmorphic Weather Dashboard**: Comprehensive metrics presented in an elegant, responsive frosted glass card.

---

## 📄 License

This project is licensed under the MIT License - feel free to use and modify it for your own projects!
