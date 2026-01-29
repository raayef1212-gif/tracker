import pkg from "./config.js";
const { totalCourseHours, hoursPerSession } = pkg;

// Read session count
const sessionsCompleted = Number(process.argv[2]);

if (isNaN(sessionsCompleted) || sessionsCompleted <= 0) {
  console.log("Please provide a valid number of sessions.");
  process.exit(1);
}

// Calculate study time
const studiedHours = sessionsCompleted * hoursPerSession;

// Calculate percentage (cap at 100)
const percentage = Math.min(
  (studiedHours / totalCourseHours) * 100,
  100
);

// Progress bar
const totalBlocks = 10;
const filledBlocks = Math.round((percentage / 100) * totalBlocks);
const emptyBlocks = totalBlocks - filledBlocks;

const progressBar =
  "█".repeat(filledBlocks) + "░".repeat(emptyBlocks);

// Output
console.log("📊 Study Progress Tracker");
console.log("-------------------------");
console.log("Sessions Completed:", sessionsCompleted);
console.log("Hours Studied:", studiedHours.toFixed(2));
console.log("Course Completion:", percentage.toFixed(2) + "%");
console.log("Progress:", progressBar);
