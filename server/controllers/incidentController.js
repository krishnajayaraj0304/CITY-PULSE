const { Incidents } = require("../models/Incident");
const { createNotification } = require("../models/Notification");
const { Reports } = require("../models/Report");
const { computeRecurrence } = require("../services/recurrenceService");
const { computePriority } = require("../services/priorityService");

function withDerivedFields(incident) {
  const priority = computePriority(incident, incident.recurrenceScore);
  return { ...incident, priorityLabel: priority.priorityLabel };
}

function list(req, res) {
  const { category, status, nearLat, nearLng, radius } = req.query;
  let incidents = Incidents.all();

  if (category) incidents = incidents.filter((i) => i.category === category);
  if (status) incidents = incidents.filter((i) => i.status === status);

  if (nearLat && nearLng) {
    const { distanceMeters } = require("../services/similarityUtils");
    const r = radius ? Number(radius) : 3000;
    incidents = incidents.filter(
      (i) =>
        distanceMeters(Number(nearLat), Number(nearLng), i.location.latitude, i.location.longitude) <= r
    );
  }

  incidents = incidents
    .map(withDerivedFields)
    .sort((a, b) => b.priorityScore - a.priorityScore);

  res.json({ incidents });
}

function getById(req, res) {
  const incident = Incidents.findById(req.params.id);
  if (!incident) return res.status(404).json({ message: "Incident not found" });
  const reports = Reports.find((r) => r.incidentId === incident.id);
  res.json({ incident: withDerivedFields(incident), reports });
}

function support(req, res) {
  const incident = Incidents.findById(req.params.id);
  if (!incident) return res.status(404).json({ message: "Incident not found" });

  const updated = Incidents.updateById(incident.id, {
    supportCount: incident.supportCount + 1,
  });
  const recurrence = computeRecurrence(updated);
  const priority = computePriority(updated, recurrence.score);
  const final = Incidents.updateById(incident.id, {
    priorityScore: priority.priorityScore,
    severityScore: priority.severityScore,
  });

  res.json({ incident: withDerivedFields(final) });
}

function updateStatus(req, res) {
  const { status, assignedTo } = req.body;
  const VALID = ["UNDER_REVIEW", "ASSIGNED", "IN_PROGRESS", "RESOLVED"];
  if (!VALID.includes(status)) {
    return res.status(400).json({ message: `status must be one of: ${VALID.join(", ")}` });
  }
  const incident = Incidents.findById(req.params.id);
  if (!incident) return res.status(404).json({ message: "Incident not found" });

  const updates = { status, assignedTo: assignedTo ?? incident.assignedTo };
  if (status === "RESOLVED") updates.resolvedAt = new Date().toISOString();

  const updated = Incidents.updateById(incident.id, updates);

  // notify all citizens who reported this incident
  const reports = Reports.find((r) => r.incidentId === incident.id);
  const notifiedUsers = new Set();
  for (const r of reports) {
    if (notifiedUsers.has(r.userId)) continue;
    notifiedUsers.add(r.userId);
    createNotification({
      userId: r.userId,
      title: `Issue status updated: ${status.replace("_", " ")}`,
      message: `Your reported issue "${incident.title}" is now ${status.replace("_", " ").toLowerCase()}.`,
      type: "STATUS_UPDATE",
    });
    Reports.updateById(r.id, { status });
  }

  res.json({ incident: withDerivedFields(updated) });
}

module.exports = { list, getById, support, updateStatus, withDerivedFields };
