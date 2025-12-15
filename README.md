# Local Game Store Website Prototype

This is a lightweight, one-page prototype for a trading card game / collectibles shop you can use to pitch a website build.

## Run locally

If you have Python installed:

```bash
python3 -m http.server 5173
```

Then open `http://localhost:5173`.

## Deploy with GitHub Project Pages

1. Create a new GitHub repo (public).
2. Upload the files from this folder to the repo root.
3. In the repo: **Settings → Pages → Build and deployment**
   - Source: **Deploy from a branch**
   - Branch: `main` and folder: `/ (root)` → Save
4. Your URL will be `https://YOUR_GITHUB_USERNAME.github.io/YOUR_REPO_NAME/`
5. Update placeholders:
   - `index.html` JSON-LD `url`
   - `sitemap.xml` `<loc>`

## Customize for the real shop (5–10 minutes)

Edit `index.html`:

- Business name, phone, email, address, hours (search for “QUICK EDIT”)
- Event schedule content (the “Events this week” cards)
- FAQ answers and services
- Social links in the JSON-LD block (`sameAs`)

Optional:

- Adjust colors in `styles.css` (search for `--accent` and `--accent-2`)
- Update the contact form mailto target in `script.js`

## Suggested upsells (when you pitch)

- “Events” page with calendar + signup
- “Inventory highlights” page (featured singles / sealed) + request form
- Newsletter / SMS reminders
- Google Business Profile optimization + review links
- Simple e-commerce (gift cards, sealed, merch) if they’re ready

## Pitch outline (quick)

1. Open on your phone and scroll: hours, directions, events, contact.
2. Ask: “What questions do customers call you about most?”
3. Offer: “I can have this live with your real branding/photos this week.”
4. Close with options:
   - Simple (single page + contact)
   - Standard (events page + updates)
   - Pro (inventory highlights + signup + analytics)
