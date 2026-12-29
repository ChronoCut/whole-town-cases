// Turns a case written like case.js into the plain file players download, and checks it.
//   node tools/pack-case.mjs my-case.js case-02.json
import {readFileSync, writeFileSync} from 'node:fs'; import '../case-check.js';
const [from, to] = process.argv.slice(2); if (!from || !/^(.*\/)?case-[\w-]+\.json$/.test(to || '')) { console.error('Use: node tools/pack-case.mjs my-case.js case-02.json'); process.exit(1); }
const src = readFileSync(from, 'utf8'); globalThis.window = {}; const c = from.endsWith('.json') ? JSON.parse(src) : ((0, eval)(src), window.CASE); const bad = checkCase(c);
if (bad.length) { console.error('This case needs fixing:\n- ' + bad.join('\n- ')); process.exit(1); }
const text = JSON.stringify(c); if (Buffer.byteLength(text) > 12e6) { console.error('It is over 12 MB. Shrink the pictures or sounds.'); process.exit(1); } writeFileSync(to, text); console.log(`${to}: ${c.title}, version ${c.rev}, ${c.docs.length} exhibits, ${c.acts.length} acts, ${Math.ceil(Buffer.byteLength(text) / 1000)} KB. Ready to sign.`);
