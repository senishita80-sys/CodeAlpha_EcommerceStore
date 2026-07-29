# Trailhead — Simple E-Commerce Store

Built for the **CodeAlpha Full Stack Development Internship — Task 1**.

A small outdoor-gear storefront covering the required feature set: product
listings, product detail pages, a shopping cart, order processing/checkout,
and user registration & login, all backed by a real database.

## Tech stack

- **Backend:** Node.js + Express.js
- **Database:** SQLite (via `better-sqlite3` — a single local file, no setup needed)
- **Views:** EJS templates (server-rendered HTML) + plain CSS
- **Auth:** `express-session` for sessions, `bcryptjs` for password hashing

## Features

- Product listing with category filter chips and a search box
- Product detail page with quantity picker and related products
- Persistent shopping cart (stored per-user in the database, not just a cookie)
- Checkout flow that collects a shipping address, validates stock, creates an
  order, decrements product stock, and empties the cart
- Order history and a per-order detail/receipt page
- User registration and login with hashed passwords and session-based auth
- Guests are redirected to log in when they try to reach the cart, checkout,
  or orders pages, then sent back to where they were headed after logging in

## Project structure

```
CodeAlpha_EcommerceStore/
├── server.js              # App entry point (middleware, sessions, routes)
├── config/
│   ├── db.js               # SQLite connection + schema (CREATE TABLE ...)
│   └── seed.js              # Sample product data
├── middleware/
│   └── auth.js              # requireAuth / redirectIfAuthed / locals helper
├── routes/
│   ├── auth.js              # /register /login /logout
│   ├── products.js          # / (listing) /products/:id
│   ├── cart.js               # /cart /cart/add /cart/update /cart/remove
│   └── orders.js             # /checkout /orders /orders/:id
├── views/                   # EJS templates
│   └── partials/            # header.ejs / footer.ejs
├── public/css/style.css     # All styling
└── data/                    # SQLite database file lives here (gitignored)
```

## Running it locally

```bash
npm install       # install dependencies
npm run seed      # create the database and load sample products
npm start         # start the server
```

Then open **http://localhost:3000**.

Optional: copy `.env.example` to `.env` and set your own `SESSION_SECRET`
before deploying anywhere real.

## Notes on scope

- Sessions use `express-session`'s default in-memory store, which is fine
  for local development and a single-instance demo like this submission. A
  real deployment should swap in a persistent session store instead.
- Product images are hot-linked from Unsplash for demo purposes — swap in
  your own hosted images for a production catalog.
- There's no payment gateway integration (not required by the task); the
  checkout flow simulates order placement end-to-end (address → order →
  stock update → confirmation) without collecting real payment info.

## CodeAlpha submission checklist

- [ ] Push this code to a GitHub repo named `CodeAlpha_EcommerceStore`
- [ ] Record a short video walkthrough and post it on LinkedIn, tagging @CodeAlpha
- [ ] Submit the task via the CodeAlpha submission form shared in your WhatsApp group
