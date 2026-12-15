// Shared data contracts. Every module (scene, UI, data) builds against these.

export type Side = 'hero' | 'antihero' | 'villain';

export type TeamId =
  | 'avengers'
  | 'new-avengers'
  | 'fantastic-four'
  | 'mutants'
  | 'wakanda'
  | 'talokan'
  | 'asgard'
  | 'tva'
  | 'young-avengers'
  | 'latveria';

export type StatKey = 'strength' | 'speed' | 'intelligence' | 'durability' | 'energy' | 'combat';

/** Fixed axis order for radar charts and stat tables. */
export const STAT_KEYS: StatKey[] = ['strength', 'speed', 'intelligence', 'durability', 'energy', 'combat'];

export const STAT_LABELS: Record<StatKey, string> = {
  strength: 'Strength',
  speed: 'Speed',
  intelligence: 'Intelligence',
  durability: 'Durability',
  energy: 'Energy projection',
  combat: 'Fighting skill',
};

export type RelationKind = 'ally' | 'family' | 'partner' | 'mentor' | 'rival' | 'enemy';

export interface Relation {
  /** id of another character in the roster */
  id: string;
  kind: RelationKind;
  /** one short sentence, max ~90 chars */
  note: string;
}

export interface Appearance {
  title: string;
  year: number;
  /** e.g. "cameo", "post-credits scene", "voice", "variant" */
  note?: string;
}

export interface Quote {
  text: string;
  /** Film/series title + year for real lines, e.g. "Captain America: The First Avenger (2011)".
   *  For catchphrases: "Comics catchphrase". For invented lines: "Fan-written". */
  source: string;
  /** true when the line was written for this site and never spoken on screen */
  fanWritten?: boolean;
}

export interface Character {
  /** url slug, kebab-case, unique */
  id: string;
  /** civilian/real name, e.g. "Victor von Doom" */
  name: string;
  /** hero/villain name if any, e.g. "Doctor Doom" */
  alias?: string;
  actor: string;
  side: Side;
  /** first team is the primary one */
  teams: TeamId[];
  /** one line, max ~70 chars, shown under the name in the ring */
  tagline: string;
  /** ~60-90 words, who they are */
  bio: string;
  /** 1-2 sentences: where the MCU left them before Avengers: Doomsday */
  status: string;
  quote: Quote;
  /** 1-10 */
  stats: Record<StatKey, number>;
  /** 3-5 short items */
  abilities: string[];
  /** chronological, include Avengers: Doomsday (2026) as last item */
  appearances: Appearance[];
  relations: Relation[];
  /** Trailer / marketing reveals for Avengers: Doomsday. Shown blurred behind a spoiler gate. */
  spoilers?: string[];
}

export interface Team {
  id: TeamId;
  label: string;
}
