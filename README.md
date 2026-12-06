# Make My Events — Guntur 🎉

Premium React website (frontend only) for **Make My Events**: weddings, **surprise events**, **pooja decors**, **plate decorations**, **saree-function theme alankaram**, ceremonies and flower jewellery.

Built with **React 18 + Vite**, **Framer Motion** (animations) and **Three.js / React-Three-Fiber** (3D hero).
Photos are stored on **Cloudinary**, uploaded from a password-protected `/admin` page.

---

## 1. Run it

```bash
npm install
cp .env.example .env      # then edit .env (see step 2)
npm run dev               # http://localhost:5173
```

Build for hosting: `npm run build` → upload the `dist/` folder.

## 2. Cloudinary setup (one time, ~5 minutes)

1. Create a free account at https://cloudinary.com and copy your **Cloud name** from the Dashboard.
2. **Settings → Upload → Upload presets → Add upload preset**
   - Signing mode: **Unsigned**
   - Preset name: e.g. `makemyevents_unsigned`
   - Save.
3. **Settings → Security → Restricted media types** → **uncheck “Resource list”** and save.
   (This lets the website read the list of gallery photos. Without it the gallery stays empty.)
4. Put the values in `.env`:

```env
VITE_CLOUDINARY_CLOUD_NAME=your_cloud_name
VITE_CLOUDINARY_UPLOAD_PRESET=makemyevents_unsigned
VITE_ADMIN_PASSWORD=YourStrongPassword
```

Restart `npm run dev` after editing `.env`.

## 3. Uploading photos

- Open **`/admin`** (there is also a small “Admin” link in the footer).
- Enter the password → pick a **category** (Surprise, Wedding, Saree, Pooja, Plates, Ceremony, Flowers) → optional caption → drop photos **or videos** (up to 100 MB each) → **Upload**.
- Photos appear on the **Gallery** page (filterable), in the “Recent work” section of the home page, and the newest photo of each category automatically becomes that **service card’s cover image**.
- New photos can take up to about 1 minute to appear because Cloudinary caches the list.
- **To delete** a photo: Cloudinary → Media Library → folder `makemyevents/…` → delete.

## 4. Editing content

| What | File |
|---|---|
| Phone numbers, WhatsApp, Instagram, city | `src/config.js` |
| Services, themes, surprise ideas, steps, About text, values, FAQs, testimonials | `src/data.js` |
| Numbers in the stats strip | `src/components/Stats.jsx` |
| Colours & fonts | top of `src/styles.css` |
| Hero video, default photos/videos, service cover fallbacks | `src/media.js` |
| Logo | `public/logo.jpg` |

## 5. Deploy

- **Netlify:** drag the `dist/` folder in, or connect the repo (build: `npm run build`, publish: `dist`). `public/_redirects` is included so `/admin` and `/gallery` work.
- **Vercel:** import the repo; `vercel.json` is included.
- Remember to add the three `VITE_…` variables in the host’s **Environment Variables** settings.

## ⚠️ About the admin password

This is a frontend-only site, so the password is built into the JavaScript and a technical visitor could find it. It keeps casual visitors out, but it's not real security. The worst someone could do is upload extra photos. You can delete those in Cloudinary and change the password or preset at any time. For stronger protection later, add a small backend or Netlify/Vercel password protection on `/admin`.
