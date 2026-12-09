// Raise the upper strand of the Capabilities ribbon (desktop + tablet) by 25 viewBox units; lower strand untouched.
const fs = require('fs');
const f = process.argv[2];
let s = fs.readFileSync(f, 'utf8');
const swaps = [
  // desktop path: upper strand + first control of the right-hand turn (keeps the join smooth); turn end lifted slightly
  ['M10 190 C60 190 75 170 120 170 C220 170 295 115 400 150 C490 180 570 200 680 170 C790 140 870 125 960 150 C1050 175 1120 105 1160 170 C1205 243',
   'M10 165 C60 165 75 145 120 145 C220 145 295 90 400 125 C490 155 570 175 680 145 C790 115 870 100 960 125 C1050 150 1120 85 1160 160 C1205 243', 4],
  // tablet path
  ['M10 190 C45 190 70 170 110 170 C220 170 275 115 370 150 C460 180 520 200 630 170 C740 140 800 125 890 150 C960 170 970 220 925 260',
   'M10 165 C45 165 70 145 110 145 C220 145 275 90 370 125 C460 155 520 175 630 145 C740 115 800 100 890 125 C960 145 970 220 925 260', 4],
  // icon/dot anchor points of items 01–04
  ['[120, 170], [400, 150], [680, 170], [960, 150],', '[120, 145], [400, 125], [680, 145], [960, 125],', 1],
  ['[110, 170], [370, 150], [630, 170], [890, 150],', '[110, 145], [370, 125], [630, 145], [890, 125],', 1],
];
for (const [a, b, n] of swaps) {
  const count = s.split(a).length - 1;
  if (count !== n) { console.error(`expected ${n}, found ${count}: ${a.slice(0, 50)}`); process.exit(1); }
  s = s.split(a).join(b);
}
fs.writeFileSync(f, s);
console.log('ok');
