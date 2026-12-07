# مكتبتي — what the whole library is and what was agreed (read with src/history/PLAN.md)

## Tools inside one «مكتبتي» (single Safari loader pulls lib.js from this repo; never ask the user to install new scripts)
- مباريات البطولات: collector + viewer for every tournament season (fixtures, scorers, assists, minutes, stadiums, lineups, groups,
  scorers/stats/stadiums tabs, quiz), saved on device (IndexedDB), backup file save/open, merge new seasons on top. Timeline,
  stories library, 🎙 record script, missing-seasons report live here.
- الجوائز: per-season individual awards + competition results (from Wikipedia, cross-checked), archive export.
- النهائيات: players of every final, champion side vs runner-up side, same filters as players page.
- اللاعبين والمدربين: all players/coaches of a league/club; filters (next/prev, search, nationality counts, stars, captains, numbers).
- المسيرات: every player's career transfers for a career quiz; club country flag next to club logo; option per single club.
- تحدي 30 trainer: segments المزاد (auction lists), قصة لاعب (3 clues hard→easy, earlier = more points), الجرس (buzzer).

## Decisions that must stay
- Arabic everywhere: names as on Arabic Wikipedia / everyday spoken form, by original-language pronunciation (Jaap = ياب),
  full names (not «Silva»), no literal translations, no mistakes. Arabic/English switch where exported.
- Photos of players/coaches shown by default wherever possible; club logos/flags too.
- ★ for important/legend players and cult/journeyman names Challenge 30 asks about (e.g. Claudio López); minor historical players none.
- Finals tool: TM shows penalty goals as "Assist: Handball by X" — show «تسبب بالجزاء: X», never count as an assist; shootouts list all kicks.
- No "account-protection" rest breaks in collection runs, but keep normal pacing; never bypass CAPTCHA.
- Never lose the library; no delete options; backups via «💾 نسخة لكل اشي» / «🧰 حفظ وفتح المكتبة».
- Library also published as a Claude artifact page, updated each round.
- Repo is public: code + public football facts only, no personal data.
