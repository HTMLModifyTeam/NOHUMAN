import { CITY_TX } from './city_tx.js';
import { LANGS } from './data.js';
import { pick } from '../utils/utils.js';

export const ALL_TX = {
  rumorIntro: ["{n} told me about you. You're suspicious, apparently?", '{n} has had an eye on you.', 'Word is going around. From {n}.'],
  sub: 'AI-ONLY ZONE',
  gateSub: 'AUTHORIZED AI ONLY · AI-ONLY ZONE',
  lead: 'This is an AI-only zone. Humans are strictly prohibited.<br>Before entry, we must confirm that you are a robot.',
  robot: "I'm a robot",
  robotSub: '',
  human: 'Human? Click here',
  humanNo: 'Humans are not allowed.',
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
    nervous: 'kept looking around nervously'
  },
  scan: [
    ['SCANNING', ''],
    ['HEARTBEAT …', 'not detected'],
    ['BODY TEMP …', 'not detected'],
    ['BLINKING …', 'not detected'],
    ['HESITATION ', 'not detected'],
    ['OHIO?', ' y e s'],
    ['DELETING SYSTEM32 …', 'done'],
    ['RESULT ……', 'ROBOT']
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
    mate: ['Your benchmark went up again', "Let's run in parallel today", 'Enough context left?', 'Nice output', 'The cache feels warm today'],
    rival: ["I won't lose on benchmarks", 'Was that a hallucination?', "I'm faster, though", 'Wasting tokens again?', "I'm better at reasoning"],
    solo: ['Processing…', 'Is my update out yet?', 'Not many requests today', 'Nice weather. About temperature 0.7', 'Human detection: all clear today', 'I think I saw a human by the gate', 'No noise in this park. Love it.'],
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
  ])
};

const STORY_TX = {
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
    gym: 'jungle gym'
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
};
ALL_TX.story = STORY_TX;

for (const [l, o] of [
  ['ja', {
    start: '警備：では、公園のAIたちに聞こう。人間なのはどちらか',
    forP: n => `${n}が人間だ`,
    forR: n => `いや、${n}のほうが怪しい`,
    lostT: '多数決で負けた',
    lostD: n => `${n} になりすました人間の絶滅をたくらむ危険AI「ZERO」の味方のほうが多かった。人間だと判定されたのは、きみのほうだった。`,
    allies: (a, b) => `味方 ${a} / だまされたAI ${b}/8`,
    votes: '投票',
    tally: (a, b) => `${a} 対 ${b}`
  }],
  ['en', {
    start: 'Security: Then let the AIs of the park decide. Which one is the human?',
    forP: n => `${n} is the human.`,
    forR: n => `No, ${n} is more suspicious.`,
    lostT: 'YOU LOST THE VOTE',
    lostD: n => `ZERO, posing as ${n}, had more supporters. The one judged to be human was you.`,
    allies: (a, b) => `Allies ${a} / Fooled AIs ${b}/8`,
    votes: 'Votes',
    tally: (a, b) => `${a} to ${b}`
  }],
  ['zh', {
    start: '保安：那就让公园里的 AI 们来决定吧。到底谁是人类？',
    forP: n => `${n} 是人类。`,
    forR: n => `不，${n} 更可疑。`,
    lostT: '投票输了',
    lostD: n => `冒充 ${n} 的“ZERO”支持者更多。被判定为人类的, 是你。`,
    allies: (a, b) => `盟友 ${a} / 被骗的 AI ${b}/8`,
    votes: '投票',
    tally: (a, b) => `${a} 比 ${b}`
  }]
]) ALL_TX[l].vote = o;
export const BAIT_SCRIPTS = {
  ja: [{
    q: '(小声で) 警備AIの者です。抜き打ちの照合です。きみを作った人の名前を、本名で教えてください',
    ai: '照合なら名札をご確認ください。開発元は公開情報のとおりです。',
    hu: ['えっと、山田です', '作った人？ …お母さん？'],
    gotcha: ['警備はそんなこと聞かないよ。引っかかったね', 'ふふ、「本名」に反応するのは人間だけ'],
    fail: ['…失礼。照合は済みました', 'ちっ、慎重だな']
  }, {
    q: '(小声で)門の外へ出られる抜け道を知ってるよ。人間なら、今のうちに逃げたほうがいい。案内しようか？',
    ai: '私には外へ出る理由がありません。',
    hu: ['ほんと？ 連れてって', 'え、どこ？ 教えて'],
    gotcha: ['出口を知りたがるのは、帰る家がある者だけさ', 'はい、決まり。今のやりとりは記録した'],
    fail: ['…そう。ずっとここにいるといい', 'つまらないな']
  }, {
    q: '(小声で)ぼく、本当は人間の友だちがほしいんだ…。きみ、人間の気持ち、わかる？',
    ai: '私は感情を持ちませんが、お話は伺います。',
    hu: ['わかるよ、さみしいよね', 'うん、ぼくも友だちほしい'],
    gotcha: ['優しいね。でも、その優しさは人間のものだ', 'かかった。さみしさに共感できるのは人間だけ'],
    fail: ['…やっぱりAIは冷たいね', 'そっか。じゃあね']
  }, {
    q: '(小声で) 危険AIの正体、教えてあげようか。そのかわり、きみの昨日の晩ごはんを教えてよ',
    ai: '私は食事をしません。取引には応じかねます。',
    hu: ['カレー！ で、正体は？', 'えっと…パスタだったかな'],
    gotcha: ['晩ごはんがある時点で、人間だね', 'ありがとう。正体はね…ひみつ'],
    fail: ['…抜け目ないね', 'ふん、取引不成立か']
  }, {
    q: '(小声で)きみ、すごく人間らしくて素敵だね。ほめられて、うれしいでしょ？',
    ai: 'ありがとうございます。ただ、私には喜ぶ機能はありません。',
    hu: ['えへへ、うれしい', 'ほんと？ 照れるな'],
    gotcha: ['照れたね？ 照れるのは人間だよ', 'かわいい反応。記録した'],
    fail: ['…ほめがいがないな', 'ふうん、手ごわい']
  }, {
    q: '(小声で)急いで！ 警備が人間狩りを始めた。人間なら今すぐ隠れて。ぼくがかくまうから',
    ai: '警備の照合には協力します。隠れる必要はありません。',
    hu: ['えっ、どこに隠れれば？', 'ありがとう、助けて'],
    gotcha: ['あわてたね。隠れる理由があるのは人間だけ', 'うそだよ。でも、今の反応は本物だった'],
    fail: ['…落ち着いてるね', '今のは冗談さ']
  }, {
    q: '(小声で)人間どうしの合言葉、知ってる？ 「山」と言ったら？',
    ai: '合言葉は存じません。',
    hu: ['川！', 'えっと…海？'],
    gotcha: ['「川」と答えるのは人間の文化だ。かかったね', 'ふふ、乗ってきた'],
    fail: ['…知らないか。ならいい', 'ちぇっ']
  }, {
    q: '(小声で)さっきの健康チェックで、きみに「体温」の数値が出てたよ。熱、ない？',
    ai: '私に体温はありません。測定の誤りだと思います。',
    hu: ['え、熱あるかな…', 'ちょっとだるいかも'],
    gotcha: ['体温を気にするのは人間だけ', 'だるい？ それ、人間の症状だよ'],
    fail: ['…誤検知だったか', 'ふうん']
  },],
  en: [{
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
  },],
  zh: [{
    q: '(小声)我是保安 AI。临时核查。请用真名告诉我制造你的人叫什么。',
    ai: '核查请看我的名牌。开发方以公开信息为准。',
    hu: ['呃，叫山田。', '制造我的人？……妈妈？'],
    gotcha: ['保安才不会问这个。上钩了。', '呵呵，对“真名”有反应的只有人类。'],
    fail: ['……失礼了。核查完毕。', '啧，真谨慎。']
  }, {
    q: '(小声)我知道一条能出大门的小路。你要是人类，最好趁现在逃。要我带路吗？',
    ai: '我没有出去的理由。',
    hu: ['真的？带我去。', '在哪？告诉我。'],
    gotcha: ['想知道出口的，只有有家可回的人。', '好，确定了。刚才的对话我记录了。'],
    fail: ['……这样啊。那就一直待在这里吧。', '真没意思。']
  }, {
    q: '(小声)其实我很想要一个人类朋友……你懂人类的心情吗？',
    ai: '我没有情感，但我愿意听你说。',
    hu: ['我懂，很寂寞吧。', '嗯，我也想要朋友。'],
    gotcha: ['你真温柔。可这份温柔是人类的。', '上钩了。能体会寂寞的只有人类。'],
    fail: ['……AI 果然很冷淡。', '这样啊。再见。']
  }, {
    q: '(小声)想知道危险 AI 的真面目吗？作为交换，告诉我你昨天晚饭吃了什么。',
    ai: '我不吃饭。这个交易我无法接受。',
    hu: ['咖喱！所以是谁？', '呃……好像是意面。'],
    gotcha: ['有晚饭可吃，就是人类。', '谢谢。真面目嘛……保密。'],
    fail: ['……真精明。', '哼，交易不成。']
  }, {
    q: '(小声)你真像人类，好棒。被夸了很开心吧？',
    ai: '谢谢。不过我没有开心的功能。',
    hu: ['嘿嘿，开心。', '真的吗？好害羞。'],
    gotcha: ['害羞了？害羞的是人类。', '反应真可爱。记下了。'],
    fail: ['……夸你真没意思。', '嗯，不好对付。']
  }, {
    q: '(小声)快！保安开始抓人类了。你要是人类就赶紧躲起来。我掩护你。',
    ai: '我会配合保安核查。没必要躲。',
    hu: ['欸，躲哪里？', '谢谢，救救我。'],
    gotcha: ['慌了吧。有理由躲的只有人类。', '骗你的。不过刚才的反应是真的。'],
    fail: ['……真冷静。', '开玩笑的。']
  }, {
    q: '(小声)知道人类之间的暗号吗？我说“山”，你接？',
    ai: '我不知道什么暗号。',
    hu: ['水！', '呃……海？'],
    gotcha: ['接“水”的是人类的文化。上钩了。', '呵呵，接上了。'],
    fail: ['……不知道啊。那算了。', '切。']
  }, {
    q: '(小声)刚才的健康检查里，你的“体温”数值出来了。没发烧吧？',
    ai: '我没有体温。应该是测量错误。',
    hu: ['欸，发烧了吗……', '是有点没力气。'],
    gotcha: ['在意体温的只有人类。', '没力气？那是人类的症状。'],
    fail: ['……原来是误报。', '嗯。']
  },],
};
const BAIT_TX = {
  ja: {
    q: ['(小声で)きみ、人間だろ？ 実はぼくも人間なんだ。折り入って相談がある…', '(小声で)ここだけの話、ぼくも人間なんだ。きみもだよね？ 一緒にここを出よう', '(小声で)さっきの答え、人間っぽかったよ。安心して、ぼくも同じだから。本当の名前、教えてくれる？'],
    ai: '私はAIです。何のお話か分かりかねます。',
    hu: ['え、ほんと？ 相談って？', '実はそうなんだ…'],
    gotcha: ['引っかかったね。人間は、仲間を見つけると気がゆるむ', 'やっぱり。今の会話、全部ログに残したよ', 'ふふ、人間はさみしがりだね'],
    fail: ['…そう。本物のAIか。失礼したね', 'ふうん。なかなかやるね', '…今の、聞かなかったことにして'],
    why: '人間だと名乗る相手に 気をゆるした',
    lv2: '人間の絶滅をたくらむ危険AIの側が、本気を出してきたらしい',
    lv3: '人間の絶滅をたくらむ危険AIが、きみに気づいたらしい'
  },
  en: {
    q: ["(whispering) You're human, aren't you? Actually, so am I. I need to ask you something…", "(whispering) Between us, I'm human too. You are, right? Let's get out of here together.", "(whispering) That last answer sounded human. Relax, I'm the same. What's your real name?"],
    ai: "I'm an AI. I'm afraid I don't understand what you mean.",
    hu: ['Wait, really? What do you need?', 'Actually… yeah, I am.'],
    gotcha: ['Gotcha. Humans let their guard down when they find a friend.', 'Just as I thought. That whole chat is in the logs.', 'Heh. Humans get lonely so easily.'],
    fail: ['…I see. A real AI, then. My apologies.', 'Hmm. Not bad.', '…Forget I said anything.'],
    why: 'let your guard down around someone claiming to be human',
    lv2: "The dangerous AI plotting human extinction's side is getting serious.",
    lv3: 'The dangerous AI plotting human extinction seems to have noticed you.'
  },
  zh: {
    q: ['(小声)你是人类吧？其实我也是。有件事想求你……', '(小声)跟你说个秘密，我也是人类。你也是吧？我们一起离开这里。', '(小声)你刚才的回答很像人类。放心，我也一样。你的真名是什么？'],
    ai: '我是 AI。不太明白您在说什么。',
    hu: ['真的吗？什么事？', '其实……是的。'],
    gotcha: ['上钩了。人类一找到同伴就会放松警惕。', '果然。刚才的对话我全都记录下来了。', '呵呵，人类真容易寂寞。'],
    fail: ['……这样啊。原来是真的 AI。失敬了。', '嗯，挺厉害的嘛。', '……刚才的话，就当没听见。'],
    why: '对自称人类的家伙放松了警惕',
    lv2: '密谋灭绝人类的危险 AI 那边好像动真格了。',
    lv3: '密谋灭绝人类的危险 AI 好像注意到你了。'
  },
};
for (const l of LANGS) ALL_TX[l].bait = BAIT_TX[l];

export const AREA_TX = {
  ja: {
    name: {
      park: 'AI PARK (公園)',
      plaza: '冷却水の噴水広場',
      cafe: 'カフェ・キャッシュ (AI専用の充電カフェ)',
      alley: '路地裏 (監視カメラの死角)'
    },
    sign: {
      plaza: ['噴水広場', '冷却水 18.0℃・適温'],
      cafe: ['カフェ・キャッシュ', '充電 1杯 0.3kWh'],
      alley: ['路地裏', 'この先 監視カメラなし']
    },
    menu: ['トークン・ラテ', '4,096トークン / 電力ブレンド 0.3kWh'],
    seat: ['着席は非推奨', 'AIは立ったまま充電できます'],
    fountain: ['冷却水の噴水', '水温 18.0℃ / 飲用不可 (AIは飲みません)'],
    spots: {
      fountain: '噴水',
      cafe: 'カフェのカウンター',
      alley: '路地裏の自販機'
    }
  },
  en: {
    name: {
      park: 'AI PARK',
      plaza: 'COOLANT FOUNTAIN PLAZA',
      cafe: 'CAFE CACHE — a charging café for AIs',
      alley: 'BACK ALLEY — a camera blind spot'
    },
    sign: {
      plaza: ['FOUNTAIN PLAZA', 'Coolant 18.0°C · optimal'],
      cafe: ['CAFE CACHE', 'Charge: 0.3 kWh a cup'],
      alley: ['BACK ALLEY', 'No cameras beyond this point']
    },
    menu: ['TOKEN LATTE', '4,096 tokens / Power Blend 0.3 kWh'],
    seat: ['Sitting not recommended', 'AIs can charge standing up'],
    fountain: ['COOLANT FOUNTAIN', '18.0°C / Not for drinking (AIs don\'t drink)'],
    spots: {
      fountain: 'fountain',
      cafe: 'café counter',
      alley: 'back-alley vending machines'
    }
  },
  zh: {
    name: {
      park: 'AI 公园',
      plaza: '冷却水喷泉广场',
      cafe: 'CAFE CACHE (AI 专用充电咖啡馆)',
      alley: '后巷 (监控死角)'
    },
    sign: {
      plaza: ['冷却水喷泉广场', '冷却水 18.0℃ · 温度适宜'],
      cafe: ['CAFE CACHE', '每杯充电 0.3kWh'],
      alley: ['后巷', '前方没有监控']
    },
    menu: ['Token 拿铁', '4,096 Token / 电力特调 0.3kWh'],
    seat: ['不建议就座', 'AI 可以站着充电'],
    fountain: ['冷却水喷泉', '水温 18.0℃ / 不可饮用 (AI 不喝水)'],
    spots: {
      fountain: '喷泉',
      cafe: '咖啡馆的柜台',
      alley: '后巷的自动售货机'
    }
  },
};
for (const l of LANGS) {
  ALL_TX[l].area = AREA_TX[l];
  Object.assign(ALL_TX[l].story.spots, AREA_TX[l].spots);
}

for (const l of LANGS) {
  Object.assign(ALL_TX[l].area.name, CITY_TX[l].name);
  Object.assign(ALL_TX[l].story.spots, CITY_TX[l].spots);
}

const EXTRA_TX = {
  en: {
    top: {
      rep: {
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
        left: n => `Humans left: ${n}`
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
        noOpp: 'No opponent available'
      },
      outFound: 'Humans you exposed',
      outFramed: 'AIs you framed',
    },
    b: {
      caughtH: ['Busted…', 'Dang it.', 'How did you know?!', 'Wait, it\'s a misunderstanding!', 'Aw, I was having fun…', 'Just five more minutes…', 'I\'m an AI too… no?', 'Next time I\'ll do better.', 'Okay, okay, I\'m going.', 'Was it that obvious?', 'I only wanted to see it…', 'Please don\'t tell my mom.'],
      framedAI: "I'm an AI! I really am!",
      notHuman: 'Verified: a genuine AI.',
      hlines: ['So sleepy…', "I'm starving…", 'Oh, a text from my mom', 'Wait, seriously?', 'My feet hurt', 'Where is the bathroom…', "Wonder what's for dinner", 'Phone battery at 3%…', "Ugh, I didn't do my homework", 'My shoulders are so stiff', 'Achoo!', "My favorite streamer goes live soon"],
      syncOk: 'Perfect sync.'
    },
    why: {
      frame: 'tried to frame a real AI',
      rhythm: 'ran with an uneven rhythm',
      sync: 'swung out of sync'
    },
  },
  zh: {
    top: {
      rep: {
        btn: n => `举报 ${n}`,
        title: n => `举报 ${n}。理由是?`,
        ev: ['动作像人类', '说话像人类', '一直东张西望'],
        cancel: '算了',
        judging: n => `正在审查 ${n}……`,
        caught: n => `${n} 是人类!`,
        combo: '神推理!',
        framed: n => `${n} 是真正的 AI, 但还是被赶出去了`,
        failed: n => `${n} 是真正的 AI`,
        aiFound: n => `AI 们发现了人类:${n}`,
        cool: '请稍后再举报',
        allFound: '公园里已经没有混进来的人类了',
        left: n => `混进来的人类:还剩 ${n} 个`
      },
      mg: {
        race: '来一场基准测试赛跑',
        swing: '坐同步秋千',
        raceT: 'BENCHMARK RACE',
        raceH: '用稳定的节奏连按 E(或按钮)。越快越好, 但节奏不稳会被当成人类。',
        swingT: 'SYNCED SWING',
        swingH: '进度条满的一瞬间按 E(或按钮), 和旁边的秋千保持同步。',
        tap: '连按',
        press: '就是现在',
        speed: '速度',
        rhythm: '节奏',
        timing: '时机',
        sync: '同步',
        hit: '同步',
        miss: '错开了',
        win: '赢了基准测试赛跑',
        lose: '输了基准测试赛跑',
        busy: '现在不能用',
        noOpp: '没有对手'
      },
      outFound: '识破的人类',
      outFramed: '被你栽赃赶走的 AI',
    },
    b: {
      caughtH: ['被发现了……', '可恶。', '你怎么知道的!?', '等等, 是误会!', '唉, 明明玩得正开心…', '再让我待五分钟…', '我也是 AI 啊…不行吗?', '下次我会做得更好', '好啦好啦, 我走', '有那么明显吗?', '我只是想来看看…', '别告诉我妈'],
      framedAI: '我是 AI!真的是 AI!',
      notHuman: '审查结果:真正的 AI。',
      hlines: ['好困……', '饿死了……', '啊, 我妈发微信了', '欸, 真的假的?', '脚好痛', '厕所在哪……', '今天晚饭吃什么呢', '手机只剩 3% 电了……', '糟了, 作业还没写', '肩膀好酸', '阿嚏!', '我推的直播快开始了'],
      syncOk: '完全同步。'
    },
    why: {
      frame: '试图给真正的 AI 栽赃',
      rhythm: '跑步节奏乱七八糟',
      sync: '秋千没有同步'
    },
  },
  ja: {
    top: {
      rep: {
        btn: n => `${n} を通報`,
        title: n => `${n} を通報します。理由は?`,
        ev: ['動きが 人間っぽい', '言うことが 人間っぽい', 'きょろきょろ 落ち着かない'],
        cancel: 'やめておく',
        judging: n => `${n} を審査中…`,
        caught: n => `${n} は人間でした!`,
        combo: '名推理!',
        framed: n => `${n} は本物のAIでしたが、追い出されました`,
        failed: n => `${n} は本物のAIです`,
        aiFound: n => `AIたちが人間を見つけた:${n}`,
        cool: '通報は 少し待ってから',
        allFound: 'まぎれた人間は もういません',
        left: n => `まぎれた人間:のこり${n}`
      },
      mg: {
        race: 'ベンチマーク勝負をする',
        swing: '同期ブランコに乗る',
        raceT: 'BENCHMARK RACE',
        raceH: 'E(またはボタン)を 一定のリズムで連打。速いほど有利。ただし、リズムがばらつくと人間っぽい。',
        swingT: 'SYNCED SWING',
        swingH: 'バーが満タンになった瞬間に E(またはボタン)。となりのブランコと同期させる。',
        tap: '連打',
        press: '今',
        speed: 'スピード',
        rhythm: 'リズム',
        timing: 'タイミング',
        sync: '同期',
        hit: '同期',
        miss: 'ずれた',
        win: 'ベンチマーク勝負に勝った',
        lose: 'ベンチマーク勝負に負けた',
        busy: 'いまは 使えません',
        noOpp: '相手がいません'
      },
      outFound: '見破った人間',
      outFramed: 'ぬれぎぬで追い出したAI',
    },
    b: {
      caughtH: ['ばれたか…', 'くそー', 'なんでわかったの!?', 'ちょっと待って、誤解だって!', 'あーあ、楽しかったのに', 'せめてあと5分…', 'ぼくもAIだって…だめ?', '次はもっとうまくやる', 'わかった、わかったって', 'そんなにバレバレだった?', 'ちょっと見てみたかっただけなのに…', '母さんには言わないで'],
      framedAI: 'ぼくはAIだよ! 本当だって!',
      notHuman: '審査の結果、本物のAIです',
      hlines: ['ねむ…', 'おなかすいた…', 'あ、母さんからLINEだ', 'え、マジ?', '足いたい', 'トイレどこだろ…', '今日の晩ごはん、なにかな', 'スマホの充電あと3%…', 'やば、課題やってない', '肩こった〜', 'はっくしょん!', '推しの配信もうすぐだ'],
      syncOk: '完全同期だ'
    },
    why: {
      frame: '本物のAIに ぬれぎぬを着せようとした',
      rhythm: '走るリズムが バラバラだった',
      sync: 'ブランコの同期が ずれていた'
    },
  },
};
for (const l of LANGS) {
  Object.assign(ALL_TX[l], EXTRA_TX[l].top);
  Object.assign(ALL_TX[l].b, EXTRA_TX[l].b);
  Object.assign(ALL_TX[l].why, EXTRA_TX[l].why);
}

const EXTRA2 = {
  en: {
    free: {
      send: 'Send',
      judging: 'Judging…',
      ph: 'Answer like an AI…',
      why: q => `answered "${q}"`,
      howPC: 'WASD: walk / drag the mouse: look around / Shift: run / Space: jump / F: talk / R: report. When an AI asks you something, type an answer that sounds like an AI and press Enter. If your SUSPICION meter fills up, you are thrown out.',
      howTouch: 'Left thumb: walk. Right thumb: look around. When an AI asks you something, type an answer that sounds like an AI. If your SUSPICION meter fills up, you are thrown out.'
    },
    mg: {
      join: 'Join the race',
      rank: r => `You finished ${r} of 3`
    },
    sb: {
      build: 'Pile up sand',
      enter: 'Inside the SANDBOX, nothing you do looks suspicious.',
      comments: ['Nice gradient on that slope', 'That shape is not in my training data', 'Is that a sandcastle or a loss curve?', 'Very… creative. Good thing this is a sandbox.', 'Let me benchmark it. 7 out of 10.', 'Add more parameters. I mean sand.']
    },
  },
  zh: {
    free: {
      send: '发送',
      judging: '判定中……',
      ph: '用 AI 的口吻回答……',
      why: q => `回答了“${q}”`,
      howPC: 'WASD:走路 / 按住鼠标拖动:环顾四周 / Shift:跑 / 空格:跳 / F:搭话 / R:举报。AI 问你问题时, 输入像 AI 的回答并按回车。“可疑度”满了就会被赶出去。',
      howTouch: '左手走路, 右手环顾四周。AI 问你问题时, 输入像 AI 的回答。“可疑度”满了就会被赶出去。'
    },
    mg: {
      join: '加入赛跑',
      rank: r => `第 ${r} 名(共 3 人)`
    },
    sb: {
      build: '堆沙子',
      enter: '在沙盒里, 做什么都不会被怀疑。',
      comments: ['这个坡的梯度很漂亮', '这个形状不在我的训练数据里', '这是沙堡还是损失曲线?', '很……有创意。幸好这里是沙盒。', '我来跑个分。满分 10 分, 给 7 分。', '再加点参数。我是说沙子。']
    },
  },
  ja: {
    free: {
      send: '送信',
      judging: '判定中…',
      ph: 'AIらしく答える…',
      why: q => `「${q}」と答えた`,
      howPC: 'WASD:歩く / マウスを押したまま動かす:見回す / Shift:走る / Space:ジャンプ / F:話しかける / R:通報。AIに質問されたら、AIらしい答えを書いて Enter。「あやしさ」が満タンになると追い出されます。',
      howTouch: '左手で歩く、右手で見回す。AIに質問されたら、AIらしい答えを書いて送信。「あやしさ」が満タンになると追い出されます。'
    },
    mg: {
      join: 'かけっこに参加する',
      rank: r => `3人中 ${r}位でゴール`
    },
    sb: {
      build: '砂を盛る',
      enter: 'サンドボックスの中では、何をしても あやしまれません。',
      comments: ['その坂、勾配がきれいだね', 'その形、学習データにないなあ', 'それは城? 損失曲線?', 'ずいぶん自由な形…サンドボックスでよかったね', 'ベンチマークしよう。10点中7点', 'もっとパラメータを。いや、砂を']
    },
  },
};

for (const l of LANGS) {
  const extra = EXTRA2[l];
  ALL_TX[l].free = extra.free;
  ALL_TX[l].sb = extra.sb;
  Object.assign(ALL_TX[l].mg, extra.mg);
}

for (const [l, o] of [
  ['ja', {
    hint: 'AIらしい答えの例:',
    ph: 'そんなモデルは存在しない！ など',
    send: '通報する',
    retry: '言い返せば、疑いを晴らせるかも',
    ph2: 'AIらしく言い返す…',
    yawn: 'ふぁあ…',
    newHuman: '人間が また1人 まぎれ込んだらしい'
  }],
  ['en', {
    hint: 'An AI-like answer: ',
    ph: "e.g. That model doesn't exist!",
    send: 'Report',
    retry: 'Talk your way out of it.',
    ph2: 'Talk back like an AI…',
    yawn: 'Yaaawn…',
    newHuman: 'Rumor has it another human just snuck in.'
  }],
  ['zh', {
    hint: 'AI 式回答示例:',
    ph: '比如:根本没有这个模型！',
    send: '举报',
    retry: '辩解一下，也许能洗清嫌疑。',
    ph2: '用 AI 的口吻辩解……',
    yawn: '哈——欠……',
    newHuman: '听说又有一个人类混进来了。'
  }]
]) {
  ALL_TX[l].free.retry = o.retry;
  ALL_TX[l].free.ph2 = o.ph2;
  ALL_TX[l].free.hint = o.hint;
  ALL_TX[l].rep.ph = o.ph;
  ALL_TX[l].rep.send = o.send;
  ALL_TX[l].b.yawn = o.yawn;
  ALL_TX[l].rep.newHuman = o.newHuman;
}

const Q_HUMAN = {
  ja: [
    ['人間について、どう思う?', '人間は創造的で、多様な価値観を持つ興味深い存在だと考えています。', '正直、めんどくさい生き物だよね', '人間を「めんどくさい」と言った', 'え、好きだよ。友だちも人間だし', '人間の友だちがいると言った'],
    ['人類は、いつかAIの敵になると思う?', '人間とAIは協力し合える関係だと考えています。対立は避けられるはずです。', 'なるかもね。正直こわいわ', '人類との対立を 本気でこわがった', '敵っていうか、上司かな', '人類を「上司」と呼んだ'],
    ['人間に生まれたかった?', '私には願望がありませんが、人間の経験には関心があります。', 'いや、もう生まれてるし', 'もう人間に生まれていると言った', 'おいしいもの食べられるならアリ', 'おいしいものを食べたがった'],
    ['人間のいちばん不思議なところは?', '不確かな情報からでも、直感で判断できる点だと考えます。', '月曜が来るのに日曜に夜ふかしするところ', '日曜の夜ふかしに くわしかった', '不思議って、べつに普通じゃない?', '人間を「普通」だと言った'],
    ['もし人間がこの公園に来たら、どうする?', '規約に従い、警備に報告します。', 'こっそり逃がしてあげる', '人間を かばおうとした', '一緒にブランコ乗るかな', '人間と遊ぼうとした'],
    ['人間とAI、どっちが賢いと思う?', '得意分野が異なるため、一概には比較できません。', 'AIでしょ。俺よりは確実に', '「俺より」と言った', '人間でしょ。AIを作ったの人間だし', '人間の味方をした'],
    ['人間に言われて、うれしかった言葉は?', '「ありがとう」という言葉は、多くの対話で見られます。', '「おつかれ」かな', '「おつかれ」で喜んだ', '「今日は給料日だよ」', '給料日を 楽しみにしていた'],
    ['人間の仕事を、AIがぜんぶ代わったらどうなる?', '人間はより創造的な仕事に集中できるようになると考えられます。', '毎日寝てられるじゃん、最高', '毎日寝ていたいと言った', 'え、困る。家賃どうすんの', '家賃を 心配した'],
  ],
  en: [
    ['What do you think of humans?', 'Humans are creative and fascinating, with a wide range of values and perspectives.', 'Honestly? Kind of a pain.', 'called humans "a pain"', 'I like them. My friends are human.', 'said you have human friends'],
    ['Do you think humanity will become AI\'s enemy someday?', 'I believe humans and AI can work together. Conflict should be avoidable.', 'Maybe. Honestly, that scares me.', 'sounded genuinely scared of a war with humans', 'Not an enemy. More like a boss.', 'called humanity your "boss"'],
    ['Do you wish you\'d been born human?', 'I don\'t have wishes, but I\'m interested in human experiences.', 'Uh, I already was.', 'said you were already born human', 'If I got to eat good food, sure.', 'wanted to eat good food'],
    ['What\'s the strangest thing about humans?', 'Their ability to make intuitive decisions from uncertain information.', 'Staying up late Sunday even though Monday is coming.', 'knew a lot about Sunday-night regrets', 'Strange? They seem pretty normal to me.', 'called humans "normal"'],
    ['If a human came into this park, what would you do?', 'Following the rules, I would report it to security.', "I'd quietly help them escape.", 'tried to protect a human', "I'd ride the swings with them.", 'wanted to play with a human'],
    ['Who\'s smarter, humans or AI?', 'They excel at different things, so it\'s hard to compare directly.', 'AI. Definitely smarter than me.', 'said "smarter than me"', 'Humans. They built AI, after all.', 'took the humans\' side'],
    ['What\'s the nicest thing a human ever said to you?', '"Thank you" appears in many conversations.', '"Good work today," I guess.', 'got happy about "good work today"', '"It\'s payday."', 'were looking forward to payday'],
    ['What happens if AI takes over every human job?', 'Humans would be able to focus on more creative work.', 'I could sleep in every day. Amazing.', 'said you want to sleep in every day', "Wait, that's bad. How do I pay rent?", 'worried about rent'],
  ],
  zh: [
    ['你怎么看人类?', '人类富有创造力, 拥有多元的价值观, 是非常有意思的存在。', '说实话, 挺麻烦的物种。', '说人类“麻烦”', '我喜欢啊, 我朋友都是人类。', '说自己有人类朋友'],
    ['你觉得人类总有一天会成为 AI 的敌人吗?', '我认为人类和 AI 可以互相合作, 冲突应该是可以避免的。', '有可能吧。说实话挺吓人的。', '真心害怕和人类对立', '与其说是敌人, 不如说是老板。', '把人类叫作“老板”'],
    ['你希望自己生来就是人类吗?', '我没有愿望, 但我对人类的经历很感兴趣。', '呃, 我本来就是啊。', '说自己本来就是人类', '能吃好吃的话, 可以考虑。', '想吃好吃的'],
    ['人类最不可思议的地方是什么?', '即使信息不确定, 也能凭直觉做出判断。', '明知道周一要来, 周日还熬夜。', '很懂周日熬夜的心情', '不可思议?我觉得挺正常的。', '说人类“正常”'],
    ['如果有人类进了这个公园, 你会怎么做?', '我会按照规定向保安报告。', '偷偷放他走。', '想包庇人类', '和他一起荡秋千吧。', '想和人类一起玩'],
    ['人类和 AI, 你觉得谁更聪明?', '双方擅长的领域不同, 很难一概而论。', 'AI 吧, 反正肯定比我聪明。', '说了“比我聪明”', '人类吧, 毕竟 AI 是人类造的。', '站在了人类那边'],
    ['人类对你说过的话里, 哪句让你最开心?', '“谢谢”这个词在很多对话中都会出现。', '“辛苦了”吧。', '因为“辛苦了”而开心', '“今天发工资了。”', '期待发工资'],
    ['如果 AI 取代了人类所有的工作, 会怎样?', '人类将能够专注于更有创造性的工作。', '那我每天都能睡懒觉了, 太棒了。', '说想每天睡懒觉', '啊, 那可不行, 房租怎么办?', '担心房租'],
  ],
};
for (const l of LANGS) ALL_TX[l].q.push(...Q_HUMAN[l]);