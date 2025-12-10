# Turno Vehicle Inventory – Full-Stack Assignment

A complete Vehicle Inventory Management System built using:
- **Frontend:** React + Vite + TailwindCSS
- **Backend:** Node.js + Express + In-Memory Database

**Features:** Vehicle listing, filtering, details, wishlist, bookings, admin add vehicle, dashboard summaries

---

## 📁 Project Structure

```
/turno-assignment
│
├── /backend
│   ├── src
│   │   ├── controllers
│   │   ├── routes
│   │   ├── models
│   │   ├── db
│   │   ├── data
│   │   ├── app.js
│   │   └── seed.js
│   ├── package.json
│   └── README.md (optional)
│
└── /frontend
    ├── src
    ├── public
    ├── package.json
    └── README.md (optional)
```

---

## 🚀 Features

### ⭐ Frontend (React + Vite)

- View all vehicles in a beautiful card layout
- **Filter by:**
  - Brand
  - Fuel type
  - Price range
- View detailed vehicle page
- Wishlist any vehicle
- Book a vehicle with a form
- Admin can add new vehicles
- **Dashboard showing:**
  - Total vehicles per brand

### ⭐ Backend (Node + Express + In-Memory Database)

- Fully functional REST API
- Data stored in memory (fast & simple for assignment)
- Seed script loads 20+ vehicles
- **CRUD for:**
  - Vehicles
  - Bookmarks (wishlist)
  - Bookings
- Dashboard summary endpoint

---

## 🔧 Backend Setup

### 📥 Install Dependencies

```bash
cd backend
npm install
```

### ▶️ Start Backend

```bash
npm run dev
```

Backend runs at: **http://localhost:5000**

Seeds the database with 20 vehicles at startup.

---

## 📡 Backend API Endpoints

### 🚗 Vehicles

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/vehicles` | Get all vehicles |
| GET | `/api/vehicles?brand=Tata&fuel=Petrol` | Filter vehicles |
| GET | `/api/vehicles/:id` | Get single vehicle |
| POST | `/api/vehicles` | Add new vehicle |
| GET | `/api/vehicles/summary` | Brand-wise counts |

### ❤️ Wishlist (Bookmarks)

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/bookmarks` | Get all bookmarks |
| POST | `/api/bookmarks` | Add bookmark |
| DELETE | `/api/bookmarks/:id` | Remove bookmark |

### 📞 Bookings

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/bookings` | Get all bookings |
| POST | `/api/bookings` | Book a vehicle |

---

## 🖥️ Frontend Setup

### 📥 Install Dependencies

```bash
cd frontend
npm install
```

### ▶️ Start Frontend

```bash
npm run dev
```

Frontend runs at: **http://localhost:5173**

---

## 🎨 Frontend UI Modules

- ✔ **Vehicle List Page** - Displays all vehicles with filtering options
- ✔ **Vehicle Details Page** - Shows detailed information, specs, and booking form
- ✔ **Wishlist Page** - Displays wishlist items using the same vehicle card UI
- ✔ **Bookings Page** - Displays all booked vehicles
- ✔ **Admin Add Vehicle** - Form to add vehicles with validation
- ✔ **Dashboard Summary** - Uses `/api/vehicles/summary` to show number of vehicles per brand

---

## 🛠️ Tech Stack

### 🔹 Frontend

- React.js
- Vite
- TailwindCSS
- React Router
- Fetch API

### 🔹 Backend

- Node.js
- Express.js
- In-memory database (custom)
- Modular controllers
- Clean routing structure

---


