import { execa } from "execa";
import ora from "ora";

export async function runPostInstall({ projectName, installDeps, gitInit }) {
  const cwd = projectName;

  if (installDeps) {
    const spinner = ora("Installing dependencies...").start();
    await execa("npm", ["install"], { cwd });
    spinner.succeed("Dependencies installed");
  }

  if (gitInit) {
    const spinner = ora("Initializing git...").start();
    await execa("git", ["init"], { cwd });
    await execa("git", ["add", "."], { cwd });
    await execa("git", ["commit", "-m", "Initial commit"], { cwd });
    spinner.succeed("Git initialized");
  }
}
