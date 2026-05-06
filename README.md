# Angels in My Kitchen Website Demo

Premium mobile-first website demo for **Angels in My Kitchen**, built with Next.js App Router, TypeScript, Tailwind CSS, Framer Motion and lucide-react. The demo includes both dark and light modes.

## Run Locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Edit Business Details

All editable business content lives in:

```txt
lib/business-config.ts
```

Update the business name, phone number, WhatsApp number, address, hours, reviews, popular items, social links and placeholder notes there. The page pulls from this file automatically.

## Replace Images

Downloaded images are stored in:

```txt
public/assets
```

To replace them:

1. Add new image files to `public/assets`.
2. Update the matching image paths in `lib/business-config.ts`.
3. Keep paths in this format: `/assets/your-image.jpg`.

The current images are real public profile/listing photos found while researching the business and stored locally. Menu categories and popular-item cards also use cake and dessert photos so the page does not feel empty. For a final client handoff, replace them with owner-approved high-resolution photos and videos.

## Deploy on Vercel

1. Push this project to GitHub.
2. Import the repository in Vercel.
3. Keep the default framework setting as Next.js.
4. Click Deploy.

No backend, database, payment gateway or admin panel is required.

## Client Pitch

This website upgrades Angels in My Kitchen from a listing-only presence into a polished ordering-focused experience. The dual-mode premium design gives the brand a richer dessert-shop feel, highlights real photos, public trust signals, menu categories, popular cakes and pastries, quick WhatsApp ordering, click-to-call actions, Google Maps directions and clear opening hours. The result is a more professional first impression that can help turn mobile visitors into cake orders, party enquiries and repeat customers.

## Research Notes

The Google shortlink resolves to the business name **Angels in My Kitchen**. Accessible public sources confirmed the business category, Delhi-NCR bakery positioning, Defence Colony address, phone, public hours, popular items, review snippets, service options, outlet context and photos. Public listings differ on opening time, so the final site should confirm current hours with the owner before launch.
