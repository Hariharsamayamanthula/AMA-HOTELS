# ĀMA Hotels — Official Website

Interactive multi-cuisine restaurant website for **ĀMA Hotels** (A Unit of VFPPL · Vani Caterers, Machilipatnam).

## Project Structure

```text
ama-hotels/
├── index.html      # Main landing page, 3D Tasting Table, Reservation & Menu Book modal
├── styles.css      # Warm heritage theme, CSS 3D cards & 3D flipbook styling
├── script.js       # Three.js 3D WebGL stage, hand-drag 3D Menu Book & booking logic
├── menu-data.js    # Complete 24-section, 528-item official menu dataset
└── assets/         # Official ĀMA Hotels logo, dining hall & dish photography
```

## Run Locally

```bash
python3 -m http.server 8095 --directory /Users/harihar/ama-hotels
```

Then open **http://localhost:8095** in your browser.

## Push to GitHub & Deploy on Vercel

1. Ensure your GitHub SSH key (or HTTPS credentials) is connected on your machine.
2. Push the `main` branch to GitHub:
   ```bash
   cd /Users/harihar/ama-hotels
   git push -u origin main
   ```
   *(If you prefer HTTPS instead of SSH: `git remote set-url origin https://github.com/Hariharsamayamanthula/AMA-HOTELS.git`)*
3. In **Vercel**, click **Add New Project → Import `AMA-HOTELS`**, leave Framework Preset as **Other** (static site, root `./`), and click **Deploy**.
