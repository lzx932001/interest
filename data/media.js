/**
 * Amazing Lim — Interest media log
 *
 * Edit this file to replace the sample list with your real titles.
 * No build step is required: save, refresh, and GitHub Pages will serve it.
 *
 * Each entry supports:
 *   title     {string}  Display name under the poster
 *   status    {string}  Badge text, e.g. Playing, Completed, Watching, Plan to Play
 *   playtime  {string}  Games: "420 hrs". Movies: "2h 16m". Anime/Series: "24 eps" or "3 seasons"
 *   poster    {string}  Optional image URL. Leave "" to use the custom styled placeholder.
 *   year      {number}  Optional original release year shown on the placeholder poster
 *   watchedYear {number} Movies, Anime, and Series only. Year watched, e.g. 2026.
 *                        Used to group those sections into year sub-sections (newest first).
 *                        Omit for Plan to Watch / unscheduled items; they appear in a
 *                        Watchlist group at the bottom. Games ignore this field.
 *   hue       {number}  Optional placeholder hue (0–360). Auto-picked from the title if omitted.
 *   sample    {boolean} Marks placeholder rows. Sample entries also show the banner on the page.
 *
 * Status suggestions:
 *   Games:  Playing | Completed | Plan to Play | On Hold | Dropped
 *   Movies: Watching | Completed | Plan to Watch | On Hold | Dropped
 *   Anime:  Watching | Completed | Plan to Watch | On Hold | Dropped
 *   Series: Watching | Completed | Plan to Watch | On Hold | Dropped
 */

window.MEDIA_DATA = {
  // SAMPLE DATA — swap these for your own Games list.
  games: [
    {
      title: "Hollow Knight",
      status: "Completed",
      playtime: "68 hrs",
      poster: "",
      year: 2017,
      hue: 268,
      sample: true,
    },
    {
      title: "Hades",
      status: "Playing",
      playtime: "42 hrs",
      poster: "",
      year: 2020,
      hue: 18,
      sample: true,
    },
    {
      title: "Celeste",
      status: "Completed",
      playtime: "28 hrs",
      poster: "",
      year: 2018,
      hue: 198,
      sample: true,
    },
    {
      title: "Stardew Valley",
      status: "Playing",
      playtime: "120 hrs",
      poster: "",
      year: 2016,
      hue: 132,
      sample: true,
    },
    {
      title: "Elden Ring",
      status: "Plan to Play",
      playtime: "0 hrs",
      poster: "",
      year: 2022,
      hue: 42,
      sample: true,
    },
    {
      title: "Disco Elysium",
      status: "Completed",
      playtime: "35 hrs",
      poster: "",
      year: 2019,
      hue: 312,
      sample: true,
    },
    {
      title: "Outer Wilds",
      status: "Plan to Play",
      playtime: "0 hrs",
      poster: "",
      year: 2019,
      hue: 222,
      sample: true,
    },
    {
      title: "Balatro",
      status: "Playing",
      playtime: "16 hrs",
      poster: "",
      year: 2024,
      hue: 348,
      sample: true,
    },
  ],

  // SAMPLE DATA — swap these for your own Movies list.
  movies: [
    {
      title: "Spirited Away",
      status: "Completed",
      playtime: "2h 5m",
      poster: "",
      year: 2001,
      watchedYear: 2026,
      hue: 168,
      sample: true,
    },
    {
      title: "The Grand Budapest Hotel",
      status: "Completed",
      playtime: "1h 39m",
      poster: "",
      year: 2014,
      watchedYear: 2026,
      hue: 338,
      sample: true,
    },
    {
      title: "Mad Max: Fury Road",
      status: "Completed",
      playtime: "2h 0m",
      poster: "",
      year: 2015,
      watchedYear: 2025,
      hue: 28,
      sample: true,
    },
    {
      title: "Parasite",
      status: "Completed",
      playtime: "2h 12m",
      poster: "",
      year: 2019,
      watchedYear: 2025,
      hue: 88,
      sample: true,
    },
    {
      title: "Dune: Part Two",
      status: "Plan to Watch",
      playtime: "2h 46m",
      poster: "",
      year: 2024,
      hue: 36,
      sample: true,
    },
    {
      title: "Everything Everywhere All at Once",
      status: "Completed",
      playtime: "2h 19m",
      poster: "",
      year: 2022,
      watchedYear: 2024,
      hue: 286,
      sample: true,
    },
  ],

  // SAMPLE DATA — swap these for your own Anime list.
  anime: [
    {
      title: "Fullmetal Alchemist: Brotherhood",
      status: "Completed",
      playtime: "64 eps",
      poster: "",
      year: 2009,
      watchedYear: 2025,
      hue: 8,
      sample: true,
    },
    {
      title: "Cowboy Bebop",
      status: "Completed",
      playtime: "26 eps",
      poster: "",
      year: 1998,
      watchedYear: 2024,
      hue: 214,
      sample: true,
    },
    {
      title: "Mob Psycho 100",
      status: "Watching",
      playtime: "18 / 37 eps",
      poster: "",
      year: 2016,
      watchedYear: 2026,
      hue: 152,
      sample: true,
    },
    {
      title: "Frieren: Beyond Journey's End",
      status: "Watching",
      playtime: "12 / 28 eps",
      poster: "",
      year: 2023,
      watchedYear: 2026,
      hue: 188,
      sample: true,
    },
    {
      title: "Vinland Saga",
      status: "Plan to Watch",
      playtime: "48 eps",
      poster: "",
      year: 2019,
      hue: 32,
      sample: true,
    },
    {
      title: "Steins;Gate",
      status: "Completed",
      playtime: "24 eps",
      poster: "",
      year: 2011,
      watchedYear: 2025,
      hue: 258,
      sample: true,
    },
  ],

  // SAMPLE DATA — swap these for your own Series list.
  series: [
    {
      title: "Breaking Bad",
      status: "Completed",
      playtime: "5 seasons",
      poster: "",
      year: 2008,
      watchedYear: 2024,
      hue: 96,
      sample: true,
    },
    {
      title: "Arcane",
      status: "Completed",
      playtime: "2 seasons",
      poster: "",
      year: 2021,
      watchedYear: 2025,
      hue: 276,
      sample: true,
    },
    {
      title: "The Bear",
      status: "Watching",
      playtime: "2 / 3 seasons",
      poster: "",
      year: 2022,
      watchedYear: 2026,
      hue: 22,
      sample: true,
    },
    {
      title: "Severance",
      status: "Watching",
      playtime: "1 / 2 seasons",
      poster: "",
      year: 2022,
      watchedYear: 2026,
      hue: 204,
      sample: true,
    },
    {
      title: "Dark",
      status: "Plan to Watch",
      playtime: "3 seasons",
      poster: "",
      year: 2017,
      hue: 248,
      sample: true,
    },
    {
      title: "Chernobyl",
      status: "Completed",
      playtime: "1 season",
      poster: "",
      year: 2019,
      watchedYear: 2024,
      hue: 54,
      sample: true,
    },
  ],
};
