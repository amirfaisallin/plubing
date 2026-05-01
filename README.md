# SwiftFlow Plumbing — MERN Stack Lead Gen Site

A full-featured plumber business website with:
- ✅ Online Booking Form (saves to MongoDB)
- ✅ Instant Quote Calculator (saves to MongoDB)
- ✅ Email notification on new booking (Nodemailer)
- ✅ 24/7 Emergency sticky call button
- ✅ Services, Reviews, Service Area sections

---

## Project Structure

```
swiftflow/
├── client/          → React frontend
│   └── src/
│       ├── components/
│       │   ├── Navbar.js
│       │   ├── Hero.js
│       │   ├── BookingForm.js
│       │   ├── Services.js
│       │   ├── QuoteCalculator.js
│       │   └── Reviews.js   (also exports ServiceArea, Footer, StickyCall)
│       ├── App.js
│       └── index.js
└── server/          → Express + MongoDB backend
    ├── models/
    │   ├── Booking.js
    │   └── Quote.js
    ├── routes/
    │   ├── bookings.js
    │   └── quotes.js
    ├── middleware/
    │   └── email.js
    └── index.js
```

---

## Setup & Run

### 1. Clone & Install

```bash
git clone <your-repo-url>
cd swiftflow
npm run install-all
```

### 2. Setup MongoDB

Install MongoDB locally OR use MongoDB Atlas (free):
- Go to https://www.mongodb.com/atlas
- Create free cluster → get connection string

### 3. Configure Environment

```bash
cd server
cp .env.example .env
```

Edit `server/.env`:
```
PORT=5000
MONGO_URI=mongodb://localhost:27017/swiftflow   # or Atlas URI
EMAIL_USER=your@gmail.com
EMAIL_PASS=your_gmail_app_password              # NOT your real password
OWNER_EMAIL=owner@yourbusiness.com
```

**Gmail App Password:** Google Account → Security → 2-Step Verification → App Passwords

### 4. Run Development

```bash
# From root folder
npm run dev
```

This runs both server (port 5000) and client (port 3000) together.

Open: http://localhost:3000

---

## API Endpoints

| Method | URL | Description |
|--------|-----|-------------|
| POST | /api/bookings | Create new booking |
| GET | /api/bookings | Get all bookings |
| POST | /api/quotes | Save quote request |

---

## Customize for a New Client

1. Find & replace "SwiftFlow Plumbing" → Client's business name
2. Replace "(512) 555-0199" → Real phone number
3. Update service area cities in `Reviews.js`
4. Update service prices in `Services.js`
5. Update stats in `Hero.js` (jobs done, rating etc.)

---

## Deploy

**Frontend (Vercel):**
```bash
cd client && npm run build
# Deploy /build folder to Vercel
```

**Backend (Railway / Render):**
- Push server/ folder
- Set environment variables in dashboard

---

## Git Push

```bash
git init
git add .
git commit -m "Initial SwiftFlow plumbing site"
git remote add origin https://github.com/YOUR_USERNAME/swiftflow-plumbing.git
git push -u origin main
```
