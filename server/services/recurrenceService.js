const { Incidents } = require("../models/Incident");
const { distanceMeters } = require("./similarityUtils");

const AREA_RADIUS_M = 400;

// Looks at ALL incidents (resolved + open) of the same category near this
// incident's location to see how often this problem keeps coming back.
function computeRecurrence(incident) {
  const all = Incidents.all();
  const related = all.filter((inc) => {
    if (inc.category !== incident.category) return false;
    const d = distanceMeters(
      inc.location.latitude,
      inc.location.longitude,
      incident.location.latitude,
      incident.location.longitude
    );
    return d <= AREA_RADIUS_M;
  });

  const occurrences = related.length;
  const dates = related.map((r) => new Date(r.createdAt).getTime());
  const spanDays =
    dates.length > 1 ? Math.round((Math.max(...dates) - Math.min(...dates)) / (1000 * 60 * 60 * 24)) : 0;

  // risk grows with occurrences, saturates around 8+ recurrences
  const riskPercent = Math.min(100, Math.round((occurrences / 8) * 100));
  // 0-15 points contribution to the priority score
  const score = Math.min(15, Math.round((occurrences - 1) * 2.5));

  return {
    occurrences,
    spanDays,
    riskPercent,
    score: Math.max(0, score),
    relatedIncidentIds: related.map((r) => r.id),
  };
}

// For the admin "recurring problems" panel — groups by category + rough
// area and flags ones with 3+ occurrences.
function findRecurringHotspots() {
  const all = Incidents.all();
  const groups = new Map();

  for (const inc of all) {
    // bucket by category + rounded coords (~100m grid) to group nearby incidents
    const key = `${inc.category}|${inc.location.latitude.toFixed(3)}|${inc.location.longitude.toFixed(3)}`;
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key).push(inc);
  }

  const results = [];
  for (const [, incidents] of groups) {
    if (incidents.length < 2) continue;
    const dates = incidents.map((i) => new Date(i.createdAt).getTime());
    const spanDays = Math.round((Math.max(...dates) - Math.min(...dates)) / (1000 * 60 * 60 * 24));
    results.push({
      category: incidents[0].category,
      area: incidents[0].location.address,
      occurrences: incidents.length,
      spanDays,
      riskPercent: Math.min(100, Math.round((incidents.length / 8) * 100)),
      incidentIds: incidents.map((i) => i.id),
    });
  }

  return results.sort((a, b) => b.occurrences - a.occurrences);
}

module.exports = { computeRecurrence, findRecurringHotspots };
