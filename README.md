# Personal Guide System

A React-based personal guide website featuring a public landing page, available private trips, guest itinerary details, multi-language support, light/dark theming, and a signature **Road Trip** itinerary view.

## Features

- **Multi-language**: English, Arabic (RTL), German via `i18next` + `react-i18next`.
- **Light & Dark theme**: CSS variables driven by a single config file, persisted in `localStorage`.
- **Public guide landing page**: introduces one independent guide and routes guests toward available private trips.
- **Available itineraries page**: guests can browse trip cards before opening details.
- **Guest itinerary layout**: no dashboard sidebar; itinerary details open as a guest-facing travel experience.
- **Two itinerary views**:
  - Normal View
  - **Road Trip View** — signature page (`RoadItineraryView.jsx`) with a vertical road, scroll-following car, and animated cards.

## Stack

React 18 · Vite · Tailwind CSS · Framer Motion · PrimeIcons · React Router · i18next.

## Getting Started

```bash
npm install
npm run dev
```

Open the URL printed in the terminal (default `http://localhost:5173`).
The guest starts at `/`, browses trips at `/itineraries`, and opens a trip at `/itineraries/:itineraryId`.

## Project Structure

```
src/
├── App.jsx
├── main.jsx
├── index.css
├── config/
│   └── theme.js          # single source of truth for all colors (light + dark)
├── context/
│   └── ThemeContext.jsx
├── i18n/
│   ├── index.js
│   └── locales/
│       ├── en.json
│       ├── ar.json
│       └── de.json
├── data/
│   └── mockItinerary.js
├── components/
│   ├── GuestLayout.jsx
│   ├── GuestTopbar.jsx
│   ├── Layout.jsx
│   ├── Sidebar.jsx
│   ├── Topbar.jsx
│   ├── LanguageSwitcher.jsx
│   ├── ThemeToggle.jsx
│   └── ViewModeButtons.jsx
└── views/
    ├── LandingPage.jsx
    ├── AvailableItinerariesPage.jsx
    ├── ItineraryPage.jsx
    ├── TimelineView.jsx
    ├── RoadItineraryView.jsx   # ⭐ signature feature
    ├── CustomerPreview.jsx
    └── InternalGuideView.jsx
```

## Theming

All colors live in `src/config/theme.js`. Tailwind utility names (`bg-bg`, `text-primary`, etc.) are mapped to CSS variables in `tailwind.config.js`, so a single edit re-skins the whole app for both modes.

## i18n & RTL

`src/i18n/index.js` configures `i18next` and listens to `languageChanged` to set `<html dir>` and `<html lang>` automatically. Switching to **Arabic** flips the entire layout to RTL.

## The Road Trip View

`src/views/RoadItineraryView.jsx` uses `framer-motion`'s `useScroll` + `useSpring` to make the car icon glide along the central road as you scroll. Cards fade in alternately on the left and right side of the road. Each item type has a `PrimeIcon`:

- Place → `pi-map-marker`
- Hotel → `pi-building`
- Restaurant → `pi-utensils`
- Transport → `pi-car`
- Activity → `pi-star`
- Note → `pi-info-circle`
