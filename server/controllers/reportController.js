const { Reports, createReport, CATEGORIES } = require("../models/Report");
const { Incidents, createIncident } = require("../models/Incident");
const { createNotification } = require("../models/Notification");
const { clusterReport } = require("../services/clusteringService");
const { computeRecurrence } = require("../services/recurrenceService");
const { computePriority } = require("../services/priorityService");

function recomputeIncidentScores(incidentId) {
  const incident = Incidents.findById(incidentId);
  if (!incident) return null;
  const recurrence = computeRecurrence(incident);
  const priority = computePriority(incident, recurrence.score);
  return Incidents.updateById(incidentId, {
    severityScore: priority.severityScore,
    priorityScore: priority.priorityScore,
    recurrenceScore: recurrence.score,
  });
}

async function create(req, res) {
  try {
    const { category, description, image, latitude, longitude, address } = req.body;
    if (!category || !description || latitude == null || longitude == null) {
      return res.status(400).json({ message: "category, description, latitude and longitude are required" });
    }
    if (!CATEGORIES.includes(category)) {
      return res.status(400).json({ message: `category must be one of: ${CATEGORIES.join(", ")}` });
    }

    const report = createReport({
      userId: req.user.id,
      category,
      description,
      image,
      latitude,
      longitude,
      address,
    });

    const clusterResult = clusterReport(report, { createIncident });
    const updatedIncident = recomputeIncidentScores(clusterResult.incident.id);

    createNotification({
      userId: req.user.id,
      title: clusterResult.merged ? "You supported an existing issue" : "Report received",
      message: clusterResult.merged
        ? `Your report was merged with ${clusterResult.incident.supportCount - 1} other report(s) on the same issue.`
        : "A new civic incident has been created from your report and is under review.",
      type: "REPORT_UPDATE",
    });

    res.status(201).json({
      report: Reports.findById(report.id),
      incident: updatedIncident,
      merged: clusterResult.merged,
      similarity: Math.round(clusterResult.similarity * 100),
    });
  } catch (err) {
    res.status(500).json({ message: "Failed to create report", error: err.message });
  }
}

function list(req, res) {
  const { mine } = req.query;
  let reports = Reports.all();
  if (mine === "true") {
    reports = reports.filter((r) => r.userId === req.user.id);
  }
  res.json({ reports: reports.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)) });
}

function getById(req, res) {
  const report = Reports.findById(req.params.id);
  if (!report) return res.status(404).json({ message: "Report not found" });
  res.json({ report });
}

function remove(req, res) {
  const report = Reports.findById(req.params.id);
  if (!report) return res.status(404).json({ message: "Report not found" });
  if (report.userId !== req.user.id && req.user.role === "CITIZEN") {
    return res.status(403).json({ message: "You can only delete your own reports" });
  }
  Reports.deleteById(req.params.id);
  res.json({ message: "Report deleted" });
}

module.exports = { create, list, getById, remove, recomputeIncidentScores, CATEGORIES };
