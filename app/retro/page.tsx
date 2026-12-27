import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { Win95Portfolio } from "@/components/win95-portfolio";

export default async function RetroPage() {
  const readme = await readFile(join(process.cwd(), "public", "README.txt"), "utf8");
  return <Win95Portfolio readme={readme.trim()} />;
}
