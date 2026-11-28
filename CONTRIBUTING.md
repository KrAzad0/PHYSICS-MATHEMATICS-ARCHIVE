# Maintaining the archive

Edit assets/entries.js. Each entry uses id, title, subject, topic, kind, level, status, date (YYYY-MM-DD), tags (array), sections (array of [heading, text] pairs). Follow the existing examples; escape LaTeX backslashes in JavaScript strings (or use String.raw template literals). IDs must be unique. Use a valid topic, kind and level listed in assets/app.js. Write text only; HTML is not rendered.

Kinds: Problem, Concept, Derivation, Exam, Computation, Research, Formula, Mock, Revision, Reference.
Levels: Foundation, Intermediate, Advanced.
Statuses: Starter (initial examples), Draft, Reviewed, Numerically checked. Use Reviewed only after actual review; Numerically checked only with recorded test evidence. Record source, assumptions, units, limiting cases and corrections. Do not represent AI-generated examples as personal completed work.

For each actual study day, append an object to window.STUDY_LOG such as:
```js
{date:"2026-12-01",summary:"Actual activity goes here",ids:["PHY-QM-0001"]}
```
Keep one log per date. The public log counts distinct dates. The browser checklist is personal and is not uploaded.

Daily suggested routine: 5 physics problems, 5 mathematics problems, 2 concepts, 1 derivation; prioritize quality over counts. Revisit on days 1, 7 and 30.

For local testing run python3 -m http.server 8000 from the repository and visit http://localhost:8000. Open entries, test the filters, verify math rendering and inspect narrow/mobile layout. Commit with a descriptive message. Never publish private notes or copyrighted textbook scans.
