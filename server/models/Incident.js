const { v4: uuidv4 } = require("uuid");
const { collection } = require("../config/db");

const Incidents = collection("incidents");

function createIncident({ title, category, description, location, reportIds = [] }) {
  const incident = {
    id: uuidv4(),
    title,
    category,
    description,
    location, // { latitude, longitude, address }
    reportIds,
    supportCount: reportIds.length,
    severityScore: 0,
    priorityScore: 0,
    recurrenceScore: 0,
    status: "UNDER_REVIEW", // UNDER_REVIEW -> ASSIGNED -> IN_PROGRESS -> RESOLVED
    assignedTo: null,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    resolvedAt: null,
  };
  return Incidents.insert(incident);
}

module.exports = { Incidents, createIncident };
