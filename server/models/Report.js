const { v4: uuidv4 } = require("uuid");
const { collection } = require("../config/db");

const Reports = collection("reports");

const CATEGORIES = [
  "Pothole",
  "Broken Streetlight",
  "Garbage",
  "Water Leakage",
  "Traffic Issue",
  "Road Damage",
  "Fallen Tree",
  "Other",
];

function createReport({ userId, category, description, image, latitude, longitude, address }) {
  const report = {
    id: uuidv4(),
    userId,
    category,
    description,
    image: image || null,
    latitude,
    longitude,
    address: address || "",
    incidentId: null,
    status: "PENDING", // PENDING -> UNDER_REVIEW -> ASSIGNED -> RESOLVED
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };
  return Reports.insert(report);
}

module.exports = { Reports, createReport, CATEGORIES };
