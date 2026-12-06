export type ReadingStatus = 'Reading' | 'Annotated' | 'Re-reading' | 'Queued';

export interface ShelfEntry {
  title: string;
  author: string;
  form: string;
  status: ReadingStatus;
  note: string;
  isStarter?: boolean;
}

// Starter entries seeded from the curated Verse Folio close-reading corpus.
// Swap, remove, or expand these entries anytime as your semester reading evolves.
export const READING_SHELF: ShelfEntry[] = [
  {
    title: 'Easter, 1916',
    author: 'W.B. Yeats',
    form: 'Poem',
    status: 'Annotated',
    note: 'Close-reading study of refrain shifts, oxymoron ("a terrible beauty is born"), and public elegy.',
    isStarter: true,
  },
  {
    title: 'The Second Coming',
    author: 'W.B. Yeats',
    form: 'Poem',
    status: 'Annotated',
    note: 'Tracked gyre imagery, fragmented syntax, and apocalyptic allusion in Verse Folio.',
    isStarter: true,
  },
  {
    title: 'The Love Song of J. Alfred Prufrock',
    author: 'T.S. Eliot',
    form: 'Dramatic Monologue',
    status: 'Re-reading',
    note: 'Examining fragmented Modernist consciousness, epigraph framing, and urban registers.',
    isStarter: true,
  },
  {
    title: 'Ozymandias',
    author: 'Percy Bysshe Shelley',
    form: 'Sonnet',
    status: 'Annotated',
    note: 'Layered narration, ironic pedestal inscription, and Romantic critique of imperial permanence.',
    isStarter: true,
  },
];
