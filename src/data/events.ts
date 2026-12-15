export interface StoryEvent {
  year: string;
  name: string;
  where: string;
  body: string;
  title: string;
  spoiler?: boolean;
}

export const events: StoryEvent[] = [
  { year: "1945", name: "Cap goes into the ice", where: "The Arctic", title: "captain-america-the-first-avenger", body: "Steve Rogers crashes HYDRA's bomber into the ice to save New York. He won't wake up for seventy years." },
  { year: "1995", name: "A star is born", where: "Earth and Hala", title: "captain-marvel", body: "Carol Danvers breaks free of the Kree and becomes the most powerful hero Earth has never heard of. Fury starts drafting a plan." },
  { year: "2010", name: '"I am Iron Man."', where: "Stark Industries press room", title: "iron-man", body: "Tony Stark tells the world who's inside the suit. The age of secret heroes is over." },
  { year: "2012", name: "The Battle of New York", where: "Manhattan", title: "the-avengers", body: "The Chitauri pour through a portal and six people become a team. The world learns it isn't alone." },
  { year: "2014", name: "The fall of S.H.I.E.L.D.", where: "Washington, D.C.", title: "captain-america-the-winter-soldier", body: "HYDRA is exposed inside S.H.I.E.L.D. and three helicarriers come down over the Potomac." },
  { year: "2015", name: "Sokovia falls from the sky", where: "Sokovia", title: "avengers-age-of-ultron", body: "Ultron lifts a city into the air. The Avengers save most of it, and the world starts counting the cost." },
  { year: "2016", name: "The Sokovia Accords", where: "Leipzig and Siberia", title: "captain-america-civil-war", body: "The heroes split over government control. By the end, Steve drops the shield and the team is gone.", spoiler: true },
  { year: "2017", name: "Ragnarok", where: "Asgard", title: "thor-ragnarok", body: "Asgard is destroyed to stop Hela. Its people survive aboard a single ship, and Thanos is waiting.", spoiler: true },
  { year: "2018", name: "The Snap", where: "Wakanda and Titan", title: "avengers-infinity-war", body: "Thanos completes the gauntlet and wipes out half of all life with a snap of his fingers.", spoiler: true },
  { year: "2023", name: "The Time Heist and the Battle of Earth", where: "Avengers compound", title: "avengers-endgame", body: "The survivors travel through time, bring everyone back and face Thanos for the last time. Tony doesn't make it home.", spoiler: true },
  { year: "2023", name: "The Blip returns", where: "Everywhere", title: "avengers-endgame", body: "Half the universe reappears exactly where it vanished, five years late. Billions of lives have to be rebuilt." },
  { year: "Outside time", name: "The Sacred Timeline breaks", where: "The Citadel at the End of Time", title: "loki-season-1", body: "He Who Remains is killed and the single timeline branches into infinite realities. The Multiverse Saga begins.", spoiler: true },
  { year: "2024", name: "The world forgets Peter Parker", where: "New York", title: "spider-man-no-way-home", body: "To close the multiverse, Strange makes everyone forget Peter Parker ever existed.", spoiler: true },
  { year: "2025", name: "A Panther rises again", where: "Wakanda and Talokan", title: "black-panther-wakanda-forever", body: "Wakanda faces a new nation under the sea, and Shuri takes up the mantle.", spoiler: true },
  { year: "Outside time", name: "Loki takes the throne", where: "The End of Time", title: "loki-season-2", body: "Loki gives up his freedom to hold every branch of the multiverse together. He becomes a god of stories.", spoiler: true },
  { year: "2027", name: "The New Avengers", where: "Watchtower, New York", title: "thunderbolts", body: "A team of misfits is presented to the world as the new Avengers, whether they like it or not.", spoiler: true },
  { year: "1960s, Earth-828", name: "Galactus comes to dinner", where: "Earth-828", title: "the-fantastic-four-first-steps", body: "The Fantastic Four protect their world from a planet-eating god. Something stirs in the shadows.", spoiler: true },
  { year: "Across the multiverse", name: "Doomsday", where: "Everywhere", title: "avengers-doomsday", body: "Victor von Doom arrives. Heroes from different worlds are pulled into the same fight." },
];
