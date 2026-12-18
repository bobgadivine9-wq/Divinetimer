# 28 Moon Times
Maps the Moon's position in the lunation (New Moon → next New Moon) to one of 28 named sections.

## Setup
    npm install
    npm run dev       # http://localhost:5173
    npm test          # unit tests (vitest)
    npm run build && npm run preview   # production build; PWA caches assets for offline use

The standalone offline app is served at `/moon/` in production from `moon/index.html`.

## How it works
- `astronomy-engine` (local, no API key) gives phase angle, illumination, and exact New Moon times.
- `progress = (t - prevNewMoon) / (nextNewMoon - prevNewMoon)`; `section = min(27, floor(progress*28)) + 1`.
- Because sections use lunar progress (not illumination), waxing vs waning are never confused.
- Offline: open the built app once online; the service worker precaches everything.
