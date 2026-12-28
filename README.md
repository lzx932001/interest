# Amazing Lim · Interest

Personal media log for Games, Movies, Anime, and Series, styled as a dark purple circus stage with warm marquee lights.

Live site: [https://lzx932001.github.io/interest/index.html](https://lzx932001.github.io/interest/index.html)

## Edit the list

All titles live in [`data/media.js`](data/media.js). Each entry supports:

- `title`
- `titleZh` — optional Chinese title shown as a subtle subtitle under the English title
- `status` (for example `Playing`, `Completed`, `Watching`, `Plan to Play`)
- `playtime` (for example `68 hrs`, `2h 5m`, `24 eps`, `2 seasons`)
- `release` — Movies: theatrical release shown beside the status, for example `Mar 20, 2026` or `2009`.
- `poster` — optional image URL. Leave it empty to use the built-in placeholder poster.
- `year` — optional original release year shown on the poster card.
- `note` — optional extra line under the poster, for example `Watched Dec 2026`.

Games also support:

- `peakRank` — optional peak rank shown under the poster, for example `Legend 2`. The card renders it as `Peak Rank: Legend 2` beside the status badge and playtime.
- `note` — optional extra line under the poster, for example `v1.0 player until now`.

Movies, Anime, and Series also support:

- `watchedYear` — the year you watched the title, as a number such as `2026`, `2025`, or `2024`. These three sections group posters into year sub-sections, newest year first, starting from `2026`. The poster card still shows the original release `year` or `release` date. Omit `watchedYear` for unscheduled titles; Movies and Series list those in a **Pending to Watch** group, while Anime keeps an **Unscheduled / Watchlist** group.
- `sortDate` — Movies only. ISO date such as `2026-03-20` used to sort a watched-year group from latest theatrical release to earliest. For an older film watched later in the year, use the watch month so it lands in that place in the order.
- `rating` — Movies only. Optional whole-star score from `1` to `5` on a **Watched** title, for example `rating: 4`. The card then shows five gold stars with that many filled. Use integers only; half stars are not supported. Omit `rating` to leave the movie unrated. Unrated watched movies and Pending to Watch movies show no stars and no “Unrated” label.

The left sidebar and mobile drawer start with only the four main sections. Clicking Movies, Anime, or Series expands that section’s year sub-links underneath it, newest first, with a **Pending to Watch** link on Movies and Series and a **Watchlist** link on Anime for undated titles. Clicking the same section again collapses the years, and switching to another main section collapses the previous years. Adding a new `watchedYear` in `data/media.js` updates both the page headings and the sidebar automatically. Games stay a single top-level item with no year sub-links.

On the Games page, titles are grouped into **Library**, **Completed**, and **Pending to Play** using the same heading style as the Movies/Anime/Series year sections. `Recently Playing` games use a glowing green/gold badge. Games ignore `watchedYear`.

Games, Movies, Anime, and Series currently list real titles. The sample-entries notice appears only on sections that still contain sample rows. Steam games use official 2:3 library covers. Valorant and Genshin Impact use local 2:3 poster files in `assets/covers/`. Movies, Anime, and Series use local 2:3 theatrical posters and key visuals in `assets/posters/`. Anime cards show the official English title, with the Chinese title as a muted subtitle. The 2026 Movies group is sorted newest first by theatrical release date, with older titles placed by the month they were watched. Movies watched in 2025 appear in their own year group. Series groups finished 2026 titles under **2026** and undated titles under **Pending to Watch**.

## Local preview

```bash
python3 -m http.server 8000
```

Then open [http://localhost:8000/index.html](http://localhost:8000/index.html).

## GitHub Pages

This is a static site at the repo root, so Pages can serve `main` directly with no build step.

1. Open **Settings → Pages**
2. Set **Source** to **Deploy from a branch**
3. Choose `main` and `/ (root)`
4. Save, then visit `/interest/index.html`
