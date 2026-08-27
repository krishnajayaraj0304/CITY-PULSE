const { Incidents } = require("../models/Incident");
const { Reports } = require("../models/Report");
const { distanceMeters, textSimilarity, combinedSimilarity } = require("./similarityUtils");

const MERGE_THRESHOLD = 0.45; // combined similarity above this => same civic incident

// Finds the best-matching open incident for a new report, if any.
function findBestMatchingIncident(report) {
  const openIncidents = Incidents.find(
    (inc) => inc.category === report.category && inc.status !== "RESOLVED"
  );

  let best = null;
  let bestScore = 0;

  for (const incident of openIncidents) {
    const distM = distanceMeters(
      report.latitude,
      report.longitude,
      incident.location.latitude,
      incident.location.longitude
    );
    const textSim = textSimilarity(report.description, incident.description);
    const score = combinedSimilarity({ distM, textSim, sameCategory: true });

    if (score > bestScore) {
      bestScore = score;
      best = incident;
    }
  }

  if (best && bestScore >= MERGE_THRESHOLD) {
    return { incident: best, score: bestScore };
  }
  return null;
}

// Called after a report is created. Either merges it into an existing
// incident (increasing supportCount) or creates a brand-new incident.
function clusterReport(report, { createIncident }) {
  const match = findBestMatchingIncident(report);

  if (match) {
    const incident = match.incident;
    const updatedReportIds = [...incident.reportIds, report.id];
    const updated = Incidents.updateById(incident.id, {
      reportIds: updatedReportIds,
      supportCount: updatedReportIds.length,
    });
    Reports.updateById(report.id, { incidentId: incident.id, status: "UNDER_REVIEW" });
    return { incident: updated, merged: true, similarity: match.score };
  }

  const newIncident = createIncident({
    title: `${report.category} — ${report.address || "Unknown location"}`,
    category: report.category,
    description: report.description,
    location: {
      latitude: report.latitude,
      longitude: report.longitude,
      address: report.address,
    },
    reportIds: [report.id],
  });
  Reports.updateById(report.id, { incidentId: newIncident.id, status: "UNDER_REVIEW" });
  return { incident: newIncident, merged: false, similarity: 1 };
}

// For the admin "duplicate detection" panel: surfaces pairs/groups of
// reports across DIFFERENT incidents that look like they should be merged.
function findPotentialDuplicateIncidents() {
  const incidents = Incidents.find((inc) => inc.status !== "RESOLVED");
  const suggestions = [];

  for (let i = 0; i < incidents.length; i++) {
    for (let j = i + 1; j < incidents.length; j++) {
      const a = incidents[i];
      const b = incidents[j];
      if (a.category !== b.category) continue;

      const distM = distanceMeters(
        a.location.latitude,
        a.location.longitude,
        b.location.latitude,
        b.location.longitude
      );
      const textSim = textSimilarity(a.description, b.description);
      const score = combinedSimilarity({ distM, textSim, sameCategory: true });

      if (score >= 0.35) {
        suggestions.push({
          incidentA: a,
          incidentB: b,
          similarity: Math.round(score * 100),
        });
      }
    }
  }

  return suggestions.sort((x, y) => y.similarity - x.similarity);
}

module.exports = { clusterReport, findBestMatchingIncident, findPotentialDuplicateIncidents, MERGE_THRESHOLD };
