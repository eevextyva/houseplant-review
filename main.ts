import { mkdirSync, writeFileSync } from "node:fs";

const line = "Strong energy during onboarding, then extended disappearances, back-row lighting, crisis-only watering, and yellowing leaves filed as a 'seasonal pivot' — rating: Needs Improvement; application to manage basil denied.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n");
console.log(line);
