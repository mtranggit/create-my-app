import inquirer from "inquirer";

export async function runPrompts() {
  return inquirer.prompt([
    {
      type: "input",
      name: "projectName",
      message: "Project name:",
      default: "my-app"
    },
    {
      type: "select",
      name: "template",
      message: "Choose a template:",
      choices: [
        { name: "React App", value: "react" },
        { name: "React + TypeScript", value: "ts-react" },
        { name: "Node API", value: "api" },
        { name: "Node App", value: "node" },
        { name: "Monorepo (Turborepo)", value: "monorepo" }
      ]
    },
    {
      type: "confirm",
      name: "installDeps",
      message: "Install dependencies?",
      default: true
    },
    {
      type: "confirm",
      name: "gitInit",
      message: "Initialize git?",
      default: true
    }
  ]);
}
