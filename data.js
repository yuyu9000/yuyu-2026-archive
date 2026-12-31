// Yuyu Studio, 2026 archive. Every entry is something that actually shipped (or is still shipping).
window.ARCHIVE = {
  weeks: [
    { id: "w1", label: "Dec 12–18", note: "Saying yes to everything" },
    { id: "w2", label: "Dec 19–25", note: "Finishing things" },
    { id: "w3", label: "Dec 26–31", note: "Jams, jams, jams" }
  ],
  kinds: {
    game: "Game",
    jam: "Game jam",
    hackathon: "Hackathon",
    printable: "Printable",
    tool: "Small tool"
  },
  items: [
    {
      id: "shiftlog", name: "ShiftLog", kinds: ["hackathon", "tool"], weeks: ["w1"],
      what: "A shift-handover app inside a ticket tracker, with an agent that writes the handover note for you.",
      status: "Submitted to Codegeist 2026",
      img: "img/shiftlog.jpg",
      links: [["Devpost", "https://devpost.com/software/shiftlog"], ["Video", "https://youtu.be/Nybi2cHZVD0"]],
      lesson: "Go for the side prizes. Fewer people bother with them."
    },
    {
      id: "professor", note: "4 rooms so far", name: "Professor Time's Lab", kinds: ["printable"], weeks: ["w1"],
      what: "A printable escape room for kids aged 6–11, then three more rooms (a museum, the moon, a mail room).",
      status: "On sale on three stores",
      img: "img/professor.jpg",
      links: [["itch.io", "https://yuyu9000.itch.io/professor-times-lab-printable-escape-room-for-kids"]],
      lesson: "Every paper puzzle needs a page for the grown-up who runs it."
    },
    {
      id: "inkpot", name: "Inkpot", kinds: ["tool"], weeks: ["w1"],
      what: "Type a name or a phrase, see it in Hebrew in several fonts, and order a checked version before you ink it.",
      status: "Live, 114 pages",
      img: "img/inkpot.jpg",
      links: [["Site", "https://yuyu-inkpot.netlify.app"]],
      lesson: "Search finds pages, not tools. So every name and phrase got its own page."
    },
    {
      id: "nightshift", note: "still building!", name: "Night Shift", kinds: ["hackathon", "game"], weeks: ["w1", "w2", "w3"],
      what: "You phone Kev, the night intern in a server room. He panics, you talk him through 8 outages, live board in the browser.",
      status: "Still building (deadline Jan 2027)",
      img: "img/nightshift.jpg",
      links: [],
      lesson: "Still building. A character you call on the phone has to survive being interrupted."
    },
    {
      id: "mondaycard", name: "Monday Card", kinds: ["hackathon", "tool"], weeks: ["w1"],
      what: "One screen and one printable A4 card that tells a warehouse lead what to do first on Monday.",
      status: "Open source",
      img: "img/mondaycard.jpg",
      links: [["GitHub", "https://github.com/yuyu9000/monday-card"]],
      lesson: "Five numbered lines, not a dashboard."
    },
    {
      id: "serverroom", note: "4 versions in 2 weeks", name: "Server Room: Attic to Orbit", kinds: ["game"], weeks: ["w1", "w2", "w3"],
      what: "An idle game: one server in the attic grows into a garage, an office, a data center and finally space.",
      status: "Version 4.4, on itch.io and web portals",
      img: "img/serverroom.jpg",
      links: [["Play on itch.io", "https://yuyu9000.itch.io/server-room-attic-to-orbit"]],
      lesson: "One word in the description got it rejected. Now I check every name before I submit."
    },
    {
      id: "clutch", note: "the PRO ghost is my own run", name: "Clutch Ghost", kinds: ["hackathon", "game"], weeks: ["w1", "w2", "w3"],
      what: "45 seconds against the ghost of a better player's run. Later: a live duel between two phones over a QR code.",
      status: "Submitted to the Cloud9 x JetBrains hackathon",
      img: "img/clutch.jpg",
      links: [["Devpost", "https://devpost.com/software/clutch-ghost"], ["Video", "https://youtu.be/L2j6FBfvjBI"], ["GitHub", "https://github.com/yuyu9000/clutch-ghost"], ["Play", "https://yuyu9000.itch.io/clutch-ghost"]],
      lesson: "Before building I looked at last year's winners. Nobody had a ghost, so the ghost went in the middle."
    },
    {
      id: "lantern", name: "Lantern Drift", kinds: ["game"], weeks: ["w2"],
      what: "Hold to breathe in, let go to drift. A paper lantern you steer with your breath.",
      status: "Contest entry, portal version waiting for results",
      img: "img/lantern.jpg",
      links: [["GitHub", "https://github.com/yuyu9000/lantern-drift"]],
      lesson: "Test on the phone you actually hold. On mine the game was too small."
    },
    {
      id: "starstitcher", note: "71st of 242. Not bad for 48 hours", name: "Star Stitcher → Stitch the Night", kinds: ["jam", "game"], weeks: ["w3"],
      what: "Tap the stars in order before dawn. Made in 48 hours for Micro Jam 072 (theme: Constellations), then grown to 88 constellations.",
      status: "71st of 242 in Micro Jam 072",
      img: "img/starstitcher.jpg",
      links: [["Jam version", "https://yuyu9000.itch.io/star-stitcher"], ["88 constellations", "https://yuyu9000.itch.io/stitch-the-night"]],
      lesson: "Every time I tested on my phone, my first note was the same: the text is too small."
    },
    {
      id: "tensanity", note: "this one looks like a show", name: "TENSANITY", kinds: ["jam", "game"], weeks: ["w3"],
      what: "Drag, grab, dodge. Every 10 seconds the rules, the colors and the music flip. 22 worlds.",
      status: "Entered in Slapjam #4 and NetJam #1",
      img: "img/tensanity.jpg",
      links: [["Slapjam #4", "https://itch.io/jam/slapjam-ai-4/rate/5839530"], ["Netcade", "https://netcade.com/game/tensanity"]],
      lesson: "The goal was simple: the player says WTF and wants one more round."
    },
    {
      id: "lostletters", name: "Lost Letters, Classroom Edition", kinds: ["printable"], weeks: ["w3"],
      what: "A Valentine's escape room for a class: teams of 3–5, the teacher holds the envelopes.",
      status: "On sale, waiting for Valentine's Day",
      img: "img/lostletters.jpg",
      links: [["itch.io", "https://yuyu9000.itch.io/mrs-pennys-lost-letters-classroom-edition"]],
      lesson: "Same engine, new audience. The home version became a class version in a day."
    }
  ],
  // Things that went wrong, kept on purpose.
  bounces: [
    { who: "A web game portal", what: "Sent Server Room back over one word in the description: the name of a famous block-building game. I removed it, it was approved the next day." },
    { who: "Another portal", what: "Rejected Server Room with no reason given." },
    { who: "A third portal", what: "Rejected it because the genre is \"saturated\". Fair." },
    { who: "A game jam", what: "Its form blocks entries that use AI. My games say they use AI, so Star Stitcher couldn't enter. I kept the disclosure." },
    { who: "A portal SDK", what: "An old script version made publishing fail with no error on screen. Found it in the network log." }
  ]
};
