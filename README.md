# HIZZO HUB — Cinematic 3D Website

A responsive, single-page entertainment landing page with an animated Three.js hero scene.

## Included
- `index.html` — page structure and content
- `styles.css` — responsive styling, typography, cards and motion
- `app.js` — Three.js scene, character, bird, flying title letters, particles and interaction

## Run locally
1. Extract the ZIP.
2. Open the folder in a code editor.
3. Start a local static server (recommended because the 3D scene uses JavaScript modules).
   - Python: `python -m http.server 8000`
   - Or use the VS Code Live Server extension.
4. Visit `http://localhost:8000`.

The Three.js module is loaded from jsDelivr CDN, so an internet connection is required for the 3D scene. Google Fonts are also loaded online.

## Deploy free
Upload these files to a GitHub repository and import that repository into Vercel. Use the project root as the root directory. No build command is needed; set the output directory to `.`.

## Customise
- Change the page text and movie sample cards in `index.html`.
- Change colours, spacing and responsive layouts in `styles.css`.
- Adjust the 3D character, bird, letters, lighting and camera in `app.js`.

## Important
The movie cards are sample placeholders, not real movie listings. The 3D character is an original stylised geometric figure and is not a likeness of a specific person. Replace sample movie names/artwork and add the owner's real social links before publishing.
