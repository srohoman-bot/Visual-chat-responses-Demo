const fs = require("node:fs");
const path = require("node:path");

const file = path.join(__dirname, "..", "bench", "results.json");
const { unit, runs } = JSON.parse(fs.readFileSync(file, "utf8"));

const median = (values) => {
  const sorted = [...values].sort((a, b) => a - b);
  const mid = Math.floor(sorted.length / 2);
  return sorted.length % 2 ? sorted[mid] : (sorted[mid - 1] + sorted[mid]) / 2;
};

const full = median(runs.map((r) => r.full));
const incremental = median(runs.map((r) => r.incremental));
const delta = ((incremental - full) / full) * 100;

console.log(`full:        ${full} ${unit}`);
console.log(`incremental: ${incremental} ${unit}`);
console.log(`delta:       ${delta.toFixed(1)}%`);
