# History stories — handoff plan (continue from here in any new session)

## Build
- Base bundle = lib.js before history modules (git 29bb6ff). Modules in src/history/*.js are injected by build_hist.py
  (MODS = hist_core, wc_euro, cl_src, afcon, afcon_x, gold; add new module names there).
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
FIWC, EURO, CL (thin per-story sources), COPA, AFAC (no ev stories yet), KLUB, CONC, AFCN (deep), GOLD.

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
