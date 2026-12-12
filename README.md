# IRONFORGE FITNESS — free static website

## Run it
Open `index.html` in a browser, or upload `index.html`, `style.css`, and `script.js` to a GitHub repository and enable GitHub Pages.

## Free stack
- HTML, CSS and vanilla JavaScript
- Three.js from a public CDN for the lightweight particle layer
- Google Fonts
- Unsplash-hosted sample gym photography

No paid API, backend, hosting subscription, or build step is required for the demo.

## Before presenting to a real gym
1. Replace the sample phone/WhatsApp number `919876543210` in `script.js` and `index.html`.
2. Replace the sample address, hours, map placeholder and Google Maps link.
3. Replace sample trainer names, photos, testimonials, prices and program details with verified client information.
4. The form currently opens WhatsApp with the booking details. It does not save bookings to a database or guarantee appointment availability.
5. Use original or properly licensed photographs. The current sample photos show generic athletes and gym spaces. If the client specifically wants Captain America / Steve Rogers imagery, use only artwork or photographs they have permission to use; do not assume Marvel/movie stills are cleared for a commercial gym website.

## Main editable places
- Prices and membership benefits: `index.html` → `#membership`
- Gym contact number: `script.js` → `const phone`, and `index.html` → `tel:` / `wa.me` links
- Booking options: `index.html` → `#booking`
- Testimonials: `script.js` → `quotes` array
- Trainer profiles: `index.html` → `#trainers`
