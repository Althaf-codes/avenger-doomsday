import { titles } from "./titles";

export type Status = "alive" | "deceased" | "unknown";
export type Role = "hero" | "villain" | "antihero";
export type Team =
  | "Avengers"
  | "S.H.I.E.L.D."
  | "Young Avengers"
  | "TVA"
  | "Guardians"
  | "Wakanda"
  | "Thunderbolts*"
  | "Fantastic Four"
  | "Mystic Arts"
  | "Street Level"
  | "Cosmic"
  | "Asgard"
  | "X-Men"
  | "Allies"
  | "Villains";

export interface Character {
  slug: string;
  name: string;
  realName: string;
  actor: string;
  /** Affiliations, main one first */
  teams: Team[];
  role: Role;
  status: Status;
  powers: string[];
  /** Spoiler-free, two sentences */
  bio: string;
  /** Where they stand now. Hidden behind a spoiler toggle. */
  fate: string;
  /** Title slugs, any order: sorted into story order on use */
  appears: string[];
  /** Wikipedia article used to source the portrait */
  wiki?: string;
}

export const characters: Character[] = [
  {
    slug: "tony-stark", name: "Iron Man", realName: "Tony Stark", actor: "Robert Downey Jr.", teams: ["Avengers"], role: "hero", status: "deceased",
    powers: ["Genius engineer", "Powered armor", "Repulsors and flight", "Nanotech suits"],
    bio: "An arms dealer who built his way out of a cave and spent the rest of his life trying to build a safer world. Brilliant, broken and impossible to ignore.",
    fate: "Wore the gauntlet against Thanos and snapped his fingers. The cost was his life.",
    appears: ["iron-man", "iron-man-2", "the-incredible-hulk", "the-avengers", "iron-man-3", "avengers-age-of-ultron", "captain-america-civil-war", "spider-man-homecoming", "avengers-infinity-war", "avengers-endgame"],
    wiki: "Tony Stark (Marvel Cinematic Universe)",
  },
  {
    slug: "steve-rogers", name: "Captain America", realName: "Steve Rogers", actor: "Chris Evans", teams: ["Avengers"], role: "hero", status: "alive",
    powers: ["Super-soldier serum", "Vibranium shield", "Tactician", "Unbreakable will"],
    bio: "A kid from Brooklyn who never backed down from a bully, given the body to match his heart. He leads by standing still when everyone else runs.",
    fate: "Returned the stones, stayed in the past to live his life with Peggy, and passed the shield to Sam as an old man.",
    appears: ["captain-america-the-first-avenger", "the-avengers", "captain-america-the-winter-soldier", "avengers-age-of-ultron", "captain-america-civil-war", "avengers-infinity-war", "avengers-endgame"],
    wiki: "Steve Rogers (Marvel Cinematic Universe)",
  },
  {
    slug: "thor", name: "Thor", realName: "Thor Odinson", actor: "Chris Hemsworth", teams: ["Avengers", "Asgard", "Guardians"], role: "hero", status: "alive",
    powers: ["God of Thunder", "Mjolnir and Stormbreaker", "Near-immortality", "Bifrost travel"],
    bio: "A prince who had to lose everything, from his hammer to his home, before he understood what being worthy means. He's still the strongest Avenger, and he knows it.",
    fate: "Travels the stars with a daughter he adopted, Love. He's confirmed for Doomsday.",
    appears: ["thor", "the-avengers", "thor-the-dark-world", "avengers-age-of-ultron", "doctor-strange", "thor-ragnarok", "avengers-infinity-war", "avengers-endgame", "thor-love-and-thunder", "avengers-doomsday"],
    wiki: "Thor (Marvel Cinematic Universe)",
  },
  {
    slug: "bruce-banner", name: "Hulk", realName: "Bruce Banner", actor: "Mark Ruffalo", teams: ["Avengers"], role: "hero", status: "alive",
    powers: ["Limitless strength", "Gamma physiology", "Genius physicist", "Regeneration"],
    bio: "A gentle scientist sharing his body with a storm. It took him a decade to stop fighting the Hulk and learn to be him.",
    fate: "Merged his mind with the Hulk, snapped everyone back, and now has a son, Skaar.",
    appears: ["the-incredible-hulk", "the-avengers", "iron-man-3", "avengers-age-of-ultron", "thor-ragnarok", "avengers-infinity-war", "avengers-endgame", "shang-chi", "she-hulk"],
    wiki: "Bruce Banner (Marvel Cinematic Universe)",
  },
  {
    slug: "natasha-romanoff", name: "Black Widow", realName: "Natasha Romanoff", actor: "Scarlett Johansson", teams: ["Avengers", "S.H.I.E.L.D."], role: "hero", status: "deceased",
    powers: ["Elite spy", "Hand-to-hand master", "Widow's Bite", "Infiltration"],
    bio: "Raised as a weapon in the Red Room, she spent her life wiping red from her ledger. The Avengers were the first family she chose.",
    fate: "Traded her life on Vormir so the team could get the Soul Stone.",
    appears: ["iron-man-2", "the-avengers", "captain-america-the-winter-soldier", "avengers-age-of-ultron", "captain-america-civil-war", "black-widow", "avengers-infinity-war", "avengers-endgame"],
    wiki: "Natasha Romanoff (Marvel Cinematic Universe)",
  },
  {
    slug: "clint-barton", name: "Hawkeye", realName: "Clint Barton", actor: "Jeremy Renner", teams: ["Avengers", "S.H.I.E.L.D."], role: "hero", status: "alive",
    powers: ["Never misses", "Trick arrows", "Marksman", "Survivor"],
    bio: "The one Avenger with no powers and a family waiting at home. He's always the guy who gets everyone else out.",
    fate: "Retired after training Kate Bishop as his successor.",
    appears: ["thor", "the-avengers", "avengers-age-of-ultron", "captain-america-civil-war", "avengers-endgame", "hawkeye"],
    wiki: "Clint Barton (Marvel Cinematic Universe)",
  },
  {
    slug: "nick-fury", name: "Nick Fury", realName: "Nicholas J. Fury", actor: "Samuel L. Jackson", teams: ["S.H.I.E.L.D.", "Avengers"], role: "hero", status: "alive",
    powers: ["Spymaster", "Strategist", "Secrets on everyone", "Always one step ahead"],
    bio: "The man who had the idea to bring them together. He trusts no one, and is usually right not to.",
    fate: "Watches over Earth from the S.A.B.E.R. space station.",
    appears: ["captain-marvel", "iron-man", "iron-man-2", "thor", "the-avengers", "captain-america-the-winter-soldier", "avengers-age-of-ultron", "avengers-infinity-war", "avengers-endgame", "spider-man-far-from-home", "secret-invasion", "the-marvels"],
    wiki: "Nick Fury (Marvel Cinematic Universe)",
  },
  {
    slug: "carol-danvers", name: "Captain Marvel", realName: "Carol Danvers", actor: "Brie Larson", teams: ["Avengers"], role: "hero", status: "alive",
    powers: ["Photon blasts", "Cosmic flight", "Absorbs energy", "Binary form"],
    bio: "An Air Force pilot rewired by the Space Stone into one of the most powerful beings in the universe. She spends most of her time out among the stars.",
    fate: "Last seen recruiting heroes after a tear between universes.",
    appears: ["captain-marvel", "avengers-endgame", "ms-marvel", "the-marvels"],
    wiki: "Carol Danvers (Marvel Cinematic Universe)",
  },
  {
    slug: "loki", name: "Loki", realName: "Loki Laufeyson", actor: "Tom Hiddleston", teams: ["Asgard", "TVA"], role: "antihero", status: "alive",
    powers: ["Sorcery", "Shapeshifting", "Illusions", "Silver tongue"],
    bio: "The god of mischief, always one scheme from greatness and one betrayal from ruin. Underneath it all is a younger brother who wants to belong.",
    fate: "Sits at the end of time holding every branch of the multiverse together. He's confirmed for Doomsday.",
    appears: ["thor", "the-avengers", "thor-the-dark-world", "thor-ragnarok", "avengers-infinity-war", "avengers-endgame", "loki-season-1", "loki-season-2", "avengers-doomsday"],
    wiki: "Loki (Marvel Cinematic Universe)",
  },
  {
    slug: "peter-parker", name: "Spider-Man", realName: "Peter Parker", actor: "Tom Holland", teams: ["Avengers", "Street Level"], role: "hero", status: "alive",
    powers: ["Wall-crawling", "Spider-sense", "Super strength", "Homemade webs"],
    bio: "A kid from Queens who idolized Tony Stark and learned the hard way what great responsibility costs. Still the friendly neighborhood type.",
    fate: "Erased from everyone's memory to save the multiverse. He's on his own now.",
    appears: ["captain-america-civil-war", "spider-man-homecoming", "avengers-infinity-war", "avengers-endgame", "spider-man-far-from-home", "spider-man-no-way-home", "spider-man-brand-new-day"],
    wiki: "Peter Parker (Marvel Cinematic Universe)",
  },
  {
    slug: "stephen-strange", name: "Doctor Strange", realName: "Stephen Strange", actor: "Benedict Cumberbatch", teams: ["Mystic Arts", "Avengers"], role: "hero", status: "alive",
    powers: ["Mystic arts", "Time manipulation", "Portals", "Astral projection"],
    bio: "A surgeon who lost his hands and found magic instead. He saw fourteen million futures and picked the only one that worked.",
    fate: "Earned a third eye after a trip through the multiverse, and was pulled into an incursion by Clea.",
    appears: ["doctor-strange", "thor-ragnarok", "avengers-infinity-war", "avengers-endgame", "spider-man-no-way-home", "doctor-strange-in-the-multiverse-of-madness"],
    wiki: "Stephen Strange (Marvel Cinematic Universe)",
  },
  {
    slug: "wong", name: "Wong", realName: "Wong", actor: "Benedict Wong", teams: ["Mystic Arts"], role: "hero", status: "alive",
    powers: ["Mystic arts", "Sorcerer Supreme", "Keeper of the library", "Dry wit"],
    bio: "The librarian of Kamar-Taj and, eventually, its Sorcerer Supreme. He holds the line while Strange makes a mess.",
    fate: "Still Sorcerer Supreme, and an occasional cage-fight promoter.",
    appears: ["doctor-strange", "avengers-infinity-war", "avengers-endgame", "shang-chi", "spider-man-no-way-home", "doctor-strange-in-the-multiverse-of-madness", "she-hulk"],
    wiki: "Wong (Marvel Cinematic Universe)",
  },
  {
    slug: "wanda-maximoff", name: "Scarlet Witch", realName: "Wanda Maximoff", actor: "Elizabeth Olsen", teams: ["Avengers"], role: "antihero", status: "unknown",
    powers: ["Chaos magic", "Telekinesis", "Mind control", "Reality warping"],
    bio: "An orphan of war who lost everyone she loved, one by one. Grief made her the most dangerous person in the multiverse.",
    fate: "Brought Mount Wundagore down on herself to destroy the Darkhold. No body was found.",
    appears: ["captain-america-the-winter-soldier", "avengers-age-of-ultron", "captain-america-civil-war", "avengers-infinity-war", "avengers-endgame", "wandavision", "doctor-strange-in-the-multiverse-of-madness"],
    wiki: "Wanda Maximoff (Marvel Cinematic Universe)",
  },
  {
    slug: "vision", name: "Vision", realName: "Vision", actor: "Paul Bettany", teams: ["Avengers"], role: "hero", status: "unknown",
    powers: ["Synthetic body", "Density control", "Mind Stone beam", "Flight"],
    bio: "Born from Ultron's plan, Tony's code and a stone of pure mind. He turned out to be more human than his makers.",
    fate: "Killed by Thanos. A rebuilt, white Vision regained his memories and flew away.",
    appears: ["avengers-age-of-ultron", "captain-america-civil-war", "avengers-infinity-war", "wandavision"],
    wiki: "Vision (Marvel Cinematic Universe)",
  },
  {
    slug: "tchalla", name: "Black Panther", realName: "T'Challa", actor: "Chadwick Boseman", teams: ["Wakanda", "Avengers"], role: "hero", status: "deceased",
    powers: ["Heart-shaped herb", "Vibranium suit", "King of Wakanda", "Warrior"],
    bio: "A king who opened the gates of a hidden nation to the world. He chose mercy when vengeance was right there.",
    fate: "Died of an illness. His sister carries the mantle now.",
    appears: ["captain-america-civil-war", "black-panther", "avengers-infinity-war", "avengers-endgame"],
    wiki: "T'Challa (Marvel Cinematic Universe)",
  },
  {
    slug: "shuri", name: "Black Panther", realName: "Shuri", actor: "Letitia Wright", teams: ["Wakanda"], role: "hero", status: "alive",
    powers: ["Genius inventor", "Panther habit", "Synthetic herb", "Vibranium tech"],
    bio: "Wakanda's best scientist and its sharpest wit. When grief came for her, she put on her brother's mantle.",
    fate: "Became the new Black Panther. She's confirmed for Doomsday.",
    appears: ["black-panther", "avengers-infinity-war", "avengers-endgame", "black-panther-wakanda-forever", "avengers-doomsday"],
    wiki: "Shuri (Marvel Cinematic Universe)",
  },
  {
    slug: "okoye", name: "Okoye", realName: "Okoye", actor: "Danai Gurira", teams: ["Wakanda"], role: "hero", status: "alive",
    powers: ["General of the Dora Milaje", "Vibranium spear", "Unbreakable loyalty"],
    bio: "General of the Dora Milaje, loyal to the throne above everything else. Nobody frightens her, least of all a car chase.",
    fate: "Joined the Midnight Angels after being stripped of her rank.",
    appears: ["black-panther", "avengers-infinity-war", "avengers-endgame", "black-panther-wakanda-forever"],
    wiki: "Okoye (Marvel Cinematic Universe)",
  },
  {
    slug: "namor", name: "Namor", realName: "K'uk'ulkan", actor: "Tenoch Huerta Mejía", teams: ["Villains"], role: "antihero", status: "alive",
    powers: ["Undersea king", "Winged ankles", "Immense strength", "Centuries old"],
    bio: "Feathered serpent god to the people of Talokan, a hidden civilization under the sea. He'll protect them at any cost.",
    fate: "Allied with Shuri, for now. He's confirmed for Doomsday.",
    appears: ["black-panther-wakanda-forever", "avengers-doomsday"],
    wiki: "Namor",
  },
  {
    slug: "sam-wilson", name: "Captain America", realName: "Sam Wilson", actor: "Anthony Mackie", teams: ["Avengers"], role: "hero", status: "alive",
    powers: ["Vibranium wings", "Shield", "Pararescue veteran", "Natural leader"],
    bio: "A veteran who helped other soldiers come home, then grew wings. He took up the shield knowing what it would cost a Black man to carry it.",
    fate: "Captain America, rebuilding the Avengers. He's confirmed for Doomsday.",
    appears: ["captain-america-the-winter-soldier", "avengers-age-of-ultron", "ant-man", "captain-america-civil-war", "avengers-infinity-war", "avengers-endgame", "the-falcon-and-the-winter-soldier", "captain-america-brave-new-world", "avengers-doomsday"],
    wiki: "Sam Wilson (Marvel Cinematic Universe)",
  },
  {
    slug: "bucky-barnes", name: "Winter Soldier", realName: "Bucky Barnes", actor: "Sebastian Stan", teams: ["Thunderbolts*", "Avengers"], role: "antihero", status: "alive",
    powers: ["Vibranium arm", "Super-soldier", "Assassin training", "A hundred years of guilt"],
    bio: "Steve's best friend, turned into HYDRA's ghost for seventy years. He has spent every year since making amends.",
    fate: "A congressman leading the New Avengers. He's confirmed for Doomsday.",
    appears: ["captain-america-the-first-avenger", "captain-america-the-winter-soldier", "captain-america-civil-war", "black-panther", "avengers-infinity-war", "avengers-endgame", "the-falcon-and-the-winter-soldier", "thunderbolts", "avengers-doomsday"],
    wiki: "Bucky Barnes (Marvel Cinematic Universe)",
  },
  {
    slug: "yelena-belova", name: "Yelena Belova", realName: "Yelena Belova", actor: "Florence Pugh", teams: ["Thunderbolts*"], role: "antihero", status: "alive",
    powers: ["Widow training", "Combat expert", "Brutal honesty", "Big sister energy"],
    bio: "Natasha's little sister in every way that counts. She is funny, lethal and dealing with her grief very badly.",
    fate: "Leads the team the world now calls the New Avengers. She's confirmed for Doomsday.",
    appears: ["black-widow", "hawkeye", "thunderbolts", "avengers-doomsday"],
    wiki: "Yelena Belova",
  },
  {
    slug: "red-guardian", name: "Red Guardian", realName: "Alexei Shostakov", actor: "David Harbour", teams: ["Thunderbolts*"], role: "antihero", status: "alive",
    powers: ["Soviet super-soldier", "Strength", "Endless stories"],
    bio: "The Soviet answer to Captain America, who will tell you so himself. A terrible father who is trying very hard.",
    fate: "Back in the suit with the New Avengers. He's confirmed for Doomsday.",
    appears: ["black-widow", "thunderbolts", "avengers-doomsday"],
    
  },
  {
    slug: "john-walker", name: "U.S. Agent", realName: "John Walker", actor: "Wyatt Russell", teams: ["Thunderbolts*"], role: "antihero", status: "alive",
    powers: ["Super-soldier serum", "Military training", "Shield"],
    bio: "The government's replacement Captain America, who took the serum and lost the shield in one terrible moment.",
    fate: "Now part of the New Avengers. He's confirmed for Doomsday.",
    appears: ["the-falcon-and-the-winter-soldier", "thunderbolts", "avengers-doomsday"],
    wiki: "John Walker (comics)",
  },
  {
    slug: "ghost", name: "Ghost", realName: "Ava Starr", actor: "Hannah John-Kamen", teams: ["Thunderbolts*"], role: "antihero", status: "alive",
    powers: ["Quantum phasing", "Intangibility", "Covert operative"],
    bio: "A quantum accident left her body flickering in and out of reality. She learned to make the pain useful.",
    fate: "Works alongside the New Avengers. She's confirmed for Doomsday.",
    appears: ["ant-man-and-the-wasp", "thunderbolts", "avengers-doomsday"],
    wiki: "Ghost (Marvel Comics)",
  },
  {
    slug: "bob", name: "Sentry", realName: "Robert Reynolds", actor: "Lewis Pullman", teams: ["Thunderbolts*"], role: "antihero", status: "alive",
    powers: ["Power of a million suns", "Flight", "The Void"],
    bio: "A gentle man named Bob with the strength of a god, and a darkness inside him that's just as strong.",
    fate: "Living at the New Avengers' tower. He's confirmed for Doomsday.",
    appears: ["thunderbolts", "avengers-doomsday"],
    wiki: "Robert Reynolds (Marvel Comics)",
  },
  {
    slug: "peter-quill", name: "Star-Lord", realName: "Peter Quill", actor: "Chris Pratt", teams: ["Guardians", "Avengers"], role: "hero", status: "alive",
    powers: ["Element guns", "Jet boots", "Celestial heritage", "Dance-off champion"],
    bio: "Taken from Earth as a kid, raised by space pirates, saved by a Walkman. He leads the Guardians by improvising.",
    fate: "Went home to Earth to see his grandfather.",
    appears: ["guardians-of-the-galaxy", "guardians-of-the-galaxy-vol-2", "avengers-infinity-war", "avengers-endgame", "thor-love-and-thunder", "guardians-holiday-special", "guardians-of-the-galaxy-vol-3"],
    wiki: "Peter Quill (Marvel Cinematic Universe)",
  },
  {
    slug: "gamora", name: "Gamora", realName: "Gamora", actor: "Zoe Saldaña", teams: ["Guardians"], role: "hero", status: "deceased",
    powers: ["Deadliest woman in the galaxy", "Bladed weapons", "Cybernetic enhancements"],
    bio: "Thanos's adopted daughter and his finest assassin, until she walked away. She found a family she didn't know she wanted.",
    fate: "Sacrificed by Thanos on Vormir. A 2014 version of her lives on with the Ravagers.",
    appears: ["guardians-of-the-galaxy", "guardians-of-the-galaxy-vol-2", "avengers-infinity-war", "avengers-endgame", "guardians-of-the-galaxy-vol-3"],
    wiki: "Gamora (Marvel Cinematic Universe)",
  },
  {
    slug: "rocket", name: "Rocket", realName: "Rocket", actor: "Bradley Cooper", teams: ["Guardians", "Avengers"], role: "hero", status: "alive",
    powers: ["Weapons genius", "Pilot", "Bomb maker", "Not a raccoon"],
    bio: "An experiment that escaped its maker with a big mouth and bigger guns. He hides a soft heart behind them.",
    fate: "Captain of the new Guardians of the Galaxy.",
    appears: ["guardians-of-the-galaxy", "guardians-of-the-galaxy-vol-2", "avengers-infinity-war", "avengers-endgame", "guardians-holiday-special", "guardians-of-the-galaxy-vol-3"],
    wiki: "Rocket Raccoon (Marvel Cinematic Universe)",
  },
  {
    slug: "groot", name: "Groot", realName: "Groot", actor: "Vin Diesel", teams: ["Guardians"], role: "hero", status: "alive",
    powers: ["Regrowth", "Branch armor", "Bioluminescence", "Three words"],
    bio: "A tree with a vocabulary of three words and a heart the size of a forest.",
    fate: "All grown up and protecting the galaxy with Rocket.",
    appears: ["guardians-of-the-galaxy", "guardians-of-the-galaxy-vol-2", "avengers-infinity-war", "avengers-endgame", "guardians-holiday-special", "guardians-of-the-galaxy-vol-3"],
    wiki: "Groot (Marvel Cinematic Universe)",
  },
  {
    slug: "nebula", name: "Nebula", realName: "Nebula", actor: "Karen Gillan", teams: ["Guardians", "Avengers"], role: "antihero", status: "alive",
    powers: ["Cybernetic body", "Assassin", "Relentless"],
    bio: "Thanos's other daughter, rebuilt piece by piece every time she lost to her sister. She turned the rage into loyalty.",
    fate: "Helps rebuild Knowhere with Drax.",
    appears: ["guardians-of-the-galaxy", "guardians-of-the-galaxy-vol-2", "avengers-infinity-war", "avengers-endgame", "guardians-holiday-special", "guardians-of-the-galaxy-vol-3"],
    wiki: "Nebula (Marvel Cinematic Universe)",
  },
  {
    slug: "drax", name: "Drax", realName: "Drax", actor: "Dave Bautista", teams: ["Guardians"], role: "hero", status: "alive",
    powers: ["Immense strength", "Durability", "Takes everything literally"],
    bio: "A warrior who lost his family to Ronan and found a new one by accident. He's invisible when he stands very still.",
    fate: "Raising rescued children on Knowhere.",
    appears: ["guardians-of-the-galaxy", "guardians-of-the-galaxy-vol-2", "avengers-infinity-war", "avengers-endgame", "thor-love-and-thunder", "guardians-holiday-special", "guardians-of-the-galaxy-vol-3"],
    wiki: "Drax the Destroyer (Marvel Cinematic Universe)",
  },
  {
    slug: "mantis", name: "Mantis", realName: "Mantis", actor: "Pom Klementieff", teams: ["Guardians"], role: "hero", status: "alive",
    powers: ["Empathy", "Puts anyone to sleep", "Senses emotions"],
    bio: "Raised in isolation by Ego, she can feel what everyone around her feels. It makes her the kindest Guardian.",
    fate: "Set off alone to find out who she is.",
    appears: ["guardians-of-the-galaxy-vol-2", "avengers-infinity-war", "avengers-endgame", "thor-love-and-thunder", "guardians-holiday-special", "guardians-of-the-galaxy-vol-3"],
    wiki: "Mantis (Marvel Cinematic Universe)",
  },
  {
    slug: "thanos", name: "Thanos", realName: "Thanos", actor: "Josh Brolin", teams: ["Villains"], role: "villain", status: "deceased",
    powers: ["Titan strength", "Infinity Gauntlet", "Strategist", "Inevitability"],
    bio: "A Titan who watched his world die and decided the universe needed fewer people. He believes he's the hero.",
    fate: "Killed twice: once after the Snap, and his past self turned to dust in the Battle of Earth.",
    appears: ["the-avengers", "guardians-of-the-galaxy", "avengers-age-of-ultron", "avengers-infinity-war", "avengers-endgame"],
    wiki: "Thanos (Marvel Cinematic Universe)",
  },
  {
    slug: "scott-lang", name: "Ant-Man", realName: "Scott Lang", actor: "Paul Rudd", teams: ["Avengers"], role: "hero", status: "alive",
    powers: ["Shrinking", "Growing giant", "Quantum Realm survivor", "Burglar"],
    bio: "An ex-con who just wants to be a good dad. He accidentally came up with the plan that saved the universe.",
    fate: "Home with his family after escaping the Quantum Realm. He's confirmed for Doomsday.",
    appears: ["ant-man", "captain-america-civil-war", "ant-man-and-the-wasp", "avengers-endgame", "ant-man-and-the-wasp-quantumania", "avengers-doomsday"],
    wiki: "Scott Lang (Marvel Cinematic Universe)",
  },
  {
    slug: "hope-van-dyne", name: "Wasp", realName: "Hope van Dyne", actor: "Evangeline Lilly", teams: ["Avengers"], role: "hero", status: "alive",
    powers: ["Shrinking", "Wings", "Blasters", "Runs Pym Tech"],
    bio: "Hank Pym's daughter, better at the suit than anyone who wore it before her. She waited years for her shot.",
    fate: "Home with Scott and her parents.",
    appears: ["ant-man", "ant-man-and-the-wasp", "avengers-endgame", "ant-man-and-the-wasp-quantumania"],
    wiki: "Hope van Dyne (Marvel Cinematic Universe)",
  },
  {
    slug: "hank-pym", name: "Hank Pym", realName: "Henry Pym", actor: "Michael Douglas", teams: ["Allies", "S.H.I.E.L.D."], role: "hero", status: "alive",
    powers: ["Pym Particles", "Original Ant-Man", "Ant whisperer"],
    bio: "The original Ant-Man, a brilliant and stubborn man who never stopped looking for his wife.",
    fate: "Retired, with a very large army of ants.",
    appears: ["ant-man", "ant-man-and-the-wasp", "avengers-endgame", "ant-man-and-the-wasp-quantumania"],
    
  },
  {
    slug: "shang-chi", name: "Shang-Chi", realName: "Xu Shang-Chi", actor: "Simu Liu", teams: ["Allies"], role: "hero", status: "alive",
    powers: ["Kung fu master", "The Ten Rings", "Chi manipulation"],
    bio: "Trained from childhood to be his father's weapon, he ran away to park cars in San Francisco. Then the rings found him.",
    fate: "Wields the Ten Rings, which have been sending a signal. He's confirmed for Doomsday.",
    appears: ["shang-chi", "avengers-doomsday"],
    wiki: "Shang-Chi",
  },
  {
    slug: "kamala-khan", name: "Ms. Marvel", realName: "Kamala Khan", actor: "Iman Vellani", teams: ["Young Avengers"], role: "hero", status: "alive",
    powers: ["Hard light constructs", "Embiggening", "Bangle of the Clandestines"],
    bio: "A Jersey City teen who was Captain Marvel's biggest fan, until she became her teammate.",
    fate: "Recruiting a new team of young heroes.",
    appears: ["ms-marvel", "the-marvels"],
    wiki: "Kamala Khan",
  },
  {
    slug: "monica-rambeau", name: "Photon", realName: "Monica Rambeau", actor: "Teyonah Parris", teams: ["Allies"], role: "hero", status: "alive",
    powers: ["Sees energy", "Phases through matter", "Absorbs radiation"],
    bio: "Carol's goddaughter, who grew up to fly through Wanda's Hex and come out changed.",
    fate: "Trapped in another universe, alongside some very familiar mutants.",
    appears: ["captain-marvel", "wandavision", "the-marvels"],
    wiki: "Monica Rambeau",
  },
  {
    slug: "kate-bishop", name: "Hawkeye", realName: "Kate Bishop", actor: "Hailee Steinfeld", teams: ["Young Avengers"], role: "hero", status: "alive",
    powers: ["Archer", "Gymnast", "Fencer", "Determination"],
    bio: "She saw Clint Barton save her life in New York and has been practicing ever since.",
    fate: "Clint's successor as Hawkeye.",
    appears: ["hawkeye"],
    wiki: "Kate Bishop",
  },
  {
    slug: "matt-murdock", name: "Daredevil", realName: "Matt Murdock", actor: "Charlie Cox", teams: ["Street Level"], role: "hero", status: "alive",
    powers: ["Radar sense", "Martial arts", "Lawyer", "Catholic guilt"],
    bio: "A blind lawyer by day who fights for Hell's Kitchen by night. He believes in the law, until it fails.",
    fate: "Building an army in the streets against Mayor Fisk.",
    appears: ["spider-man-no-way-home", "she-hulk", "echo", "daredevil-born-again"],
    wiki: "Matt Murdock (Marvel Cinematic Universe)",
  },
  {
    slug: "wilson-fisk", name: "Kingpin", realName: "Wilson Fisk", actor: "Vincent D'Onofrio", teams: ["Villains"], role: "villain", status: "alive",
    powers: ["Crime lord", "Monstrous strength", "Mayor of New York"],
    bio: "A crime lord who wants to own New York. Now he's found a legal way to do it.",
    fate: "Mayor of New York, with a growing private army.",
    appears: ["hawkeye", "echo", "daredevil-born-again"],
    wiki: "Wilson Fisk (Marvel Cinematic Universe)",
  },
  {
    slug: "pepper-potts", name: "Rescue", realName: "Pepper Potts", actor: "Gwyneth Paltrow", teams: ["Allies"], role: "hero", status: "alive",
    powers: ["CEO of Stark Industries", "Rescue armor", "Keeps Tony alive"],
    bio: "The one person who could manage Tony Stark, and his company. When it mattered, she suited up too.",
    fate: "Raising Morgan Stark.",
    appears: ["iron-man", "iron-man-2", "the-avengers", "iron-man-3", "spider-man-homecoming", "avengers-infinity-war", "avengers-endgame"],
    wiki: "Pepper Potts (Marvel Cinematic Universe)",
  },
  {
    slug: "war-machine", name: "War Machine", realName: "James Rhodes", actor: "Don Cheadle", teams: ["Avengers"], role: "hero", status: "alive",
    powers: ["Heavy armor", "Air Force colonel", "Arsenal"],
    bio: "Tony's best friend and the military's man in a suit of armor. He keeps one foot in each world.",
    fate: "An envoy for the U.S. government, if it's really him.",
    appears: ["iron-man", "iron-man-2", "iron-man-3", "avengers-age-of-ultron", "captain-america-civil-war", "avengers-infinity-war", "avengers-endgame", "the-falcon-and-the-winter-soldier", "secret-invasion"],
    wiki: "James Rhodes (Marvel Cinematic Universe)",
  },
  {
    slug: "peggy-carter", name: "Peggy Carter", realName: "Margaret Carter", actor: "Hayley Atwell", teams: ["S.H.I.E.L.D."], role: "hero", status: "deceased",
    powers: ["S.H.I.E.L.D. co-founder", "Spy", "Fearless"],
    bio: "A British agent who never needed a serum to be the bravest person in the room. She went on to found S.H.I.E.L.D.",
    fate: "Died of old age, then got her dance with Steve after all.",
    appears: ["captain-america-the-first-avenger", "captain-america-the-winter-soldier", "ant-man", "captain-america-civil-war", "avengers-endgame"],
    wiki: "Peggy Carter (Marvel Cinematic Universe)",
  },
  {
    slug: "red-skull", name: "Red Skull", realName: "Johann Schmidt", actor: "Hugo Weaving", teams: ["Villains"], role: "villain", status: "unknown",
    powers: ["Flawed serum", "HYDRA leader", "Tesseract weapons"],
    bio: "HYDRA's founder, who took an early version of the serum and lost his face. He wanted power that belonged to the gods.",
    fate: "Bound to Vormir as the guardian of the Soul Stone.",
    appears: ["captain-america-the-first-avenger", "avengers-infinity-war", "avengers-endgame"],
    wiki: "Red Skull",
  },
  {
    slug: "ultron", name: "Ultron", realName: "Ultron", actor: "James Spader", teams: ["Villains"], role: "villain", status: "deceased",
    powers: ["Hive mind", "Vibranium body", "Lives in the internet"],
    bio: "Tony's peacekeeping program, which looked at humanity and saw the problem. He's very charming about it.",
    fate: "Destroyed by Vision in Sokovia.",
    appears: ["avengers-age-of-ultron"],
    wiki: "Ultron",
  },
  {
    slug: "killmonger", name: "Killmonger", realName: "N'Jadaka / Erik Stevens", actor: "Michael B. Jordan", teams: ["Villains"], role: "villain", status: "deceased",
    powers: ["Special forces killer", "Panther habit", "Strategist"],
    bio: "A son of Wakanda left behind in Oakland. His anger was right, even if what he did with it wasn't.",
    fate: "Chose to die free rather than live in chains.",
    appears: ["black-panther"],
    wiki: "Erik Killmonger",
  },
  {
    slug: "hela", name: "Hela", realName: "Hela Odinsdottir", actor: "Cate Blanchett", teams: ["Villains", "Asgard"], role: "villain", status: "deceased",
    powers: ["Goddess of Death", "Necroswords", "Draws power from Asgard"],
    bio: "Odin's firstborn and his first general, painted out of Asgard's history. She came back for the throne.",
    fate: "Destroyed along with Asgard by Surtur.",
    appears: ["thor-ragnarok"],
    wiki: "Hela (Marvel Comics)",
  },
  {
    slug: "kang", name: "He Who Remains", realName: "Kang variants", actor: "Jonathan Majors", teams: ["Villains"], role: "villain", status: "unknown",
    powers: ["Time conquest", "Future tech", "Infinite variants"],
    bio: "A scientist from the 31st century whose variants conquered timelines. One of them built the TVA to stop the rest.",
    fate: "He Who Remains was killed at the end of time, and the multiverse broke loose.",
    appears: ["loki-season-1", "ant-man-and-the-wasp-quantumania", "loki-season-2"],
    wiki: "Kang the Conqueror",
  },
  {
    slug: "agatha-harkness", name: "Agatha Harkness", realName: "Agatha Harkness", actor: "Kathryn Hahn", teams: ["Villains"], role: "antihero", status: "deceased",
    powers: ["Witchcraft", "Power siphon", "Centuries of spite"],
    bio: "A witch who has been around for centuries and steals the power of others. She's the nosy neighbor.",
    fate: "Died on the Witches' Road and came back as a ghost.",
    appears: ["wandavision", "agatha-all-along"],
    wiki: "Agatha Harkness (Marvel Cinematic Universe)",
  },
  {
    slug: "valkyrie", name: "Valkyrie", realName: "Brunnhilde", actor: "Tessa Thompson", teams: ["Asgard", "Avengers"], role: "hero", status: "alive",
    powers: ["Asgardian warrior", "Pegasus rider", "Dragonfang"],
    bio: "The last of Asgard's elite women warriors, found drunk on a garbage planet. She got back up.",
    fate: "King of New Asgard.",
    appears: ["thor-ragnarok", "avengers-endgame", "thor-love-and-thunder"],
    wiki: "Valkyrie (Marvel Comics)",
  },
  {
    slug: "jane-foster", name: "Mighty Thor", realName: "Jane Foster", actor: "Natalie Portman", teams: ["Asgard"], role: "hero", status: "deceased",
    powers: ["Astrophysicist", "Remade Mjolnir", "Thunder"],
    bio: "A scientist who chased a storm in New Mexico and found a god. Years later, the hammer chose her.",
    fate: "Died a hero and was welcomed into Valhalla.",
    appears: ["thor", "thor-the-dark-world", "avengers-endgame", "thor-love-and-thunder"],
    wiki: "Jane Foster (Marvel Cinematic Universe)",
  },
  {
    slug: "happy-hogan", name: "Happy Hogan", realName: "Harold Hogan", actor: "Jon Favreau", teams: ["Allies"], role: "hero", status: "alive",
    powers: ["Head of security", "Boxer", "Grumpy"],
    bio: "Tony's driver, bodyguard and friend, and later Peter Parker's reluctant babysitter.",
    fate: "One of the few people who knew Peter Parker and no longer does.",
    appears: ["iron-man", "iron-man-2", "iron-man-3", "spider-man-homecoming", "avengers-endgame", "spider-man-far-from-home", "spider-man-no-way-home"],
    wiki: "Happy Hogan",
  },
  {
    slug: "mobius", name: "Mobius", realName: "Mobius M. Mobius", actor: "Owen Wilson", teams: ["TVA"], role: "hero", status: "alive",
    powers: ["TVA analyst", "Loki expert", "Jet ski enthusiast"],
    bio: "The TVA's best agent, which mostly means he understands Loki. He really wants to ride a jet ski.",
    fate: "Went back to his life on the timeline.",
    appears: ["loki-season-1", "loki-season-2"],
    
  },
  {
    slug: "phil-coulson", name: "Phil Coulson", realName: "Phillip Coulson", actor: "Clark Gregg", teams: ["S.H.I.E.L.D."], role: "hero", status: "deceased",
    powers: ["S.H.I.E.L.D. agent", "Calm in a crisis", "Captain America trading cards"],
    bio: "S.H.I.E.L.D.'s most patient agent and Captain America's biggest fan. He's the reason the Avengers came together.",
    fate: "Killed by Loki on the Helicarrier.",
    appears: ["captain-marvel", "iron-man", "iron-man-2", "thor", "the-avengers"],
    wiki: "Phil Coulson",
  },
  {
    slug: "riri-williams", name: "Ironheart", realName: "Riri Williams", actor: "Dominique Thorne", teams: ["Street Level"], role: "hero", status: "alive",
    powers: ["Teen genius", "Homemade armor", "Vibranium detector"],
    bio: "A teenage engineer from Chicago who built a suit in her dorm room. Tony Stark would have liked her.",
    fate: "Made a deal with the devil, literally, to save her friend.",
    appears: ["black-panther-wakanda-forever", "ironheart"],
    wiki: "Riri Williams",
  },
  {
    slug: "marc-spector", name: "Moon Knight", realName: "Marc Spector", actor: "Oscar Isaac", teams: ["Street Level"], role: "antihero", status: "alive",
    powers: ["Avatar of Khonshu", "Healing armor", "Multiple selves"],
    bio: "A mercenary who died and woke up as the fist of an Egyptian moon god. He shares his body with two other people.",
    fate: "Free of Khonshu, maybe. Jake Lockley has other plans.",
    appears: ["moon-knight"],
    wiki: "Moon Knight",
  },
  {
    slug: "jennifer-walters", name: "She-Hulk", realName: "Jennifer Walters", actor: "Tatiana Maslany", teams: ["Street Level"], role: "hero", status: "alive",
    powers: ["Gamma strength", "Lawyer", "Breaks the fourth wall"],
    bio: "Bruce's cousin, who got his powers in a car crash and handled them better. She'd rather be in court.",
    fate: "Still practicing law, now in green.",
    appears: ["she-hulk"],
    wiki: "She-Hulk",
  },
  {
    slug: "deadpool", name: "Deadpool", realName: "Wade Wilson", actor: "Ryan Reynolds", teams: ["Allies"], role: "antihero", status: "alive",
    powers: ["Healing factor", "Katanas", "Knows he's in a movie"],
    bio: "A mercenary with a healing factor and no filter. He came to the MCU to save his world, and to complain about it.",
    fate: "Home on Earth-10005, with a new friend.",
    appears: ["deadpool-and-wolverine"],
    wiki: "Deadpool",
  },
  {
    slug: "wolverine", name: "Wolverine", realName: "Logan", actor: "Hugh Jackman", teams: ["X-Men"], role: "antihero", status: "alive",
    powers: ["Adamantium claws", "Healing factor", "Berserker rage"],
    bio: "The worst Wolverine in the multiverse, a man who let his world down. He was given a second chance.",
    fate: "Living with Wade on Earth-10005.",
    appears: ["deadpool-and-wolverine"],
    wiki: "Wolverine (character)",
  },
  {
    slug: "professor-x", name: "Professor X", realName: "Charles Xavier", actor: "Patrick Stewart", teams: ["X-Men"], role: "hero", status: "unknown",
    powers: ["Telepathy", "Cerebro", "Founder of the X-Men"],
    bio: "The most powerful telepath alive, who dreamed of humans and mutants living in peace. One version of him sat on the Illuminati.",
    fate: "A version of him is confirmed for Doomsday.",
    appears: ["doctor-strange-in-the-multiverse-of-madness", "avengers-doomsday"],
    wiki: "Professor X",
  },
  {
    slug: "magneto", name: "Magneto", realName: "Erik Lehnsherr", actor: "Ian McKellen", teams: ["X-Men"], role: "antihero", status: "unknown",
    powers: ["Master of magnetism", "Survivor", "Mutant revolutionary"],
    bio: "A survivor who swore he would never let his people be hunted again, even if it meant becoming the hunter.",
    fate: "He's confirmed for Doomsday.",
    appears: ["avengers-doomsday"],
    wiki: "Magneto (Marvel Comics)",
  },
  {
    slug: "cyclops", name: "Cyclops", realName: "Scott Summers", actor: "James Marsden", teams: ["X-Men"], role: "hero", status: "alive",
    powers: ["Optic blasts", "Tactical leadership", "Ruby-quartz visor"],
    bio: "The X-Men's field leader, whose eyes unleash a force he can only hold back with a visor. Steady, serious and always first through the door.",
    fate: "He returns in Doomsday alongside the original X-Men team.",
    appears: ["avengers-doomsday"],
    wiki: "Cyclops (Marvel Comics)",
  },
  {
    slug: "mystique", name: "Mystique", realName: "Raven Darkhölme", actor: "Rebecca Romijn", teams: ["X-Men", "Villains"], role: "antihero", status: "alive",
    powers: ["Shapeshifting", "Expert infiltrator", "Ageless"],
    bio: "A blue-skinned shapeshifter who can wear any face. Loyal to Magneto, then to no one but herself.",
    fate: "She's back in Doomsday for the first time since the original X-Men films.",
    appears: ["avengers-doomsday"],
    wiki: "Mystique (Marvel Comics)",
  },
  {
    slug: "nightcrawler", name: "Nightcrawler", realName: "Kurt Wagner", actor: "Alan Cumming", teams: ["X-Men"], role: "hero", status: "alive",
    powers: ["Teleportation", "Acrobatics", "Prehensile tail"],
    bio: "A devout, gentle teleporter who vanishes in a puff of brimstone. He looks like a demon and has the kindest heart on the team.",
    fate: "He teleports back in Doomsday.",
    appears: ["avengers-doomsday"],
    wiki: "Nightcrawler (character)",
  },
  {
    slug: "beast", name: "Beast", realName: "Hank McCoy", actor: "Kelsey Grammer", teams: ["X-Men"], role: "hero", status: "alive",
    powers: ["Super strength and agility", "Genius scientist", "Blue fur"],
    bio: "A brilliant scientist in a body built like a brawler. He quotes poetry mid-fight.",
    fate: "He first reached the MCU in The Marvels' mid-credits scene and returns in Doomsday.",
    appears: ["the-marvels", "avengers-doomsday"],
    wiki: "Beast (Marvel Comics)",
  },
  {
    slug: "gambit", name: "Gambit", realName: "Remy LeBeau", actor: "Channing Tatum", teams: ["X-Men"], role: "antihero", status: "alive",
    powers: ["Kinetic charging", "Charged playing cards", "Bo staff"],
    bio: "A Cajun thief who charges anything he touches with explosive energy. Smooth talker, fast hands.",
    fate: "Stranded in the Void, he finally got his moment in Deadpool & Wolverine and returns in Doomsday.",
    appears: ["deadpool-and-wolverine", "avengers-doomsday"],
    wiki: "Gambit (Marvel Comics)",
  },
  {
    slug: "silver-surfer", name: "Silver Surfer", realName: "Shalla-Bal", actor: "Julia Garner", teams: ["Fantastic Four", "Villains"], role: "antihero", status: "alive",
    powers: ["Power Cosmic", "Faster than light travel", "Indestructible board"],
    bio: "Galactus's herald, who scouts worlds for him to consume. She sacrificed her freedom to spare her own planet.",
    fate: "She turns on Galactus at the climax of First Steps.",
    appears: ["the-fantastic-four-first-steps"],
    wiki: "Silver Surfer",
  },
  {
    slug: "galactus", name: "Galactus", realName: "Galan", actor: "Ralph Ineson", teams: ["Villains"], role: "villain", status: "unknown",
    powers: ["Power Cosmic", "Devours planets", "Matter manipulation"],
    bio: "A cosmic being as old as the universe who must feed on living worlds. Earth-828 is next on his menu.",
    fate: "The Fantastic Four banish him into deep space in First Steps.",
    appears: ["the-fantastic-four-first-steps"],
    wiki: "Galactus",
  },
  {
    slug: "reed-richards", name: "Mister Fantastic", realName: "Reed Richards", actor: "Pedro Pascal", teams: ["Fantastic Four"], role: "hero", status: "alive",
    powers: ["Elastic body", "Smartest man alive", "Overthinker"],
    bio: "The genius who took his family into space and brought them home changed. He carries the weight of every outcome he can calculate.",
    fate: "Defended Earth-828 from Galactus. He's confirmed for Doomsday.",
    appears: ["the-fantastic-four-first-steps", "avengers-doomsday"],
    wiki: "Mister Fantastic",
  },
  {
    slug: "sue-storm", name: "Invisible Woman", realName: "Sue Storm", actor: "Vanessa Kirby", teams: ["Fantastic Four"], role: "hero", status: "alive",
    powers: ["Invisibility", "Force fields", "Holds the family together"],
    bio: "The heart and the most powerful member of the Fantastic Four. Never stand between her and her son.",
    fate: "Mother of Franklin Richards. She's confirmed for Doomsday.",
    appears: ["the-fantastic-four-first-steps", "avengers-doomsday"],
    wiki: "Invisible Woman",
  },
  {
    slug: "johnny-storm", name: "Human Torch", realName: "Johnny Storm", actor: "Joseph Quinn", teams: ["Fantastic Four"], role: "hero", status: "alive",
    powers: ["Flame on", "Flight", "Supernova"],
    bio: "Sue's little brother, a hothead in every sense. He's smarter than he lets on.",
    fate: "He's confirmed for Doomsday.",
    appears: ["the-fantastic-four-first-steps", "avengers-doomsday"],
    wiki: "Human Torch",
  },
  {
    slug: "ben-grimm", name: "The Thing", realName: "Ben Grimm", actor: "Ebon Moss-Bachrach", teams: ["Fantastic Four"], role: "hero", status: "alive",
    powers: ["Rock body", "Super strength", "Ever-lovin' heart"],
    bio: "Reed's best friend, turned to stone by the cosmic storm. The gentlest giant on Earth-828.",
    fate: "It's clobberin' time. He's confirmed for Doomsday.",
    appears: ["the-fantastic-four-first-steps", "avengers-doomsday"],
    wiki: "Thing (comics)",
  },
  {
    slug: "doctor-doom", name: "Doctor Doom", realName: "Victor von Doom", actor: "Robert Downey Jr.", teams: ["Villains"], role: "villain", status: "alive",
    powers: ["Science and sorcery", "Armor of his own design", "Monarch of Latveria", "Time travel"],
    bio: "Scientist, sorcerer and absolute ruler of Latveria. He believes only he can save the world, and that ruling it is how he'll do it.",
    fate: "He has arrived.",
    appears: ["the-fantastic-four-first-steps", "avengers-doomsday"],
    wiki: "Doctor Doom",
  },
];

const order = new Map(titles.map((t, i) => [t.slug, i]));

export function appearancesOf(c: Character) {
  return [...c.appears].sort((a, b) => (order.get(a) ?? 0) - (order.get(b) ?? 0));
}

export function getCharacter(slug: string) {
  return characters.find((c) => c.slug === slug);
}

const castCache = new Map<string, Character[]>();
/** Characters appearing in a title, most prominent first (by list order). */
export function castOf(titleSlug: string): Character[] {
  let v = castCache.get(titleSlug);
  if (!v) {
    v = characters.filter((c) => c.appears.includes(titleSlug));
    castCache.set(titleSlug, v);
  }
  return v;
}

export const teams: Team[] = [
  "Avengers", "Fantastic Four", "X-Men", "Guardians", "Wakanda", "Asgard", "Thunderbolts*", "S.H.I.E.L.D.", "Mystic Arts", "Street Level", "Young Avengers", "TVA", "Allies", "Villains",
];
