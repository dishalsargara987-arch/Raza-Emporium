# Raza Emporium Website

A static HTML, CSS, and JavaScript website for **Raza Emporium** with both a **User Console** (for customers) and an **Owner Console** (for managing items, bookings, contact details, and product images). Ready to host for free on **GitHub Pages**.

## Files Included
- `index.html` — Main entry point (User Console & Owner Console)
- `css/style.css` — Responsive styling
- `js/app.js` — Search, category filters, cart, bookings, owner CRUD, image upload, and profile editing (uses browser `localStorage`)
- `.nojekyll` — Ensures GitHub Pages serves all files cleanly without Jekyll processing
- `README.md` — Deployment instructions

## How to Upload to GitHub Pages
1. Extract this ZIP file on your computer.
2. Go to [GitHub](https://github.com) and create a **Public** repository (for example, `raza-emporium`).
3. Click **Add file → Upload files**.
4. Upload `index.html`, `.nojekyll`, `README.md`, and the `css/` and `js/` folders directly into the **root** of the repository (do not put them inside an extra wrapper folder).
5. Click **Commit changes**.
6. Go to **Settings → Pages**.
7. Under **Source**, choose **Deploy from a branch**, select branch **`main`** and folder **`/root`**, then click **Save**.
8. Wait 1–2 minutes and open `https://<your-username>.github.io/raza-emporium/`.
