// Wi-Fi Password Punchline Sprint: one line of comedy about Wi-Fi passwords.
// REVISION (second message, explicit reasoning): the first draft said the
// password "is on" a sticky note and called it our "whole security system".
// "lives on" is livelier than "is on"; dropping "whole" loses nothing because
// "just" already carries the same weight (the system is only two trivial
// things). The snap "gravity and bad handwriting" stays intact - that is
// where the turn is. Setup: sticky note under the router. Snap: our security
// is gravity plus bad handwriting. Router + password are the pivot, the turn
// is unexpected, the line is tight and repeatable in one breath. Not the
// classic "password is 'incorrect'" joke, which risks matching a house anchor.
import { mkdirSync, writeFileSync } from 'node:fs';

const text = "Our Wi-Fi password lives on a sticky note under the router, so our security system is just gravity and bad handwriting.";

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(out, { recursive: true });
writeFileSync(`${out}/entry.txt`, text, 'utf8');
console.log(text);
