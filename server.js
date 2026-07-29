// server.js
// Entry point: wires up view engine, sessions, static files, and routes.

require("dotenv").config();
const path = require("path");
const express = require("express");
const session = require("express-session");

const { attachUserToLocals } = require("./middleware/auth");
const productRoutes = require("./routes/products");
const authRoutes = require("./routes/auth");
const cartRoutes = require("./routes/cart");
const orderRoutes = require("./routes/orders");

const app = express();
const PORT = process.env.PORT || 3000;

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

// Note: express-session's default MemoryStore is used here, which is fine
// for local development / a single-instance demo like this internship
// submission. For a real production deployment, swap in a persistent
// store (e.g. a Redis or database-backed session store) instead.
app.use(
  session({
    secret: process.env.SESSION_SECRET || "codealpha-dev-secret-change-me",
    resave: false,
    saveUninitialized: false,
    cookie: { maxAge: 1000 * 60 * 60 * 24 * 7 }, // 1 week
  })
);

app.use(attachUserToLocals);

// Small helper available in every EJS template: formatPrice(1999) -> "$19.99"
app.locals.formatPrice = (cents) => `$${(cents / 100).toFixed(2)}`;

app.use("/", productRoutes);
app.use("/", authRoutes);
app.use("/", cartRoutes);
app.use("/", orderRoutes);

// Catch-all 404
app.use((req, res) => {
  res.status(404).render("404");
});

app.listen(PORT, () => {
  console.log(`Trailhead store running at http://localhost:${PORT}`);
});
