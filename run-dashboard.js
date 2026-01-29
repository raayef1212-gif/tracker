import { execSync } from "child_process";

const sessionCount = process.argv[2];

if (!sessionCount) {
  console.log("Please provide session count.");
  process.exit(1);
}

console.log("===== STUDY DASHBOARD =====\n");

execSync(`node tracker.js ${sessionCount}`, { stdio: "inherit" });
execSync(`node motivate.js ${sessionCount}`, { stdio: "inherit" });
