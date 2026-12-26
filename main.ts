import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

// 用独立目录模拟评测，默认读取仓库根目录。
const root = process.env.MAKEFUN_BOT_DIR ?? fileURLToPath(new URL(".", import.meta.url));
const output = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const postPath = join(root, "POSTS.json");
const postPattern = /^https:\/\/(?:www\.)?(?:x\.com|twitter\.com)\/([A-Za-z0-9_]{1,15})\/status\/([0-9]+)\/?$/i;

function validate(text: string): void {
  const config = JSON.parse(text.replace(/^\uFEFF/, "")) as { posts?: unknown };
  if (config === null || !Array.isArray(config.posts) || config.posts.length < 1 || config.posts.length > 4) {
    throw new Error("POSTS.json must declare an array of 1 to 4 public X post URLs.");
  }

  const users = new Set<string>();
  const posts = new Set<string>();
  for (const value of config.posts) {
    const match = typeof value === "string" ? postPattern.exec(value) : null;
    if (match === null || match[1].toLowerCase() === "makefunai") {
      throw new Error("Each URL must be one of your published posts, in x.com/<handle>/status/<id> format.");
    }
    users.add(match[1].toLowerCase());
    posts.add(match[2]);
  }
  if (users.size !== 1 || posts.size !== config.posts.length) {
    throw new Error("Use distinct posts from one public account.");
  }
}

try {
  const file = readFileSync(postPath);
  validate(file.toString("utf8"));
  mkdirSync(output, { recursive: true });
  writeFileSync(join(output, "POSTS.json"), file);
} catch (error) {
  const details = error instanceof Error ? error.message : String(error);
  console.error(`Could not prepare the entry. Add your published post URLs to POSTS.json. ${details}`);
  process.exitCode = 1;
}
