import fs from "node:fs";

export function loadFile(filePath: string): string {
  const content = fs.readFileSync(filePath);
  return content.toString();
}

export function loadLines(filePath: string): string[] {
  return loadFile(filePath).trim().split("\n");
}
