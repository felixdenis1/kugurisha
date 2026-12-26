KUGURISHA BRAND / FAVICON REFRESH

Copy every file in this folder to the ROOT of your website's public/static hosting directory (the same location that serves index.html).

Included:
- index.html: corrected favicon declarations; SVG is now correctly declared as SVG. Existing page content/theme logic is preserved.
- favicon.svg: scalable vector version of your existing logo, cropped to remove excess empty canvas.
- favicon.ico: multi-size browser fallback.
- favicon-16x16.png, favicon-32x32.png, favicon-48x48.png, favicon-96x96.png, favicon-180x180.png, favicon-192x192.png, favicon-512x512.png, favicon-1024x1024.png
- favicon.png: 1024x1024 transparent PNG compatibility file.
- apple-touch-icon.png: 180x180.
- kugurisha-logo-1024.png: large transparent logo used for social/structured-data references.

IMPORTANT:
1. Deploy all files together with the updated index.html.
2. Keep the filenames and paths exactly as provided.
3. After deployment, hard-refresh the website and clear/purge any CDN cache if needed. Browser favicon caches can take time to update.
4. This fixes the source asset sizing/resolution and MIME mismatch. Browsers still choose their own favicon display size (commonly 16x16 or 32x32), so no website can force a favicon to appear physically larger than other tabs.
