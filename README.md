# Happy 💍 — Chennai Wedding Marketplace

A modern, end-to-end **MERN** wedding-vendor marketplace, focused on **Chennai**.
Discover venues, photographers, makeup artists, decorators, caterers and more —
shortlist favourites, read reviews, and send enquiries.

> Inspired by the *concept* of a wedding marketplace. All vendors, reviews and
> real-wedding stories are **original, fictional demo data** — nothing is scraped
> from any real site. The look & feel is a fresh, custom design.

---

## ✨ Features

- **12 vendor categories** × ~8 vendors each = a rich, browsable catalogue across 20+ Chennai areas
- **Search & filter** by category, area, budget, rating, with sorting & pagination
- **Vendor detail pages** — image gallery, packages, highlights, reviews, sticky enquiry card
- **Write reviews** (live aggregate rating recalculated server-side)
- **Enquiry capture** — leads saved to the database
- **Shortlist** — heart any vendor (synced to your account, or saved locally as a guest)
- **Accounts** — register / login with JWT
- **Real Weddings** — editorial inspiration stories
- **Fully responsive**, modern UI with a custom design system (serif display + clean sans, warm berry & gold palette)
- **Zero-setup database** — auto-starts an in-memory MongoDB if you don't have one

## 🧱 Tech stack

| Layer    | Tech |
|----------|------|
| Frontend | React 18, Vite, React Router, lucide-react |
| Backend  | Node, Express, Mongoose |
| Database | MongoDB (auto in-memory fallback via `mongodb-memory-server`) |
| Auth     | JWT + bcrypt |

## 📂 Structure

```
HF/
├── package.json          # root scripts (run both apps together)
├── server/               # Express + Mongoose API
│   └── src/
│       ├── config/db.js  # Mongo connection (+ in-memory fallback)
│       ├── models/       # Vendor, Category, Review, Enquiry, RealWedding, User
│       ├── routes/       # REST endpoints
│       ├── middleware/   # auth, error handling
│       └── seed/         # Chennai dataset + generator
└── client/               # React + Vite frontend
    └── src/
        ├── pages/        # Home, Vendors, VendorDetail, ...
        ├── components/   # Navbar, VendorCard, EnquiryForm, ...
        ├── context/      # Auth + Toast providers
        └── styles/       # design system
```

## 🚀 Getting started

From the project root (`HF/`):

```bash
# 1. Install everything (root + server + client)
npm run install:all

# 2. Start both the API and the web app together
npm run dev
```

Then open **http://localhost:5173**.

- The API runs on **http://localhost:5000** (health check at `/api/health`).
- On first boot the server **auto-seeds** the in-memory database, so the site is
  populated immediately — no MongoDB installation required.

### Using a real MongoDB (optional)

If you'd rather use a persistent database, copy the env file and set a URI:

```bash
cd server
cp .env.example .env
# set MONGODB_URI=mongodb://127.0.0.1:27017/happy
npm run seed     # populate it once
```

Then `npm run dev` from the root as usual.

## 🔌 API reference

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET  | `/api/health` | Service status |
| GET  | `/api/categories` | All categories + vendor counts |
| GET  | `/api/vendors` | List vendors (`category, area, q, maxPrice, minRating, sort, page`) |
| GET  | `/api/vendors/featured` | Homepage featured vendors |
| GET  | `/api/vendors/areas` | Distinct Chennai areas + counts |
| GET  | `/api/vendors/:slug` | Vendor detail + reviews + similar |
| POST | `/api/reviews` | Create a review |
| POST | `/api/enquiries` | Submit an enquiry (lead) |
| GET  | `/api/real-weddings` | Inspiration stories |
| POST | `/api/auth/register` · `/login` | Auth |
| GET/POST | `/api/auth/shortlist` | Manage shortlist (auth) |

## 📜 Scripts

| From root | Does |
|-----------|------|
| `npm run install:all` | Install root, server & client deps |
| `npm run dev` | Run API + web together (hot reload) |
| `npm run seed` | Re-seed the database |
| `npm run build` | Production build of the client |

---

Made with ♥ for Chennai weddings.
