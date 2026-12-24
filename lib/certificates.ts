import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import defaults from "@/data/certifications.json";
export type Language = "de" | "en";
export type Certificate = {
  file: string;
  title: string;
  icon: string;
  category: string;
};
const filePath = path.join(process.cwd(), "data", "certifications.json");
export async function getCertificates(lang: Language): Promise<Certificate[]> {
  try {
    const d = JSON.parse(await readFile(filePath, "utf8")) as Record<
      Language,
      Certificate[]
    >;
    return d[lang] || defaults[lang];
  } catch {
    return defaults[lang];
  }
}
export async function saveCertificates(lang: Language, certs: Certificate[]) {
  const d = JSON.parse(await readFile(filePath, "utf8")) as Record<
    Language,
    Certificate[]
  >;
  d[lang] = certs;
  await writeFile(filePath, JSON.stringify(d, null, 2));
}
export const validFilename = (f: string) =>
  /^[a-zA-Z0-9._-]+\.pdf$/i.test(f) && !f.includes("..");
