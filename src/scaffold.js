import degit from "degit";
import ora from "ora";
import path from "path";
import { fileURLToPath } from "url";

export async function scaffold({ projectName, template }) {
  const spinner = ora("Scaffolding project...").start();

  const __dirname = path.dirname(fileURLToPath(import.meta.url));
  const templateDir = path.join(__dirname, "..", "templates", template);

	// const emitter = degit("your-org/react-template");
  const emitter = degit(templateDir, { force: true });

  await emitter.clone(projectName);

  spinner.succeed("Project scaffolded");
}
