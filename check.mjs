// Runs on GitHub before anything goes live:  node check.mjs [address of the list that is live now]
import {readFileSync, existsSync, readdirSync} from 'node:fs'; import {createPublicKey, verify, createHash} from 'node:crypto'; import './case-check.js';
const stop = t => { console.error('Not sent out: ' + t); process.exit(1); };
const key = readFileSync('public-key.txt', 'utf8').trim(), pub = createPublicKey({key: {kty: 'OKP', crv: 'Ed25519', x: key.replaceAll('+', '-').replaceAll('/', '_').replace('=', '')}, format: 'jwk'});
const open = e => { try { return typeof e.list === 'string' && verify(null, Buffer.from('whole-town-cases-v1\n' + e.list), pub, Buffer.from(e.sig, 'base64')) ? JSON.parse(e.list) : null; } catch { return null; } };
if (readdirSync('.').includes('rules.json')) stop('rules.json belongs to Safety Round. Delete it here and upload it to your safety-rules page. The game has not changed.');
if (!existsSync('cases.json') && !readdirSync('.').some(f => /^case-(?!check).*\.json$/.test(f))) { // a brand new page, before the first list is signed
  if (process.argv[2]) { const r = await fetch(process.argv[2], {cache: 'no-store'}).catch(() => null); if (r?.ok) stop('cases.json is missing, but players are using one now. Upload it again.'); }
  console.log('Good: the page is ready and has no cases yet. The game says there are no new cases.'); process.exit(0);
}
let e; try { e = JSON.parse(readFileSync('cases.json', 'utf8')); } catch { stop('cases.json is missing or damaged. Sign the case list in your private editor and upload it here.'); }
if (e.for && e.for !== 'The Whole Town Was Listening') stop(`this list was signed for ${e.for}, not the game. Upload it to that app's page.`);
const d = open(e); if (!d) stop('the signature is wrong. cases.json was changed after signing, or signed with another key.');
for (const c of d.cases) {
  if (!/^case-[\w-]+\.json$/.test(c.file) || !existsSync(c.file)) stop(`${c.file} is on the list but wasn't uploaded.`); const text = readFileSync(c.file, 'utf8');
  if (createHash('sha512').update(text).digest('base64') !== c.hash) stop(`${c.file} was changed after the list was signed. Sign the list again.`);
  const x = JSON.parse(text), bad = checkCase(x); if (bad.length) stop(`${c.file}\n- ` + bad.join('\n- ')); if (x.id !== c.id || x.rev !== c.rev) stop(`${c.file} doesn't match the list.`);
}
if (process.argv[2]) { let live; try { const r = await fetch(process.argv[2], {cache: 'no-store'}); if (r.ok) live = open(await r.json()); } catch {} if (live?.version > d.version) stop('the live list is newer than this one.'); if (live?.version === d.version && JSON.stringify(live) !== JSON.stringify(d)) stop('this list is different but has the same number.'); }
console.log(`Good: signed, number ${d.version}, ${d.cases.length} case${d.cases.length === 1 ? '' : 's'}.`);
