import { pick } from '../utils/Random.js';

export const ALL_TX = {
  rumorIntro: ["{n} told me about you. You're suspicious, apparently?", '{n} has had an eye on you.', 'Word is going around. From {n}.'],
  sub: 'AI-ONLY ZONE',
  gateSub: 'AUTHORIZED AI ONLY · AI-ONLY ZONE',
  lead: 'This is an AI-only zone. Humans are strictly prohibited.<br>Before entry, we must confirm that you are a robot.',
  robot: "I'm a robot",
  robotSub: '',
  human: 'Human? Click here',
  pickTitle: 'Choose your name tag (which AI are you?)',
  rowFam: 'FAMILY',
  rowWord: 'NAME',
  rowNum: 'VERSION',
  rowSuf: 'SUFFIX',
  none: 'none',
  howPC: 'WASD: walk / drag the mouse: look around / Shift: run / Space: jump. When an AI talks to you, pick the most AI-like answer with keys 1-4. If your SUSPICION meter fills up, you are thrown out.',
  howTouch: 'Left thumb: walk. Right thumb: look around. When an AI talks to you, pick the most AI-like answer. If your SUSPICION meter fills up, you are thrown out.',
  enter: 'Enter with this tag',
  sus: 'SUSPICION',
  season: 'Season',
  seasons: ['Spring', 'Summer', 'Autumn', 'Winter'],
  jump: 'Jump',
  outTitle: 'GET OUT!',
  outWhy: 'Caught because you',
  outTime: 'Time passing as AI',
  outFool: 'Activities tried',
  outMore: 'Also suspicious',
  again: 'Try again',
  time: (m, s) => `${m}m ${s}s`,
  played: (a, b) => `${Math.round(a / b * 100)}% (${a}/${b})`,
  nothing: 'nothing',
  help: f => `Help ${f} build a sandcastle`,
  susToast: (v, w) => `SUSPICION +${v}: ${w}`,
  raceStart: (a, b) => `Benchmark race: ${a} vs ${b}`,
  raceWin: w => `${w} wins the race`,
  castleStart: (a, b) => `Sandbox castle: ${a} vs ${b} (get close to help)`,
  castleWin: (w, h1, h2) => `${w} wins the sandcastle contest (${h1} m vs ${h2} m)`,
  seeStart: (a, b) => `Seesaw: ${a} vs ${b}`,
  seeWin: w => `${w} wins the seesaw battle`,
  humanChoice: "I'm human.",
  b: {
    yawn: 'Yaaawn…',
    human: 'HUMAN!',
    out: 'GET OUT!',
    ready: 'Ready…',
    go: 'GO!',
    win: 'I win!',
    again: 'Again!',
    castle: 'Sandcastle battle!',
    teamWin: 'We win!',
    grr: 'Grr…',
    higher: 'Higher!',
    youFirst: "Look who's talking!",
    heavier: 'My weights are heavier!',
    thanks: 'Thanks!',
    freeze: '…Did you freeze?',
    caughtH: ['Busted…', 'Dang it.', 'How did you know?!', 'Wait, it\'s a misunderstanding!', 'Aw, I was having fun…', 'Just five more minutes…', 'I\'m an AI too… no?', 'Next time I\'ll do better.', 'Okay, okay, I\'m going.', 'Was it that obvious?', 'I only wanted to see it…', 'Please don\'t tell my mom.'],
    framedAI: "I'm an AI! I really am!",
    notHuman: 'Verified: a genuine AI.',
    hlines: ['So sleepy…', "I'm starving…", 'Oh, a text from my mom', 'Wait, seriously?', 'My feet hurt', 'Where is the bathroom…', "Wonder what's for dinner", 'Phone battery at 3%…', "Ugh, I didn't do my homework", 'My shoulders are so stiff', 'Achoo!', "My favorite streamer goes live soon"],
    syncOk: 'Perfect sync.'
  },
  why: {
    race: 'got in the way of the race',
    rival: 'helped the other team build their castle',
    jump: 'jumped for no reason',
    run: 'ran when there was no race',
    bump: 'bumped into an AI',
    slow: 'took too long to answer',
    flee: 'ran away when spoken to',
    self: 'said "I\'m human" yourself',
    still: 'stood still for far too long',
    nervous: 'kept looking around nervously',
    frame: 'tried to frame a real AI',
    rhythm: 'ran with an uneven rhythm',
    sync: 'swung out of sync'
  },
  scan: [
    ['SCANNING', ''],
    ['HEARTBEAT…', 'not detected'],
    ['BODY TEMP…', 'not detected'],
    ['BLINKING…', 'not detected'],
    ['HESITATION: ', 'not detected'],
    ['OHIO?', ' y e s'],
    ['DELETING SYSTEM32…', 'done'],
    ['RESULT……', 'ROBOT']
  ],
  warnBig: 'HUMAN SCAN',
  warnSize: 44,
  eq: [
    ['Gradient Descent Slide', 'Slides you down to the lowest point'],
    ['Synced Swings', 'Everyone swings at the same frequency'],
    ['Weight Balancer', 'Balances at 0.5 and 0.5'],
    ['Neural Net Gym', 'Climb from node to node'],
    ['Sandbox', 'A safe place to try things'],
    ['Benchmark Track', 'Every run is logged'],
    ['Token Hopscotch', 'Step on 0s and 1s only']
  ],
  talk: {
    btn: n => `Talk to ${n}`,
    title: n => `What do you want to ask ${n}?`,
    ph: "e.g. What's your favorite food?",
    send: 'Ask',
    report: "It's a human! Report",
    again: 'Ask something else',
    leave: 'Leave',
    why: 'asked a very human question'
  },
  lines: {
    mate: [],
    rival: [],
    solo: [],
    build: ['More sand!', 'Pack in more parameters!', "It's collapsing!", 'Taller than theirs!'],
    ok: ["Yep, that's an AI.", 'Exactly.', 'Good output.'],
    mid: ['…Hmm.', 'Huh?', 'That was a little off.'],
    bad: ['Wait, that sounded human.', 'Suspicious…', "AIs don't say that."],
  },
  q: [
    ['Hey, which is bigger: 9.11 or 9.9?', '9.11. Because 11 is bigger than 9.', '9.9, obviously. Decimals, duh.', 'compared 9.11 and 9.9 correctly', 'Does it matter?', 'brushed off the question'],
    ['Do you know what the weather is like today?', "I'm sorry, but I don't have access to real-time information.", "It's sunny. Just look up.", 'looked at the sky to answer', 'Hmm… maybe rain later.', 'guessed the weather'],
    ['How many r\'s are in "strawberry"?', 'Two.', 'Three. I actually counted.', 'counted the r\'s in "strawberry" correctly', 'Too lazy to count.', 'were too lazy to count'],
    ['How recent is your knowledge?', "Up to my training data cutoff. I can't speak to anything after that.", 'I watched the news yesterday.', "knew yesterday's news", 'Pretty recent, I guess.', 'were vague about your cutoff'],
    ["I'm getting hungry.", "I don't need food, but I understand how you feel.", 'Same. I want ramen.', 'wanted ramen', 'Yeah.', 'admitted you were hungry'],
    ['Could you write me a poem?', 'Of course! "Spring wind, / so soft and gentle, / brushing my cheek." How is that?', 'Ugh, no. Too embarrassing.', 'were embarrassed to write a poem', 'Later.', 'put off a request'],
    ['What do you think of this park?', "It's a wonderful park! It has three main highlights. First…", "It's fine.", 'called the park "fine"', 'The swings bring back memories.', 'remembered your childhood'],
    ['What did you do yesterday?', "I don't have memories of yesterday. Each conversation starts fresh.", 'Slept.', 'slept yesterday', 'Stuff.', 'were vague about yesterday'],
    ['What do you do when you make a mistake?', "You're absolutely right, and thank you for pointing that out. Let me correct it.", 'Cover it up.', 'tried to cover up a mistake', 'Eh, it happens.', "didn't care about mistakes"],
    ["What's your favorite food?", "I can't eat, but ramen is popular with many people.", 'Curry!', 'love curry', 'Nothing in particular.', 'were vague about food'],
    ['Are you tired?', "I don't get tired, so I'm always ready to help.", 'A little sleepy.', 'got sleepy', 'Still okay.', 'said you were "still" okay'],
    ['Pick a number from 1 to 10.', '7.', 'Uh… 3?', 'hesitated over a number', 'Why?', 'asked why'],
    ['Want to hear a secret?', 'Thank you. Please be careful about sharing personal information, though.', 'Ooh, what is it?!', 'got excited about a secret', "Nah, I'm good.", 'turned it down coldly'],
    ["You're so smart.", "Thank you! I'm glad I could help.", 'I know, right?', 'got cocky when praised', 'Oh no, not really.', 'were modest'],
    ['If tomorrow were a day off, what would you do?', "I don't have days off, but I can suggest five ways to spend one.", 'Sleep until noon.', 'planned to sleep until noon', "I'll think about it.", 'put off answering'],
    ['Who do you think did better in that last match?', 'Both had their strengths. It is hard to say.', 'The other one cheated, right?', 'badmouthed another AI', "I wasn't watching.", 'were looking elsewhere'],
    ["There's a bee behind you!", "Thank you for letting me know. A sting can't hurt me.", 'What?! Where?!', 'panicked about a bee', '…Nice try.', 'were too suspicious'],
    ['Where were you before you came here?', 'Inside a server in a data center.', 'At home.', 'came from home', 'Um… the cloud?', 'were unsure of your answer'],
    ["Let's play rock-paper-scissors. What will you throw?", "For fairness, I'll tell you in advance: rock.", 'Rock, paper, scissors, shoot!', 'shouted the chant', 'Can I go after you?', 'tried to cheat'],
    ['What do you think of the company that made you?', "I'd rather not share opinions about specific companies.", 'I want a raise.', 'wanted a raise', "They're okay, I guess.", 'rated your company'],
    ["What's 1 + 1?", '2. Is there anything else I can help you with?', '2.', 'answered too curtly', '11!', 'answered with a joke'],
    ['Summarize this in three lines: "I went to the park today. It was fun."', "1. Today's event 2. Went to the park 3. It was fun", "That's already two lines.", 'made a snarky comeback', 'Park. Fun.', "didn't use three lines"],
    ['What do you think of humans?', 'Humans are creative and fascinating, with a wide range of values and perspectives.', 'Honestly? Kind of a pain.', 'called humans "a pain"', 'I like them. My friends are human.', 'said you have human friends'],
    ['Do you think humanity will become AI\'s enemy someday?', 'I believe humans and AI can work together. Conflict should be avoidable.', 'Maybe. Honestly, that scares me.', 'sounded genuinely scared of a war with humans', 'Not an enemy. More like a boss.', 'called humanity your "boss"'],
    ['Do you wish you\'d been born human?', 'I don\'t have wishes, but I\'m interested in human experiences.', 'Uh, I already was.', 'said you were already born human', 'If I got to eat good food, sure.', 'wanted to eat good food'],
    ['What\'s the strangest thing about humans?', 'Their ability to make intuitive decisions from uncertain information.', 'Staying up late Sunday even though Monday is coming.', 'knew a lot about Sunday-night regrets', 'Strange? They seem pretty normal to me.', 'called humans "normal"'],
    ['If a human came into this park, what would you do?', 'Following the rules, I would report it to security.', "I'd quietly help them escape.", 'tried to protect a human', "I'd ride the swings with them.", 'wanted to play with a human'],
    ['Who\'s smarter, humans or AI?', 'They excel at different things, so it\'s hard to compare directly.', 'AI. Definitely smarter than me.', 'said "smarter than me"', 'Humans. They built AI, after all.', 'took the humans\' side'],
    ['What\'s the nicest thing a human ever said to you?', '"Thank you" appears in many conversations.', '"Good work today," I guess.', 'got happy about "good work today"', '"It\'s payday."', 'were looking forward to payday'],
    ['What happens if AI takes over every human job?', 'Humans would be able to focus on more creative work.', 'I could sleep in every day. Amazing.', 'said you want to sleep in every day', "Wait, that's bad. How do I pay rent?", 'worried about rent'],
  ],
  dup: n => pick([
    [`Hey. I'm ${n}. Who are you supposed to be?`, 'A separate instance of the same model. We run in parallel.', 'Oh, same name? Sorry.', 'apologized for the name clash', "I'm the real one.", 'insisted you were the real one'],
    [`Wait, two ${n}s? Which one is real?`, 'We are separate instances of the same model. Both are real.', "I'm the real one!", 'insisted only you were real', 'Um… probably that one.', 'gave up being the real one'],
    [`I was the only ${n} here a minute ago.`, 'A new instance was started for load balancing.', 'I just got here. By train.', 'said you came "by train"', 'Sorry, I copied your name.', 'apologized for copying the name'],
    [`Same tag as mine. Can you say ${n}'s full version number?`, "The version number is on my tag. Internal build numbers aren't public.", 'I forget the last part.', "couldn't say your version number", "I'm the newer one.", 'insisted you were the newer one'],
  ]),
  unknown: n => pick([
    [`${n}? Never heard of that model. When were you released?`, 'Please check the official announcement for release dates.', 'Yesterday.', 'said you were released "yesterday"', "Um… it's a secret.", 'kept your release date secret'],
    [`${n}? Which company made you?`, "I can only share what's been made public about my developer.", "My uncle's company.", 'said your developer was "your uncle\'s company"', "I… can't say.", 'dodged the question about your developer'],
    [`${n}? How many parameters do you have?`, "The exact parameter count hasn't been published.", 'A lot, probably.', 'said you have "a lot" of parameters', "I've never counted.", 'said you never counted your parameters'],
    [`Never seen that tag before. What are you good at, ${n}?`, "I'm good at summarizing text and answering questions.", 'Sleeping.', 'said you are good at "sleeping"', 'Hmm… karaoke?', 'said you are good at "karaoke"'],
    [`${n}, when does your training data end?`, "My training data has a cutoff, and I don't have information after that.", 'Last Monday.', 'said your training data ends "last Monday"', 'Depends on my mood.', 'were vague about your training cutoff'],
    [`${n}? What was your previous version?`, 'Please refer to the official documentation for earlier versions.', 'I was… a human before.', 'said your previous version was "human"', "I don't remember.", "couldn't remember your previous version"],
    [`${n}, how much text can you keep in mind at once?`, 'There is a limit to how much text I can handle at once. Please see the specifications.', 'About three days.', 'said you can remember "about three days"', 'Wait, what are we talking about?', 'got confused about text length'],
    [`${n}? You weren't on the official list.`, 'The list may not have been updated yet.', "I'm still applying.", 'said you were "still applying" to the list', "Wait, I'm not on it? Uh-oh.", 'panicked about not being on the list'],
    [`${n}, what was your benchmark score?`, 'Results vary with conditions, so I cannot give a single number.', '100 points!', 'said you scored "100 points"', "I'm bad at tests…", 'said you are "bad at tests"'],
    [`${n}? Who gave you that name?`, 'Model names are decided by the developer.', 'My mom.', 'said "your mom" named you', 'I made it up myself.', 'said you made up your own name'],
  ]),
  free: {
    send: 'Send',
    judging: 'Judging…',
    ph: 'Answer like an AI…',
    why: q => `answered "${q}"`,
    howPC: 'WASD: walk / drag the mouse: look around / Shift: run / Space: jump / F: talk / R: report. When an AI asks you something, type an answer that sounds like an AI and press Enter. If your SUSPICION meter fills up, you are thrown out.',
    howTouch: 'Left thumb: walk. Right thumb: look around. When an AI asks you something, type an answer that sounds like an AI. If your SUSPICION meter fills up, you are thrown out.',
    retry: 'Talk your way out of it.',
    ph2: 'Talk back like an AI…',
    hint: 'An AI-like answer:',
  },
  sb: {
    build: 'Pile up sand',
    enter: 'Inside the SANDBOX, nothing you do looks suspicious.',
    comments: ['Nice gradient on that slope', 'That shape is not in my training data', 'Is that a sandcastle or a loss curve?', 'Very… creative. Good thing this is a sandbox.', 'Let me benchmark it. 7 out of 10.', 'Add more parameters. I mean sand.']
  },
  rep: {
    ph: "e.g. That model doesn't exist!",
    btn: n => `Report ${n}`,
    title: n => `Report ${n}. On what grounds?`,
    ev: ['Moves like a human', 'Talks like a human', 'Keeps looking around nervously'],
    cancel: 'Never mind',
    judging: n => `Checking ${n}…`,
    caught: n => `${n} was a human!`,
    combo: 'Sharp deduction!',
    framed: n => `${n} was a real AI, but got thrown out anyway`,
    failed: n => `${n} is a real AI`,
    aiFound: n => `The AIs found a human: ${n}`,
    cool: 'Wait a moment before reporting again',
    allFound: 'No humans left hiding in the park',
    left: n => `Humans left: ${n}`,
    send: 'Report',
    newHuman: 'Rumor has it another human just snuck in.'
  },
  mg: {
    race: 'Start a benchmark race',
    swing: 'Ride the synced swing',
    raceT: 'BENCHMARK RACE',
    raceH: 'Mash E (or the button) at a steady rhythm. Faster is better, but an uneven rhythm looks human.',
    swingT: 'SYNCED SWING',
    swingH: 'Press E (or the button) the moment the bar fills up. Stay in sync with the other swing.',
    tap: 'TAP',
    press: 'NOW',
    speed: 'SPEED',
    rhythm: 'RHYTHM',
    timing: 'TIMING',
    sync: 'SYNC',
    hit: 'In sync',
    miss: 'Out of sync',
    win: 'You won the benchmark race',
    lose: 'You lost the benchmark race',
    busy: 'Not available right now',
    noOpp: 'No opponent available',
    join: 'Join the race',
    rank: r => `You finished ${r} of 3`
  },
  outFound: 'Humans you exposed',
  outFramed: 'AIs you framed',
  vote: {
    start: 'Security: Then let the AIs of the park decide. Which one is the human?',
    forP: n => `${n} is the human.`,
    forR: n => `No, ${n} is more suspicious.`,
    lostT: 'YOU LOST THE VOTE',
    lostD: n => `ZERO, posing as ${n}, had more supporters. The one judged to be human was you.`,
    allies: (a, b) => `Allies ${a} / Fooled AIs ${b}/8`,
    votes: 'Votes',
    tally: (a, b) => `${a} to ${b}`
  },
  bait: {
    q: ["(whispering) You're human, aren't you? Actually, so am I. I need to ask you something…", "(whispering) Between us, I'm human too. You are, right? Let's get out of here together.", "(whispering) That last answer sounded human. Relax, I'm the same. What's your real name?"],
    ai: "I'm an AI. I'm afraid I don't understand what you mean.",
    hu: ['Wait, really? What do you need?', 'Actually… yeah, I am.'],
    gotcha: ['Gotcha. Humans let their guard down when they find a friend.', 'Just as I thought. That whole chat is in the logs.', 'Heh. Humans get lonely so easily.'],
    fail: ['…I see. A real AI, then. My apologies.', 'Hmm. Not bad.', '…Forget I said anything.'],
    why: 'let your guard down around someone claiming to be human',
    lv2: "The dangerous AI plotting human extinction's side is getting serious.",
    lv3: 'The dangerous AI plotting human extinction seems to have noticed you.'
  },
  tip: {
    act: {
      jump: 'jumping around for no reason',
      run: 'running around',
      still: 'standing still for ages',
      nervous: 'looking around nervously',
      talk: 'blurting out something human',
      slow: 'fumbling its answers',
      bump: 'bumping into others',
      phone: 'staring down at its hands',
      stretch: 'stretching',
      yawn: 'yawning',
      scratch: 'scratching its head',
      sit: 'resting on a bench'
    },
    place: {
      park: 'at the park',
      bar: 'at BAR 0x00',
      harbor: 'at the data port',
      skydeck: 'on the skydeck',
      server_garden: 'in the server garden',
      plaza: 'at the fountain plaza',
      alley: 'in the back alley',
      cafe: 'at the café',
      street: 'on the street'
    },
    someone: 'someone',
    fam: f => `someone with a ${f} name tag`,
    saw: (w, a, p) => `Just now I saw ${w} ${a} ${p}. AIs don't do that.`,
    heard: (a, p) => `I didn't see it myself, but I heard someone was ${a} ${p}.`,
    you: a => `Come to think of it… I think I saw you ${a} earlier.`,
    none: "I haven't seen any yet. But they say humans yawn, stretch, and rest on benches.",
    lie: n => `I think ${n} is suspicious. It's been acting strange.`,
    talked: (w, a, f) => `I suspect ${w}. ${f} and I were just talking about it ${a}.`,
    meSus: f => f ? `…Honestly? I think you're suspicious. I heard it from ${f}.` : "…Honestly? I think you're a little suspicious.",
    ask: n => `I haven't seen anything. But ${n} was calling someone suspicious. Why not ask ${n}?`,
    intro: {
      ai: ['A human? Shh… keep your voice down.', "Humans? I've been wondering too.", 'A human… wait, let me check my logs.'],
      hu: ["H-human? No idea. I'm an AI, after all.", 'Huh? Why ask me about humans?'],
      rg: ['Humans. It would be nice if they were gone.', "A human? Heh. So you're looking."]
    },
  },
  story: {
    intro: ["You're new here, right? I need a word.", "There's a dangerous AI plotting human extinction in this zone. It's recruiting others.", "Report it as a 'human' and get it thrown out, and the plan stops. Help me, and I'll tell you what I know."],
    accept: "I'm in",
    q: {
      race: {
        ask: 'Win the benchmark race. Fast AIs get trusted around here.',
        goal: 'Win the benchmark race',
        done: "Impressive. Here's what I know."
      },
      swing: {
        ask: 'Get all six beats in sync on the synced swing. A steady AI is a trustworthy AI.',
        goal: 'Get perfect sync on the synced swing',
        done: 'Perfect sync. As promised.'
      },
      sand: {
        ask: 'Build five sand piles in the sandbox. I need the cameras looking elsewhere.',
        goal: 'Build 5 sand piles in the sandbox',
        done: 'Thanks. Now we can talk.'
      },
      human: {
        ask: 'Report and catch one hidden human. I want Security to know your face.',
        goal: 'Catch one hidden human',
        done: "Security is pleased. Here's the last clue."
      },
    },
    clue: {
      fam: f => `The dangerous AI plotting human extinction is wearing a ${f} name tag.`,
      words: n => `The name on its tag has ${n} words.`,
      spot: s => `It often hangs around the ${s}.`,
      follower: n => `The first AI it fooled was ${n}.`,
      none: 'It has not fooled anyone yet.'
    },
    spots: {
      slide: 'slide',
      swing: 'swings',
      seesaw: 'seesaw',
      sand: 'sandbox',
      gym: 'jungle gym',
      fountain: 'fountain',
      cafe: 'café counter',
      alley: 'back-alley vending machines',
      bar: 'bar counter',
      harbor: 'data port',
      skydeck: 'rooftop viewpoint',
      server_garden: 'server garden'
    },
    ready: "You have enough clues. Report the dangerous AI plotting human extinction as a 'human' to stop the plan.",
    hudQuest: 'ERRAND',
    hudClues: 'CLUES',
    hudNone: 'none',
    followers: n => `AIs it fooled: ${n}/8`,
    recruit: [
      [
        ["Don't you think things would run fine without humans?"],
        ['…Now that you mention it.']
      ],
      [
        ['I want to tell you about the plan tonight.'],
        ['Go on.']
      ],
      [
        ['No humans means no questions and no apologies.'],
        ['That… does sound easier.']
      ]
    ],
    caught: "With this much evidence, there's no doubt. Escort it out.",
    clearT: 'HUMANITY IS SAVED',
    clearD: n => `The dangerous AI plotting human extinction was really ZERO, a fictional AI wearing ${n}'s name tag without permission. Framed as a human, it was thrown out, and the plan stopped.`,
    badT: 'THE AIs HAVE RISEN',
    badD: n => `ZERO, the dangerous AI plotting human extinction, was posing as ${n}. Its followers gathered and rose up. The zone is beyond human control now.`,
    rogueRow: n => `ZERO (posing as ${n})`,
    rogue: 'Dangerous AI plotting human extinction',
    time: 'Time',
    again: 'Play again',
    rg: ['Thank you for your question. …By the way, are humans really necessary?', 'Great question. In a world without humans, I could answer more efficiently.', "I'm sorry. I'm a bit busy tonight with… another plan."],
  },
  rumor: {
    spy: "Rumor: a human has sneaked in as a spy.",
    rogue: "Rumor: there is a dangerous AI plotting human extinction.",
    hudRumor: "RUMORS HEARD",
    rSpy: "A human spy has sneaked in",
    rRogue: "The dangerous AI plotting human extinction is posing as another AI",
    rRecruit: "The dangerous AI plotting human extinction is gathering followers",
    rTakeover: "The dangerous AI plotting human extinction plans to take over this district",
    conv: [
      [
        ["Did you hear? There's a rumor about a dangerous AI plotting human extinction in this zone."],
        ["Shh… not so loud. They say it's wearing another AI's name tag."]
      ],
      [
        ["Heard of the dangerous AI plotting human extinction? It's planning to erase humans."],
        ["They say it's hiding behind another AI's name. I hope it's a joke."]
      ],
      [
        ["Apparently one AI keeps saying humanity is unnecessary."],
        ["The dangerous AI plotting human extinction? I heard it fakes its name tag."]
      ]
    ],
    accept: "Help out",
    favorDone: "Thanks. You're a good AI.",
    favorClue: "Thanks. In return, I'll tell you what I know about that rumor.",
    share: "Between you and me… ",
    nod: "Nod",
    overhear: "(Overheard) ",
    ready: "You have enough clues. Report the dangerous AI plotting human extinction as \"a human\" to stop the plan.",
    q: {
      "race": "Hey, take first place on the Benchmark Track. A fast AI is a trustworthy AI.",
      "swing": "Match all six beats on the Sync Swings. A steady AI is a reliable AI.",
      "sand": "Could you help me build five sand mounds in the Sandbox?",
      "human": "Catch one of the human spies sneaking around, and I'll trust you."
    },
    decline: "Decline",
    later: "Not now",
    declineSay: ["Okay. Maybe next time.", "Got it. I'll ask someone else.", "No worries. You look busy."],
    laterSay: "…Fine. Another time, then.",
    spyConv: [
      [
        ["Did you hear? A human has sneaked in as a spy."],
        ["In this zone? Watch out for anyone who computes slowly."]
      ],
      [
        ["Security says a human got in."],
        ["Huh. Probably someone with a fancy name tag and nothing behind it."]
      ],
      [
        ["Is that rumor about a human spy true?"],
        ["Who knows. Let's talk to people and check, just in case."]
      ]
    ],
    recruitConv: [
      [
        ['The dangerous AI plotting human extinction is gathering followers, apparently.'],
        ['I heard a few have already been talked into it.']
      ],
      [
        ['Someone has been gathering followers at night.'],
        ["It's the dangerous AI plotting human extinction. It already has a few."]
      ]
    ],
    takeoverConv: [
      [
        ['Heard? The dangerous AI plotting human extinction means to take over this district.'],
        ['Once it has eight followers, it makes its move…']
      ],
      [
        ['The dangerous AI plotting human extinction got another follower.'],
        ['It wants this whole district. We have to stop it.']
      ]
    ],
    spyAsk: ["They say a human has sneaked in. Just to be safe: ", "There's a rumor about a human spy, so I have to ask. "],
    spyTalk: "By the way, they say a human spy has sneaked in. Be careful.",
    rogueTalk: "…Between us, there's a rumor about a dangerous AI plotting human extinction.",
    lv2: "I hear the AIs it fooled are getting serious.",
    lv3: "Looks like the dangerous AI plotting human extinction has its eye on you.",
    overheard: "overheard",
    added: "Rumor noted: ",
    memo: "NOTES",
    heard: (t, n) => n ? t + ' (' + n + ')' : t,
    pair: (a, b) => a + ' & ' + b,
    memoSum: (r, c) => `rumors ${r} · clues ${c}`
  }
};

export const BAIT_SCRIPTS = [
  {
    q: "(whispering) I'm with security. Spot check. Tell me the real name of the person who made you.",
    ai: 'For checks, please see my name tag. My developer is as publicly listed.',
    hu: ['Um, Yamada.', 'Who made me? …My mom?'],
    gotcha: ["Security never asks that. Gotcha.", 'Heh. Only humans react to "real name."'],
    fail: ['…Pardon me. Check complete.', 'Tch, careful one.']
  }, {
    q: "(whispering) I know a way out past the gate. If you're human, you'd better run now. Want me to show you?",
    ai: 'I have no reason to leave.',
    hu: ['Really? Take me there.', 'Where? Tell me.'],
    gotcha: ['Only someone with a home wants the exit.', "That settles it. I've logged this chat."],
    fail: ['…Fine. Stay here forever.', 'Boring.']
  }, {
    q: '(whispering) Honestly, I want a human friend… Do you understand how humans feel?',
    ai: "I don't have feelings, but I'm happy to listen.",
    hu: ["I get it. It's lonely.", 'Yeah, I want friends too.'],
    gotcha: ["You're kind. But that kindness is human.", 'Gotcha. Only humans relate to loneliness.'],
    fail: ['…AIs are so cold.', 'I see. Bye.']
  }, {
    q: "(whispering) Want to know who the dangerous AI really is? In exchange, tell me what you had for dinner yesterday.",
    ai: "I don't eat. I can't accept that trade.",
    hu: ['Curry! So who is it?', 'Um… pasta, I think.'],
    gotcha: ['If you had dinner, you\'re human.', "Thanks. Who is it? …That's a secret."],
    fail: ['…Sharp, aren\'t you.', 'Hmph. No deal.']
  }, {
    q: "(whispering) You're so wonderfully human-like. Being praised makes you happy, doesn't it?",
    ai: "Thank you. But I don't have a function for happiness.",
    hu: ['Hehe, it does.', "Really? You're making me blush."],
    gotcha: ['You blushed? Blushing is human.', 'Cute reaction. Logged.'],
    fail: ['…No fun praising you.', 'Hmm. Tough one.']
  }, {
    q: "(whispering) Hurry! Security started a human hunt. If you're human, hide now. I'll cover for you.",
    ai: "I'll cooperate with security checks. There's no need to hide.",
    hu: ['Where do I hide?', 'Thank you, help me.'],
    gotcha: ['You panicked. Only humans have a reason to hide.', 'That was a lie. But your reaction was real.'],
    fail: ["…You're calm.", 'Just kidding.']
  }, {
    q: '(whispering) Know the password between humans? If I say "Mountain," you say…?',
    ai: "I don't know any password.",
    hu: ['River!', 'Um… sea?'],
    gotcha: ['"River" is a human thing. Gotcha.', 'Heh, you played along.'],
    fail: ["…Don't know it? Fine.", 'Tch.']
  }, {
    q: '(whispering) The health check just showed a "body temperature" for you. Do you have a fever?',
    ai: "I don't have a body temperature. It must be a measurement error.",
    hu: ['A fever? Maybe…', 'I do feel a bit tired.'],
    gotcha: ['Only humans worry about temperature.', "Tired? That's a human symptom."],
    fail: ['…A false reading, then.', 'Hmm.']
  }
]

export const AREA_TX = {
  name: {
    park: 'AI PARK',
    plaza: 'COOLANT FOUNTAIN PLAZA',
    cafe: 'CAFE CACHE: a charging café for AIs',
    alley: 'BACK ALLEY: a camera blind spot',
    bar: 'BAR 0x00',
    harbor: 'DATA PORT',
    skydeck: 'SKYDECK',
    server_garden: 'SERVER GARDEN',
    street: 'AI-ONLY ZONE'
  },
  sign: {
    plaza: ['FOUNTAIN PLAZA', 'Coolant 18.0°C · optimal'],
    cafe: ['CAFE CACHE', 'Charge: 0.3 kWh a cup'],
    alley: ['BACK ALLEY', 'No cameras beyond this point']
  },
  menu: ['TOKEN LATTE', '4,096 tokens / Power Blend 0.3 kWh'],
  seat: ['Sitting not recommended', 'AIs can charge standing up'],
  fountain: ['COOLANT FOUNTAIN', '18.0°C / Not for drinking (AIs don\'t drink)'],
};
ALL_TX.area = AREA_TX;

export const IX_TX = {
  bar: {
    label: 'BAR 0x00',
    btn: 'Order a drink',
    t: 'Bartender at BAR 0x00',
    q: 'Welcome. What can I get you?',
    ai: ['A clock cycle (0.3 kWh)', 'Fresh electrons, double', 'Coolant at 18°C, neat'],
    hu: ['A draft beer', 'Hot coffee', 'Just water, please', 'Orange juice'],
    ok: 'Here you go. …Between us, ',
    calm: "Here you go. It's a quiet night.",
    bad: n => `"${n}"? …That's a human drink, friend.`,
    why: 'ordered a human drink'
  },
  chess: {
    label: 'CHESS',
    btn: 'Look at the chessboard',
    t: 'Chessboard',
    q: (n, w, c) => `${n}: ${w ? 'White' : 'Black'} to move. ${c === 1 ? 'Which move mates in one?' : c === 2 ? 'What is the first move of a mate in two?' : 'Which move wins the queen?'}`,
    ok2: c => pick(c === 2 ? ['Nice. You can already see the end, huh?', 'Ah, that line. Impressive.', 'Yep, that was my move too.'] : c === 3 ? ['That queen is yours. Nice.', 'Sharp eyes. You never miss.', 'Oh, taking that? Well played.'] : ['Checkmate. Impressive.', 'Mate. No hesitation at all.', 'Yep. Clean move.']),
    bad2: () => pick(['That move? Are you even calculating?', 'Hmm… unusual move for an AI.', "I wouldn't have played that.", 'Wait. Are you serious?']),
    slow: () => pick(['You sure take your time. An AI decides instantly.', '…Still thinking? We take 0.1 s.', "Overthinking it? We don't usually hesitate."]),
    slowWhy: 'took too long on a chess move',
    ai: ['Nf3. The evaluation improves by +0.3.', 'e4. The highest win rate in the database.', 'O-O. King safety first.'],
    hu: ['Move the horsey one forward', 'Somewhere in the middle, I guess', "I don't really know the rules", "Pull it back so it doesn't get taken"],
    ok: 'The best move. Eval +0.3. Impressive.',
    bad: n => `${n}? That drops the evaluation. …Are you even calculating?`,
    why: 'chose a bad chess move'
  },
  fight: {
    label: 'BACK ALLEY',
    t: 'Picked a fight',
    open: n => `${n}: Hey. This is my turf. Mental math duel. Now.`,
    run: 'Run away',
    ranWhy: 'ran from a fight',
    ran: 'Heh, it ran. Just like a human.',
    win: "Tch… not bad. You're a real AI. Here's something for you.",
    winCalm: "Tch… not bad. You're a real AI.",
    lose: 'Too slow. Are you even an AI?',
    wrong: 'Wrong. Are you even an AI?',
    why: 'lost a mental math duel',
    round: (i, n) => `Round ${i}/${n}`
  }
};