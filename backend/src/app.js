const express = require("express");
const cors = require("cors");

const seedDatabase = require("./seed");

// ROUTES
const vehicleRoutes = require("./routes/vehicles");
const bookmarkRoutes = require("./routes/bookmarks");
const bookingRoutes = require("./routes/bookings");

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());

// Seed in-memory database
seedDatabase();

// API routes
app.use("/api/vehicles", vehicleRoutes);
app.use("/api/bookmarks", bookmarkRoutes);
app.use("/api/bookings", bookingRoutes);

const PORT = 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});
