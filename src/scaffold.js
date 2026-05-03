import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import degit from "degit";
import ora from "ora";
import { copyFolder } from "./utils.js";

export async function scaffold({ projectName, template }) {
  const spinner = ora("Scaffolding project...").start();

  const __dirname = path.dirname(fileURLToPath(import.meta.url));
  const localTemplatePath = path.join(__dirname, "..", "templates", template);

  const isLocal = fs.existsSync(localTemplatePath);

  if (isLocal) {
    // Copy local template
    await copyFolder(localTemplatePath, projectName);
    spinner.succeed("Project scaffolded from local template");
  } else {
    // Clone remote template
    const emitter = degit(template, { force: true });
    await emitter.clone(projectName);
    spinner.succeed("Project scaffolded from remote template");
  }
}
