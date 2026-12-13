# ChandRush: shared rules for every agent

ChandRush is a maths graphic novel for 11-year-olds. Each manuscript page becomes one 12×9 in PDF in `Output/<CHxx>/` (plus a page-only Artifact). Paths here are relative to `Tasks/`.

This file is loaded automatically: don't re-read it. Your role's procedure is in your agent prompt and skill; the master's (planning, spawning, gates, review, publishing, feedback, Studio) is the `comic-master` skill. User feedback rules: `LESSONS.md`. Print only your part with the command at its top.

## Where things are
- `Reference/<folder>/`: the author's manuscript, location register, reference images (read-only).
- `CharacterPack-2026-11-28/CHANDRUSH CHARACTERS/`: **the character pack, the ONLY source for how characters look** (sheets + size charts; read-only). Its `README.md` rules are mandatory. `Charactors/` is superseded: never use it.
- `PdfSheetsGenTask/<CHxx>/`: `chapter.json` (manifest: every path), `src/Pxxx.txt`, `index.json`, `pages.json` (the plan), `Pxxx/index.html` + `preview.png`, `artifacts.json`, `review.json`.
- `PdfSheetsGenTask/design/`: `ART-DIRECTION.md` (A4 "Step Inside" + approved B1 note), `kit.css`, `base.css`, `manual-v09.md`, `patterns.md`. Old A3 kit is archived in `design/archive-a3/`.
- `BagroundGenTask/`: stage-1 location plates (`out/plates/`, `ch02/`, `ch03/`).
- `FInalChangesTask/<CHxx>/`, `FInalChangesTask/library/`: stage-2 panel art, reusable vignettes/props; `PANEL-GUIDE.md`.
- `pipeline/` (each has `--help`): `setup_chapter.py`, `imggen.py` (Batch images), `pagekit.py` (build/render/artifact), `mathcheck.py`, `textcheck.py`, `render_pdf.py`, `contact.py` (contact sheets); cost in `usage-all.tsv`.
- `FEEDBACK.md`: the user's raw words (master appends).

## Hard rules
0. Every page is art-directed per `PdfSheetsGenTask/design/ART-DIRECTION.md` and its scorecard (≥ 8/10 + musts): creative and aspirational for 11-year-olds, never kiddish, never a worksheet of plain boxes.
1. Maths is exactly right: every equation tagged `data-math`, passes `mathcheck.py`, math-checker PASS before shipping. Minor art flaws are acceptable; maths errors never.
2. Manuscript words are verbatim (`textcheck.py`). Production notes, speaker names and field labels never print. A question precedes its solution; question figures never leak answers.
3. Images: `gpt-image-2.5-sunburst` via the OpenAI Batch API only (samples and fixes too). No immediate calls unless the user says so in this conversation. Quality `high`; `xhigh` only for genuinely hard images (with a note); `max` never without the user. At most 3 calls per image, then accept and log in `ACCEPTED-AT-CAP.md`.
4. No lettering in images: bubbles, captions, maths, titles, labels are HTML. Exact text on a physical card goes over a blank painted card.
5. References: raw background plate is Image 1, Image 2 the matching size chart, then one sheet per visible character from `CharacterPack-2026-11-28/CHANDRUSH CHARACTERS/` (pick by the manuscript NAME, never by its description; never describe looks in words); never `Charactors/`, composed plates with callouts, `archive/` or old cut-outs as a face source. Follow `CharacterPack-2026-11-28/README.md`.
6. Reuse before generating: zoom crop (free) < library vignette/prop (free) < new image.
7. Artifacts contain only the page: no notes, headings or controls.
8. Never edit `Reference/`, `Charactors/` or `CharacterPack-2026-11-28/`. Never print the API key (`BagroundGenTask/.env`, `CHATGPT_API`).

## Gates
None (user, 2026-12-13): every requested range runs straight through to finished, published pages. Stop only for a real blocker (manuscript maths error, an author question that changes a page, a cap leaving a visible defect); details in `comic-master`.
