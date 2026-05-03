#!/usr/bin/env node
import { runPrompts } from "./src/prompts.js";
import { scaffold } from "./src/scaffold.js";
import { runPostInstall } from "./src/postInstall.js";

async function main() {
  const options = await runPrompts();

  console.log(options)
  await scaffold(options);
  // await runPostInstall(options);

  console.log(`\n✨ All done! Your project is ready.\n`);
}

main().catch(err => {
  console.error("❌ Error:", err);
  process.exit(1);
});
