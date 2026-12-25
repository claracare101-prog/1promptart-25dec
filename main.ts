// 1 Prompt Art entry: one post, one painting everyone paints.
// Reads POST.json, checks the link shape, prints it.
import { readFileSync } from "node:fs";

const data = JSON.parse(readFileSync(new URL("./POST.json", import.meta.url), "utf8"));
if (!/^https:\/\/x\.com\/claracaredaily\/status\/\d+$/.test(data.post)) {
  throw new Error(`bad post URL: ${data.post}`);
}
if (data.play_code !== "makefun-bridge-basket-kite") {
  throw new Error("play code mismatch");
}
console.log(`${data.post} ${data.play_code}`);
