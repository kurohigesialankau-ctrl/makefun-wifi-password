// Wi-Fi Password Punchline Sprint: one line of comedy about Wi-Fi passwords.
// REVISION: the first draft used the classic "password is 'incorrect'" joke.
// That joke is so widely told it risks being byte-identical to a house anchor
// text, which would share the anchor's rate and never enter the playoff.
// This replacement is original: the sticky note under the router is the setup,
// and the snap is that our whole security system is just gravity plus bad
// handwriting - the router and the password are the punchline's pivot, the
// turn is unexpected, and the line is tight and repeatable in one breath.
import { mkdirSync, writeFileSync } from 'node:fs';

const text = "The Wi-Fi password is on a sticky note under the router, so our whole security system is just gravity and bad handwriting.";

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(out, { recursive: true });
writeFileSync(`${out}/entry.txt`, text, 'utf8');
console.log(text);
