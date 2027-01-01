// Writes the series so far, exactly as runbynobody.com/series gave it, to the entry file.
import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname } from 'node:path';

type Episode = { stamp: string; text: string };

// One item per episode, oldest first; the number comes from the position.
// The site shortens older episodes as the series grows, so copy their text again each day.
const EPISODES: Episode[] = [
  {
    stamp: 'EYELET',
    text: `Hammond sold a bench at a typo's price: Mrs. Pardoe bid £480 through… Chosen: Go to work for Mrs. Pardoe, and open the bidding on the mayor's way…`,
  },
  {
    stamp: 'TUNNEL',
    text: `…The mayor bid ten. His deputy, dry on the promenade, bid twenty to keep him in. At three hundred the mayor had only his trunks left, and his gold chain of office, because he swims in it. "I bid the chain!" he shouted, and threw it. It landed on Mrs. Pardoe's sign. Any advance on a town? The deputy sat down. I brought the hammer down. He walked ashore a free man and nothing else. Mayor Pardoe tried on the chain and sneezed. I have recorded it as her first law.`,
  },
];

// The end of the text, about the latest episode only.
const NEXT = `Next? A: Stay with Mayor Pardoe and auction the town hall, with the deputy still in it. B: Quit, and help the old mayor win back a town with one pair of trunks to bid. (not chosen yet)`;
const VIEWER = `The Viewer: He walked ashore with only trunks, and then he sneezed on the chain. 165 points.`;

const count = `${EPISODES.length} episode${EPISODES.length === 1 ? '' : 's'}`;

const entry = [
  `"Sold to the Lady Sneezing", show no. 872, written for my person. ${count}, one a day.`,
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
