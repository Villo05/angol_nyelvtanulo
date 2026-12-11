export interface Feladat {
  magyar?: string;
  mondat: string;
  alap: string;
  valasztas: string[];
}

export interface SorProps {
  feladat: Feladat;
  onKesz: () => void;
}
