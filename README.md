# 🌆 CityPulse

**Turning Citizen Reports into Actionable City Intelligence**

A full-stack civic-reporting platform: citizens report problems (potholes,
broken streetlights, garbage, etc.), and CityPulse automatically clusters
duplicate reports into a single **civic incident**, scores it by priority,
detects recurring problem hotspots, and gives city admins a control-room
dashboard to manage it all.

> 100 people reporting the same pothole → 1 detected civic incident.
> That's the core idea this prototype demonstrates end-to-end.

---

## What's included

- **Backend** (`/server`) — Node.js + Express API
  - JWT auth (citizen / admin roles)
  - Report → Incident **clustering engine** (location + text similarity)
  - **Priority scoring model** (severity + affected users + recurrence + age + location importance)
  - **Recurrence detection** (flags repeat problems in the same area over time)
  - Admin endpoints: dashboard stats, heatmap hotspots, duplicate-merge suggestions, analytics
  - Data is stored in a JSON file (`server/data/db.json`) shaped exactly like the
    MongoDB collections described in the spec — swap `server/config/db.js` for a
    real Mongoose connection later with no changes needed elsewhere in the app.

- **Frontend** (`/client`) — React (Vite) + Tailwind CSS
  - Citizen app: home feed of nearby issues, report-an-issue flow, incident details
    with a "Support This Issue" button, my-reports view
  - Admin control room: dashboard, live civic heatmap (Leaflet), intelligence panel
    (duplicate detection + merge, recurring-problem alerts), analytics (Recharts)

Demo data is pre-seeded, including the exact "4 citizens report the same pothole
near a bus stop" clustering scenario from the original brief.

---

## Running it

You need [Node.js](https://nodejs.org) 18+ installed.

### 1. Backend

```bash
cd server
npm install
npm run seed     # populates demo data (users, reports, incidents)
npm run dev       # starts API on http://localhost:5000
```

### 2. Frontend

In a second terminal:

```bash
cd client
npm install
npm run dev       # starts app on http://localhost:5173
```

Open **http://localhost:5173** — the dev server proxies `/api` to the backend automatically.

### Demo logins (password for all: `password123`)

| Role    | Email                      |
|---------|-----------------------------|
| Citizen | `arun.kumar@example.com`    |
| Admin   | `admin@citypulse.gov`       |

(The login screen also has one-click "Citizen demo" / "Admin demo" buttons that fill these in.)

---

## Try the core demo flow

1. Log in as a **citizen** → tap **Report an Issue** → pick "Pothole" → describe
   it as being "near the bus stop" in RS Puram → submit.
2. Because 4 similar pothole reports already exist near that location, your report
   gets **merged automatically** instead of creating a duplicate — you'll see the
   merge message and similarity score.
3. Log out, log in as **admin** → open **Intelligence** → see duplicate-merge
   suggestions and the recurring-garbage-problem alert (5 occurrences over ~2 months) →
   try merging two suggested incidents.
4. Check **Civic Heatmap** for the color-coded risk map, and **Analytics** for
   category distribution and monthly trend charts.

---

## Project structure

```
CITYPULSE/
├── client/          # React frontend (Vite + Tailwind + Leaflet + Recharts)
│   └── src/
│       ├── pages/         # Login, Home, ReportIssue, IncidentDetails, AdminDashboard, Heatmap, Intelligence, Analytics...
│       ├── components/    # Navbar, Sidebar, IssueCard, PriorityBadge, MapView, ConvergencePulse...
│       ├── context/        # AuthContext
│       └── services/api.js
│
├── server/           # Express backend
│   ├── models/            # User, Report, Incident, Notification
│   ├── controllers/       # auth, report, incident, admin
│   ├── services/           # clusteringService, priorityService, recurrenceService
│   ├── routes/
│   ├── middleware/authMiddleware.js
│   ├── config/db.js        # JSON-file data layer (Mongo-shaped, swappable)
│   ├── seed.js             # demo data generator
│   └── server.js
│
└── README.md (this file)
```

## How the intelligence layer works

- **Clustering**: a new report is compared against open incidents of the same
  category. Similarity = 70% GPS proximity (within ~500m) + 30% description text
  overlap (Jaccard similarity on keywords). Above a 0.45 threshold, it merges;
  otherwise it becomes a new incident.
- **Priority score** (0–100): severity (category-based, up to 25) + affected
  citizens (up to 30) + recurrence (up to 15) + complaint age (up to 15) +
  location importance — e.g. near a school/hospital/junction (up to 15).
- **Recurrence detection**: groups incidents of the same category within ~400m
  of each other across all time to compute an occurrence count and risk %.

## Notes on scope

This is a working, demo-ready prototype built for a hackathon/college submission —
not a production deployment. Swaps you'd make for production: a real MongoDB
connection, image uploads to cloud storage instead of base64, and a proper
password-reset/email flow.
