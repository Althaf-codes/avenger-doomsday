/** Traits: courage, intellect, heart, wit, ambition, chaos */
export type Trait = "courage" | "intellect" | "heart" | "wit" | "ambition" | "chaos";
type Vec = Partial<Record<Trait, number>>;

export const questions: { q: string; answers: { a: string; v: Vec }[] }[] = [
  {
    q: "The alarm goes off. A portal has opened over the city. What do you do first?",
    answers: [
      { a: "Run toward it. Someone has to.", v: { courage: 3, heart: 1 } },
      { a: "Scan it. Every portal has a frequency.", v: { intellect: 3 } },
      { a: "Check who else is going. I don't do this alone.", v: { heart: 3 } },
      { a: "Ask what's in it for me.", v: { ambition: 2, wit: 1 } },
    ],
  },
  {
    q: "Pick a weapon from the vault.",
    answers: [
      { a: "A shield. Defence wins wars.", v: { courage: 2, heart: 1 } },
      { a: "Whatever I build myself tonight.", v: { intellect: 3, ambition: 1 } },
      { a: "A spellbook nobody's supposed to read.", v: { chaos: 2, intellect: 1 } },
      { a: "Two swords and a bad attitude.", v: { chaos: 3, wit: 1 } },
    ],
  },
  {
    q: "Your team disagrees with your plan. You…",
    answers: [
      { a: "Hear them out, then do what's right anyway.", v: { courage: 2, heart: 1 } },
      { a: "Win the argument with data.", v: { intellect: 2, ambition: 1 } },
      { a: "Crack a joke until everyone relaxes.", v: { wit: 3 } },
      { a: "Go ahead without them.", v: { ambition: 2, chaos: 1 } },
    ],
  },
  {
    q: "Your ideal day off in the multiverse?",
    answers: [
      { a: "Shawarma with the people I'd die for.", v: { heart: 3 } },
      { a: "A lab, loud music and no interruptions.", v: { intellect: 2, wit: 1 } },
      { a: "Ruling a small country, briefly.", v: { ambition: 3 } },
      { a: "Breaking the fourth wall.", v: { chaos: 2, wit: 2 } },
    ],
  },
  {
    q: "What would make you cross a line?",
    answers: [
      { a: "Nothing. That's the point of lines.", v: { courage: 2, heart: 2 } },
      { a: "Saving everyone, even if they hate me for it.", v: { ambition: 2, intellect: 1 } },
      { a: "Someone hurting my family.", v: { heart: 2, chaos: 1 } },
      { a: "Boredom.", v: { chaos: 3 } },
    ],
  },
  {
    q: "Pick a catchphrase.",
    answers: [
      { a: "“I can do this all day.”", v: { courage: 3 } },
      { a: "“I am inevitable.”", v: { ambition: 3 } },
      { a: "“We are Groot.”", v: { heart: 3 } },
      { a: "“Maximum effort.”", v: { chaos: 2, wit: 2 } },
    ],
  },
  {
    q: "Victor von Doom offers you a seat at his table. You…",
    answers: [
      { a: "Flip the table.", v: { courage: 2, chaos: 1 } },
      { a: "Sit, listen and learn his weakness.", v: { intellect: 2, wit: 1 } },
      { a: "Sit. He makes a fair point.", v: { ambition: 3 } },
      { a: "Bring snacks and invite my friends.", v: { heart: 2, wit: 1 } },
    ],
  },
];

export const archetypes: { slug: string; line: string; v: Record<Trait, number> }[] = [
  { slug: "steve-rogers", line: "You'd stand in front of an army with a broken shield, and you'd mean it.", v: { courage: 5, intellect: 2, heart: 4, wit: 1, ambition: 0, chaos: 0 } },
  { slug: "tony-stark", line: "Genius, a little reckless, and secretly the most loyal person in the room.", v: { courage: 3, intellect: 5, heart: 2, wit: 4, ambition: 2, chaos: 1 } },
  { slug: "thor", line: "Big heart, bigger entrances. You lose everything and still find a reason to laugh.", v: { courage: 4, intellect: 1, heart: 4, wit: 3, ambition: 1, chaos: 2 } },
  { slug: "loki", line: "Nobody can predict you, including you. Glorious purpose pending.", v: { courage: 1, intellect: 3, heart: 2, wit: 4, ambition: 3, chaos: 4 } },
  { slug: "shuri", line: "You'd rather invent the solution than wait for one.", v: { courage: 2, intellect: 5, heart: 3, wit: 3, ambition: 1, chaos: 1 } },
  { slug: "peter-quill", line: "You'll save the galaxy, but only with the right playlist.", v: { courage: 3, intellect: 1, heart: 4, wit: 4, ambition: 1, chaos: 3 } },
  { slug: "groot", line: "Few words, endless loyalty. You'd grow back just to help again.", v: { courage: 3, intellect: 0, heart: 6, wit: 1, ambition: 0, chaos: 1 } },
  { slug: "wanda-maximoff", line: "You feel everything at full volume, and reality bends around it.", v: { courage: 2, intellect: 2, heart: 4, wit: 0, ambition: 2, chaos: 4 } },
  { slug: "stephen-strange", line: "You've seen fourteen million outcomes and you're right about this one.", v: { courage: 2, intellect: 5, heart: 1, wit: 3, ambition: 3, chaos: 1 } },
  { slug: "yelena-belova", line: "Blunt, funny and fiercely protective. You'd call it a vest with pockets.", v: { courage: 4, intellect: 2, heart: 3, wit: 4, ambition: 0, chaos: 2 } },
  { slug: "deadpool", line: "Rules? Walls? You broke the fourth one on the way in.", v: { courage: 3, intellect: 1, heart: 2, wit: 5, ambition: 1, chaos: 5 } },
  { slug: "doctor-doom", line: "You were born to rule, and frankly, the world would run better.", v: { courage: 3, intellect: 5, heart: 0, wit: 1, ambition: 6, chaos: 2 } },
  { slug: "thanos", line: "You'll carry any burden for the outcome you believe in. Perfectly balanced.", v: { courage: 3, intellect: 3, heart: 1, wit: 0, ambition: 6, chaos: 0 } },
  { slug: "sam-wilson", line: "You lead by listening. The shield fits because you never asked for it.", v: { courage: 4, intellect: 2, heart: 5, wit: 2, ambition: 0, chaos: 0 } },
];
