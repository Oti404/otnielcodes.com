export type ProjectStatus = 'live' | 'beta' | 'wip' | 'completed' | 'archived';

export interface Contributor {
  name: string;
  /** LinkedIn / GitHub / site. */
  url?: string | null;
}

/**
 * O intrare din src/assets/projects.json — sursa unică pentru proiecte.
 * Același fișier e citit și de otniel-iacob.com (prin backend), așa că nu redenumi câmpuri
 * fără să actualizezi și schema Zod de acolo (shared/schemas.ts → catalogProjectSchema).
 */
export interface Project {
  /** Identificator stabil (slug). Cheia din status.json. */
  name: string;
  /** Numele afișat. Lipsă = `name`. */
  title?: string | null;
  /** Descriere scurtă, 1–2 propoziții. */
  description: string;
  /** Ce am construit concret, câte o idee pe rând. Afișat la cerere pe card. */
  details?: string[] | null;
  /** În ordinea importanței: cardul arată primele câteva. */
  technologies: string[];
  liveUrl?: string | null;
  repoUrl?: string | null;
  /** Cale relativă (ex. "assets/projects/car-world.webp") sau URL absolut. */
  image?: string | null;
  /** Stadiul proiectului, setat manual. Lipsă = "live". */
  status?: ProjectStatus | null;
  /** Distincție opțională, afișată ca insignă (ex. „2nd place · Hermes Hackathon”). */
  award?: string | null;
  /** "YYYY-MM". */
  startDate?: string | null;
  /** "YYYY-MM"; lipsă = în desfășurare (sau necunoscut, dacă lipsește și startDate). */
  endDate?: string | null;
  contributors?: Contributor[] | null;
  /** false = nu apare în catalogul otnielcodes.com (ex. proiect negăzduit aici). Implicit true. */
  catalog?: boolean | null;
  /** false = nu apare pe otniel-iacob.com. Implicit true. */
  portfolio?: boolean | null;
}

/** Rezultatul verificării automate (status.json, generat de .github/workflows/status.yml). */
export interface LiveCheck {
  up: boolean;
  code: number | null;
  ms: number | null;
}

export interface StatusReport {
  checkedAt: string;
  projects: Record<string, LiveCheck>;
}
