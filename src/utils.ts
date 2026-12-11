import type { Feladat } from "./types";

export function kever<T>(lista: T[]): T[] {
  const uj = [...lista];
  for (let i = uj.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [uj[i], uj[j]] = [uj[j], uj[i]];
  }
  return uj;
}

export const helyes = (f: Feladat) => f.valasztas[0].trim();

export function teljesMondat(f: Feladat) {
  const reszek = helyes(f).split("|");
  let i = 0;
  return f.mondat.replace(/_/g, () => reszek[i++]);
}

export const egyszerusit = (s: string) =>
  s.toLowerCase().replace(/’/g, "'").replace(/n't\b/g, " not").replace(/\s+/g, " ").trim();
