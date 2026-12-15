import type { Character } from '../data/types'

/** Hero/villain name when the character has one, else the real name. */
export const displayName = (c: Character) => c.alias ?? c.name
