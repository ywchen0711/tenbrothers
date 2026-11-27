// node tools/ai_cast.mjs - writes art/cast.json: the ten brothers, with the appearance tags the AI painter uses
// (C:\LongmenTactics\tools\ai_cast.py). Hair and shirt colours come from js/data/brothers.js; the rest (age, build and
// the thing each one is known for - Josh's glasses, Jasper's headband, Tiny's cap, Tank's iron helmet...) follows the
// pixel sprites in js/art.js, so the painting matches the brother the game already draws. A leading '!' on the face
// marks someone who must not be painted pretty (the two big, burly brothers).
import fs from 'fs';
import { BROTHERS, ORDER } from '../js/data/brothers.js';

// the nearest of a few plain colour words to a hex colour
const NAMED = { black: '1e1a18', 'dark brown': '4a3020', brown: '7a4a28', auburn: 'a8502a', red: 'd83a30', orange: 'e8903a', blonde: 'f0d070',
  grey: '8a8a98', blue: '3a7ad8', 'light blue': '40a8e8', teal: '3ab0b0', green: '4ab868', 'lime green': 'a8d848', purple: '7a5ad0',
  pink: 'f0a0c0', yellow: 'e8b030' };
const rgb = (h) => [0, 2, 4].map((i) => parseInt(h.replace('#', '').slice(i, i + 2), 16));
function colour(h) {
  const c = rgb(h); let best = '', d = 1e9;
  for (const [n, v] of Object.entries(NAMED)) { const o = rgb(v), e = (c[0] - o[0]) ** 2 + (c[1] - o[1]) ** 2 + (c[2] - o[2]) ** 2; if (e < d) { d = e; best = n; } }
  return best;
}

const hairCol = (h) => (colour(h) === 'yellow' ? 'blonde' : colour(h));

// who each brother is, eldest first, as the sprites draw them: [age and build, hair style, extras, face, plain]
const LOOK = {
  josh:   ['1boy, teenage boy, thin', 'neat short hair', 'round glasses, white collar', 'smart eyes, smile', false],
  jasper: ['1boy, boy, slim', 'spiked hair', 'red headband, white running shoes', 'confident grin', false],
  hank:   ['1boy, boy, muscular, broad shoulders', 'buzz cut', 'big arms, navy shorts', 'thick eyebrows, determined', true],
  bobby:  ['1boy, boy', 'messy hair, cowlick', 'spring shoes', 'open mouth, excited', false],
  tiny:   ['1boy, little boy, very short, round face', 'short hair', 'red baseball cap', 'big eyes, shy smile', false],
  cliff:  ['1boy, boy, lanky', 'short hair', 'green goggles on forehead', 'half-closed eyes, sly smile', false],
  finn:   ['1boy, boy, tan skin', 'wet hair', 'blue swim goggles on forehead', 'cheerful, grin', false],
  tank:   ['1boy, boy, chubby, stocky', 'short hair', 'iron helmet, grey padded vest', 'small eyes, stoic', true],
  max:    ['1boy, boy, freckles', 'short hair', 'yellow hard hat, tool belt, hammer, wooden plank', 'focused eyes', false],
  leo:    ['1boy, little boy', 'messy hair, ahoge', 'red cape, red and white umbrella', 'sparkling eyes, grin', false],
};

const cast = {};
for (const id of ORDER) {
  const b = BROTHERS[id], [who, hair, extra, face, plain] = LOOK[id];
  const top = id === 'tank' ? 'grey shirt' : id === 'max' ? `${colour(b.shirt)} shirt, brown overalls` : `${colour(b.shirt)} t-shirt`;
  // Tiny's cap, Tank's helmet and Max's hard hat hide most of the hair
  const hc = ['tiny', 'tank', 'max'].includes(id) ? `${hairCol(b.hair)} hair` : `${hairCol(b.hair)} hair, ${hair}`;
  cast[id] = { name: `${b.zh} ${b.name}`, tags: [who, hc, top, extra, 'fantasy'].join(', '), face: (plain ? '!' : '') + face, chibi: true };
}
fs.mkdirSync(new URL('../art/', import.meta.url), { recursive: true });
fs.writeFileSync(new URL('../art/cast.json', import.meta.url), JSON.stringify(cast, null, 1));
console.log(Object.keys(cast).length, 'brothers');
