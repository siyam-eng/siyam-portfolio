export interface NowSection {
  heading: string;
  items: string[];
}

export const NOW_SNAPSHOT = {
  updated: 'December 2026',
  location: 'Dhaka, Bangladesh',
  banglaLocation: 'ঢাকা',
  intro:
    'A dated snapshot of what I am currently studying, building, and reading across both of my tracks.',
  sections: [
    {
      heading: 'Studying',
      items: [
        'Seventh-semester undergraduate coursework in the Department of English, University of Dhaka—focusing on Romantic and Victorian poetry, Modernist verse, and stylistics.',
        'Reading critical essays alongside primary texts and structuring line-by-line close readings.',
      ],
    },
    {
      heading: 'Building',
      items: [
        'Refining BD News Lens and its BCS Editorial Reading Studio—cross-lingual Bangladesh news clustering, Blindspot scoring, and paragraph-anchored essay notes.',
        'Maintaining the Department of English Routine Management web platform and its companion Flutter mobile client for Sun–Thu academic scheduling.',
        'Shaping this dual-track digital home so technical case studies and literary writing live under one roof.',
      ],
    },
    {
      heading: 'Reading & Notes',
      items: [
        'Re-visiting Yeats, T.S. Eliot, and Shelley while organizing verse annotations inside Verse Folio.',
        'Preparing my first Essays and Close Readings for the Writing section.',
      ],
    },
  ] satisfies NowSection[],
} as const;
