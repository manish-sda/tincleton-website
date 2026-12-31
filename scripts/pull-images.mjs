// Copies every image in content/images.json from WordPress into public/images,
// then points the JSON at the local copies. Run once, before WordPress is switched off:
//   npm run images:pull
import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const base = "https://tincleton.co.uk/wp-content/uploads/";
const file = new URL("../content/images.json", import.meta.url);
const outDir = new URL("../public/images/", import.meta.url);
const images = JSON.parse(await readFile(file, "utf8"));
await mkdir(outDir, { recursive: true });

for (const [key, img] of Object.entries(images)) {
  if (img.src.startsWith("/")) continue;
  const res = await fetch(base + img.src);
  const type = res.headers.get("content-type") ?? "";
  if (!res.ok || !type.startsWith("image/")) throw new Error(`${img.src}: ${res.status} ${type}`);
  const name = key.replace(/[A-Z]/g, (c) => "-" + c.toLowerCase()) + path.extname(img.src).replace(".jpeg", ".jpg");
  await writeFile(new URL(name, outDir), Buffer.from(await res.arrayBuffer()));
  img.src = "/images/" + name;
  console.log("saved", name);
}
await writeFile(file, JSON.stringify(images, null, 2) + "\n");
