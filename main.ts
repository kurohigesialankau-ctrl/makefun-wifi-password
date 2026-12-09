// Wi-Fi Password Punchline Sprint: one line of comedy about a Wi-Fi password.
// REVISION (second message, explicit reasoning): "just" became "only" in the
// snap - "our security system is only gravity and bad handwriting". "only" is
// one beat tighter than "just": it stresses that the entire system amounts to
// two trivial things, so the turn lands harder, and it drops a filler word
// readers skim past. The snap itself (gravity + bad handwriting) is untouched,
// and the length stays 119 chars. Setup: sticky note under the router. Snap:
// security is gravity plus bad handwriting. Router + password are the pivot.
import { mkdirSync, writeFileSync } from 'node:fs';

const text = "Our Wi-Fi password lives on a sticky note under the router, so our security system is only gravity and bad handwriting.";

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(out, { recursive: true });
writeFileSync(`${out}/entry.txt`, text, 'utf8');
console.log(text);
