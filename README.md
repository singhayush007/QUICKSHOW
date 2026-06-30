# 🎬 QuickShow — Full Stack Movie Ticket Booking App

<div align="center">

![GitHub stars](https://img.shields.io/github/stars/singhayush007/QuickShow-FullStack?style=flat-square)
![GitHub forks](https://img.shields.io/github/forks/singhayush007/QuickShow-FullStack?style=flat-square)
![GitHub issues](https://img.shields.io/github/issues/singhayush007/QuickShow-FullStack?style=flat-square)
![License](https://img.shields.io/badge/license-MIT-green?style=flat-square)
![Made with React](https://img.shields.io/badge/Stack-React_+_Node.js-61DAFB?style=flat-square&logo=react&logoColor=white)

**A production-ready full-stack movie ticket booking app built with React, Node.js, Express, MongoDB, Clerk Auth, Razorpay, and Inngest.**

[🐛 Report Bug](https://github.com/singhayush007/QuickShow-FullStack/issues) · [✨ Request Feature](https://github.com/singhayush007/QuickShow-FullStack/issues)

</div>

---

## 📸 Screenshot

<div align="center">
  <img src="client/src/assets/Quickshow.png" alt="QuickShow Screenshot" width="100%" style="border-radius: 12px; border: 1px solid #e5e7eb;" />
</div>

---

## 📋 Table of Contents

- [About](#-about)
- [Features](#-features)
- [Tech Stack](#-tech-stack)
- [Folder Structure](#️-folder-structure)
- [Getting Started](#-getting-started)
- [Environment Variables](#-environment-variables)
- [Running the App](#️-running-the-app)
- [Deployment](#️-deployment)
- [Contributing](#-contributing)
- [License](#-license)

---

## 🧠 About

**QuickShow** is a full-stack movie ticket booking web application where users can browse movies, view showtimes, select seats, and book tickets online. Authentication is handled by Clerk with social login support. Payments are processed via Razorpay. Background jobs like booking confirmation emails are powered by Inngest, and movie data is fetched from the TMDB API.

---

## ✨ Features

- 🔐 **Clerk Authentication** — Secure sign-up/sign-in with social login (Google, etc.)
- 🎥 **Movie Browsing** — Browse trending and upcoming movies powered by TMDB API
- 🎞️ **Trailers Section** — Watch movie trailers directly in the app
- 🗓️ **Show Scheduling** — Admin can add shows with dates, times, and seat pricing
- 💺 **Seat Selection** — Interactive seat layout with real-time availability
- 💳 **Razorpay Payments** — Secure online payments with test mode support
- 📧 **Email Confirmations** — Automated booking confirmation emails via Nodemailer + Inngest
- ❤️ **Favorites** — Users can save favorite movies
- 📋 **My Bookings** — Users can view all their past and upcoming bookings
- 🛠️ **Admin Dashboard** — Manage shows, view bookings, and track revenue
- 📱 **Responsive Design** — Fully responsive UI built with Tailwind CSS
- ☁️ **Vercel Ready** — Both client and server configured for Vercel deployment

---

## 🛠 Tech Stack

| Category | Technology |
|----------|-----------|
| Frontend Framework | React 19 |
| Routing | React Router DOM v7 |
| State Management | React Context API |
| Backend | Node.js + Express 5 |
| Database | MongoDB + Mongoose |
| Authentication | Clerk |
| Payments | Razorpay |
| Background Jobs | Inngest |
| Email | Nodemailer (SMTP) |
| Movie Data | TMDB API |
| Styling | Tailwind CSS v4 |
| Notifications | React Hot Toast |
| Build Tool | Vite |
| Deployment | Vercel |

---

## 🗂️ Folder Structure

```
QuickShow-FullStack/
│
├── client/                          # React frontend (Vite)
│   ├── public/
│   ├── src/
│   │   ├── assets/                  # Images, icons, assets.js barrel
│   │   ├── components/              # Reusable UI components
│   │   │   ├── BlurCircle.jsx       # Decorative blur background
│   │   │   ├── DateSelect.jsx       # Show date selector
│   │   │   ├── FeaturedSection.jsx  # Featured movies section
│   │   │   ├── Footer.jsx           # Site footer
│   │   │   ├── HeroSection.jsx      # Hero banner with movie highlights
│   │   │   ├── Loading.jsx          # Loading spinner
│   │   │   ├── MovieCard.jsx        # Individual movie card
│   │   │   ├── Navbar.jsx           # Top navigation
│   │   │   ├── TrailersSection.jsx  # Movie trailers section
│   │   │   └── admin/               # Admin-specific components
│   │   │       ├── AdminNavbar.jsx
│   │   │       ├── AdminSidebar.jsx
│   │   │       └── Title.jsx
│   │   ├── context/                 # Global state
│   │   ├── lib/                     # Utility functions
│   │   ├── pages/                   # Route-level page components
│   │   │   ├── Home.jsx             # Landing page
│   │   │   ├── Movies.jsx           # All movies listing
│   │   │   ├── MovieDetails.jsx     # Movie detail & show timings
│   │   │   ├── SeatLayout.jsx       # Seat selection page
│   │   │   ├── MyBookings.jsx       # User's booking history
│   │   │   ├── Favorite.jsx         # User's favorite movies
│   │   │   └── admin/               # Admin pages
│   │   │       ├── Dashboard.jsx    # Admin overview & stats
│   │   │       ├── AddShows.jsx     # Add new movie shows
│   │   │       ├── ListShows.jsx    # View all shows
│   │   │       ├── ListBookings.jsx # View all bookings
│   │   │       └── Layout.jsx       # Admin layout wrapper
│   │   ├── App.jsx                  # Routes definition
│   │   ├── main.jsx                 # App entry point
│   │   └── index.css                # Global styles + Tailwind
│   ├── .env                         # Frontend env vars
│   ├── index.html
│   ├── vite.config.js
│   └── package.json
│
└── server/                          # Node.js + Express backend
    ├── configs/
    │   ├── db.js                    # MongoDB connection
    │   └── nodeMailer.js            # Nodemailer SMTP config
    ├── controllers/
    │   ├── adminController.js       # Admin dashboard & management
    │   ├── bookingController.js     # Booking creation & management
    │   ├── razorpayVerify.js        # Razorpay payment verification
    │   ├── showController.js        # Show listing & seat data
    │   ├── stripeWebhooks.js        # Stripe webhook handler
    │   └── userController.js        # User data & favorites
    ├── inngest/
    │   └── index.js                 # Inngest background job functions
    ├── middleware/                  # Express middleware
    ├── models/
    │   ├── Booking.js               # Booking schema
    │   ├── Movie.js                 # Movie schema
    │   ├── Show.js                  # Show schema (timings, seats, price)
    │   └── User.js                  # User schema
    ├── routes/
    │   ├── adminRoutes.js           # /api/admin/*
    │   ├── bookingRoutes.js         # /api/booking/*
    │   ├── showRoutes.js            # /api/show/*
    │   └── userRoutes.js            # /api/user/*
    ├── server.js                    # Express app entry point
    ├── .env                         # Backend env vars
    ├── vercel.json
    └── package.json
```

---

## 🚀 Getting Started

### Prerequisites

- Node.js 18+
- npm
- A [MongoDB Atlas](https://mongodb.com/atlas) cluster
- A [Clerk](https://clerk.com) account
- A [TMDB](https://www.themoviedb.org) API key
- A [Razorpay](https://razorpay.com) account
- A [Inngest](https://inngest.com) account

### 1. Clone the repository

```bash
git clone https://github.com/singhayush007/QuickShow-FullStack.git
cd QuickShow-FullStack
```

### 2. Install dependencies

```bash
# Install server dependencies
cd server && npm install

# Install client dependencies
cd ../client && npm install
```

### 3. Configure environment variables

Fill in the `.env` files for both `server/` and `client/` (see [Environment Variables](#-environment-variables) below).

### 4. Whitelist your IP on MongoDB Atlas

Go to **MongoDB Atlas → Network Access → Add IP Address** and add `0.0.0.0/0` for open access during development.

### 5. Run the app

```bash
# Terminal 1 — Backend
cd server && npm run server

# Terminal 2 — Frontend
cd client && npm run dev
```

Open [http://localhost:5173](http://localhost:5173) to view the app.

---

## 🔐 Environment Variables

### `server/.env`

```env
# MongoDB
MONGODB_URI=mongodb+srv://<user>:<password>@cluster0.xxxxx.mongodb.net

# Clerk Auth
CLERK_PUBLISHABLE_KEY=pk_test_xxxxxxxxxxxx
CLERK_SECRET_KEY=sk_test_xxxxxxxxxxxx

# TMDB Movie Data
TMDB_API_KEY=your_tmdb_api_key

# SMTP Email
SENDER_EMAIL=your@gmail.com
SMTP_USER=your@gmail.com
SMTP_PASS=your_gmail_app_password

# Inngest
INNGEST_EVENT_KEY=sk-inn-xxxxxxxxxx
INNGEST_SIGNING_KEY=signkey-prod-xxxxxxxxxx

# Razorpay
RAZORPAY_KEY_ID=rzp_test_xxxxxxxxxxxx
RAZORPAY_KEY_SECRET=your_razorpay_secret
```

### `client/.env`

```env
VITE_CURRENCY=₹
VITE_BASE_URL=http://localhost:3000
VITE_TMDB_IMAGE_BASE_URL=https://image.tmdb.org/t/p/original
VITE_CLERK_PUBLISHABLE_KEY=pk_test_xxxxxxxxxxxx
```

---

## ▶️ Running the App

```bash
# Development (run in separate terminals)
cd server && npm run server     # Backend on :3000
cd client && npm run dev        # Frontend on :5173

# Production build (client)
cd client && npm run build

# Lint (client)
cd client && npm run lint
```

---

## ☁️ Deployment

Both `client/` and `server/` include a `vercel.json` for Vercel deployment.

1. Push your code to GitHub
2. Create two Vercel projects — one for `client/`, one for `server/`
3. Set the **Root Directory** to `client` or `server` respectively
4. Add all environment variables in each Vercel project's settings
5. Update `VITE_BASE_URL` in the client `.env` to your deployed server URL
6. Vercel auto-deploys on every push to `main`

---

## 🤝 Contributing

Contributions are welcome! Please:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

---

## 📄 License

Distributed under the MIT License. See `LICENSE` for more information.
