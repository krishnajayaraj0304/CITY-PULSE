const { Incidents } = require("../models/Incident");
const { Reports } = require("../models/Report");
const { withDerivedFields } = require("./incidentController");
const { findPotentialDuplicateIncidents } = require("../services/clusteringService");
const { findRecurringHotspots, computeRecurrence } = require("../services/recurrenceService");
const { computePriority } = require("../services/priorityService");

function dashboard(req, res) {
  const incidents = Incidents.all().map(withDerivedFields);

  const counts = { CRITICAL: 0, HIGH: 0, MEDIUM: 0, LOW: 0 };
  for (const inc of incidents) counts[inc.priorityLabel]++;

  const today = new Date().toDateString();
  const resolvedToday = incidents.filter(
    (i) => i.status === "RESOLVED" && i.resolvedAt && new Date(i.resolvedAt).toDateString() === today
  ).length;

  const pending = incidents.filter((i) => i.status === "UNDER_REVIEW").length;
  const inProgress = incidents.filter((i) => i.status === "ASSIGNED" || i.status === "IN_PROGRESS").length;

  res.json({
    totalIncidents: incidents.length,
    totalReports: Reports.all().length,
    byPriority: counts,
    resolvedToday,
    pending,
    inProgress,
    resolved: incidents.filter((i) => i.status === "RESOLVED").length,
  });
}

function hotspots(req, res) {
  const incidents = Incidents.all().map(withDerivedFields);

  // group incidents into rough grid cells to form "areas"
  const cells = new Map();
  for (const inc of incidents) {
    if (inc.status === "RESOLVED") continue;
    const key = `${inc.location.latitude.toFixed(2)}|${inc.location.longitude.toFixed(2)}`;
    if (!cells.has(key)) {
      cells.set(key, {
        latitude: inc.location.latitude,
        longitude: inc.location.longitude,
        address: inc.location.address,
        incidents: [],
      });
    }
    cells.get(key).incidents.push(inc);
  }

  const result = [...cells.values()].map((cell) => {
    const byCategory = {};
    let maxPriority = 0;
    for (const inc of cell.incidents) {
      byCategory[inc.category] = (byCategory[inc.category] || 0) + 1;
      maxPriority = Math.max(maxPriority, inc.priorityScore);
    }
    const topCategories = Object.entries(byCategory)
      .sort((a, b) => b[1] - a[1])
      .map(([category, count]) => ({ category, count }));

    return {
      latitude: cell.latitude,
      longitude: cell.longitude,
      address: cell.address,
      totalIncidents: cell.incidents.length,
      topCategories,
      riskLevel: maxPriority >= 80 ? "CRITICAL" : maxPriority >= 60 ? "HIGH" : maxPriority >= 35 ? "MEDIUM" : "LOW",
      maxPriority,
    };
  });

  res.json({ hotspots: result.sort((a, b) => b.maxPriority - a.maxPriority) });
}

function duplicates(req, res) {
  res.json({ suggestions: findPotentialDuplicateIncidents() });
}

function recurring(req, res) {
  res.json({ recurring: findRecurringHotspots() });
}

function analytics(req, res) {
  const incidents = Incidents.all();

  const byCategory = {};
  for (const inc of incidents) {
    byCategory[inc.category] = (byCategory[inc.category] || 0) + 1;
  }

  const resolved = incidents.filter((i) => i.status === "RESOLVED" && i.resolvedAt);
  const avgResolutionHours =
    resolved.length > 0
      ? Math.round(
          resolved.reduce((sum, i) => sum + (new Date(i.resolvedAt) - new Date(i.createdAt)), 0) /
            resolved.length /
            (1000 * 60 * 60)
        )
      : 0;

  const byMonth = {};
  for (const inc of incidents) {
    const month = new Date(inc.createdAt).toLocaleString("default", { month: "short", year: "2-digit" });
    byMonth[month] = (byMonth[month] || 0) + 1;
  }

  const areaCounts = {};
  for (const inc of incidents) {
    const area = inc.location.address || "Unknown";
    areaCounts[area] = (areaCounts[area] || 0) + 1;
  }
  const mostProblematicArea = Object.entries(areaCounts).sort((a, b) => b[1] - a[1])[0]?.[0] || "—";
  const mostFrequentIssue = Object.entries(byCategory).sort((a, b) => b[1] - a[1])[0]?.[0] || "—";

  res.json({
    categoryDistribution: Object.entries(byCategory).map(([category, count]) => ({ category, count })),
    monthlyIncidents: Object.entries(byMonth).map(([month, count]) => ({ month, count })),
    mostProblematicArea,
    mostFrequentIssue,
    avgResolutionHours,
    resolutionPercentage:
      incidents.length > 0 ? Math.round((resolved.length / incidents.length) * 100) : 0,
    totalIncidents: incidents.length,
  });
}

function mergeIncidents(req, res) {
  const { keepId, mergeId } = req.body;
  const keep = Incidents.findById(keepId);
  const merge = Incidents.findById(mergeId);
  if (!keep || !merge) return res.status(404).json({ message: "Incident not found" });
  if (keep.id === merge.id) return res.status(400).json({ message: "Cannot merge an incident with itself" });

  const mergedReportIds = [...new Set([...keep.reportIds, ...merge.reportIds])];
  Reports.find((r) => merge.reportIds.includes(r.id)).forEach((r) =>
    Reports.updateById(r.id, { incidentId: keep.id })
  );

  const updatedKeep = Incidents.updateById(keep.id, {
    reportIds: mergedReportIds,
    supportCount: mergedReportIds.length,
  });
  Incidents.updateById(merge.id, { status: "RESOLVED", resolvedAt: new Date().toISOString() });

  const recurrence = computeRecurrence(updatedKeep);
  const priority = computePriority(updatedKeep, recurrence.score);
  const final = Incidents.updateById(keep.id, {
    priorityScore: priority.priorityScore,
    severityScore: priority.severityScore,
    recurrenceScore: recurrence.score,
  });

  res.json({ incident: withDerivedFields(final) });
}

module.exports = { dashboard, hotspots, duplicates, recurring, analytics, mergeIncidents };
