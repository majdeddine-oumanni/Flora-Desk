# FloraDesk 🌿

FloraDesk is a modern, responsive web application UI designed for nursery managers to manage plant inventory, track stock levels, and monitor agricultural microclimate conditions across Moroccan cities.

---

## 🎯 Project Overview

This phase of the project delivers a complete, professional, and accessible front-end UI prototype alongside a clean Vanilla JavaScript project architecture.

> **Note:** As specified, all JavaScript files (`js/**/*.js`) have been scaffolded with 0 bytes (completely empty). All client-side JavaScript logic (DOM manipulation, state management, event listeners, API integrations, and form validation) will be implemented separately by the author.

---

## 🛠️ Technologies

- **HTML5**: Semantic elements (`<aside>`, `<header>`, `<main>`, `<section>`, `<article>`, `<nav>`, `<footer>`) with accessible ARIA landmarks and form associations.
- **Tailwind CSS (v4)**: Modern utility-first CSS framework configured with custom botanical palette tokens (`forest`, `sage`, `charcoal`, `critical`, `warning`).
- **Google Fonts (Inter)**: Clean and readable modern sans-serif typography.
- **Vanilla JavaScript Architecture**: Modular directory structure prepared for clean separation of concerns (data, ui, services, utils).
- **JSON**: Static demonstration dataset representing initial plant varieties in Moroccan Dirham (DH).

---

## 📁 Project Structure

```text
FloraDesk/
├── index.html                  # Main responsive single-page dashboard UI
├── package.json                # Project scripts and Tailwind CSS dependency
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
│   └── plants.json             # Static sample data for the 8 plant varieties
│
└── js/                         # Vanilla JS architecture (all files currently empty)
    ├── main.js                 # Application entry point
    ├── data/
    │   └── plants.js           # Plant data store and operations
    ├── ui/
    │   ├── dashboard.js        # Dashboard metrics rendering
    │   ├── inventory.js        # Plant inventory card grid and filters
    │   ├── modal.js            # Add/Edit plant modal controller
    │   └── notifications.js    # Toast and system notification alerts
    ├── services/
    │   └── weather.js          # Agricultural weather service
    └── utils/
        ├── helpers.js          # Formatting and utility functions
        └── validation.js       # Form validation logic
```

---

## 🚀 Installation & Launch Instructions

### Prerequisites
- [Node.js](https://nodejs.org/) (v18 or higher recommended)
- Modern web browser (Chrome, Firefox, Safari, Edge)

### 1. Clone or Open the Repository
```bash
cd Flora-Desk
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Build or Watch Tailwind CSS
- **Compile production CSS:**
  ```bash
  npm run build:css
  ```
- **Watch for CSS changes during development:**
  ```bash
  npm run watch:css
  ```

### 4. View the Application
Open `index.html` directly in your browser, or serve it using a local development server such as VS Code Live Server or:
```bash
npx serve .
```

---

## 🎨 UI Highlights & Features Included

1. **Sidebar Navigation**: Desktop sticky sidebar with botanical logo, navigation links with active indicators, and nursery manager profile pill. Includes mobile-friendly navigation layout.
2. **Top Navigation Bar**: Breadcrumbs (`Home / Dashboard`), page title, notification icon with unread alert dot, and current user avatar.
3. **Welcome Section**: Personalized greeting banner, current date indicator, and visual `+ Add New Plant` CTA button.
4. **4 KPI Statistics Cards**:
   - Total Plant References (128 varieties)
   - Total Stock (2,450 units)
   - Total Inventory Value (48,750 DH)
   - Critical Stock (7 varieties needing restocking)
5. **Farm Weather Widget**:
   - City selector with 8 Moroccan cities (*Casablanca, Rabat, Agadir, Marrakech, Safi, Nador, Meknes, Youssoufia*).
   - Microclimate temperature (24°C), Partly Cloudy condition, wind speed (12 km/h), precipitation (0 mm).
   - Dedicated agronomic advice box.
   - Built-in placeholder containers for future loading and error states (`aria-live="polite"`).
6. **Plant Inventory Toolbar**:
   - Search input by plant name.
   - Category filter dropdown (*All, Indoor Plants, Aromatic Plants, Fruit Trees, Succulents, Ornamental Plants*).
   - Sort dropdown (*Name, Price, Quantity*).
7. **8 Realistic Plant Cards**:
   - *Monstera Deliciosa*, *Lavender* (Critical Stock), *Lemon Tree*, *Aloe Vera*, *Rose* (Critical Stock), *Rosemary*, *Ficus Elastica*, *Orange Tree* (Critical Stock).
   - High-resolution imagery, scientific botanical names, exposure requirements, prices in Moroccan Dirham (DH), remaining units, and edit/delete action triggers.
8. **Add/Edit Plant Modal**:
   - Accessible modal dialog hidden initially via CSS.
   - Form inputs for plant name, scientific name, category, sun exposure, quantity, unit price in DH, and image URL.
   - Reserved validation error message containers for future client-side validation logic.
9. **Empty State Component**:
   - Pre-styled reusable empty state component (`#empty-state`) ready to be toggled when search or filter queries return zero results.
