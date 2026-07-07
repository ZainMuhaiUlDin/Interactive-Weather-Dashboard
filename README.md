# Atmos — Interactive Weather Dashboard

A minimalist, dark-themed weather dashboard that shows real-time conditions for any city, styled like a precision instrument rather than a typical app. Built with vanilla HTML, CSS, and JavaScript — no frameworks.

## Features

- Live weather data via API (city search + optional auto geolocation)
- Signature **sky strip** — an animated gradient bar that visually shifts with temperature and time of day
- °C / °F unit toggle
- Stat cards for humidity, wind, pressure, and visibility
- Rotating "Did you know?" weather facts panel
- Last-searched city remembered via `localStorage`
- Fully responsive layout
- Keyboard-accessible, respects `prefers-reduced-motion`

## Tech Stack

- **HTML5** — semantic structure
- **CSS3** — custom properties, Grid/Flexbox, keyframe animation
- **JavaScript** — Fetch API, async/await, DOM manipulation, localStorage
- **Fonts** — Space Grotesk (headings/data), Inter (body), JetBrains Mono (numbers/stats)

## Design System — "Night Sky Instrument"

| Token | Hex | Use |
|---|---|---|
| Base Ink | `#0D1117` | Page background |
| Surface | `#151B23` | Card background |
| Border | `#2A323C` | Hairlines, dividers |
| Text Primary | `#E6E9EF` | Main text |
| Text Muted | `#8B94A3` | Labels, secondary text |
| Accent (Sun) | `#E8B96A` | Highlights, active states |

**Typography**
- Display / headings / big temperature: Space Grotesk
- Body text: Inter
- Data (humidity, wind, pressure): JetBrains Mono

## Project Structure

```
weather-dashboard/
├── index.html      # Semantic structure — search, hero, sky strip, stats, facts
├── style.css       # Dark theme, layout, animations
├── script.js       # Data fetching, DOM updates, interactivity
└── README.md
```

## Roadmap

- [x] Semantic HTML structure
- [x] Dark theme CSS + sky strip animation
- [x] Preview with sample data
- [ ] Live API integration (fetch + async/await)
- [ ] Search + geolocation handling
- [ ] °C/°F toggle logic
- [ ] localStorage for last searched city
- [ ] Multi-day forecast card strip
- [ ] Rotating weather facts logic

## Getting Started

1. Clone or download the project folder
2. Open `index.html` in a browser (or use a local server / Live Server extension)
3. Sign up for a free API key at [OpenWeatherMap](https://openweathermap.org/api) once live data is wired in

## License

Personal learning project — free to use and modify.
