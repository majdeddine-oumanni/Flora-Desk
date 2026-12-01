# FloraDesk 🌿

FloraDesk is a modern, responsive web application UI designed for nursery managers to manage plant inventory, track stock levels, and monitor agricultural microclimate conditions across Moroccan cities.

---

## Project Overview

FloraDesk features a multi-page SaaS dashboard architecture designed with semantic HTML5 and modern Tailwind CSS (v4), ready for Vanilla JavaScript implementation.

> **Note:** All JavaScript files (`js/**/*.js`) are scaffolded for modular architecture. Client-side JavaScript logic (DOM manipulation, state management, event listeners, API integrations, and form validation) will be implemented separately by the author.

---

## Technologies

- **HTML5**: Semantic elements (`<aside>`, `<header>`, `<main>`, `<section>`, `<article>`, `<nav>`, `<footer>`) with accessible ARIA landmarks and form associations.
- **Tailwind CSS (v4)**: Modern utility-first CSS framework configured with custom botanical palette tokens (`forest`, `sage`, `charcoal`, `critical`, `warning`).
- **Google Fonts (Inter)**: Clean and readable modern sans-serif typography.
- **Vanilla JavaScript Architecture**: Modular directory structure prepared for clean separation of concerns (data, ui, services, utils).
- **JSON**: Static demonstration dataset representing initial plant varieties in Moroccan Dirham (DH).

---

## 📁 Project Structure

```text
FloraDesk/
├── index.html                  # Dashboard Page (KPI cards, urgent restock alerts, microclimate glance)
├── inventory.html              # Plant Inventory Page (toolbar, 8 plant cards, empty state, modal)
├── add-plant.html              # Dedicated Add Plant Form Page (matching plants.json schema)
├── weather.html                # Farm Weather Page (Moroccan cities, telemetry, 7-day forecast, advice)
├── package.json                # Project scripts and Tailwind CSS dependencies
├── .gitignore                  # Exclusion rules for dependencies, env, and OS files
├── README.md                   # Project documentation and setup guide
│
├── assets/
│   ├── icons/                  # Icon assets directory
│   └── images/                 # Image assets directory
│
├── css/
│   ├── input.css               # Tailwind CSS input and custom theme tokens
│   └── output.css              # Compiled and minified production stylesheet
│
├── data/
│   └── plants.json             # Static sample data for the plant varieties
│
└── js/                         # Vanilla JS architecture
    ├── main.js                 # Application entry point
    ├── data/
    │   └── plants.js           # Plant data store and operations
    ├── ui/
    │   ├── dashboard.js        # Dashboard metrics rendering
    │   ├── inventory.js        # Plant inventory card grid and filters
    │   ├── modal.js            # Add/Edit plant modal controller
    │   └── notifications.js    # Toast and system notification alerts
    ├── services/
    │   ├── weather.js          # Agricultural weather service
    │   └── plantsService.js    # Plant inventory data services
    └── utils/
        ├── helpers.js          # Formatting and utility functions
        └── validation.js       # Form validation logic
```

---

## 📄 Application Pages & Navigation

1. **Dashboard (`index.html`)**:
   - Welcome banner with date and sector info
   - `+ Add New Plant` CTA button that navigates directly to `add-plant.html`
   - 4 KPI Statistics Cards (*Plant References, Total Stock, Stock Value in DH, Critical Stock*)
   - Urgent Restocking Alerts list with direct link to Inventory
   - Farm Microclimate Quick Glance with direct link to Weather

2. **Plant Inventory (`inventory.html`)**:
   - Plant inventory management heading and `+ Add Plant` button navigating to `add-plant.html`
   - Responsive toolbar with live search input, category filter dropdown, and sorting dropdown
   - 8 botanical plant cards with high-res photography, prices in DH, stock count, and critical badges
   - Reusable empty state component (`#empty-state`)
   - Add/Edit plant modal dialog (`#plant-modal`)

3. **Add New Plant (`add-plant.html`)**:
   - Complete dedicated plant entry form matching the schema in `data/plants.json`:
     - `name` (string): Common plant name
     - `scientificName` (string): Botanical scientific name
     - `category` (string): Selection (*Aromatique, Plante d'intérieur, Arbre fruitier, Succulente, Plante ornementale*)
     - `exposition` (string): Sun exposure (*Plein soleil, Mi-ombre, Lumière indirecte, Ombre*)
     - `watering` (string): Watering frequency (*Fréquent, Modéré, Faible*)
     - `quantity` (number): Integer units in stock
     - `price` (number): Unit price in Moroccan Dirham (DH)
     - `image` (string): Image URL
   - Back link to Inventory and Cancel buttons

4. **Farm Weather (`weather.html`)**:
   - Moroccan city selector (*Casablanca, Rabat, Agadir, Marrakech, Safi, Nador, Meknes, Youssoufia*)
   - Detailed current conditions with wind speed, precipitation, air humidity, and UV index
   - Agronomic advice banner tailored for nursery operations
   - 7-day microclimate forecast grid
   - Operational nursery guidelines (soil moisture, sun/UV protection, greenhouse ventilation)

---

## Installation & Launch Instructions

### Prerequisites
- [Node.js](https://nodejs.org/) (v18 or higher recommended)
- Modern web browser (Chrome, Firefox, Safari, Edge)

### 1. Clone or Open the Repository
```bash
cd Flora-Desk
```

### 2. Build or Watch Tailwind CSS
- **Compile production CSS:**
  ```bash
  npm run build:css
  ```
- **Watch for CSS changes during development:**
  ```bash
  npm run watch:css
  ```

### 3. Optional: Mock API Server
```bash
npm run server
```

### 4. View the Application
Open `index.html`, `inventory.html`, `add-plant.html`, or `weather.html` directly in your browser, or run a local static server:
```bash
npx serve .
```
