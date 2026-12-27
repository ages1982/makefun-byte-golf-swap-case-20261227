import { readFileSync, readdirSync, writeFileSync } from 'fs';
const file = readdirSync('/input') [0];
writeFileSync('/output/' + file.slice(0, - 2) + 'out', readFileSync('/input/' + file).map(x => x^32*((x|32) -97>>> 0< 26)));
