import pkg from "./config.js";
const { totalCourseHours, hoursPerSession } = pkg;

const sessionCount = Number(process.argv[2]);

if (isNaN(sessionCount) || sessionCount <= 0) {
  console.log("Please provide a valid session count.");
  process.exit(1);
}

const totalStudyTime = sessionCount * hoursPerSession;

const progressPercentage = Math.min(
  (totalStudyTime / totalCourseHours) * 100,
  100
);

if (progressPercentage < 25) {
  console.log("Keep going! Every session counts.");
} 
else if (progressPercentage >= 25 && progressPercentage <= 50) {
  console.log("Great progress! You're building momentum.");
} 
else if (progressPercentage > 50 && progressPercentage <= 75) {
  console.log("Halfway there! Stay consistent.");
} 
else {
  console.log("Amazing work! You're almost done!");
}
