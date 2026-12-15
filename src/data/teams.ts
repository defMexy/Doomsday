import type { Side, Team, TeamId } from './types';

export const TEAMS: Team[] = [
  { id: 'avengers', label: 'Avengers' },
  { id: 'new-avengers', label: 'New Avengers' },
  { id: 'fantastic-four', label: 'Fantastic Four' },
  { id: 'mutants', label: 'X-Men & mutants' },
  { id: 'wakanda', label: 'Wakanda' },
  { id: 'talokan', label: 'Talokan' },
  { id: 'asgard', label: 'Asgard' },
  { id: 'tva', label: 'TVA' },
  { id: 'young-avengers', label: 'Young Avengers' },
  { id: 'latveria', label: 'Latveria' },
];

export const TEAM_LABEL: Record<TeamId, string> = Object.fromEntries(TEAMS.map((t) => [t.id, t.label])) as Record<
  TeamId,
  string
>;

export const SIDES: { id: Side; label: string }[] = [
  { id: 'hero', label: 'Heroes' },
  { id: 'antihero', label: 'Antiheroes' },
  { id: 'villain', label: 'Villains' },
];

export const SIDE_LABEL: Record<Side, string> = {
  hero: 'Hero',
  antihero: 'Antihero',
  villain: 'Villain',
};
