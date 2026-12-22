// Everything you need to edit is in this file. Save it and refresh the page.

window.PORTFOLIO = {
  name: "Sujay Isarani",
  tagline: "Game developer",
  intro: "I made Under the Cup, a horror party game with over 7,500 visits. Now I'm building Clean the Vines with a teammate.",

  about: [
    "I design and build multiplayer games. My first release, Under the Cup, came out in December 2026, and a second game is in development.",
    "Before games I worked in video editing and managed an Instagram theme page.",
  ],
  tools: ["Roblox Studio", "Luau", "Rojo", "Blender", "Figma"],

  // Anything left as "" stays hidden on the site.
  email: "",
  links: [
    { label: "LinkedIn", url: "" },
    { label: "GitHub", url: "" },
    { label: "Roblox", url: "" },
    { label: "YouTube", url: "" },
  ],

  // Each project gets its own tower, in this order. Add as many as you like.
  //   landmark: "cups", "vines" or "screen" (a plain display for anything else)
  //   video:    a YouTube link, or a file such as "media/trailer.mp4"
  //   image:    a file such as "media/cover.png"
  //   link:     where people can play it (the button is hidden while this is "")
  projects: [
    {
      title: "Under the Cup",
      status: "Roblox game, released December 2026",
      description: "A turn-based party game for 2 to 4 players. Everyone hides spiders under cups, then takes turns lifting them. Finding a spider costs a heart, and the last player standing wins. Solo players face an AI opponent, the Butler.",
      facts: ["Solo project: design, development, 3D art, UI, trailer and marketing", "Over 7,500 visits", "Published as Red Felt Interactive"],
      video: "media/under-the-cup.mp4",
      image: "media/under-the-cup.jpg",
      link: "https://www.roblox.com/games/91130680107255",
      linkLabel: "Play on Roblox",
      landmark: "cups",
    },
    {
      title: "Clean the Vines",
      status: "Roblox game, in development",
      description: "A co-op game about restoring an overgrown town. Players cut vines off buildings, sell the cuttings, and spend the earnings on better tools, helpers and a boom lift for high walls. Each district ends with a boss.",
      facts: ["Team of two: I lead the project and do the game design, 3D art and UI, and a teammate writes the code","Co-op for up to 4 players, with saved progress"],
      video: "",
      image: "media/clean-the-vines.jpg",
      link: "",
      linkLabel: "Play on Roblox",
      landmark: "vines",
    },
  ],
};
