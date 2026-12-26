# History stories — handoff plan (continue from here in any new session)

## Build
- Base bundle = lib.js before history modules (git 29bb6ff). Modules in src/history/*.js are injected by build_hist.py
  (MODS = hist_core, wc_euro, cl_src, afcon, afcon_x, gold, acl; add new module names there).
- `python3 build_hist.py` -> out.js -> `node --check out.js` -> copy to lib.js, commit, publish artifact.
- Global namespace for history = window.__TMED (NOT __TMHIST — that name belongs to another module).

## Story format (EDST[key].ed[year])
{h,n,f,c,s,st,fx,hk,qa:[[q,a]],ev:[text | {t,l:1-4,s:[[title,url]],r:'c'|'p'|'d'|'u',m:[[title,url,'فيديو'|'صورة'|'جريدة']]}],ln,dis,src,med,vf}
- Every story its own source; prefer contemporary/local sources; disputes -> r:'d' + dis.
- Spoken Jordanian Arabic, everyday name forms. No duplicate questions: include tournament name in question text.
- Never invent details; drop anything unverified.

## Completeness pass
- wc_rec.js: every World Cup hat-trick 1930–2026 (field rec), 2026 awards. EURO hat-tricks done. Next: awards+biggest wins for EURO; same rec lines for CL, AFCN, AFAC, COPA, GOLD.

## Done
FIWC, EURO, CL (thin per-story sources), COPA, AFAC (no ev stories yet), KLUB, CONC, AFCN (deep), GOLD, AFCL (2026-12-11: 44 editions 1967–2025/26, acl.js).

## Remaining (in order)
1. UEFA Cup / Europa League  2. Cup Winners' Cup  3. Libertadores  4. AFC Champions League  5. CAF Champions League
6. Gulf Cup  7. Arab Cup  8. Arab Club Champions Cup
9. FA Cup  10. Copa del Rey  11. Coppa Italia  12. DFB-Pokal  13. Coupe de France  14. UEFA Super Cup  15. Intercontinental
16-20. Premier League, La Liga, Serie A, Bundesliga, Ligue 1 (season stories)
Then deepen: AFAC + COPA (add ev stories), FIWC / EURO / CL (per-story sources, contemporary press).
Each new tournament also needs: edComp() mapping in build_hist.py (Transfermarkt code/slug -> key), HSORD order in hist_core.js.

## Agreed method (2026-12-08)
- Tier A (full): Europa League, Libertadores, Gulf Cup, Asian Cup, Copa America, Cup Winners' Cup, Arab Cup, AFC CL.
  Claude writes stories (Jordanian dialect) from knowledge + merges user's ChatGPT source lists (year | fact | source | date | URL);
  include a ChatGPT item only if important; sourced -> c, conflict -> d + dis.
- Tier B (light): domestic cups, super cups, Intercontinental, CAF CL, Arab club cup, top-5 leagues.
  Short: champion, final/top scorer, 1-3 key stories only for notable seasons, from knowledge (r:'p'), few sources.
- Claude, not ChatGPT, writes and arranges everything in the library.
- Leagues/cups detail (user, 2026-12-08): per season keep champion, champion coach, top scorer, relegated/promoted, and odd events; stories only for notable seasons. Prefer deriving champion/relegation from user's collected season tables when present.

## Everything agreed with the user (read fully before working)
Language/style: Jordanian Arabic only, no English translations; English only on its own line. Everyday spoken names, never literal.
Hard rules: never lose the library; no season deletion anywhere (all delete buttons removed on purpose); no CAPTCHA bypass; TM pacing;
email private; public repo = code + public football facts only; one Safari loader script; new features live inside «مباريات البطولات».
Story rules: per-story source; prefer contemporary/local-language press; show disputes; reliability c/p/d/u; 4 levels; depth not by count
(diversity, importance, rarity, source quality); link players/coaches/clubs/countries across tournaments; no duplicate stories/questions.
Built so far (keep working): timeline (hub button, from 1863, awards/finals/saved seasons, opens seasons in library), Arab-first ordering,
individual awards section, continent->country grouping, logos/photos from library cache, stories library (hub + timeline + season button),
🎙 record/memorize script (full tournament, both final lineups, hide mode), missing-seasons report, wide sheet on iPad, error panel instead of blank page.
Known gaps: lineup player names may show in English (nm() lacks names) -> fix first; tournament logos only for few codes;
WC/EURO/CL depth low (stories from knowledge, r:'p'); AFAC, COPA, KLUB, CONC have summaries only (0 ev stories).
User workflow: user records stories with iPhone Voice Memos (single file, Resume at end); trains for Challenge 30 on ready tournaments.
Thursday order: 1) Arabic lineup names 2) logos 3) completeness rec lines (hat-tricks/awards/biggest wins) for EURO, CL, AFCN, AFAC, COPA, GOLD
4) Tier A tournaments merging user's ChatGPT files (Gulf Cup, Arab Cup, Asian Cup, AFC CL, Arab Club Cup, CAF CL; COPA/Libertadores pre-1970)
5) European Tier A from knowledge (EL, CWC) 6) Tier B cups/leagues light. Keep replies short to save usage.

## Technical map (so a new session needs no rediscovery)
- Work dir: copy repo, then mod/ = src/history/*.js, base0.js = `git show 29bb6ff:lib.js`, run build_hist.py there (it reads base0/base and writes out.js).
- hist_core.js: EDST helpers (edAdd merges ev/qa/src/ln/dis/med/vf/rec; edPatch), reliability (edRel), depth (edScore), entities (edEnts),
  milestones HMS, timeline histYear(), groups hClass/HCONT/HID (Arab-first, individual, continent->country), stories storyView(),
  record script recView()/hFinals() (finals from FINSRC + saved seasons via window.__TMTOURGET), progress histProg().
  Export: window.__TMED = {comp, rec, stories, year, prog, rel, score, ents, edst}.
- Tournament modules: wc_euro.js, cl_src.js, afcon.js, afcon_x.js, gold.js, wc_rec.js (rec lines: [icon,label,text]).
  New tournament = new module file + add to MODS in build_hist.py + edComp mapping (TM code/slug -> key) + HSORD order.
- build_hist.py patches the viewer: edCard rendering, buttons, removeKey disabled, missRep(), getRec/index, error panel.
- Tests (Playwright Chromium, iPhone/iPad emulation): src/history/tests/*.js. Serve page via route
  https://www.transfermarkt.com/** (needed: some modules only run on TM host) and addScriptTag out.js.
- Ship: build -> node --check -> cp to lib.js -> commit+push -> publish artifact (index.html + lib.js) to the artifact URL.
- 2026-12-24 study helpers (all inside the tournaments tab):
  now_season.js (⚡ current season: window.__TMNOW, injected into the top_now closure; kv nowClub/nowCoachCh/nowTr/nowCLT/nowRank/nowSeen),
  miss.js (📝 one mistakes notebook: window.__TMMISS {add,hit,done,list,due}, page __TMMISSOPEN, kv missBook, steps 1/3/7 days;
  fed by Q30 grade, sq.js, learn.js and ⚡), search_all.js (🔎 search the whole library, inside top_now after now_season; uses __TMED.ix/lab),
  health.js (🩺 page __TMHEALTH: stale data, Arabic-name check with manual fixes kv arFixUser/clubFixUser, notebook duplicates;
  plus the start strip __TMSTART: train / review / search / collect, injected above the tabs by a rep in build_hist.py).
  Tests: tests/t_now.js, t_miss.js, t_search.js, t_health.js.
- 2026-12-25 self-fixing library + daily training (build order at the tail: miss, health, mj_data, coach, notes_done, help, then the unify pass):
  coach.js (🎯 one-tap daily training, page __TMCOACH, state __TMCOACHX; kv coach/coachDay/coachRun/coachPref; mixes the show's segments,
  due reviews, the mistakes notebook and this season; boxes 1/3/5/10/18/30 days, day starts 4 AM; 🎧 hands-free with thinking pauses;
  asks for a background ⚡ refresh through __TMNOWBG {on,stop,run}, stops at once on a human check; one coach question per coach+club;
  when a spelling fix changes a question's text the saved progress moves to the new id),
  mj_data.js («المنهاج», 1890 show-style items; generated by `cd tools/mj && python3 -I gen_mj.py` from the text files there: edit those, never mj_data.js),
  help.js (🛟 report button on every page: name / wrong fact / duplicate / not interesting / bug / idea; fixes a name on the spot, hides a question,
  sends the notes to the user's own private sync repo), notes_done.js (__TMNDONE: note id -> what was done, shows «✅ انصلحت»).
- Fixing a name or an answer (always at the source, then build):
  written Arabic text -> add `wrong=right` at the END of unify.txt (build applies it to every story, question and deck item; check the two are the same person);
  Transfermarkt English names -> workshop tools/nt (first/last*/full/cfull/cforce .txt) then `python3 -I gen_nt.py` -> nametok.js, conflicts must print [];
  arfix.js holds hand exceptions and wins; a wrong library question or answer -> qfix.js F(comp,year,question,newAnswer|null,newQuestion),
  and window.__TMQFIXW must stay empty (it lists fixes that matched nothing).
  Tests: tests/t_coach.js, t_coachbg.js, t_coachmv.js, t_readpause.js, t_help.js, t_annuni.js.
- 25/12 — correctness layer. Nothing in the saved library is rewritten: everything is repaired when it is read or shown. All hooks live in finhook.py
  (called at the end of build_hist.py; every replacement checks its count, so the build stops if the text it expects has changed).
  lufake.js (line-ups copied from another match, false penalty assists), clubid.js (two clubs with one name, by TM id), l_new26.js (2026 facts);
  finties.js (made by tools/fin/gen_fin.py from ties.txt + pens.txt) + finfix.js (two-legged finals, replays, play-offs, shoot-outs, shared titles,
  edition year; __TMTIE, __TMFINX, __TMFINS, __TMFINY), statfix.js (scorer tables that belong to another season), clubrec.js (English club records),
  awfix.js (awards archive: table inside the file, one line per year; __TMAWX, __TMAWMORE), edfix.js (story-card lines, edition of a final, Arabic-only cup names).
  Quiz makers replaced: genfin.js, genhist.js, gentour.js, genaw.js. A question already asked by finals/seasons is dropped from stories and awards
  (EDASK registry, edDrop); different answers are listed in window.__TMEDW while the bank is built.
  Known gaps: some golden-shoe rows and award scorers are from memory; history pages do not merge every shared title; league titles assume a full table.
  Tests: tests/t_finfix.js, t_lufake.js, t_clubid.js.

## How stories were made (method)
Quick (WC/CL/EURO style): write from knowledge, simple dialect, ev items with level; r:'p'; no links invented; only well-known facts.
Full (AFCON/GOLD style), per edition:
1) RSSSF edition page (tables/YYa.html, tablesc/concaYY.html…) for results, scorers, withdrawals -> base facts + src.
2) Search (WebSearch) for each odd story; read 1-2 pages (WebFetch): official (CAF/FIFA/UEFA/AFC), contemporary press
   (NYT, Washington Post, LA Times, Le Monde, Libération archives; local press e.g. Premium Times, Cameroon Tribune, Al-Wasat),
   media (British Pathé, INA, BBC Sporting Witness, YouTube official uploads) -> m:[[title,url,'فيديو'|'صورة'|'جريدة'|'صوت']].
3) 2+ independent hosts -> c; one -> p; conflict -> r:'d' + dis line stating both versions and sources; prefer contemporary/local.
4) Drop any detail not confirmed. Sites blocked to WebFetch (e.g. rfi.fr) are cited as links only, never bypassed.
5) Write st (3-line summary), fx (3 facts), hk (catchy title), qa (3-5, include tournament name + year), ln (cross-links), vf (what verified it).

## 2026-12-11 — ChatGPT archive (Checkpoint 145) + AFC CL
- Archive = helper only (user). Per-tournament JSON in the user's zip (JSON/NN_*.json: editions[].edition_cards / historical_facts "year | fact | source | date | URL").
  Process with a script, take only important facts, never copy UNSURE / review notes into stories. AFC CL = 38_acle.json.
- AFC CL key = start year of the edition (1985 = 1985/86, 2002 = 2002/03, 2004–2022 single years, 2023 = 2023/24, 2024 = 2024/25). 1972 cancelled (told inside 1971).
- Collector: TM splits AFC CL into ACCS (sid 1966–2001) → AFCL (2002–2023) → ACLE (2024+), and AFC Cup AFCC → ACL2. Hidden catalog entries + pre chain
  ('ACCS,AFCL', 'AFCC') + TM_ALIAS + RANGE_OF. Season lists now prefer links of the same code (erfolge pages list all three codes).
- Tournaments with empty TM code were found only by name search (often failing). Codes now set: KLUB, FIC1, WEPO, CONC, AFCN, CHAN, CS, GOCU, CCL.
  Still by search: Finalissima, UEFA/CONCACAF Nations League A, OFC, Trophée des Champions, Portugal/Netherlands/Turkey cups.
- edComp: /champions-league/ slug used to catch AFC/CAF CL as European CL — fixed.
- Next Tier A in order: Gulf Cup, Arab Cup, Asian Cup (ev stories), Arab Club Cup, CAF CL, Libertadores, Copa (ev), EL, CWC.
- 25/12 (second part) — tournaments made easy, and fixes with one tap.
  rndfix.js (prefix module, first step of __TMLUD): on read, about 30,000 matches that were saved under fake groups get their real round back (__TMREALG tells a
  real group: nearly all pairs met), wrong years are fixed by the season's own split, exact duplicates show once, results by decision get m.awd, d.rounds is rebuilt.
  __TMSLAB: labels before 1930 («1906/07») and wrong Arabic names of AGUC, ARCP, ARBC, AFCL, ACCS. __TMRAR / __TMKOR: Arabic round names.
  easynav.js (viewer scope): one-line season strip, bottom bar (older season · tournaments · story · matches · map · awards · newer season), next/previous round,
  season picker with champions and search («ليبرتادوريس 2018»). The title opens the picker; every other button is under «⋯» (#enmore). Hooks: finhook.nav().
  edFind: USC = the season's start year, WEPO = start year + 1 (matches played after New Year used to show the next edition's story).
  help.js: the button is ✏️. Tap a wrong name → type the right one → fixed everywhere (txtFix). 🖼 screenshot: draw and write on it; sent as inbox/<day>/<id>.jpg on `notes`.
  Automatic refresh (finhook.auto): when Q30V or the data changes the question bank rebuilds in the background (tmQAuto {w,n}: at most 2 failed tries, then the
  manual card). Q30V is 13. qConf drops a question that has two different answers. clubkey.js: one key per club in Q30.
  Golden shoe rows in awfix.js were compared with https://rsssf.org/miscellaneous/gboot.html.
  Tests: tests/t_easy.js, t_help.js, t_coach.js.
- 2026-12-25 (evening), memory and PDF. Safari kept reloading the tab because the page used too much memory. Rules: never load the whole question bank, never open a whole saved page.
  qpool.js: تحدي 30 streams the bank (~305,000 questions) and keeps a light set: every answered or favourite question plus the best per pattern and difficulty. Counts come from the
  whole bank. Cached in IndexedDB `q30pool`, renewed every 2 days or when the bank changes. plPick/eachDeck read full decks one at a time.
  snaplight.js: saved pages: data: images become blob URLs (falls back if the CSP blocks them), cards use content-visibility, «كل البطولات» is split once into competitions
  (IndexedDB `q30snap`) and only the open one is in the page. Both caches do not start with «tm», so backup and sync skip them; deleting them is harmless. The saved originals are never changed.
  onepdf.js: the «PDF» button makes ONE long page (for GoodNotes) and opens the share sheet. The user asked for this: Safari printing cuts a list into A4 pages (37 for the Bundesliga)
  and the iOS «Full Page» screenshot cuts long lists. It lays the complete copy (window.__TMPDFCOPY in shot.js) out in a hidden iframe 900 px wide (wider for the two-sided map), draws text,
  images, backgrounds and borders on a canvas slice by slice (slices end where there is no text), and writes the PDF by hand: JPEG slices, one page, at most 14,400 pt high (a new page only
  after 110,000 px). Saved photos first, internet only when the saved one is too small. No foreignObject, because Safari breaks images inside it. «📂» also opens the folded sections.
  A whole league of careers (549 players, 247,000 px) goes club by club into one file (`parts`): one long page per club, outline with club names, 34 MB; a second button makes the copy with
  the players' names (answers open). Peak memory 717 MB in Chromium, 413 of it is the open page itself.
  shot.js: A4 printing stays as a second choice (static copy in a new tab), and printing directly from Safari works too (beforeprint).
  finhook ABT: the automatic question refresh is off on touch devices (it needs too much memory); there the refresh is an optional card. Test: tests/t_light.js.
  Measured in Chromium at iPhone/iPad size, not on a real device: awards page 1,984 → 552 MB, all finals 1,885 → 309 MB, تحدي 30 heap 488 → 70 MB.
- 2026-12-25 (night), careers board PDF. The PDF button saves the screen that is open on top (`over()` in shot.js), never the quiz page behind it.
  car_board.js: `B.__pdf()` returns the whole board (all clubs filled, no buttons, same club/search/⭐ choice). onepdf.js `opt.join` draws club by club (low memory) into ONE long page; the second button gives one page per club.
  While the board is open the quiz page behind is display:none (test browser: 660 to 418 MB). Closing returns to the same card.
  `carNames(d)`: a saved careers page keeps its old literal Arabic; on display each name is looked up by its English twin in .vE (players: full.txt, clubs: cmain5.txt). French and English league 2026/27 names were checked one by one; Spain, Italy, Germany, Netherlands and Turkey: only the ⭐ players and the badly wrong ones. The player list pages (ply) get the same fix, paired by player id. A name the user typed himself always wins. onepdf.js runs `window.__TMTXFIX` so ✏️ fixes also reach the PDF.
  Flags: a youth team takes a later flag only from the same club; otherwise the flag comes from the same club in other players' careers. Test: tests/t_board.js.
- 2026-12-26, note my4fkbagqtm: the scorers tab is three boxes (scorers, assists, cards), side by side on iPad, one at a time with buttons on iPhone. scorebox.js, tests/t_scorebox.js.
