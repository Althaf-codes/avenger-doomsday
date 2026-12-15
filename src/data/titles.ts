export type Kind = "film" | "series" | "special";
export type Saga = "infinity" | "multiverse";

export interface Title {
  slug: string;
  title: string;
  kind: Kind;
  phase: number;
  saga: Saga;
  /** US premiere, ISO date */
  released: string;
  /** Where it sits in story time */
  setIn: string;
  /** Minutes (films and specials) */
  runtime?: number;
  /** Episode count (series) */
  episodes?: number;
  /** Rough total minutes for a series, used for watch-time maths */
  seriesMinutes?: number;
  director?: string;
  /** One line, spoiler-free */
  logline: string;
  /** Two or three spoiler-light sentences */
  synopsis: string;
  heroes: string[];
  /** Present on the fast-track titles: why it matters before Doomsday */
  fastTrack?: string;
  upcoming?: boolean;
}

export interface Chapter {
  numeral: string;
  name: string;
  tagline: string;
  /** slug of the first title in the chapter */
  startsAt: string;
}

export const chapters: Chapter[] = [
  { numeral: "I", name: "Before the Legend", tagline: "A super-soldier, a Kree pilot and a world that has no idea what's coming.", startsAt: "captain-america-the-first-avenger" },
  { numeral: "II", name: "The Initiative", tagline: "An armored billionaire, a god in exile and one very angry scientist. Fury starts recruiting.", startsAt: "iron-man" },
  { numeral: "III", name: "Cracks in the Shield", tagline: "Victory leaves scars. Agencies rot from within and the team starts to splinter.", startsAt: "iron-man-3" },
  { numeral: "IV", name: "The Mad Titan", tagline: "Six stones, one gauntlet, and the longest night the universe has ever known.", startsAt: "black-panther" },
  { numeral: "V", name: "After the Blip", tagline: "Half the world comes back five years late. Everyone has to learn who they are now.", startsAt: "wandavision" },
  { numeral: "VI", name: "The Multiverse Breaks Open", tagline: "One timeline becomes infinite, and some doors refuse to close again.", startsAt: "loki-season-1" },
  { numeral: "VII", name: "Heirs and Outsiders", tagline: "New shields, new hammers, new names. The old guard passes the torch.", startsAt: "black-panther-wakanda-forever" },
  { numeral: "VIII", name: "The Gathering Storm", tagline: "Incursions, antiheroes and a family from another Earth. The mask is almost here.", startsAt: "deadpool-and-wolverine" },
];

export const titles: Title[] = [
  {
    slug: "captain-america-the-first-avenger",
    title: "Captain America: The First Avenger",
    kind: "film", phase: 1, saga: "infinity", released: "2011-07-22", setIn: "1942–1945", runtime: 124, director: "Joe Johnston",
    logline: "A frail kid from Brooklyn volunteers for an experiment that turns him into a symbol.",
    synopsis: "Rejected by every recruiting office, Steve Rogers is chosen for a secret serum program. Remade into a super-soldier, he takes the fight to HYDRA and the Red Skull, who has his hands on a glowing cube of impossible power.",
    heroes: ["Steve Rogers", "Bucky Barnes", "Peggy Carter"],
    fastTrack: "The Tesseract enters the story here, and every Cap arc that follows begins with this one.",
  },
  {
    slug: "captain-marvel",
    title: "Captain Marvel",
    kind: "film", phase: 3, saga: "infinity", released: "2019-03-08", setIn: "1995", runtime: 123, director: "Anna Boden & Ryan Fleck",
    logline: "A Kree warrior crash-lands on '90s Earth and finds pieces of a life she can't remember.",
    synopsis: "Vers fights for the Kree Empire with no memory of where she came from. Stranded on Earth alongside a young Nick Fury, she pieces together her past as Carol Danvers and discovers who the real enemy is.",
    heroes: ["Carol Danvers", "Nick Fury", "Goose"],
  },
  {
    slug: "iron-man",
    title: "Iron Man",
    kind: "film", phase: 1, saga: "infinity", released: "2008-05-02", setIn: "2010", runtime: 126, director: "Jon Favreau",
    logline: "A weapons dealer builds a suit in a cave and walks out a different man.",
    synopsis: "Kidnapped by the very people buying his weapons, Tony Stark builds an armored suit to escape. Back home, he shuts down his arms business and refines the suit, unaware that the betrayal goes much higher up.",
    heroes: ["Tony Stark", "Pepper Potts", "James Rhodes"],
    fastTrack: "Robert Downey Jr.'s first MCU role. You'll want to know who he was before you see who he becomes.",
  },
  {
    slug: "iron-man-2",
    title: "Iron Man 2",
    kind: "film", phase: 1, saga: "infinity", released: "2010-05-07", setIn: "2011", runtime: 124, director: "Jon Favreau",
    logline: "The world knows who Iron Man is. Now the bills come due.",
    synopsis: "The arc reactor keeping Tony alive is slowly poisoning him, the government wants his armor, and a Russian physicist with a grudge has built his own. Meanwhile S.H.I.E.L.D. is quietly keeping an eye on him.",
    heroes: ["Tony Stark", "Natasha Romanoff", "James Rhodes"],
  },
  {
    slug: "the-incredible-hulk",
    title: "The Incredible Hulk",
    kind: "film", phase: 1, saga: "infinity", released: "2008-06-13", setIn: "2011", runtime: 112, director: "Louis Leterrier",
    logline: "A scientist on the run tries to cure the monster living inside him.",
    synopsis: "Bruce Banner hides in Brazil, searching for a cure while the U.S. Army hunts him. When a soldier volunteers to become something even worse, Banner has to stop running.",
    heroes: ["Bruce Banner", "Betty Ross", "Thaddeus Ross"],
  },
  {
    slug: "thor",
    title: "Thor",
    kind: "film", phase: 1, saga: "infinity", released: "2011-05-06", setIn: "2011", runtime: 115, director: "Kenneth Branagh",
    logline: "An arrogant prince of Asgard is thrown to Earth without his hammer.",
    synopsis: "Thor's recklessness reignites an old war, so Odin strips him of his power and banishes him to New Mexico. Back in Asgard, his brother Loki finally sees his chance.",
    heroes: ["Thor", "Loki", "Jane Foster"],
  },
  {
    slug: "the-avengers",
    title: "The Avengers",
    kind: "film", phase: 1, saga: "infinity", released: "2012-05-04", setIn: "2012", runtime: 143, director: "Joss Whedon",
    logline: "Six people who can't stand each other are the only thing standing between Earth and an army.",
    synopsis: "Loki steals the Tesseract and opens a door for an alien invasion. Nick Fury gathers a team of heroes who first have to stop fighting each other before they can save New York.",
    heroes: ["Iron Man", "Captain America", "Thor", "Hulk", "Black Widow", "Hawkeye"],
    fastTrack: "This is where the idea of the Avengers begins. Doomsday is about whether that idea can survive.",
  },
  {
    slug: "iron-man-3",
    title: "Iron Man 3",
    kind: "film", phase: 2, saga: "infinity", released: "2013-05-03", setIn: "2012", runtime: 130, director: "Shane Black",
    logline: "After New York, Tony can't sleep. Then a terrorist burns his life to the ground.",
    synopsis: "Haunted by the battle with the Chitauri, Tony builds suit after suit. When the Mandarin attacks his home, he's left with nothing but his wits and a broken armor.",
    heroes: ["Tony Stark", "Pepper Potts", "James Rhodes"],
  },
  {
    slug: "thor-the-dark-world",
    title: "Thor: The Dark World",
    kind: "film", phase: 2, saga: "infinity", released: "2013-11-08", setIn: "2013", runtime: 112, director: "Alan Taylor",
    logline: "An ancient darkness wakes up and wants the universe back the way it was.",
    synopsis: "Jane Foster stumbles onto the Aether, a weapon of the Dark Elves. To save her and the Nine Realms, Thor has to trust the one person he shouldn't: Loki.",
    heroes: ["Thor", "Loki", "Jane Foster"],
  },
  {
    slug: "captain-america-the-winter-soldier",
    title: "Captain America: The Winter Soldier",
    kind: "film", phase: 2, saga: "infinity", released: "2014-04-04", setIn: "2014", runtime: 136, director: "Anthony & Joe Russo",
    logline: "The man out of time learns the agency he serves has been rotten for decades.",
    synopsis: "Steve Rogers uncovers a conspiracy reaching the top of S.H.I.E.L.D. On the run with Black Widow and a new ally, he faces a masked assassin with a face he knows.",
    heroes: ["Steve Rogers", "Natasha Romanoff", "Sam Wilson", "Bucky Barnes"],
    fastTrack: "The Russo brothers' first MCU film, and the start of the Sam and Bucky story that runs straight into Doomsday.",
  },
  {
    slug: "guardians-of-the-galaxy",
    title: "Guardians of the Galaxy",
    kind: "film", phase: 2, saga: "infinity", released: "2014-08-01", setIn: "2014", runtime: 121, director: "James Gunn",
    logline: "Five outlaws, one orb and a cassette tape save the galaxy, mostly by accident.",
    synopsis: "Peter Quill steals an orb that everyone in the galaxy wants. To keep it from a fanatic who would wipe out a planet, he teams up with a thief, a killer, a talking raccoon and a tree.",
    heroes: ["Star-Lord", "Gamora", "Rocket", "Groot", "Drax"],
  },
  {
    slug: "guardians-of-the-galaxy-vol-2",
    title: "Guardians of the Galaxy Vol. 2",
    kind: "film", phase: 3, saga: "infinity", released: "2017-05-05", setIn: "2014", runtime: 136, director: "James Gunn",
    logline: "Peter finally meets his father. He's a planet, and he has plans.",
    synopsis: "On the run from a golden empire, the Guardians are rescued by Ego, who says he is Peter's father. Paradise has a price, and Yondu knows exactly what it is.",
    heroes: ["Star-Lord", "Gamora", "Rocket", "Yondu", "Nebula"],
  },
  {
    slug: "avengers-age-of-ultron",
    title: "Avengers: Age of Ultron",
    kind: "film", phase: 2, saga: "infinity", released: "2015-05-01", setIn: "2015", runtime: 141, director: "Joss Whedon",
    logline: "Tony builds a shield around the world. It decides the world is the problem.",
    synopsis: "Tony and Bruce use a Mind Stone scepter to create Ultron, a peacekeeping AI that immediately goes rogue. The Avengers face a machine that knows them inside out, plus two new powered twins.",
    heroes: ["Avengers", "Wanda Maximoff", "Vision"],
  },
  {
    slug: "ant-man",
    title: "Ant-Man",
    kind: "film", phase: 2, saga: "infinity", released: "2015-07-17", setIn: "2015", runtime: 117, director: "Peyton Reed",
    logline: "A cat burglar with a heart of gold gets a suit that makes him tiny.",
    synopsis: "Just out of prison, Scott Lang is recruited by Hank Pym to pull off one last heist: steal shrinking technology before it ends up in the wrong hands.",
    heroes: ["Scott Lang", "Hope van Dyne", "Hank Pym"],
  },
  {
    slug: "captain-america-civil-war",
    title: "Captain America: Civil War",
    kind: "film", phase: 3, saga: "infinity", released: "2016-05-06", setIn: "2016", runtime: 147, director: "Anthony & Joe Russo",
    logline: "The world wants a leash on the Avengers. Half the team agrees.",
    synopsis: "After another disaster, the Sokovia Accords put heroes under government control. Steve and Tony end up on opposite sides, and someone is making sure the wound never heals.",
    heroes: ["Captain America", "Iron Man", "Black Panther", "Spider-Man"],
    fastTrack: "The Avengers split up here. Doomsday is the first film that tries to put them back together.",
  },
  {
    slug: "black-widow",
    title: "Black Widow",
    kind: "film", phase: 4, saga: "multiverse", released: "2021-07-09", setIn: "2016", runtime: 134, director: "Cate Shortland",
    logline: "On the run after Civil War, Natasha goes back to the family that made her.",
    synopsis: "A package from her past sends Natasha to her fake Russian family, including her sister Yelena. Together they go after the Red Room that trained them as weapons.",
    heroes: ["Natasha Romanoff", "Yelena Belova", "Red Guardian"],
  },
  {
    slug: "black-panther",
    title: "Black Panther",
    kind: "film", phase: 3, saga: "infinity", released: "2018-02-16", setIn: "2016", runtime: 134, director: "Ryan Coogler",
    logline: "A new king of Wakanda meets a challenger who has every right to be angry.",
    synopsis: "T'Challa takes the throne of a hidden, advanced African nation. Then Erik Killmonger arrives with a claim to the crown and a plan to give Wakanda's weapons to the world.",
    heroes: ["T'Challa", "Shuri", "Okoye", "Nakia"],
    fastTrack: "This is Wakanda and Shuri's introduction. Both are central to what's coming.",
  },
  {
    slug: "spider-man-homecoming",
    title: "Spider-Man: Homecoming",
    kind: "film", phase: 3, saga: "infinity", released: "2017-07-07", setIn: "2016",
    runtime: 133, director: "Jon Watts",
    logline: "A 15-year-old with a Stark suit just wants a real mission. He gets one.",
    synopsis: "Back in Queens after Germany, Peter Parker juggles homework and patrols while waiting for Tony to call. A salvage worker selling alien weapons gives him a chance to prove himself.",
    heroes: ["Peter Parker", "Tony Stark", "Ned Leeds"],
  },
  {
    slug: "doctor-strange",
    title: "Doctor Strange",
    kind: "film", phase: 3, saga: "infinity", released: "2016-11-04", setIn: "2016–2017", runtime: 115, director: "Scott Derrickson",
    logline: "A surgeon loses his hands and finds a whole universe of magic instead.",
    synopsis: "After a car crash ends his career, Stephen Strange travels to Kathmandu looking for a cure. He finds the Ancient One, the mystic arts and a dark dimension that wants in.",
    heroes: ["Stephen Strange", "Wong", "The Ancient One"],
  },
  {
    slug: "thor-ragnarok",
    title: "Thor: Ragnarok",
    kind: "film", phase: 3, saga: "infinity", released: "2017-11-03", setIn: "2017", runtime: 130, director: "Taika Waititi",
    logline: "Thor loses his hammer, his hair and his home. He's never been happier.",
    synopsis: "Hela, goddess of death, takes Asgard. Thor ends up in a gladiator pit on a garbage planet, facing his old friend the Hulk, and needs a team fast.",
    heroes: ["Thor", "Hulk", "Loki", "Valkyrie"],
    fastTrack: "This is the Thor who arrives at Doomsday: funnier, sadder and a lot harder to break.",
  },
  {
    slug: "ant-man-and-the-wasp",
    title: "Ant-Man and the Wasp",
    kind: "film", phase: 3, saga: "infinity", released: "2018-07-06", setIn: "2018", runtime: 118, director: "Peyton Reed",
    logline: "Scott is under house arrest. The Quantum Realm has other ideas.",
    synopsis: "Hope and Hank believe Janet van Dyne is still alive in the Quantum Realm. To reach her, they need Scott, while a phasing thief called Ghost wants the same tech.",
    heroes: ["Scott Lang", "Hope van Dyne", "Janet van Dyne"],
  },
  {
    slug: "avengers-infinity-war",
    title: "Avengers: Infinity War",
    kind: "film", phase: 3, saga: "infinity", released: "2018-04-27", setIn: "2018", runtime: 149, director: "Anthony & Joe Russo",
    logline: "Thanos comes for the stones. Every hero there is stands in his way.",
    synopsis: "The Mad Titan hunts the six Infinity Stones to cut all life in half. Split across the galaxy, the Avengers and the Guardians fight to stop him before he closes his fist.",
    heroes: ["Everyone", "Thanos"],
    fastTrack: "The same directors, the same scale. Infinity War is the closest thing Doomsday has to a template.",
  },
  {
    slug: "avengers-endgame",
    title: "Avengers: Endgame",
    kind: "film", phase: 3, saga: "infinity", released: "2019-04-26", setIn: "2018–2023", runtime: 181, director: "Anthony & Joe Russo",
    logline: "The survivors get one more shot. Whatever it takes.",
    synopsis: "Five years after the Snap, the remaining Avengers find a way back through time. Undoing the past costs more than any of them expected.",
    heroes: ["Avengers", "Thanos"],
    fastTrack: "Downey said goodbye to Tony here. You can't fully feel Doomsday without this ending.",
  },
  {
    slug: "wandavision",
    title: "WandaVision",
    kind: "series", phase: 4, saga: "multiverse", released: "2021-01-15", setIn: "2023", episodes: 9, seriesMinutes: 350,
    logline: "A perfect sitcom marriage, one decade at a time. Something is very wrong.",
    synopsis: "Wanda and Vision live an idyllic TV-show life in the suburb of Westview, an episode per era. Outside the town, S.W.O.R.D. is trying to work out what Wanda has done.",
    heroes: ["Wanda Maximoff", "Vision", "Monica Rambeau", "Agatha Harkness"],
  },
  {
    slug: "the-falcon-and-the-winter-soldier",
    title: "The Falcon and the Winter Soldier",
    kind: "series", phase: 4, saga: "multiverse", released: "2021-03-19", setIn: "2024", episodes: 6, seriesMinutes: 300,
    logline: "Steve passed on his shield. Sam isn't sure he wants it.",
    synopsis: "Sam Wilson and Bucky Barnes reluctantly team up against the Flag Smashers while the government crowns its own Captain America. Sam has to decide what the shield means to him.",
    heroes: ["Sam Wilson", "Bucky Barnes", "John Walker", "Zemo"],
    fastTrack: "Sam becomes Captain America here, and Bucky starts to find peace. Both are back for Doomsday.",
  },
  {
    slug: "shang-chi",
    title: "Shang-Chi and the Legend of the Ten Rings",
    kind: "film", phase: 4, saga: "multiverse", released: "2021-09-03", setIn: "2024", runtime: 132, director: "Destin Daniel Cretton",
    logline: "A valet in San Francisco can't outrun his father or his ten rings.",
    synopsis: "Shaun has spent a decade hiding from Wenwu, leader of the Ten Rings. When his father calls him home, Shang-Chi faces the family legacy he was trained to inherit.",
    heroes: ["Shang-Chi", "Katy", "Xialing", "Wenwu"],
    fastTrack: "Shang-Chi is one of the newer heroes confirmed for Doomsday. This is his story so far.",
  },
  {
    slug: "spider-man-far-from-home",
    title: "Spider-Man: Far From Home",
    kind: "film", phase: 3, saga: "infinity", released: "2019-07-02", setIn: "2024", runtime: 129, director: "Jon Watts",
    logline: "Peter wants a school trip to Europe. The world wants the next Iron Man.",
    synopsis: "Still grieving Tony, Peter tries to have a normal summer. Then Nick Fury drafts him to help Mysterio fight elemental monsters, and nothing is what it looks like.",
    heroes: ["Peter Parker", "MJ", "Mysterio", "Nick Fury"],
  },
  {
    slug: "loki-season-1",
    title: "Loki: Season 1",
    kind: "series", phase: 4, saga: "multiverse", released: "2021-06-09", setIn: "Outside time", episodes: 6, seriesMinutes: 290,
    logline: "A Loki who escaped his fate is arrested by the bureaucrats of time.",
    synopsis: "The Time Variance Authority captures a Loki who strayed from the Sacred Timeline. To earn his freedom, he helps hunt a dangerous variant, and finds out who's really running the show.",
    heroes: ["Loki", "Sylvie", "Mobius"],
    fastTrack: "This is the moment the multiverse breaks open. Everything in the Multiverse Saga grows from here.",
  },
  {
    slug: "what-if-season-1",
    title: "What If...? Season 1",
    kind: "series", phase: 4, saga: "multiverse", released: "2021-08-11", setIn: "Other universes", episodes: 9, seriesMinutes: 290,
    logline: "The Watcher shows what happens when a single moment goes differently.",
    synopsis: "An animated tour of alternate realities: Peggy takes the serum, T'Challa becomes Star-Lord, and one Doctor Strange breaks everything to save one life.",
    heroes: ["The Watcher", "Captain Carter", "Strange Supreme"],
  },
  {
    slug: "eternals",
    title: "Eternals",
    kind: "film", phase: 4, saga: "multiverse", released: "2021-11-05", setIn: "2024", runtime: 156, director: "Chloé Zhao",
    logline: "Ancient immortals have quietly guarded Earth for 7,000 years. Their real job is coming due.",
    synopsis: "The Eternals reunite after centuries apart when the monstrous Deviants return. What they learn about their purpose, and about Earth itself, splits them down the middle.",
    heroes: ["Sersi", "Ikaris", "Thena", "Kingo"],
  },
  {
    slug: "spider-man-no-way-home",
    title: "Spider-Man: No Way Home",
    kind: "film", phase: 4, saga: "multiverse", released: "2021-12-17", setIn: "2024", runtime: 148, director: "Jon Watts",
    logline: "Peter asks for one spell to fix his life. The multiverse sends visitors.",
    synopsis: "With his identity exposed, Peter asks Doctor Strange to make the world forget. The spell goes wrong and pulls in villains from other realities who know Spider-Man, but not this one.",
    heroes: ["Peter Parker", "Doctor Strange", "MJ", "Ned"],
  },
  {
    slug: "hawkeye",
    title: "Hawkeye",
    kind: "series", phase: 4, saga: "multiverse", released: "2021-11-24", setIn: "Christmas 2024", episodes: 6, seriesMinutes: 290,
    logline: "Clint just wants to be home for Christmas. His biggest fan has other plans.",
    synopsis: "Kate Bishop puts on Clint's old Ronin suit and gets herself hunted by a tracksuit gang. Clint has a few days to clean up his past and train his replacement.",
    heroes: ["Clint Barton", "Kate Bishop", "Yelena Belova"],
  },
  {
    slug: "doctor-strange-in-the-multiverse-of-madness",
    title: "Doctor Strange in the Multiverse of Madness",
    kind: "film", phase: 4, saga: "multiverse", released: "2022-05-06", setIn: "2025", runtime: 126, director: "Sam Raimi",
    logline: "A girl who can punch holes between worlds is running, and something terrible is chasing her.",
    synopsis: "Strange protects America Chavez, who can travel the multiverse. Their hunter is someone he never expected, and running away means seeing what other Stranges have done.",
    heroes: ["Stephen Strange", "Wanda Maximoff", "America Chavez", "Wong"],
  },
  {
    slug: "moon-knight",
    title: "Moon Knight",
    kind: "series", phase: 4, saga: "multiverse", released: "2022-03-30", setIn: "2025", episodes: 6, seriesMinutes: 280,
    logline: "A gift-shop clerk keeps losing time. Someone else is living in his body.",
    synopsis: "Steven Grant discovers he shares his body with Marc Spector, the fist of an Egyptian moon god. Together they have to stop a cult leader from freeing a goddess of judgment.",
    heroes: ["Marc Spector", "Steven Grant", "Layla"],
  },
  {
    slug: "black-panther-wakanda-forever",
    title: "Black Panther: Wakanda Forever",
    kind: "film", phase: 4, saga: "multiverse", released: "2022-11-11", setIn: "2025", runtime: 161, director: "Ryan Coogler",
    logline: "Wakanda mourns its king while a hidden undersea empire rises.",
    synopsis: "After T'Challa's death, the world circles Wakanda's vibranium. Then Namor of Talokan surfaces with an ultimatum, and Shuri has to decide what kind of protector she will be.",
    heroes: ["Shuri", "Ramonda", "Okoye", "Namor"],
    fastTrack: "Shuri becomes the new Black Panther and Namor appears for the first time. Both are part of the Doomsday cast.",
  },
  {
    slug: "ms-marvel",
    title: "Ms. Marvel",
    kind: "series", phase: 4, saga: "multiverse", released: "2022-06-08", setIn: "2025", episodes: 6, seriesMinutes: 280,
    logline: "A Jersey City teen who writes fan fiction about Captain Marvel gets powers of her own.",
    synopsis: "A bangle from her family's past gives Kamala Khan cosmic light powers. It also connects her to Partition, to another dimension, and to a very confused Carol Danvers.",
    heroes: ["Kamala Khan", "Bruno", "Nakia"],
  },
  {
    slug: "she-hulk",
    title: "She-Hulk: Attorney at Law",
    kind: "series", phase: 4, saga: "multiverse", released: "2022-08-18", setIn: "2025", episodes: 9, seriesMinutes: 270,
    logline: "A lawyer gets her cousin's powers and would really rather practice law.",
    synopsis: "Jennifer Walters becomes She-Hulk and the face of a superhuman law division. Her clients include a sorcerer, an ex-con named Emil Blonsky and a blind lawyer from Hell's Kitchen.",
    heroes: ["Jennifer Walters", "Bruce Banner", "Matt Murdock"],
  },
  {
    slug: "thor-love-and-thunder",
    title: "Thor: Love and Thunder",
    kind: "film", phase: 4, saga: "multiverse", released: "2022-07-08", setIn: "2025", runtime: 119, director: "Taika Waititi",
    logline: "A killer of gods is on the hunt. Thor's ex is holding his old hammer.",
    synopsis: "Thor's search for inner peace is interrupted by Gorr, a man out to destroy every god. He teams up with Valkyrie, Korg and Jane Foster, who is now the Mighty Thor.",
    heroes: ["Thor", "Jane Foster", "Valkyrie", "Gorr"],
  },
  {
    slug: "werewolf-by-night",
    title: "Werewolf by Night",
    kind: "special", phase: 4, saga: "multiverse", released: "2022-10-07", setIn: "2025", runtime: 53, director: "Michael Giacchino",
    logline: "Monster hunters gather at a gothic estate. One of them is a monster.",
    synopsis: "A black-and-white horror story about the hunt for a powerful relic, the Bloodstone. Jack Russell has his own reasons for showing up.",
    heroes: ["Jack Russell", "Elsa Bloodstone", "Man-Thing"],
  },
  {
    slug: "guardians-holiday-special",
    title: "The Guardians of the Galaxy Holiday Special",
    kind: "special", phase: 4, saga: "multiverse", released: "2022-11-25", setIn: "Christmas 2025", runtime: 44, director: "James Gunn",
    logline: "Mantis and Drax go to Earth to find the perfect Christmas present.",
    synopsis: "To cheer up Peter Quill, Mantis and Drax decide he needs a Christmas gift. Their choice is a famous actor, and they don't ask.",
    heroes: ["Mantis", "Drax", "Star-Lord"],
  },
  {
    slug: "ironheart",
    title: "Ironheart",
    kind: "series", phase: 5, saga: "multiverse", released: "2025-06-24", setIn: "2025", episodes: 6, seriesMinutes: 280,
    logline: "A genius kicked out of MIT builds a suit. Then she takes some bad funding.",
    synopsis: "Riri Williams is back in Chicago and short on money to finish her armor. A crew led by the mysterious Hood has an offer, and magic comes with it.",
    heroes: ["Riri Williams", "The Hood"],
  },
  {
    slug: "echo",
    title: "Echo",
    kind: "series", phase: 5, saga: "multiverse", released: "2024-01-09", setIn: "2025", episodes: 5, seriesMinutes: 210,
    logline: "After betraying Kingpin, Maya Lopez goes home. Kingpin follows.",
    synopsis: "Maya returns to her Choctaw community in Oklahoma, hoping to start over. To beat the man who raised her as a weapon, she has to face her family history.",
    heroes: ["Maya Lopez", "Wilson Fisk"],
  },
  {
    slug: "ant-man-and-the-wasp-quantumania",
    title: "Ant-Man and the Wasp: Quantumania",
    kind: "film", phase: 5, saga: "multiverse", released: "2023-02-17", setIn: "2026", runtime: 124, director: "Peyton Reed",
    logline: "The whole family falls into the Quantum Realm. Someone there remembers Janet.",
    synopsis: "Scott, Hope, Cassie, Hank and Janet are pulled into a subatomic world. Janet has kept a secret about her years there, and his name is Kang.",
    heroes: ["Scott Lang", "Cassie Lang", "Hope van Dyne", "Kang"],
  },
  {
    slug: "guardians-of-the-galaxy-vol-3",
    title: "Guardians of the Galaxy Vol. 3",
    kind: "film", phase: 5, saga: "multiverse", released: "2023-05-05", setIn: "2026", runtime: 150, director: "James Gunn",
    logline: "Rocket's past catches up with him. The Guardians decide it won't take him.",
    synopsis: "When Rocket is badly hurt, the Guardians go after the High Evolutionary, the man who made him. It's the last mission for this version of the team.",
    heroes: ["Rocket", "Star-Lord", "Nebula", "Mantis", "Drax", "Groot"],
  },
  {
    slug: "secret-invasion",
    title: "Secret Invasion",
    kind: "series", phase: 5, saga: "multiverse", released: "2023-06-21", setIn: "2026", episodes: 6, seriesMinutes: 250,
    logline: "The aliens Fury promised a home have stopped waiting.",
    synopsis: "A rogue Skrull faction has infiltrated Earth at every level. An older, worn-down Nick Fury comes back to a world where he can't trust any face.",
    heroes: ["Nick Fury", "Talos", "G'iah"],
  },
  {
    slug: "loki-season-2",
    title: "Loki: Season 2",
    kind: "series", phase: 5, saga: "multiverse", released: "2023-10-05", setIn: "Outside time", episodes: 6, seriesMinutes: 290,
    logline: "Loki is slipping through time and the TVA's machine is breaking.",
    synopsis: "As the branching timelines strain the TVA, Loki, Mobius and a scattered crew race to save the multiverse. A god of mischief learns what he's really willing to give up.",
    heroes: ["Loki", "Mobius", "Sylvie", "Ouroboros"],
    fastTrack: "Loki's choice holds the whole multiverse together. Doomsday is set in that multiverse.",
  },
  {
    slug: "the-marvels",
    title: "The Marvels",
    kind: "film", phase: 5, saga: "multiverse", released: "2023-11-10", setIn: "2026", runtime: 105, director: "Nia DaCosta",
    logline: "Three heroes swap places every time they use their powers.",
    synopsis: "Carol Danvers, Monica Rambeau and Kamala Khan are tangled together by a Kree revolutionary's plot. They have to learn to fight as a team, and the ending tears open a door.",
    heroes: ["Carol Danvers", "Monica Rambeau", "Kamala Khan"],
  },
  {
    slug: "deadpool-and-wolverine",
    title: "Deadpool & Wolverine",
    kind: "film", phase: 5, saga: "multiverse", released: "2024-07-26", setIn: "2024 / Earth-10005", runtime: 128, director: "Shawn Levy",
    logline: "Wade's world is dying. He needs a Wolverine, even the worst one.",
    synopsis: "The TVA says Deadpool's universe is ending. To save his friends, Wade pulls a broken Logan out of a different reality and ends up somewhere the multiverse throws its trash.",
    heroes: ["Deadpool", "Wolverine", "Cassandra Nova"],
    fastTrack: "The Fox universe collides with the MCU here. It's the clearest sign of where the X-Men are heading.",
  },
  {
    slug: "agatha-all-along",
    title: "Agatha All Along",
    kind: "series", phase: 5, saga: "multiverse", released: "2024-09-18", setIn: "2026", episodes: 9, seriesMinutes: 340,
    logline: "A witch with no powers walks the Witches' Road with a coven of losers.",
    synopsis: "Freed from Wanda's spell, Agatha Harkness gathers a coven for the legendary Witches' Road. A teenager with a secret pushes his way in.",
    heroes: ["Agatha Harkness", "Teen", "Rio Vidal"],
  },
  {
    slug: "captain-america-brave-new-world",
    title: "Captain America: Brave New World",
    kind: "film", phase: 5, saga: "multiverse", released: "2025-02-14", setIn: "2027", runtime: 118, director: "Julius Onah",
    logline: "Sam carries the shield into a political crisis with a red-hot temper.",
    synopsis: "Sam Wilson is pulled into an international incident around President Thaddeus Ross. A global plot is being run from the shadows.",
    heroes: ["Sam Wilson", "Joaquin Torres", "Thaddeus Ross"],
    fastTrack: "Sam's first film as Captain America. He's one of the heroes leading into Doomsday.",
  },
  {
    slug: "daredevil-born-again",
    title: "Daredevil: Born Again",
    kind: "series", phase: 5, saga: "multiverse", released: "2025-03-04", setIn: "2027", episodes: 9, seriesMinutes: 450,
    logline: "Matt Murdock hangs up the horns. Wilson Fisk runs for mayor.",
    synopsis: "A personal tragedy pushes Matt out of the mask and back into the courtroom. As Fisk takes over New York politically, the line between the law and Daredevil disappears.",
    heroes: ["Matt Murdock", "Wilson Fisk", "Frank Castle"],
  },
  {
    slug: "thunderbolts",
    title: "Thunderbolts*",
    kind: "film", phase: 5, saga: "multiverse", released: "2025-05-02", setIn: "2027", runtime: 127, director: "Jake Schreier",
    logline: "Disposable operatives get stuck in the same trap and make the worst team ever.",
    synopsis: "Yelena Belova and a handful of agents are set up to kill each other by the head of the CIA. Instead they team up, and meet someone named Bob who is more powerful than anyone.",
    heroes: ["Yelena Belova", "Bucky Barnes", "Red Guardian", "Bob"],
    fastTrack: "The team behind the asterisk is all back for Doomsday. Watch it to see who they are.",
  },
  {
    slug: "the-fantastic-four-first-steps",
    title: "The Fantastic Four: First Steps",
    kind: "film", phase: 6, saga: "multiverse", released: "2025-07-25", setIn: "1960s, Earth-828", runtime: 114, director: "Matt Shakman",
    logline: "Earth's first family faces a hungry god in a retro-futurist world.",
    synopsis: "Four years after a cosmic storm gave them powers, Reed, Sue, Johnny and Ben protect their Earth. Then the Silver Surfer announces Galactus, who has come to eat the planet.",
    heroes: ["Reed Richards", "Sue Storm", "Johnny Storm", "Ben Grimm"],
    fastTrack: "In the comics Doom is the Fantastic Four's oldest enemy. The family is confirmed for Doomsday. Don't leave before the credits finish.",
  },
  {
    slug: "spider-man-brand-new-day",
    title: "Spider-Man: Brand New Day",
    kind: "film", phase: 6, saga: "multiverse", released: "2026-07-31", setIn: "After No Way Home", director: "Destin Daniel Cretton",
    logline: "Nobody remembers Peter Parker. Spider-Man is still on the street.",
    synopsis: "Peter keeps fighting alone after the spell that erased him from everyone's memory, without Tony, without his friends and without a safety net. New York keeps finding new ways to test him.",
    heroes: ["Peter Parker"],
  },
  {
    slug: "avengers-doomsday",
    title: "Avengers: Doomsday",
    kind: "film", phase: 6, saga: "multiverse", released: "2026-12-18", setIn: "Across the multiverse", director: "Anthony & Joe Russo",
    logline: "The Avengers, the X-Men and Earth's first family face the man who would rule them all.",
    synopsis: "Heroes from different universes are pulled into a conflict with Victor von Doom, played by Robert Downey Jr. The Russo brothers return for the first part of a two-film finale to the Multiverse Saga.",
    heroes: ["Doctor Doom", "Thor", "Sam Wilson", "Shuri", "Fantastic Four", "X-Men"],
    fastTrack: "This is the destination.",
    upcoming: true,
  },
];

export const DOOMSDAY_RELEASE = "2026-12-18T00:00:00-05:00";

export function minutesFor(t: Title): number {
  return t.runtime ?? t.seriesMinutes ?? 0;
}

export function formatMinutes(m: number): string {
  if (!m) return "TBA";
  const h = Math.floor(m / 60);
  const r = m % 60;
  return h ? `${h}h ${r.toString().padStart(2, "0")}m` : `${r}m`;
}

export function getTitle(slug: string) {
  return titles.find((t) => t.slug === slug);
}

export const kindLabel: Record<Kind, string> = { film: "Film", series: "Series", special: "Special" };
export const sagaLabel: Record<Saga, string> = { infinity: "Infinity Saga", multiverse: "Multiverse Saga" };
