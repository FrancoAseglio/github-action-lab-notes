const fs = require("node:fs");

const name = process.env.INPUT_NAME?.trim();
const outputFile = process.env.GITHUB_OUTPUT;

if (!name || /[\r\n]/.test(name)) {
  console.error('The "name" input must be a non-empty, single-line value.');
  process.exitCode = 1;
} else if (!outputFile) {
  console.error("GITHUB_OUTPUT is not set.");
  process.exitCode = 1;
} else {
  const greeting = `Hello, ${name}!`;
  console.log(greeting);
  fs.appendFileSync(outputFile, `greeting=${greeting}\n`, "utf8");
}
