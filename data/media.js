/**
 * Amazing Lim — Interest media log
 *
 * Edit this file to replace the sample list with your real titles.
 * No build step is required: save, refresh, and GitHub Pages will serve it.
 *
 * Each entry supports:
 *   title     {string}  Display name under the poster
 *   titleZh   {string}  Optional Chinese title shown as a subtle subtitle under the English title
 *   status    {string}  Badge text, e.g. Playing, Completed, Watching, Plan to Play
 *   playtime  {string}  Games: "420 hrs". Movies: "2h 16m". Anime/Series: "24 eps" or "3 seasons"
 *   release   {string}  Movies: theatrical release shown beside the status, e.g. "Mar 20, 2026".
 *   poster    {string}  Optional image URL. Leave "" to use the custom styled placeholder.
 *   year      {number}  Optional original release year shown on the placeholder poster
 *   peakRank  {string}  Games only. Optional peak rank shown under the poster, e.g. "Legend 2".
 *   note      {string}  Optional extra line under the poster, e.g. "v1.0 player until now"
 *                        or "Watched Dec 2026".
 *   watchedYear {number} Movies, Anime, and Series only. Year watched, e.g. 2026.
 *                        Used to group those sections into year sub-sections (newest first).
 *                        Omit for unscheduled items; Movies and Series show those as Pending to Watch.
 *                        Anime keeps a Watchlist group. Games ignore this field.
 *   sortDate  {string}  Movies only. ISO date used to sort a watched-year group newest first,
 *                        e.g. "2026-12-18". For older films watched later, use the watch month
 *                        so they land in that place in the order.
 *   rating    {number}  Movies only. Optional whole-star score for a watched movie: integer 1–5.
 *                        No half stars. Omit to leave the title unrated; the card then shows no stars.
 *   hue       {number}  Optional placeholder hue (0–360). Auto-picked from the title if omitted.
 *   sample    {boolean} Marks placeholder rows. Sample entries also show the banner on the page.
 *
 * Games are grouped on the page by status:
 *   Library (Recently Playing / Played), Completed, and Pending to Play.
 *
 * Watched movies accept an optional `rating` (integer 1–5). Leave it off until
 * you want stars on that card. Pending to Watch movies ignore this field.
 *
 * Status suggestions:
 *   Games:  Recently Playing | Played | Completed | Pending to Play | On Hold | Dropped
 *   Movies: Watched | Pending to Watch | Watching | Completed | Plan to Watch | On Hold | Dropped
 *   Anime:  Watched | Watching | Completed | Plan to Watch | On Hold | Dropped
 *   Series: Finished | Pending to Watch | Watching | Completed | Plan to Watch | On Hold | Dropped
 */

window.MEDIA_DATA = {
  games: [
    {
      title: "Dota 2",
      status: "Recently Playing",
      playtime: "5,200+ hrs",
      peakRank: "Legend 2",
      poster: "https://cdn.cloudflare.steamstatic.com/steam/apps/570/library_600x900_2x.jpg",
      year: 2013,
      hue: 8,
    },
    {
      title: "Valorant",
      status: "Recently Playing",
      peakRank: "Platinum 3",
      poster: "assets/covers/valorant.jpg",
      year: 2020,
      hue: 350,
    },
    {
      title: "Genshin Impact",
      status: "Recently Playing",
      note: "v1.0 player until now",
      poster: "assets/covers/genshin-impact.jpg",
      year: 2020,
      hue: 198,
    },
    {
      title: "Deadlock",
      status: "Recently Playing",
      playtime: "70+ hrs",
      poster: "https://cdn.cloudflare.steamstatic.com/steam/apps/1422450/library_600x900_2x.jpg",
      year: 2024,
      hue: 28,
    },
    {
      title: "Barotrauma",
      status: "Recently Playing",
      playtime: "60+ hrs",
      poster: "https://cdn.cloudflare.steamstatic.com/steam/apps/602960/library_600x900_2x.jpg",
      year: 2019,
      hue: 168,
    },
    {
      title: "Path of Exile 2",
      status: "Recently Playing",
      poster: "https://cdn.cloudflare.steamstatic.com/steam/apps/2694490/library_600x900_2x.jpg",
      year: 2024,
      hue: 8,
    },
    {
      title: "Black Desert Online",
      status: "Played",
      playtime: "2,600+ hrs",
      poster: "https://cdn.cloudflare.steamstatic.com/steam/apps/582660/library_600x900_2x.jpg",
      year: 2015,
      hue: 32,
    },
    {
      title: "Eternal Return",
      status: "Played",
      playtime: "200+ hrs",
      poster: "https://cdn.cloudflare.steamstatic.com/steam/apps/1049590/library_600x900_2x.jpg",
      year: 2020,
      hue: 312,
    },
    {
      title: "Terraria",
      status: "Played",
      playtime: "180+ hrs",
      poster: "https://cdn.cloudflare.steamstatic.com/steam/apps/105600/library_600x900_2x.jpg",
      year: 2011,
      hue: 128,
    },
    {
      title: "Endless Space 2",
      status: "Played",
      playtime: "120+ hrs",
      poster: "https://cdn.cloudflare.steamstatic.com/steam/apps/392110/library_600x900_2x.jpg",
      year: 2017,
      hue: 214,
    },
    {
      title: "Duelyst",
      status: "Played",
      playtime: "100+ hrs",
      poster: "https://cdn.cloudflare.steamstatic.com/steam/apps/291410/library_600x900_2x.jpg",
      year: 2016,
      hue: 278,
    },
    {
      title: "Toram Online",
      status: "Played",
      playtime: "90+ hrs",
      poster: "https://cdn.cloudflare.steamstatic.com/steam/apps/1827180/library_600x900_2x.jpg",
      year: 2015,
      hue: 188,
    },
    {
      title: "Stardew Valley",
      status: "Played",
      playtime: "80 hrs",
      poster: "https://cdn.cloudflare.steamstatic.com/steam/apps/413150/library_600x900_2x.jpg",
      year: 2016,
      hue: 96,
    },
    {
      title: "Ori and the Blind Forest: Definitive Edition",
      status: "Completed",
      poster: "https://cdn.cloudflare.steamstatic.com/steam/apps/387290/library_600x900_2x.jpg",
      year: 2016,
      hue: 268,
    },
    {
      title: "Ori and the Will of the Wisps",
      status: "Completed",
      poster: "https://cdn.cloudflare.steamstatic.com/steam/apps/1057090/library_600x900_2x.jpg",
      year: 2020,
      hue: 252,
    },
    {
      title: "Portal",
      status: "Completed",
      poster: "https://cdn.cloudflare.steamstatic.com/steam/apps/400/library_600x900_2x.jpg",
      year: 2007,
      hue: 204,
    },
    {
      title: "Portal 2",
      status: "Completed",
      poster: "https://cdn.cloudflare.steamstatic.com/steam/apps/620/library_600x900_2x.jpg",
      year: 2011,
      hue: 198,
    },
    {
      title: "INSIDE",
      status: "Completed",
      poster: "https://cdn.cloudflare.steamstatic.com/steam/apps/304430/library_600x900_2x.jpg",
      year: 2016,
      hue: 0,
    },
    {
      title: "Little Nightmares",
      status: "Completed",
      poster: "https://cdn.cloudflare.steamstatic.com/steam/apps/424840/library_600x900_2x.jpg",
      year: 2017,
      hue: 42,
    },
    {
      title: "LIMBO",
      status: "Completed",
      poster: "https://cdn.cloudflare.steamstatic.com/steam/apps/48000/library_600x900_2x.jpg",
      year: 2010,
      hue: 0,
    },
    {
      title: "Divinity: Original Sin 2",
      status: "Completed",
      playtime: "90+ hrs",
      poster: "https://cdn.cloudflare.steamstatic.com/steam/apps/435150/library_600x900_2x.jpg",
      year: 2017,
      hue: 18,
    },
    {
      title: "It Takes Two",
      status: "Completed",
      poster: "https://cdn.cloudflare.steamstatic.com/steam/apps/1426210/library_600x900_2x.jpg",
      year: 2021,
      hue: 38,
    },
    {
      title: "Elden Ring",
      status: "Pending to Play",
      poster: "https://cdn.cloudflare.steamstatic.com/steam/apps/1245620/library_600x900_2x.jpg",
      year: 2022,
      hue: 42,
    },
    {
      title: "Sekiro: Shadows Die Twice",
      status: "Pending to Play",
      poster: "https://cdn.cloudflare.steamstatic.com/steam/apps/814380/library_600x900_2x.jpg",
      year: 2019,
      hue: 18,
    },
    {
      title: "Phantom Blade Zero",
      status: "Pending to Play",
      poster: "assets/posters/phantom-blade-zero.jpg",
      year: 2026,
      hue: 8,
    },
    {
      title: "Black Myth: Wukong",
      status: "Pending to Play",
      poster: "https://cdn.cloudflare.steamstatic.com/steam/apps/2358720/library_600x900_2x.jpg",
      year: 2024,
      hue: 32,
    },
  ],

  movies: [
    {
      title: "(500) Days of Summer",
      status: "Watched",
      release: "2009",
      note: "Watched Dec 2026",
      poster: "assets/posters/500-days-of-summer.jpg",
      year: 2009,
      watchedYear: 2026,
      sortDate: "2026-12-31",
      hue: 198,
      rating: 3,
    },
    {
      title: "Avengers: Doomsday",
      status: "Watched",
      release: "Dec 18, 2026",
      poster: "assets/posters/avengers-doomsday.jpg",
      year: 2026,
      watchedYear: 2026,
      sortDate: "2026-12-18",
      hue: 128,
      rating: 3,
    },
    {
      title: "Dune: Part Three",
      status: "Watched",
      release: "Dec 18, 2026",
      poster: "assets/posters/dune-part-three.jpg",
      year: 2026,
      watchedYear: 2026,
      sortDate: "2026-12-18",
      hue: 36,
      rating: 5,
    },
    {
      title: "Spider-Man: Brand New Day",
      status: "Watched",
      release: "Jul 31, 2026",
      poster: "assets/posters/spider-man-brand-new-day.jpg",
      year: 2026,
      watchedYear: 2026,
      sortDate: "2026-07-31",
      hue: 2,
      rating: 4,
    },
    {
      title: "The Odyssey",
      status: "Watched",
      release: "Jul 17, 2026",
      poster: "assets/posters/the-odyssey.jpg",
      year: 2026,
      watchedYear: 2026,
      sortDate: "2026-07-17",
      hue: 18,
      rating: 5,
    },
    {
      title: "Backrooms",
      status: "Watched",
      release: "May 29, 2026",
      poster: "assets/posters/backrooms.jpg",
      year: 2026,
      watchedYear: 2026,
      sortDate: "2026-05-29",
      hue: 52,
      rating: 3,
    },
    {
      title: "Michael",
      status: "Watched",
      release: "Apr 24, 2026",
      poster: "assets/posters/michael.jpg",
      year: 2026,
      watchedYear: 2026,
      sortDate: "2026-04-24",
      hue: 38,
      rating: 5,
    },
    {
      title: "Project Hail Mary",
      status: "Watched",
      release: "Mar 20, 2026",
      poster: "assets/posters/project-hail-mary.jpg",
      year: 2026,
      watchedYear: 2026,
      sortDate: "2026-03-20",
      hue: 28,
      rating: 5,
    },
    {
      title: "The Fantastic Four: First Steps",
      status: "Watched",
      release: "Jul 24, 2025",
      poster: "assets/posters/fantastic-four-first-steps.jpg",
      year: 2025,
      watchedYear: 2025,
      sortDate: "2025-07-24",
      hue: 204,
      rating: 3,
    },
    {
      title: "F1",
      status: "Watched",
      release: "Jun 26, 2025",
      poster: "assets/posters/f1.jpg",
      year: 2025,
      watchedYear: 2025,
      sortDate: "2025-06-26",
      hue: 48,
      rating: 5,
    },
    {
      title: "Artificial",
      status: "Pending to Watch",
      release: "Dec 25, 2026",
      poster: "assets/posters/artificial.jpg",
      year: 2026,
      hue: 210,
    },
    {
      title: "Obsession",
      status: "Pending to Watch",
      release: "May 15, 2026",
      poster: "assets/posters/obsession.jpg",
      year: 2026,
      hue: 24,
    },
    {
      title: "Resident Evil",
      status: "Pending to Watch",
      release: "Sep 18, 2026",
      poster: "assets/posters/resident-evil.jpg",
      year: 2026,
      hue: 0,
    },
    {
      title: "Digger",
      status: "Pending to Watch",
      release: "Oct 2, 2026",
      poster: "assets/posters/digger.jpg",
      year: 2026,
      hue: 22,
    },
    {
      title: "You Can See Everything",
      status: "Pending to Watch",
      release: "Oct 16, 2026",
      poster: "assets/posters/you-can-see-everything.jpg",
      year: 2026,
      hue: 198,
    },
  ],

  anime: [
    {
      title: "Takopi's Original Sin",
      titleZh: "章鱼哔的原罪",
      status: "Watched",
      playtime: "6 eps",
      poster: "assets/posters/takopis-original-sin.jpg",
      year: 2025,
      watchedYear: 2026,
      hue: 328,
    },
    {
      title: "Smoking Behind the Supermarket with You",
      titleZh: "躲在超市后门吸烟的二人",
      status: "Watched",
      playtime: "12 eps",
      poster: "assets/posters/smoking-behind-the-supermarket-with-you.jpg",
      year: 2026,
      watchedYear: 2026,
      hue: 28,
    },
    {
      title: "You and I Are Polar Opposites",
      titleZh: "正相反的你与我",
      status: "Watched",
      playtime: "25 eps",
      poster: "assets/posters/you-and-i-are-polar-opposites.jpg",
      year: 2026,
      watchedYear: 2026,
      hue: 338,
    },
    {
      title: "Delicious in Dungeon",
      titleZh: "迷宮飯",
      status: "Watched",
      playtime: "24 eps",
      poster: "assets/posters/delicious-in-dungeon.jpg",
      year: 2024,
      watchedYear: 2026,
      hue: 18,
    },
  ],

  series: [
    {
      title: "You",
      status: "Finished",
      note: "Netflix",
      poster: "assets/posters/you.jpg",
      year: 2018,
      watchedYear: 2026,
      hue: 0,
    },
    {
      title: "The Last of Us",
      status: "Finished",
      note: "HBO",
      poster: "assets/posters/the-last-of-us.jpg",
      year: 2023,
      watchedYear: 2026,
      hue: 96,
    },
    {
      title: "Peaky Blinders",
      status: "Pending to Watch",
      poster: "assets/posters/peaky-blinders.jpg",
      year: 2013,
      hue: 210,
    },
    {
      title: "Suits",
      status: "Pending to Watch",
      poster: "assets/posters/suits.jpg",
      year: 2011,
      hue: 0,
    },
    {
      title: "Stranger Things",
      status: "Pending to Watch",
      poster: "assets/posters/stranger-things.jpg",
      year: 2016,
      hue: 8,
    },
  ],
};
