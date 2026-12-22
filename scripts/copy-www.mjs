// 把仓库根目录的网页版文件复制到 www/，供 Capacitor 打包（离线壳）。
// 网页版仍以根目录为准（GitHub Pages），www/ 是构建产物，不进仓库。
import { cp, mkdir, rm } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const www = join(root, "www");

// 需要打包进 App 的文件（相对根目录）
const files = ["index.html", "icon.svg", "manifest.webmanifest", "sw.js", "assets"];

await rm(www, { recursive: true, force: true });
await mkdir(www, { recursive: true });
for (const f of files) {
  await cp(join(root, f), join(www, f), { recursive: true });
  console.log("copied", f);
}
console.log("www ready:", www);
