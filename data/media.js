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
 *   peakRank  {string}  Games only. Optional peak rank shown under the poster, e.g. "Legend 2".
 *   note      {string}  Games only. Optional extra line under the poster, e.g. "v1.0 player until now".
 *   watchedYear {number} Movies, Anime, and Series only. Year watched, e.g. 2026.
 *                        Used to group those sections into year sub-sections (newest first).
 *                        Omit for Plan to Watch / unscheduled items; they appear in a
 *                        Watchlist group at the bottom. Games ignore this field.
 *   hue       {number}  Optional placeholder hue (0–360). Auto-picked from the title if omitted.
 *   sample    {boolean} Marks placeholder rows. Sample entries also show the banner on the page.
 *
 * Games are grouped on the page by status:
 *   Library (Recently Playing / Played), Completed, and Pending to Play.
 *
 * Status suggestions:
 *   Games:  Recently Playing | Played | Completed | Pending to Play | On Hold | Dropped
 *   Movies: Watching | Completed | Plan to Watch | On Hold | Dropped
 *   Anime:  Watching | Completed | Plan to Watch | On Hold | Dropped
 *   Series: Watching | Completed | Plan to Watch | On Hold | Dropped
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
