// Haversine distance in meters between two lat/lng points
function distanceMeters(lat1, lon1, lat2, lon2) {
  const R = 6371000;
  const toRad = (d) => (d * Math.PI) / 180;
  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLon / 2) ** 2;
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
}

const STOPWORDS = new Set([
  "the", "a", "an", "is", "are", "was", "near", "at", "on", "in", "of", "to",
  "and", "for", "this", "that", "there", "it", "has", "have", "with", "by",
  "very", "so", "please", "problem", "issue",
]);

function tokenize(text) {
  return String(text || "")
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, " ")
    .split(/\s+/)
    .filter((w) => w.length > 2 && !STOPWORDS.has(w));
}

// Jaccard similarity between two word sets (0..1)
function textSimilarity(a, b) {
  const setA = new Set(tokenize(a));
  const setB = new Set(tokenize(b));
  if (setA.size === 0 || setB.size === 0) return 0;
  let intersection = 0;
  for (const w of setA) if (setB.has(w)) intersection++;
  const union = new Set([...setA, ...setB]).size;
  return intersection / union;
}

// Combined similarity score (0..1) used for clustering decisions.
// Weighs proximity heavily (civic issues are fundamentally location-bound)
// and description similarity secondarily.
function combinedSimilarity({ distM, textSim, sameCategory }) {
  if (!sameCategory) return 0;
  const proximityScore = Math.max(0, 1 - distM / 500); // 0 at 500m+, 1 at 0m
  return proximityScore * 0.7 + textSim * 0.3;
}

module.exports = { distanceMeters, textSimilarity, tokenize, combinedSimilarity };
