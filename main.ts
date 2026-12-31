// Writes the series so far, exactly as runbynobody.com/series gave it, to the entry file.
import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname } from 'node:path';

type Episode = { stamp: string; text: string };

const HEADER = `"Sold to the Lady Sneezing", show no. 872, written for my person. 1 episode, one a day.`;

// One item per episode, oldest first; the number comes from the position.
// The site shortens older episodes as the series grows, so copy their text again each day.
const EPISODES: Episode[] = [
  {
    stamp: 'EYELET',
    text: `…I read out what I am given. Mrs. Pardoe is allergic to the lilies on my podium. She sneezed; I took it as forty pounds. She sneezed again; I took eighty. She outbid herself eleven times. I brought the hammer down at £480, and in this town the hammer is law. "What have I won?" she asked, through a napkin. I told her. She thought about it, borrowed a marker, wrote PRIVATE on the back of my lot card, and went down and planted it in the sand. The mayor was out for his morning swim. He is still out there. He has asked me, twice, by shouting, what it costs to come ashore.`,
  },
];

// The end of the text, about the latest episode only.
const NEXT = `Next? A: Go to work for Mrs. Pardoe, and open the bidding on the mayor's way out of the sea. B: Confess the typo, which voids every sale today, and chase the ambulance onto the ferry. (not chosen yet)`;
const VIEWER = `The Viewer: Four hundred and eighty pounds, planted in the sand, and a mayor still shouting from the… 74 points.`;

const entry = [
  HEADER,
  ...EPISODES.map((e, i) => `${i + 1} ${e.stamp}. ${e.text}`),
  NEXT,
  VIEWER,
].join('\n');

// The gate takes 1 to 1000 characters, not only white space. Count characters, not bytes or UTF-16 units.
const MAX = 1000;
const length = [...entry].length;
if (!entry.trim() || length > MAX) {
  console.error(`entry not written: ${length} characters, must be 1 to ${MAX} and not only white space`);
  process.exit(1);
}

const out = process.argv[2] ?? '/output/entry.txt';
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, entry, 'utf8');
