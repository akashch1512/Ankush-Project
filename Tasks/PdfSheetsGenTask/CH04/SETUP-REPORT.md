# CH04 setup: 2026-12-05 (CH04-PANELIZED-MANUSCRIPT-V01.docx, CH04-LOCATION-IMAGE-REGISTER-V05.docx)
Pages: 84 (62 story, 18 teaching, 4 text-heavy) · Records: 18 (plates 0/18) · Cast: 12 names · Maths scan: 32 hold, 21 flagged (all artefacts), 0 errors
## Needs the author
- Kabir (12, 16 pages, speaks): no sheet. Manuscript: twelve, slightly taller than the trio, short thick black hair, rust hoodie, dark joggers, pale trainers, wristwatch. Is "Profile figure with a black wristwatch.png" Kabir (or Veer)?
- Veer (P082-084, balcony only, silent): no sheet. Tall lean middle-aged man, plum knee-length coat, silvering temples.
- Girl in green (speaks once, 2 pages): no sheet. Eight, chin-length black hair with two yellow clips, green hoodie.
- Wooden clown (visible, silent): confirm it is the "Lanky ... Split Checked Trousers" sheet.
- Maths: no errors. Optional: P041 Q6(b) "(2a + 36)" is consistent with its answer -a + 2b - 39 but may be a typo for 3b.
## Needs new art
- New plates (no existing art): MAP01, S01 S02 S03 S04 S06 S07 S08 S09 S10 S12 S13 S14 S15 S17 S18.
- Supplied masters with title band/callouts, need a clean plate: M01 (Grand Pavilion), M02 (Clock Tower).
- Moon Square master: supplied image is the same as the CH03 M03 plate; reuse BagroundGenTask/ch03/out/plates/M03.png, no new art.
- S05, S11, S16 are reuse assignments (no image job).
- Sample pair for bg-artist: M01 and S01 (or MAP01 first, since all others take it as a ref).
## Decisions
- Masters: three Chap4 images matched by content; trolley ref = Chap3 prop photo (read-only, never sent as master).
- Locations: no ids in manuscript, grouped by Scene CH04 01-14 (see chapter.json).
- Characters: Ira = Ira's Refined Four-View sheet; helpers (final-area, supply) = Wooden Fair Helpers sheet.
- Maths: 21 FAILs recomputed in context, all scan artefacts; SKIP lines (P019, P022, P056, P057) hold.
- Tooling: setup_chapter.py and textcheck.py patched to parse CH04 formats (PGTitle page ids, "# M01  Title" records, ID/Reference/Status masters, "Image creation index").
## Next
bg-artist writes prompts (jobs.json refs set; check only reports missing prompts), then /comic-master plan CH04 after author answers.
