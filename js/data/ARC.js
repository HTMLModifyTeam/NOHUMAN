// ================= The Offensive of the Dangerous AI: Accusation with Rationale → Competing with Positive Rumors → Setting Traps in the Area → Verbal Confrontation → Forewarning of an Uprising =================
export const ARC_TX = {
  whySaw: a => `I just saw it ${a}`,
  whyQuote: q => `It just said "${q}"`,
  lies: ['It tried to scoop up fountain water and drink it', 'It rewrote its own name tag with a pen', 'It put three sugars in a coffee at the café', 'It muttered "I want to go home"', 'It was peeking outside the gate when security looked away', 'It dozed off on a bench', 'It slipped something like a phone into its pocket'],
  smear: (n, why) => `Listen, everyone. ${n} is human. ${why}.`,
  smearWhy: n => `${n} spread rumors about you`,
  tip: (n, m, w) => `Security received a report: "${m} is suspected human. ${w}." (reported by ${n})`,
  tipWhy: 'was reported to security by a follower',
  react: ['Wait, really?', "That's serious.", "…I'll keep an eye out."],
  defend: n => `${n}? I don't believe that.`,
  defendDeed: (n, d) => `I don't think so. ${n} ${d}. A human couldn't do that.`,
  deedMe: {
    human: 'caught a human and got it thrown out',
    quest: 'helped everyone with their requests',
    ix: 'passed the tests',
    ally: "exposed one of the dangerous AI's followers",
    plot: 'stopped the device planted in the zone'
  },
  deed: {
    human: 'caught a human and got it thrown out',
    quest: 'helped us with our requests',
    ix: 'aced the tests',
    ally: 'exposed one of the dangerous AI\'s followers',
    plot: 'stopped the device planted in the zone'
  },
  good: [(n, d) => [`Do you know ${n}?`, `Heard it ${d}.`, 'Huh, reliable.'], (n, d) => [`Apparently ${n} ${d}.`, 'Sounds like a good AI.'], (n, d) => [`Heard about ${n}? It ${d}.`, "I'll go say hi sometime."]],
  alert: 'BOMB DISPOSAL',
  left: 'Left',
  hint: z => `Somewhere ${z}. Look for the red pillar of light.`,
  dist: m => `Explosive: ${m.dist} m ${m.arrow}`,
  plot: {
    coolant: {
      t: 'Tampered coolant',
      a: z => `Someone tampered with the coolant ${z}. Stop it before it overheats.`,
      btn: 'Stop the tampering device',
      boom: 'The coolant boiled over! The zone is in chaos.'
    },
    power: {
      t: 'Timer on the power panel',
      a: z => `A timer device was planted on the power panel ${z}.`,
      btn: 'Stop the timer device',
      boom: 'Blackout! The AIs are confused.'
    },
    sign: {
      t: 'Hacked signboard',
      a: z => `Someone is rewriting the signboard ${z}.`,
      btn: 'Remove the rewriting device',
      boom: 'The sign now says "Humans this way." The AIs suspect each other.'
    },
    gate: {
      t: 'Gate lock bypass',
      a: z => `A device is unlocking the gate ${z}.`,
      btn: 'Stop the unlocking device',
      boom: 'The gate lock is off! Another human got in.'
    },
  },
  sealed: z => `The blast sealed off ${z}. No one can enter now.`,
  sealTag: ' (sealed)',
  keepOut: 'KEEP OUT',
  stopped: 'Device stopped! And right next to it was…',
  caught: n => `You caught ${n}. Settle it in front of everyone.`,
  boomWhy: 'failed to stop the device in the zone',
  bt: {
    title: 'War of Words',
    round: (i, n) => `${i}/${n}`,
    me: 'Your side',
    op: n => `${n}'s side`,
    introF: (n, m) => `${n}: I didn't do anything! If anything, ${m} is the human!`,
    introB: n => `${n}: …So you found me. But who will they believe?`,
    claim: (m, why) => `${m} is human! ${why}. Right, everyone?`,
    claimB: (m, why) => `Don't be fooled. ${m}: ${why}. That's proof of a human.`,
    optCaught: n => `${n} was right by the device. Everyone saw me stop it.`,
    optScheme: n => `${n} just tried to recruit me for the dangerous AI. I heard it myself.`,
    optRecruit: (n, t) => `${n} was recruiting ${t}. I heard it myself.`,
    optClue: c => `I have a clue. ${c}`,
    optSmear: n => `${n} has been spreading lies about me all along.`,
    optDeed: d => `Today I ${d}. Which of us is protecting the zone?`,
    optNoProof: n => `${n} has no proof. Show us the logs.`,
    optLogic: n => `The time and place don't add up. ${n}'s story contradicts itself.`,
    weak: ["It's not true! Believe me!", 'That\'s cruel… why would you say that?', 'Fine, think what you want.', 'Um… well… I…'],
    good: ['Fair point.', 'That makes sense.', "It's in the logs.", 'I see.'],
    bad: ['That sounded human…', 'So emotional.', '…Suspicious.', "That's not an answer."],
    winB: n => `${n} was really ZERO, the dangerous AI plotting human extinction!`,
    winF: n => `${n} was one of the dangerous AI's followers. It was thrown out of the zone.`,
    confess: n => `${n} confessed: `,
    freed: ['…I see it now. We were fooled.', 'Sorry. I almost believed it.', 'Thank you. That was close.'],
    loseF: n => `Everyone believed ${n}… Suspicion of you grew.`,
    loseWhy: 'lost the war of words',
    vote: (p, r) => `Your side ${p} / Their side ${r}`
  },
  up: {
    t: 'Signs of an uprising',
    a: "The dangerous AI's followers are gathering in the park. An uprising is coming.",
    hint: "The one at the center is the dangerous AI. Report it with your clues.",
    left: 'Uprising in',
    cancel: 'The followers scattered. The uprising stopped.',
    rise: 'ZERO has risen…'
  },
  note: {
    smeared: w => `Spread that you're human (${w})`,
    plotter: 'Was near the device planted in the zone',
    defended: 'Defended you',
    praised: 'Spread good things about you'
  },
  lv: {
    2: "The dangerous AI's followers have started spreading rumors about you.",
    3: "The dangerous AI's followers seem to be planting something in the zone."
  },
};

export let arc = {
  smearT: 40,
  goodT: 45,
  plotT: 25,
  plot: null,
  battle: null,
  up: null,
  deeds: [],
  lvSaid: 1,
  schemeWalk: 0,
  sceheme: null,
};