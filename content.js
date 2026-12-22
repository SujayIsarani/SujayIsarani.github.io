// Everything you need to edit is in this file. Save it and refresh the page.

window.PORTFOLIO = {
  name: "Sujay Isarani",
  tagline: "Game developer",
  intro: "I made Under the Cup, a horror party game with over 7,500 visits. Now I'm building Clean the Vines with a teammate.",

  // The first paragraph always shows. On phones the rest opens with "Read more".
  about: [
    "I'm a game designer and developer from Jaipur, India, and a computer science student. I'm open to internships and freelance work, remote, starting now.",
  ],
  // Each section has a title, and either text (paragraphs) or items (a list).
  sections: [
    {
      title: "How I got here",
      text: [
        "I was born in Gujarat and grew up in Delhi, Rewari and then Jaipur, where I've lived since 6th grade. GTA Vice City on our home PC got me into games, and games got me into coding.",
        "Years later I was watching devlogs on YouTube and thought, why don't I start making games? I began with a clone of a mobile game and a few small practice projects, then released Under the Cup.",
      ],
    },
    {
      title: "How I work",
      text: [
        "Game design is what I do best. On a team I take the lead: I decide what we build, keep everyone clear on what to do next, and keep bringing ideas for what to add or improve.",
        "I also like being around the people who play. I join their matches in Under the Cup, talk to them and hand out free gifts.",
      ],
    },
    { title: "Education", items: ["Studying for a B.Tech in Computer Science and Engineering, specialising in cyber security", "Next: a diploma or certification in game development"] },
    { title: "Experience", items: ["Video editing: my own YouTube channel, and a month of work for a client in the Netherlands", "Social media: ran an Instagram theme page that earned money from brand promotions"] },
    { title: "Skills", items: ["Game design and project management", "3D art and UI", "Working with AI tools, including prompt engineering"] },
    { title: "Languages", items: ["Hindi and English"] },
    { title: "What's next", text: ["The game I most want to make is a PC shooter with a story and deep lore. I'd love to work on a horror game too. Away from games I play some sports, and I love cars and driving."] },
  ],
  tools: ["Roblox Studio", "Luau", "Rojo", "Blender", "Figma"],

  // Anything left as "" stays hidden on the site.
  email: "sujayisarani1@gmail.com",
  links: [
    { label: "LinkedIn", url: "" },
    { label: "GitHub", url: "https://github.com/SujayIsarani" },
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
      facts: ["Solo project: design, development, 3D art, UI, trailer and marketing", "Over 7,500 visits", "Went from idea to release in about a month", "Played with real players to see why they left, then added a tutorial, a Play Again button and daily rewards. Play Again brought more of them back for another match", "Published as Red Felt Interactive"],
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
