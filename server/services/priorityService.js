// Base severity per category (max 25 points) — how disruptive/dangerous
// this class of civic issue typically is.
const CATEGORY_SEVERITY = {
  Pothole: 20,
  "Road Damage": 22,
  "Broken Streetlight": 15,
  Garbage: 12,
  "Water Leakage": 18,
  "Traffic Issue": 19,
  "Fallen Tree": 21,
  Other: 10,
};

const LOCATION_KEYWORDS = [
  { keywords: ["school", "hospital", "clinic"], points: 15 },
  { keywords: ["junction", "signal", "circle", "bus stand", "bus stop", "market"], points: 12 },
  { keywords: ["main road", "highway", "flyover"], points: 10 },
  { keywords: ["colony", "street", "nagar", "layout"], points: 6 },
];

function severityScore(category) {
  return CATEGORY_SEVERITY[category] ?? CATEGORY_SEVERITY.Other;
}

function affectedUsersScore(supportCount) {
  // up to 30 points, ~2 pts per additional citizen report, capped
  return Math.min(30, Math.round(supportCount * 2));
}

function ageScore(createdAt) {
  const days = (Date.now() - new Date(createdAt).getTime()) / (1000 * 60 * 60 * 24);
  // up to 15 points, grows with unresolved age
  return Math.min(15, Math.round(days * 1.5));
}

function locationImportanceScore(address = "", description = "") {
  const text = `${address} ${description}`.toLowerCase();
  let best = 4; // baseline residential importance
  for (const entry of LOCATION_KEYWORDS) {
    if (entry.keywords.some((k) => text.includes(k))) {
      best = Math.max(best, entry.points);
    }
  }
  return best;
}

function priorityLabel(score) {
  if (score >= 80) return "CRITICAL";
  if (score >= 60) return "HIGH";
  if (score >= 35) return "MEDIUM";
  return "LOW";
}

// recurrenceScore is computed by recurrenceService and passed in (0-15)
function computePriority(incident, recurrenceScore = 0) {
  const severity = severityScore(incident.category);
  const affected = affectedUsersScore(incident.supportCount);
  const age = ageScore(incident.createdAt);
  const location = locationImportanceScore(incident.location?.address, incident.description);
  const recurrence = Math.min(15, Math.round(recurrenceScore));

  const total = Math.min(100, severity + affected + recurrence + age + location);

  return {
    severityScore: severity,
    affectedScore: affected,
    ageScore: age,
    locationScore: location,
    recurrenceScore: recurrence,
    priorityScore: total,
    priorityLabel: priorityLabel(total),
  };
}

module.exports = { computePriority, severityScore, affectedUsersScore, ageScore, locationImportanceScore, priorityLabel };
