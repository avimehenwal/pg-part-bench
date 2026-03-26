import fs from "fs";
import path from "path";
import dotenv from "dotenv";

export function loadEnvFiles() {
  const cwd = process.cwd();
  const files: string[] = [".env.local"];

  if ((process.env.NODE_ENV || "development") === "production") {
    files.push(".env.production");
  }

  const workspaceRootEnv = path.resolve(__dirname, "../../../../.env.local");
  const packageEnv = path.join(cwd, ".env.local");
  const primaryEnvPath = fs.existsSync(packageEnv) ? packageEnv : workspaceRootEnv;

  if (!fs.existsSync(primaryEnvPath)) {
    throw new Error(
      `Required environment file not found. Tried:\n  ${packageEnv}\n  ${workspaceRootEnv}\nCreate a .env.local file at the workspace root or package root and retry.`,
    );
  }

  for (const file of files) {
    const envPath = fs.existsSync(path.join(cwd, file))
      ? path.join(cwd, file)
      : path.resolve(__dirname, `../../../../${file}`);

    if (!fs.existsSync(envPath)) {
      continue;
    }

    const parsed = dotenv.parse(fs.readFileSync(envPath));
    for (const [key, value] of Object.entries(parsed)) {
      if (process.env[key] === undefined) {
        process.env[key] = value;
      }
    }
  }
}
