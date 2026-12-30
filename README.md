# Happy Birthday, Jesicca ✨ (Made with love by TJ)

This is a complete, zero-build, modern glassmorphism birthday website crafted for **Jesicca** on **December 31st**, featuring all **13 photos** from your folder, a luxury 3D gift box login gate, high-DPI ("8K"-crisp) love hearts / flowers / confetti / fireworks animations, a crystal music box melody, interactive birthday candles & secret wish lantern, a deep heartfelt letter from TJ, an editorial memories gallery with pop-up lightbox & slideshow, 3D flip cards, and a downloadable PNG keepsake card.

## How to Get a Modern Shareable HTTPS Link (With Photo Preview on WhatsApp!)

1. Go to **https://app.netlify.com/drop** (free, no coding needed) — or **Vercel** / **Cloudflare Pages** / **GitHub Pages**.
2. Drag and drop this entire `jesicca-birthday` folder onto the page.
3. Within seconds, you will get a live HTTPS link like:
   `https://happy-birthday-jesicca.netlify.app`
4. **(Important for WhatsApp / iMessage Link Preview!)**
   Open `index.html`, find these two lines near the top:
   ```html
   <meta property="og:image" content="assets/og-preview.jpg" />
   ```
   and:
   ```html
   <meta name="twitter:image" content="assets/og-preview.jpg" />
   ```
   Replace `assets/og-preview.jpg` with your full live HTTPS URL, e.g.:
   ```html
   <meta property="og:image" content="https://happy-birthday-jesicca.netlify.app/assets/og-preview.jpg" />
   <meta property="og:url" content="https://happy-birthday-jesicca.netlify.app/" />
   ```
   Re-upload the folder once so WhatsApp / Instagram / iMessage immediately displays the framed **Happy Birthday, Jesicca** photo preview card when you send her the link on December 31st!

5. Optionally rename the Netlify site subdomain (Site configuration → Change site name) to something romantic like `for-my-jesicca.netlify.app` or `jesicca-dec31.netlify.app`!

## Previewing Locally

Just double-click `index.html` — or run inside this folder:
```powershell
python -m http.server 8080
```
and visit `http://localhost:8080`.
