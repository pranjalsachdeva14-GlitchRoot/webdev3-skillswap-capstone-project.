# SkillSwap — Peer-to-Peer Skill Exchange Platform

**Tagline:** Learn Together. Grow Together.

SkillSwap is a full-stack MERN application where students and learners teach skills they already know and learn new skills from peers — without exchanging money.

## Features
- **Authentication & Security:** JWT auth (HTTP-only cookies + Bearer header), bcrypt hashing, Helmet, CORS, rate limiting, role-based access control.
- **Unique Login & Theme Switcher:** Split-screen interactive login page + global Light/Dark mode toggle persisted in `localStorage`.
- **Skill Management & Discovery:** Add/edit/delete skills across 12 categories, search and filter by category and experience level.
- **Mutual Skill Matching:** Recommends peers who can teach what you want to learn AND want to learn what you teach, ranked by compatibility score.
- **Exchange Requests:** Send, accept, reject, cancel, and complete skill swaps with duplicate prevention.
- **Real-Time Messaging:** One-to-one chat powered by Socket.IO and persisted in MongoDB.
- **Learning Sessions, Reviews & Notifications:** Schedule 1-on-1 sessions, rate completed exchanges, and track notifications.
- **Admin Dashboard:** Platform metrics, user suspension/reactivation, and report moderation.

## Getting Started

### 1. Backend
```bash
cd backend
npm install
# Edit .env with your MongoDB Atlas URI and JWT_SECRET
npm run seed   # Optional: seed 10 demo users & 22 skills
npm run dev
```

### 2. Frontend
```bash
cd frontend
npm install
npm run dev
```

Open `http://localhost:5173`.

## Demo Credentials (after seeding)
- **Student:** `aarav@skillswap.com` / `Password123!`
- **Designer:** `priya@skillswap.com` / `Password123!`
- **Admin:** `admin@skillswap.com` / `Admin123!`
