// The excuse, assembled from its moving parts so each claim stays reviewable.
import { mkdirSync, writeFileSync } from "node:fs";

const refusal = "I don't hardcode greetings:";
const justification =
  "the 400-line config lets us A/B test Hello, audit World,";
const escalation =
  "roll back enthusiasm, and feature-flag the punctuation pending Legal review.";

const excuse = [refusal, justification, escalation].join(" ");

// Guard the deliverable: one line, comfortably inside the character budget.
if (excuse.includes("\n") || excuse.length > 200) {
  throw new Error(`excuse out of spec: ${excuse.length} chars`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", excuse, "utf8");
