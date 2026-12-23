// All 6 Block 420 Crew Rooms, interactive props, real Sight Gag pools & approved character cameos

export const ROOMS = [
  {
    id: "living-room",
    name: "Block 420 Living Room",
    crew: "Solo Classic · Couch Central",
    difficulty: "Easy",
    gulpTimerSec: 22,
    fogIntervalSec: 19,
    accent: "#ffbe3b",
    introLine: "Larry turned out his pockets. The mustard couch looks suspiciously full.",
    cameos: [
      { id: "couch_lock", img: "assets/couch_lock.webp", x: 525, y: 125, w: 112, h: 112, isCouchLock: true, quip: "Couch Lock: 'Sat down for one episode. That was three seasons ago.'" },
      { id: "munchies", img: "assets/munchies_monster.webp", x: 38, y: 205, w: 102, h: 102, quip: "Munchies Monster: 'Did not eat a lighter. Probably.'" },
      { id: "diamond", img: "assets/diamond_chiclet.webp", x: 645, y: 215, w: 84, h: 84, isDiamond: true, quip: "Spot the Chiclet! Diamond Chiclet (#50, Mythic 1/1) +500 pts!" }
    ],
    gags: [
      { id: "larry-lighter", name: "Larry's Spare Lighter (#129)", category: "Lighter / Smoke Gear" },
      { id: "corndog-mic", name: "Karaoke Kevin's Corn-Dog Mic (#111)", category: "Lighter / Smoke Gear" },
      { id: "walkman", name: "Aerobics Ricky's Walkman (#2)", category: "Music / Party" }
    ],
    props: [
      { id: "cush-l", label: "Left Mustard Cushion", type: "mustard-cushion", action: "squash", x: 170, y: 238, w: 118, h: 80, hint: "Tinfoil Hat napkin: 'The left mustard cushion is humming at 420 Hz.'" },
      { id: "cush-m", label: "Center Mustard Cushion", type: "mustard-cushion", action: "squash", x: 298, y: 238, w: 118, h: 80, hint: "Tinfoil Hat napkin: 'Dead center of the couch. Gravity goes there to nap.'" },
      { id: "cush-r", label: "Right Mustard Cushion", type: "mustard-cushion", action: "squash", x: 426, y: 238, w: 118, h: 80, hint: "Tinfoil Hat napkin: 'Check right next to Couch Lock. He never moves.'" },
      { id: "pizza", label: "Pizza Box Stack", type: "pizza-stack", action: "lift", x: 175, y: 368, w: 116, h: 82, hint: "Tinfoil Hat napkin: 'Grease stains never lie. Lift the pizza boxes.'" },
      { id: "drawer", label: "Coffee Table Drawer", type: "coffee-drawer", action: "slide", x: 315, y: 392, w: 124, h: 72, hint: "Tinfoil Hat napkin: 'Middle coffee table drawer. Classic cover-up.'" },
      { id: "chips", label: "Neon Chip Bowl", type: "chip-bowl", action: "shake", x: 465, y: 378, w: 94, h: 74, hint: "Tinfoil Hat napkin: 'Something crunchy in the pink chip bowl is NOT a chip.'" },
      { id: "tv", label: "Teal Glow TV Stand", type: "tv-stand", action: "flip", x: 585, y: 322, w: 118, h: 88, hint: "Tinfoil Hat napkin: 'Behind the teal TV glow. Signal interference detected.'" },
      { id: "pockets", label: "Larry's Turned-Out Pockets", type: "larry-pockets", action: "shake", x: 42, y: 366, w: 104, h: 80, hint: "Tinfoil Hat napkin: 'Check Larry's own pockets on the left. Yes, again.'" },
      { id: "lava", label: "Purple Lava Lamp", type: "lava-lamp", action: "flip", x: 642, y: 84, w: 72, h: 106, hint: "Tinfoil Hat napkin: 'Upper right corner by the glowing lava lamp.'" }
    ]
  },
  {
    id: "town-hall",
    name: "Town Hall Panic",
    crew: "Town Hall · 6 Pieces",
    difficulty: "Easy-Med",
    gulpTimerSec: 20,
    fogIntervalSec: 18,
    accent: "#e63946",
    introLine: "Mayor Minty insists the missing lighters are completely normal civic procedure.",
    cameos: [
      { id: "couch_lock", img: "assets/couch_lock.webp", x: 58, y: 200, w: 104, h: 104, isCouchLock: true, quip: "Couch Lock: 'I brought my own cushion to the town meeting.'" },
      { id: "og_king", img: "assets/og_kush_king.webp", x: 610, y: 175, w: 100, h: 114, quip: "OG Kush King: 'That glint is my royal scepter, not a lighter.'" }
    ],
    gags: [
      { id: "wax-seal", name: "Rutherford's Red Wax Seal (#360)", category: "Office / School Supply" },
      { id: "tiny-pencil", name: "Tiny-Pencil Trevor's Pencil (#298)", category: "Office / School Supply" },
      { id: "golden-key", name: "Doorknob Kaspar's Brass Key (#319)", category: "Tool / Hardware" }
    ],
    props: [
      { id: "podium", label: "Town Hall Podium Cloth", type: "podium-cloth", action: "lift", x: 326, y: 222, w: 110, h: 106, hint: "Tinfoil Hat napkin: 'Under the podium cloth. Follow the civic seal.'" },
      { id: "stamps", label: "Rubber-Stamp Carousel", type: "stamp-carousel", action: "flip", x: 186, y: 248, w: 104, h: 86, hint: "Tinfoil Hat napkin: 'Check the rubber-stamp carousel left of center.'" },
      { id: "confetti", label: "Parade Confetti Pile", type: "confetti-pile", action: "shake", x: 468, y: 274, w: 112, h: 72, hint: "Tinfoil Hat napkin: 'Buried in the parade confetti pile.'" },
      { id: "cabinet", label: "Filing Cabinet Drawer", type: "filing-drawer", action: "slide", x: 82, y: 344, w: 98, h: 106, hint: "Tinfoil Hat napkin: 'Bottom-left filing cabinet, filed under L.'" },
      { id: "scissors", label: "Giant Golden Scissors", type: "golden-scissors", action: "lift", x: 215, y: 390, w: 118, h: 74, hint: "Tinfoil Hat napkin: 'Behind the giant ribbon-cutting scissors.'" },
      { id: "coins", label: "Budget Coin Sack", type: "coin-sack", action: "shake", x: 374, y: 382, w: 92, h: 94, hint: "Tinfoil Hat napkin: 'Inside the Block 420 budget sack on the carpet.'" },
      { id: "tote-th", label: "Civic Archives Tote", type: "mystery-tote", action: "lift", x: 500, y: 392, w: 108, h: 82, hint: "Tinfoil Hat napkin: 'Inside the dark archives tote on the lower right.'" },
      { id: "drawer-th", label: "Clerk's Desk Drawer", type: "coffee-drawer", action: "slide", x: 616, y: 356, w: 116, h: 70, hint: "Tinfoil Hat napkin: 'Far-right clerk desk drawer. Very hush-hush.'" },
      { id: "cush-th", label: "VIP Gallery Cushion", type: "mustard-cushion", action: "squash", x: 576, y: 234, w: 110, h: 74, hint: "Tinfoil Hat napkin: 'Even Town Hall has a suspicious mustard cushion.'" }
    ]
  },
  {
    id: "drive-in",
    name: "Midnight Drive-In Concession",
    crew: "Midnight Drive-In · 6 Pieces",
    difficulty: "Medium",
    gulpTimerSec: 18,
    fogIntervalSec: 16,
    accent: "#4cd7ff",
    introLine: "Projector beam sweeping across the counter. Slushies everywhere.",
    cameos: [
      { id: "couch_lock", img: "assets/couch_lock.webp", x: 42, y: 182, w: 104, h: 104, isCouchLock: true, quip: "Couch Lock: 'Best seat at the drive-in is still my chair.'" },
      { id: "chef", img: "assets/half_baked_chef.webp", x: 626, y: 166, w: 96, h: 114, quip: "Half-Baked Chef: 'Do NOT light the nacho cheese with that.'" }
    ],
    gags: [
      { id: "umbrella-pick", name: "Fiorella's Cocktail Umbrella (#412)", category: "Food / Kitchen" },
      { id: "marshmallow", name: "Kindling Oswin's Marshmallow (#419)", category: "Wild / Misc" },
      { id: "record-45", name: "Sock Hop Suzie's 45 Record (#217)", category: "Music / Party" }
    ],
    props: [
      { id: "popcorn", label: "Popcorn Machine", type: "popcorn-machine", action: "lift", x: 160, y: 210, w: 96, h: 112, hint: "Tinfoil Hat napkin: 'Inside the buttered popcorn machine.'" },
      { id: "nacho", label: "Loaded Nacho Tray", type: "nacho-tray", action: "lift", x: 288, y: 248, w: 116, h: 74, hint: "Tinfoil Hat napkin: 'Under the loaded nacho tray on the counter.'" },
      { id: "cups", label: "Slushie Cup Stack", type: "cup-stack", action: "shake", x: 432, y: 222, w: 90, h: 96, hint: "Tinfoil Hat napkin: 'Knock over the neon slushie cup stack.'" },
      { id: "speaker", label: "Retro Car Speaker", type: "car-speaker", action: "flip", x: 544, y: 230, w: 88, h: 88, hint: "Tinfoil Hat napkin: 'Tucked behind the retro drive-in car speaker.'" },
      { id: "quilt", label: "Tailgate Tessa's Quilt", type: "tailgate-quilt", action: "part", x: 86, y: 382, w: 124, h: 82, hint: "Tinfoil Hat napkin: 'Fold back Tailgate Tessa's patchwork quilt.'" },
      { id: "cooler", label: "UFO Ice Cooler", type: "ufo-cooler", action: "lift", x: 246, y: 382, w: 112, h: 86, hint: "Tinfoil Hat napkin: 'Pop the lid on the mint UFO cooler.'" },
      { id: "ticket", label: "Ticket Booth Drawer", type: "coffee-drawer", action: "slide", x: 394, y: 394, w: 122, h: 72, hint: "Tinfoil Hat napkin: 'Slide open the ticket booth cash drawer.'" },
      { id: "pizza-di", label: "Midnight Pizza Box", type: "pizza-stack", action: "lift", x: 548, y: 382, w: 114, h: 80, hint: "Tinfoil Hat napkin: 'Lower-right concession pizza box stack.'" },
      { id: "cush-di", label: "Backseat Cushion", type: "mustard-cushion", action: "squash", x: 642, y: 312, w: 102, h: 70, hint: "Tinfoil Hat napkin: 'Far-right mustard backseat cushion.'" }
    ]
  },
  {
    id: "wax-museum",
    name: "Wax Museum After-Hours",
    crew: "Midnight Wax Museum · 6 Pieces",
    difficulty: "Med-Hard",
    gulpTimerSec: 18,
    fogIntervalSec: 16,
    accent: "#ff6bd6",
    introLine: "Velvet ropes, melting candles, and at least one statue that is definitely blinking.",
    cameos: [
      { id: "couch_lock", img: "assets/couch_lock.webp", x: 325, y: 112, w: 108, h: 108, isCouchLock: true, quip: "Couch Lock: 'Everyone thinks I am an exhibit. I let them.'" },
      { id: "trixie", img: "assets/trapeze_trixie.webp", x: 620, y: 40, w: 92, h: 112, quip: "Trapeze Trixie: 'Best view of the gallery is up here!'" },
      { id: "diamond", img: "assets/diamond_chiclet.webp", x: 96, y: 132, w: 82, h: 82, isDiamond: true, quip: "Spot the Chiclet! Diamond Chiclet (#50, Mythic 1/1) +500 pts!" }
    ],
    gags: [
      { id: "star-magnet", name: "Abigail's Star Magnet (#309)", category: "Household / Trinket" },
      { id: "sculpt-spatula", name: "Wallace's Sculpting Spatula (#308)", category: "Tool / Hardware" },
      { id: "mini-cone", name: "Patricia's Mini Traffic Cone (#324)", category: "Wild / Misc" }
    ],
    props: [
      { id: "rope-l", label: "Left Velvet Rope", type: "velvet-rope", action: "part", x: 76, y: 266, w: 124, h: 78, hint: "Tinfoil Hat napkin: 'Part the red velvet rope on the left.'" },
      { id: "case-m", label: "Glass Display Case", type: "display-case", action: "lift", x: 242, y: 238, w: 108, h: 98, hint: "Tinfoil Hat napkin: 'Check inside the glass display case.'" },
      { id: "candles", label: "Melting Candle Box", type: "candle-box", action: "lift", x: 392, y: 248, w: 104, h: 86, hint: "Tinfoil Hat napkin: 'In the wooden box of extra wax candles.'" },
      { id: "rope-r", label: "Right Velvet Rope", type: "velvet-rope", action: "part", x: 540, y: 266, w: 124, h: 78, hint: "Tinfoil Hat napkin: 'Behind the right velvet stanchion.'" },
      { id: "podium-w", label: "Audio-Guide Pedestal", type: "podium-cloth", action: "lift", x: 112, y: 374, w: 106, h: 102, hint: "Tinfoil Hat napkin: 'Under the audio-guide pedestal cloth.'" },
      { id: "drawer-w", label: "Curator's Drawer", type: "coffee-drawer", action: "slide", x: 256, y: 396, w: 122, h: 72, hint: "Tinfoil Hat napkin: 'Slide open the curator's lower drawer.'" },
      { id: "tote-w", label: "Wax-Mold Tote", type: "mystery-tote", action: "lift", x: 416, y: 386, w: 108, h: 82, hint: "Tinfoil Hat napkin: 'Inside the wax-mold storage tote.'" },
      { id: "cush-w", label: "Gallery Bench Cushion", type: "mustard-cushion", action: "squash", x: 556, y: 386, w: 118, h: 80, hint: "Tinfoil Hat napkin: 'Squash the gallery viewing bench cushion.'" },
      { id: "lava-w", label: "Museum Mood Lamp", type: "lava-lamp", action: "flip", x: 666, y: 222, w: 72, h: 106, hint: "Tinfoil Hat napkin: 'Far-right glowing mood lamp.'" }
    ]
  },
  {
    id: "storage-auction",
    name: "2 AM Mystery Storage Auction",
    crew: "2 AM Storage-Unit Auction · 6 Pieces",
    difficulty: "Hard",
    gulpTimerSec: 16,
    fogIntervalSec: 15,
    accent: "#4af5b8",
    introLine: "Shutter rolled up at 2 AM. Someone definitely bid on Larry's lost lighters.",
    cameos: [
      { id: "couch_lock", img: "assets/couch_lock.webp", x: 540, y: 156, w: 106, h: 106, isCouchLock: true, quip: "Couch Lock: 'Do NOT bid on my chair.'" },
      { id: "hermit", img: "assets/hammock_hermit.webp", x: 76, y: 170, w: 94, h: 110, quip: "Hammock Hermit: 'This unit has great acoustics for napping.'" }
    ],
    gags: [
      { id: "padlock", name: "Bolt-Cutter Bernard's Padlock (#312)", category: "Tool / Hardware" },
      { id: "golf-ball", name: "Tee-Time Thaddeus's Golf Ball (#345)", category: "Toy / Game / Sport" },
      { id: "larry-lighter", name: "Larry's Spare Lighter (#129)", category: "Lighter / Smoke Gear" }
    ],
    props: [
      { id: "crate-l", label: "Padlocked Timber Crate", type: "padlocked-crate", action: "lift", x: 166, y: 232, w: 112, h: 90, hint: "Tinfoil Hat napkin: 'Pop open the padlocked timber crate.'" },
      { id: "arcade", label: "Dusty Arcade Cabinet", type: "retro-arcade", action: "flip", x: 304, y: 204, w: 98, h: 112, hint: "Tinfoil Hat napkin: 'Check the coin return on the retro arcade cabinet.'" },
      { id: "tote-s1", label: "Mint Mystery Tote", type: "mystery-tote", action: "lift", x: 422, y: 242, w: 108, h: 82, hint: "Tinfoil Hat napkin: 'Center-right mystery plastic tote.'" },
      { id: "tv-s", label: "Vintage CRT Monitor", type: "tv-stand", action: "flip", x: 60, y: 368, w: 118, h: 88, hint: "Tinfoil Hat napkin: 'Behind the vintage teal CRT on the left.'" },
      { id: "recliner", label: "Purple Storage Recliner", type: "recliner-side", action: "squash", x: 204, y: 362, w: 112, h: 96, hint: "Tinfoil Hat napkin: 'Down the side of the purple recliner.'" },
      { id: "cabinet-s", label: "Metal Locker Drawer", type: "filing-drawer", action: "slide", x: 344, y: 356, w: 98, h: 106, hint: "Tinfoil Hat napkin: 'Slide open the metal storage locker.'" },
      { id: "cooler-s", label: "Auction UFO Cooler", type: "ufo-cooler", action: "lift", x: 468, y: 376, w: 112, h: 86, hint: "Tinfoil Hat napkin: 'Inside the green UFO cooler.'" },
      { id: "cush-s", label: "Auctioned Mustard Cushion", type: "mustard-cushion", action: "squash", x: 602, y: 376, w: 118, h: 80, hint: "Tinfoil Hat napkin: 'A mustard cushion followed us into the storage unit.'" },
      { id: "coins-s", label: "Loose Change Sack", type: "coin-sack", action: "shake", x: 644, y: 248, w: 90, h: 92, hint: "Tinfoil Hat napkin: 'Far-right loose change sack.'" }
    ]
  },
  {
    id: "bowling-alley",
    name: "All-Night Bowling Alley",
    crew: "Ch.11 All-Night Bowling Alley · 6 Pieces",
    difficulty: "Hard",
    gulpTimerSec: 15,
    fogIntervalSec: 14,
    accent: "#ff6bd6",
    introLine: "Neon lanes, sticky rental shoes, and Couch Lock eating lighters at full speed.",
    cameos: [
      { id: "couch_lock", img: "assets/couch_lock.webp", x: 328, y: 120, w: 106, h: 106, isCouchLock: true, quip: "Couch Lock: 'Bowling is too much standing.'" },
      { id: "munchies", img: "assets/munchies_monster.webp", x: 58, y: 162, w: 98, h: 98, quip: "Munchies Monster: 'Alley fries at 3 AM hit different.'" },
      { id: "trixie", img: "assets/trapeze_trixie.webp", x: 622, y: 54, w: 90, h: 108, quip: "Trapeze Trixie: 'Strike! Wait, that was a lighter.'" }
    ],
    gags: [
      { id: "bowling-pin", name: "Shoe Rental Winnie's Pin (#204)", category: "Office / School Supply" },
      { id: "record-45", name: "Jukebox 45 Record (#217)", category: "Music / Party" },
      { id: "corndog-mic", name: "Lane-Side Corn-Dog Mic (#111)", category: "Lighter / Smoke Gear" }
    ],
    props: [
      { id: "vending", label: "Neon Vending Machine", type: "vending-machine", action: "slide", x: 60, y: 274, w: 96, h: 112, hint: "Tinfoil Hat napkin: 'Reach into the neon vending machine hatch.'" },
      { id: "bag-l", label: "Pro Bowling Bag", type: "bowling-bag", action: "lift", x: 184, y: 266, w: 110, h: 88, hint: "Tinfoil Hat napkin: 'Unzip the blue pro bowling bag.'" },
      { id: "arcade-b", label: "Alley Arcade Cabinet", type: "retro-arcade", action: "flip", x: 468, y: 218, w: 98, h: 112, hint: "Tinfoil Hat napkin: 'Behind the glowing alley arcade cabinet.'" },
      { id: "cups-b", label: "Lane-Side Slushie Cups", type: "cup-stack", action: "shake", x: 598, y: 238, w: 92, h: 96, hint: "Tinfoil Hat napkin: 'Check the slushie cup stack on the right.'" },
      { id: "nacho-b", label: "3 AM Alley Nachos", type: "nacho-tray", action: "lift", x: 176, y: 392, w: 116, h: 74, hint: "Tinfoil Hat napkin: 'Under the 3 AM alley nacho tray.'" },
      { id: "cush-b", label: "Booth Mustard Cushion", type: "mustard-cushion", action: "squash", x: 320, y: 376, w: 118, h: 80, hint: "Tinfoil Hat napkin: 'Center booth mustard cushion. Couch Lock's cousin.'" },
      { id: "drawer-b", label: "Shoe Rental Drawer", type: "coffee-drawer", action: "slide", x: 464, y: 392, w: 122, h: 72, hint: "Tinfoil Hat napkin: 'Slide out the shoe-rental counter drawer.'" },
      { id: "bag-r", label: "Spare Bowling Bag", type: "bowling-bag", action: "lift", x: 608, y: 378, w: 110, h: 86, hint: "Tinfoil Hat napkin: 'Lower-right spare bowling bag.'" },
      { id: "pizza-b", label: "Lane 4 Pizza Stack", type: "pizza-stack", action: "lift", x: 322, y: 256, w: 112, h: 78, hint: "Tinfoil Hat napkin: 'Lift the pizza boxes right below Couch Lock.'" }
    ]
  }
];
