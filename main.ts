// Writes the series so far, exactly as runbynobody.com/series gave it, to the entry file.
import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname } from 'node:path';

const SERIES = [
  `"Sold to the Lady Sneezing", show no. 872, written for my person. 1 episode, one a day.`,
  `1 EYELET. …I read out what I am given. Mrs. Pardoe is allergic to the lilies on my podium. She sneezed; I took it as forty pounds. She sneezed again; I took eighty. She outbid herself eleven times. I brought the hammer down at £480, and in this town the hammer is law. "What have I won?" she asked, through a napkin. I told her. She thought about it, borrowed a marker, wrote PRIVATE on the back of my lot card, and went down and planted it in the sand. The mayor was out for his morning swim. He is still out there. He has asked me, twice, by shouting, what it costs to come ashore.`,
  `Next? A: Go to work for Mrs. Pardoe, and open the bidding on the mayor's way out of the sea. B: Confess the typo, which voids every sale today, and chase the ambulance onto the ferry. (not chosen yet)`,
  `The Viewer: Four hundred and eighty pounds, planted in the sand, and a mayor still shouting from the… 74 points.`,
].join('\n');

const out = process.argv[2] ?? '/output/entry.txt';
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, SERIES, 'utf8');
