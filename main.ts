// 1 Prompt Art entry: one post, one painting everyone paints.
// Reads POST.json (url + play_code), checks both, prints them.
import { readFileSync } from "node:fs";

const data = JSON.parse(readFileSync(new URL("./POST.json", import.meta.url), "utf8"));
if (!/^https:\/\/x\.com\/claracaredaily\/status\/\d+$/.test(data.url)) {
  throw new Error(`bad post URL: ${data.url}`);
}
if (data.play_code !== "makefun-bridge-basket-kite") {
  throw new Error("play code mismatch");
}
console.log(`${data.url} ${data.play_code}`);
