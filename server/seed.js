/* Populates data/db.json with demo users, reports and incidents so the
 * app has a realistic dataset the moment you run it. Run with:
 *   node seed.js
 */
const bcrypt = require("bcryptjs");
const { writeDb, ensureDb } = require("./config/db");
const { v4: uuidv4 } = require("uuid");

ensureDb();

function daysAgo(n) {
  const d = new Date();
  d.setDate(d.getDate() - n);
  return d.toISOString();
}

async function seed() {
  const passwordHash = await bcrypt.hash("password123", 10);

  const citizens = [
    "Arun Kumar", "Divya Priya", "Karthik Raj", "Meena Loganathan", "Suresh Babu",
    "Lakshmi Narayanan", "Prakash Chandran", "Anitha Selvam", "Vignesh Iyer", "Kavya Menon",
  ].map((name) => ({
    id: uuidv4(),
    name,
    email: `${name.toLowerCase().replace(/\s+/g, ".")}@example.com`,
    phone: "9" + Math.floor(100000000 + Math.random() * 899999999),
    passwordHash,
    role: "CITIZEN",
    createdAt: daysAgo(60),
  }));

  const admin = {
    id: uuidv4(),
    name: "City Admin",
    email: "admin@citypulse.gov",
    phone: "9876543210",
    passwordHash,
    role: "ADMIN",
    createdAt: daysAgo(90),
  };

  const users = [...citizens, admin];

  // Coimbatore-area coordinates for a realistic demo map
  const AREAS = [
    { name: "RS Puram, Coimbatore", lat: 11.0055, lng: 76.9528 },
    { name: "Gandhipuram, Coimbatore", lat: 11.0176, lng: 76.9674 },
    { name: "Peelamedu, Coimbatore", lat: 11.0296, lng: 77.0002 },
    { name: "Saibaba Colony, Coimbatore", lat: 11.0189, lng: 76.9366 },
    { name: "Ukkadam, Coimbatore", lat: 10.9908, lng: 76.9634 },
    { name: "Race Course, Coimbatore", lat: 11.0004, lng: 76.9663 },
  ];

  const reports = [];
  const incidents = [];
  const notifications = [];

  function jitter(v) {
    return v + (Math.random() - 0.5) * 0.001; // ~50m jitter
  }

  function makeIncidentWithReports({ category, area, descriptions, ageDaysStart, supportExtra = 0 }) {
    const incidentId = uuidv4();
    const reportIds = [];
    descriptions.forEach((desc, idx) => {
      const user = citizens[Math.floor(Math.random() * citizens.length)];
      const rid = uuidv4();
      reportIds.push(rid);
      reports.push({
        id: rid,
        userId: user.id,
        category,
        description: desc,
        image: null,
        latitude: jitter(area.lat),
        longitude: jitter(area.lng),
        address: area.name,
        incidentId,
        status: "UNDER_REVIEW",
        createdAt: daysAgo(ageDaysStart - idx),
        updatedAt: daysAgo(ageDaysStart - idx),
      });
    });

    incidents.push({
      id: incidentId,
      title: `${category} — ${area.name}`,
      category,
      description: descriptions[0],
      location: { latitude: area.lat, longitude: area.lng, address: area.name },
      reportIds,
      supportCount: reportIds.length + supportExtra,
      severityScore: 0,
      priorityScore: 0,
      recurrenceScore: 0,
      status: "UNDER_REVIEW",
      assignedTo: null,
      createdAt: daysAgo(ageDaysStart),
      updatedAt: daysAgo(ageDaysStart),
      resolvedAt: null,
    });

    return incidentId;
  }

  // The flagship clustering demo scenario from the pitch: multiple
  // citizens independently reporting the same pothole near a bus stop.
  makeIncidentWithReports({
    category: "Pothole",
    area: AREAS[0],
    ageDaysStart: 9,
    descriptions: [
      "Road has a huge pothole near the bus stop.",
      "Dangerous pothole near bus stand.",
      "Big pothole close to the bus shelter, almost caused an accident.",
      "There is a deep pothole near the bus stop, very risky at night.",
    ],
  });

  makeIncidentWithReports({
    category: "Broken Streetlight",
    area: AREAS[1],
    ageDaysStart: 5,
    descriptions: [
      "Streetlight not working near the junction.",
      "Street light damaged, road is dark at night.",
      "No light near the junction, feels unsafe.",
    ],
  });

  makeIncidentWithReports({
    category: "Garbage",
    area: AREAS[2],
    ageDaysStart: 14,
    descriptions: [
      "Garbage not collected for over a week near the market.",
      "Trash piling up outside the market, bad smell.",
    ],
  });

  // Recurring garbage problem in the same area over months (for recurrence demo)
  [70, 45, 20, 6].forEach((age, i) => {
    makeIncidentWithReports({
      category: "Garbage",
      area: AREAS[2],
      ageDaysStart: age,
      descriptions: [`Garbage overflow near market entrance, occurrence #${i + 1}.`],
    });
  });

  makeIncidentWithReports({
    category: "Water Leakage",
    area: AREAS[3],
    ageDaysStart: 3,
    descriptions: ["Water pipeline leaking near the colony entrance, wasting a lot of water."],
  });

  makeIncidentWithReports({
    category: "Road Damage",
    area: AREAS[4],
    ageDaysStart: 20,
    descriptions: [
      "Road near the bus terminus is completely damaged after rains.",
      "Road damage worsening near bus terminus, hard to drive.",
    ],
  });

  const resolvedId = makeIncidentWithReports({
    category: "Fallen Tree",
    area: AREAS[5],
    ageDaysStart: 12,
    descriptions: ["A large tree fell across the road near the race course after the storm."],
  });
  const resolvedIdx = incidents.findIndex((i) => i.id === resolvedId);
  incidents[resolvedIdx].status = "RESOLVED";
  incidents[resolvedIdx].resolvedAt = daysAgo(2);
  reports.filter((r) => r.incidentId === resolvedId).forEach((r) => (r.status = "RESOLVED"));

  makeIncidentWithReports({
    category: "Traffic Issue",
    area: AREAS[1],
    ageDaysStart: 1,
    descriptions: ["Heavy traffic jam every evening near Gandhipuram signal."],
  });

  const db = { users, reports, incidents, notifications };
  writeDb(db);

  // Now compute real severity/priority/recurrence scores for every seeded incident
  const { Incidents } = require("./models/Incident");
  const { computeRecurrence } = require("./services/recurrenceService");
  const { computePriority } = require("./services/priorityService");
  for (const inc of Incidents.all()) {
    const recurrence = computeRecurrence(inc);
    const priority = computePriority(inc, recurrence.score);
    Incidents.updateById(inc.id, {
      severityScore: priority.severityScore,
      priorityScore: priority.priorityScore,
      recurrenceScore: recurrence.score,
    });
  }

  console.log(`Seeded ${users.length} users, ${reports.length} reports, ${incidents.length} incidents.`);
  console.log(`\nDemo logins (password: password123):`);
  console.log(`  Admin:   admin@citypulse.gov`);
  console.log(`  Citizen: ${citizens[0].email}`);
}

seed();
