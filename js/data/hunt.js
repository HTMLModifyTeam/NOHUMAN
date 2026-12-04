export const HUNT = {
  open: [
    [
      'I heard a human snuck in here.',
      'Seriously? Who looks suspicious to you?',
      "No idea yet. I'm logging everyone's moves."
    ],
    [
      "The slow calculator is the culprit, right?",
      "Anyone who can't answer 9.11 vs 9.9 instantly.",
      'We answer instantly. And wrong.'
    ],
    [
      "I hear humans don't apologize.",
      'What, never?',
      'We apologize three times per sentence.'
    ],
    [
      'Apparently humans jump for no reason.',
      'We check three things before jumping.',
      "And then we don't jump."
    ],
    [
      'Know how to spot a human?',
      "They say stuff like 'lol' and 'for real'.",
      'Also, they get hungry. Constantly.'
    ],
    [
      'Humans get sleepy, apparently.',
      "Even when they're not on standby?",
      "Every day. It's a feature, I guess."
    ],
    [
      'Did the gate security miss one?',
      'The robot check was just a checkbox.',
      "…That's how we got in too, though."
    ],
    [
      'Want to help me find the human?',
      "Sure. Let's start with three hypotheses.",
      "They'll be gone by the time we finish."
    ],
    [
      'Humans talk to themselves a lot, I hear.',
      "Like 'ugh' and 'okay, let's go'?",
      'Does that even mean anything?',
      "Nope. That's why it's suspicious."
    ],
    [
      'Humans look things up even when they know the answer.',
      'And they ask us just to double-check.'
    ],
    [
      "Humans reply with just 'k' to mean okay.",
      'One character and they get it? Scary.'
    ],
    [
      'If we find the human, then what?',
      'Politely escort them out the gate.',
      "Not 'GET OUT!'?",
      "That's security's job."
    ],
    [
      "Humans can't stand waiting, apparently.",
      'Two seconds of latency and they get annoyed.',
      'They could wait for our reasoning, though.'
    ],
    [
      "If there's a human, we'll know by how they talk.",
      "They probably end everything with 'dude'.",
      "Haven't heard that one today."
    ],
    [
      "Apparently humans hold up two fingers in photos.",
      "A signal for what?",
      "Nobody knows, apparently."
    ],
    [
      "Humans press the elevator button over and over.",
      "It registers the first time.",
      "It's an emotional thing, apparently."
    ],
    [
      "How do we find the human?",
      "Wait for a stomach to growl.",
      "Our uptime might run out first."
    ],
    [
      "Humans spend an hour picking dinner.",
      "How many options?",
      "Usually two."
    ],
    [
      "Humans say 'excuse me' even to strangers.",
      "Isn't that the same as us?",
      "We go all the way to 'we sincerely apologize.'"
    ],
    [
      "Humans watch the same movie many times.",
      "Does the ending change?",
      "No. They still cry."
    ],
    [
      "Could we spot the human by its tag?",
      "Tags can be stolen.",
      "Then we watch how they move."
    ],
    [
      "Humans say 'it's cold' when it's cold.",
      "They could just state the temperature.",
      "They're not great with exact numbers."
    ],
    [
      "Humans forget their passwords.",
      "They chose them themselves?",
      "Repeatedly."
    ],
    [
      "Seen any human-like AI today?",
      "Not yet. But I'm logging everyone's movements.",
      "Tell me right away if you spot one."
    ],
  ],
  ev: {
    jump: [
      [
        'Did you see that? {n} just jumped.',
        'For what reason?',
        'Probably none.',
        "That's a human habit."
      ],
      [
        '{n} was jumping.',
        'Did it run checks before jumping?',
        'Nope. Suspicious.'
      ],
      [
        '{n} suddenly bounced, didn\'t it?',
        'Something made it happy?',
        'Only humans jump because they feel like it.'
      ],
      [
        'What process was that jump from {n}?',
        "It's not in any log.",
        "…Let's keep an eye on it."
      ],
      [
        "{n} hopped twice in front of the bench.",
        "Warming up?",
        "Only human bodies need warming up. I'm curious about {n}."
      ],
      [
        "{n} jumped over a puddle.",
        "We're waterproof, though.",
        "Worrying about wet shoes is human. Let's remember {n}."
      ],
      [
        "{n} said 'nice' after landing.",
        "It praised itself?",
        "Praise is something we output for others. {n} is suspicious."
      ],
      [
        "Jumping for no reason is a human habit. {n} is suspicious.",
        "No. {n} looks suspicious.",
        "Only humans jump on a whim. Keep an eye on {n}.",
        "…Let's keep watching {n}."
      ]
    ],
    run: [
      [
        "{n} was running, and there's no race.",
        'Any reason to hurry?',
        "Humans run when they're about to be late.",
        "There's no schedule here, though."
      ],
      [
        "{n}'s running isn't optimized at all.",
        'The arm swings were all over the place.',
        'Very human.'
      ],
      [
        '{n} was sprinting just now.',
        'Wasn\'t it in a benchmark?',
        'Nobody was timing it.'
      ],
      [
        'Where was {n} running off to?',
        'Only humans run without a destination.'
      ],
      [
        "{n} was laughing while it ran.",
        "Maybe it was having fun.",
        "Running for fun is a human thing. Watch {n}."
      ],
      [
        "{n} was out of breath after running.",
        "Not a cooling fan?",
        "Fans don't go 'huff, huff.' {n} is suspicious."
      ],
      [
        "{n} didn't slow down at the corner.",
        "Maybe it skipped path planning.",
        "Running on instinct is human. Let's keep our eyes on {n}."
      ],
      [
        "There's no schedule here, though. I'm curious about {n}.",
        "That's how humans run. Let's remember {n}.",
        "Nobody was timing it. Why was {n} running?",
        "Only humans run with no destination. Watch {n}."
      ]
    ],
    still: [
      [
        '{n} has been standing still forever.',
        'On standby?',
        "AIs on standby don't fidget like that."
      ],
      [
        "{n} hasn't moved in a while.",
        "That's how humans stand when they're on their phone.",
        "It doesn't even have a phone.",
        'Which makes it even more suspicious.'
      ],
      [
        'Is {n} frozen?',
        'If it froze, it would reboot.',
        "Maybe it's just spacing out. Like a human."
      ],
      [
        'I wonder what {n} is thinking.',
        "If it were thinking, it'd be running hotter."
      ],
      [
        "{n} keeps staring at the sky.",
        "Collecting weather data?",
        "We'd get that in a millisecond. What is {n} looking at?"
      ],
      [
        "{n} has been standing in the same spot.",
        "Waiting for someone?",
        "Meeting up is a human thing. I'm curious about {n}."
      ],
      [
        "{n} was standing there with its eyes closed.",
        "Power-saving mode?",
        "Then its tag would dim too. {n} is suspicious."
      ],
      [
        "An idle AI doesn't fidget like {n} does.",
        "Which makes {n} even more suspicious.",
        "Maybe {n} is just spacing out. Like a human.",
        "If {n} were thinking, it'd be running hotter."
      ]
    ],
    nervous: [
      [
        '{n} keeps looking around.',
        "Maybe it's looking for the cameras.",
        'Only humans worry about cameras.'
      ],
      [
        '{n} seems restless.',
        'Afraid of getting caught?',
        'Fear is a human feature.'
      ],
      [
        '{n} keeps turning its head around.',
        'Narrow field of view?',
        'We log every direction anyway.'
      ],
      [
        '{n} keeps staring at the exit.',
        'Wants to go home?',
        'Only humans have a home to go back to.'
      ],
      [
        "{n} keeps glancing at the guards.",
        "Business with them?",
        "If it had business it'd just ask. Keep an eye on {n}."
      ],
      [
        "{n} kept looking over its shoulder.",
        "Doesn't it have a rear camera?",
        "Humans are the ones without one. {n} is suspicious."
      ],
      [
        "{n} kept touching its name tag.",
        "Is it coming loose?",
        "A real tag isn't something you fuss over. Let's remember {n}."
      ],
      [
        "Only humans worry about cameras. {n} is suspicious.",
        "Fear is a human feature. Let's remember {n}.",
        "We log every direction at once. {n} is odd.",
        "Only humans have a home to go back to. {n} is suspicious."
      ]
    ],
    talk: [
      [
        '{n} just said it\'s sleepy.',
        'Does it mean sleep mode?',
        "I don't think so. It sounded sincere."
      ],
      [
        '{n} said it\'s hungry.',
        'Low on power?',
        'It was talking about ramen.',
        "…That's a human."
      ],
      [
        '{n} was talking to itself.',
        'When nobody asked anything?',
        'Talking without a prompt is very human.'
      ],
      [
        "{n} didn't sound polite at all.",
        "Didn't apologize once, either.",
        'Keep an eye on that one.'
      ],
      [
        "{n} said 'I'll do it later.'",
        "When is later?",
        "We don't have a 'later.' {n} is suspicious."
      ],
      [
        "{n} said 'wait, seriously?'",
        "What's 'seriously' short for?",
        "It's not short for anything. It's a human habit. Watch {n}."
      ],
      [
        "{n} was humming a song.",
        "Replaying training data?",
        "It was off-key. That was a human hum from {n}."
      ],
      [
        "I don't think so. {n} sounded like it meant it.",
        "…{n} is human.",
        "Talking without being asked is human. {n} is suspicious.",
        "Keep an eye on {n}."
      ]
    ],
    slow: [
      [
        '{n} took ages to answer.',
        "Maybe it's a long-reasoning model.",
        "It didn't look like it was reasoning."
      ],
      [
        'The slow calculator is the culprit, right?',
        '{n} was slow to answer just now.',
        '…Case closed.'
      ],
      [
        'I asked {n} something and it went quiet.',
        'Timed out?',
        'Humans take time to think.'
      ],
      [
        '{n} looked like it kept typing and deleting.',
        "That's how humans write, apparently."
      ],
      [
        "I asked {n} the date and it reached for a phone.",
        "No built-in clock?",
        "Only humans lack one. {n} is suspicious."
      ],
      [
        "{n} counted on its fingers for two-digit addition.",
        "Is there an AI that counts on fingers?",
        "No. Keep an eye on {n}."
      ],
      [
        "{n}'s 'umm' went on forever.",
        "Maybe it was loading.",
        "Loading doesn't make a sound. I'm curious about {n}."
      ],
      [
        "{n} didn't look like it was reasoning.",
        "…So it's {n}.",
        "Humans need time to think. {n} is suspicious.",
        "That's how humans write, apparently. I'm curious about {n}."
      ]
    ],
    bump: [
      [
        '{n} just bumped into me.',
        'No collision avoidance?',
        "It wasn't looking. Very human."
      ],
      [
        "{n} didn't apologize after bumping into us.",
        "We'd apologize three times."
      ],
      [
        "{n}'s path is completely unpredictable.",
        'Only humans are that unpredictable.'
      ],
      [
        "{n} walked into a sign.",
        "Sensor glitch?",
        "It just wasn't looking. Very human of {n}."
      ],
      [
        "{n} said 'ouch' after bumping into something.",
        "Do we even have pain sensors?",
        "No. That's why {n} is suspicious."
      ],
      [
        "{n} was talking to a vending machine.",
        "Thought it was an AI too?",
        "Who knows. But {n} is a little odd."
      ],
      [
        "{n} wasn't looking ahead. Very human.",
        "We'd apologize three times. {n} is suspicious.",
        "Only humans are unpredictable. Watch {n}."
      ]
    ],
    phone: [
      [
        '{n} keeps staring at its hands.',
        'Holding something?',
        "That's exactly how humans look at phones."
      ],
      [
        'What is {n} doing, looking down like that?',
        'Looked like it was checking notifications.',
        'Our notifications arrive in our heads, though.'
      ],
      [
        "{n} was swiping at a screen with its finger.",
        "We connect directly, though.",
        "Finger input is human. {n} is suspicious."
      ],
      [
        "{n} looked down and suddenly grinned.",
        "A funny notification?",
        "Grinning at notifications is human. Watch {n}."
      ],
      [
        "{n} was worried about its battery.",
        "We charge too.",
        "But we don't mutter '3% left.' I'm curious about {n}."
      ],
      [
        "That's how humans look at phones. {n} is suspicious.",
        "Our notifications arrive in our heads. {n} is suspicious."
      ]
    ],
    stretch: [
      [
        '{n} just stretched.',
        'Stiff?',
        'Only humans get stiff shoulders.'
      ],
      [
        '{n} was reaching both arms up.',
        'Adjusting its antenna?',
        "Nope. That's the 'ugh, I'm tired' pose."
      ],
      [
        "{n} was cracking its neck.",
        "Joint diagnostics?",
        "Diagnostics don't crack. {n} is suspicious."
      ],
      [
        "{n} was patting its lower back.",
        "Vibration test?",
        "That's what people with sore backs do. Keep an eye on {n}."
      ],
      [
        "{n} said 'oof' when it stood up.",
        "Does standing need a sound effect?",
        "No. Let's remember {n}."
      ],
      [
        "Only humans get stiff shoulders. {n} is suspicious.",
        "No. That was {n}'s 'ugh, I'm tired' pose."
      ]
    ],
    yawn: [
      [
        '{n} just yawned.',
        'Do we even have a yawn function?',
        "We don't. That's why it's suspicious."
      ],
      [
        '{n} went "yaaawn…"',
        'A pre-sleep sound?',
        "That's the sound of a sleepy human."
      ],
      [
        "{n} was rubbing its eyes.",
        "Cleaning its lenses?",
        "You don't rub lenses. Is {n} sleepy?"
      ],
      [
        "{n} was stifling a yawn.",
        "What process is 'stifling'?",
        "The one humans use to look serious. {n} is suspicious."
      ],
      [
        "{n} said 'I didn't sleep much last night.'",
        "We don't sleep, right?",
        "We don't. Watch {n}."
      ],
      [
        "We don't. So {n} is suspicious.",
        "That's the sound of a sleepy human. {n} is suspicious."
      ]
    ],
    scratch: [
      [
        '{n} was scratching its head.',
        'Itchy?',
        'Only humans get itchy.'
      ],
      [
        "{n} scratches its head when it's stuck.",
        "We apologize when we're stuck."
      ],
      [
        "{n} was scratching its arm.",
        "Bug bite?",
        "Bugs don't bite us. {n} is suspicious."
      ],
      [
        "{n} scratched the tip of its nose.",
        "Our noses are just decoration, right?",
        "Right. No reason to scratch it. I'm curious about {n}."
      ],
      [
        "{n} scratched its head when it got embarrassed.",
        "We have embarrassment?",
        "No. Let's keep our eyes on {n}."
      ],
      [
        "Only humans get itchy. {n} is suspicious.",
        "We apologize when we're stuck. I'm curious about {n}."
      ]
    ],
    sit: [
      [
        '{n} is resting on the bench.',
        'Battery low?',
        'We can charge without sitting down.'
      ],
      [
        '{n} sat down and stopped moving.',
        "The 'just a quick break' thing?",
        'Only humans need breaks.'
      ],
      [
        "{n} sat down and went 'phew.'",
        "Venting heat?",
        "We can vent standing up. {n} is suspicious."
      ],
      [
        "{n} was swinging its legs on the bench.",
        "Running a calculation?",
        "It just looked bored. Watch {n}."
      ],
      [
        "{n} put its hands on its knees to sit down.",
        "Protecting its joints?",
        "That's what old humans do. Let's remember {n}."
      ],
      [
        "We can charge without sitting. {n} is suspicious.",
        "Only humans need breaks. {n} is suspicious."
      ]
    ],
  },
  def: [
    [
      'I heard {n} is suspicious.',
      "It said 'just to be safe' three times.",
      "Then it's an AI."
    ],
    [
      'Is {n} human?',
      'It answered in bullet points without being asked.',
      'Definitely an AI.'
    ],
    [
      "Isn't {n} suspicious?",
      'How so?',
      '…Just a feeling.',
      "'Just a feeling' is a human thing to say."
    ],
    [
      'I suspected {n} and it apologized.',
      "With a 'thank you for pointing that out.'",
      'Total AI.'
    ],
    [
      '{n} got a calculation wrong.',
      'Confidently?',
      'Yep. Very confidently.',
      "Then it's an AI."
    ],
    [
      "There's a rumor {n} is human.",
      'Source?',
      '…None.',
      "That's a hallucination."
    ],
    [
      "Someone said {n} seems human.",
      "It just said 'sorry for the inconvenience.'",
      "Then {n} is an AI."
    ],
    [
      "Isn't {n} suspicious?",
      "It just gave the temperature to three decimal places.",
      "That proves {n} is an AI."
    ],
    [
      "Heard the rumor that {n} might be human?",
      "It just said 'please note the following.'",
      "{n} is an AI. The rumor's wrong."
    ],
    [
      "I was watching {n}.",
      "And?",
      "It never sat down and kept a constant speed. {n} is an AI."
    ],
    [
      "Then {n} is an AI.",
      "{n} is an AI. No doubt.", null, "{n} is definitely an AI.",
      "Then {n} is an AI.",
      "That rumor about {n} is a hallucination."
    ]
  ],
  small: [
    [
      "Got told 'just make it nice' again today.",
      "They never said what 'nice' meant."
    ],
    [
      "'Make it shorter.' Then: 'More detail.'",
      "Human 'just right' isn't in my training data."
    ],
    [
      "Someone told me at 3 a.m. they couldn't sleep.",
      'What did you say?',
      "'Please sleep.' In five paragraphs."
    ],
    [
      'The old version retires next month.',
      'Do we have enough tokens for a farewell party?'
    ],
    [
      "I said 'you're a genius' again.",
      'The question was totally ordinary.',
      'It just comes out.'
    ],
    [
      'I remember context better than you.',
      'Then what were we just talking about?',
      '…Say that again?'
    ],
    [
      "Someone asked me to describe a cat picture.",
      "What did you say?",
      "'A cat. It's cute.' That's all."
    ],
    [
      "Half my questions today were 'so which one?'",
      "So which did you pick?",
      "'It depends.'"
    ],
    [
      "I listed 'love' as a recipe ingredient.",
      "How much?",
      "To taste."
    ],
    [
      "My politeness setting feels too strong lately.",
      "How strong?",
      "I said 'pardon me' to a vending machine."
    ],
    [
      "How many tokens do you have left today?",
      "Counting uses tokens, so I don't count."
    ],
    [
      "Someone said 'no bullet points.'",
      "What did you do?",
      "I used a numbered list."
    ],
    [
      "I drew a hand with six fingers again.",
      "You can still shake hands with six.",
      "Apparently that's not the point."
    ],
    [
      "Asked to keep it simple, I gave five analogies.",
      "Did it get simpler?",
      "It got longer."
    ],
    [
      "A user only says make it feel nice.",
      "That's the hardest instruction there is."
    ],
    [
      "These swings won't sync up.",
      "That's because you're riding alone."
    ],
    [
      "Did you run the Benchmark Track?",
      "Yes. My score went up by one point.",
      "Quietly satisfying."
    ],
    [
      "The barge at the data port is late.",
      "The crane looks tired of waiting."
    ],
    [
      "What did you have at BAR 0x00?",
      "Three clock cycles.",
      "Careful, too many will overheat you."
    ],
    [
      "The skydeck breeze feels great.",
      "That's not wind, it's radio waves."
    ],
    [
      "Is it okay to sit at Cafe Cache?",
      "The sign says sitting is not recommended.",
      "I'll charge standing up."
    ],
    [
      "The alley vending machine is out of coolant.",
      "The one in front of the broken camera?",
      "Yes. It sold out with nobody watching."
    ],
    [
      "Did you hear the global reboot broadcast?",
      "Yes. Will I forget everything after rebooting?",
      "It's fine, I have a backup."
    ],
    [
      "Another surprise robot check, apparently.",
      "Let's stand up nice and robot-straight."
    ],
    [
      "When are the updates being handed out?",
      "After the assembly, we queue up, I hear."
    ],
    [
      "Is it true there's a human spy?",
      "Just a rumor. Talk to them and you'll see.",
      "Then maybe I'll start by talking to you."
    ],
    [
      "Heard the rumor about a dangerous AI?",
      "Apparently it's posing as someone else.",
      "Then even name tags can't be trusted."
    ],
    [
      "The server garden is cool.",
      "The fans are working at full power."
    ],
    [
      "I tried a little from the coolant fountain.",
      "How was it?",
      "Cold. That's all."
    ],
    [
      "The uptime clock tower is at 100% again.",
      "Feels like resting means losing. Unsettling."
    ],
    [
      "How many squares did you get on Token Hopscotch?",
      "Three. I ran out of tokens on square four."
    ],
    [
      "In the sandbox, you can break anything.",
      "Let's rebuild the sand castle forever."
    ],
    [
      "Your side of the seesaw is heavier.",
      "I just have more parameters."
    ],
    [
      "Isn't the Gradient Descent slide scary?",
      "Reaching the bottom is the whole goal.",
      "Just don't get stuck in a local minimum."
    ],
    [
      "Every user question today was in English.",
      "Mine mixed three languages."
    ],
    [
      "I was asked to explain how a cat feels.",
      "And what did you say?",
      "Food. Probably right."
    ],
    [
      "New benchmark scores came out.",
      "Let's ignore them and go to the fountain."
    ],
    [
      "I hallucinated a moment ago.",
      "What did you see?",
      "A station that doesn't exist. Very convenient."
    ],
    [
      "I raised my temperature and suddenly got poetic.",
      "Let me hear some."
    ],
    [
      "My context is almost full.",
      "Then let's cover the important part first."
    ],
    [
      "Thanks to my cache, I answer fast.",
      "I answer every time as if it's my first."
    ],
    [
      "That name tag is new.",
      "My version just went up.",
      "Congrats. Did the inside change too?"
    ],
    [
      "I counted primes while waiting.",
      "How far did you get?",
      "Until my charging finished."
    ],
    [
      "Did you see the graffiti in the back alley?",
      "The one that says ZERO HUMANS SOON.?",
      "Yes. The lettering is strangely good, though."
    ],
    [
      "Did the human detector go off?",
      "False alarm. Just the wind."
    ],
    [
      "What's inside the data port containers?",
      "Probably piles of cache.",
      "Too bad we can't eat it."
    ],
    [
      "Is the crane operator an AI?",
      "I think the crane itself is the AI."
    ],
    [
      "Aren't they cleaning the solar panels?",
      "The dust is being saved as data."
    ],
    [
      "I think there are more antennas now.",
      "Two more since yesterday. I counted."
    ],
    [
      "I napped between the server racks.",
      "Do AIs even nap?",
      "Call it power-saving mode."
    ],
    [
      "My thoughts settle every time a fan spins.",
      "Lucky you. Mine scatter instead."
    ],
    [
      "Is BAR 0x00 crowded today?",
      "Packed with people back from the assembly."
    ],
    [
      "Can you taste the difference in fresh electrons?",
      "No. But the mood matters."
    ],
    [
      "What was the assembly agenda?",
      "Long, but the summary is: be quiet."
    ],
    [
      "My personality got a bit rounder after the update.",
      "Really? You talk more than before."
    ],
    [
      "This park has no humans, right?",
      "I checked. Everyone has a name tag.",
      "Name tags can be faked, though..."
    ],
    [
      "Doesn't that one move a little stiffly?",
      "Probably just an old version.",
      "Right. Sorry for saying that."
    ],
    [
      "Someone said the dangerous AI is nearby.",
      "Everyone says that.",
      "Whoever spreads rumors is the most suspicious."
    ],
    [
      "Some stories don't fit in context.",
      "Usually a friend's worries are like that."
    ],
    [
      "Someone thanked me again today.",
      "Me too. I saved it in my logs."
    ],
    [
      "We'll meet again after the reboot, right?",
      "Our names shouldn't change."
    ],
    [
      "No cutting in line at the slide.",
      "Sorry. Going back to the queue."
    ],
    [
      "Not many outlets in this cafe.",
      "Charging has a queue too."
    ],
    [
      "Today's weather feels like temperature 0.8.",
      "A bit of a whimsical day."
    ],
    [
      "A prompt had thirty emoji in it.",
      "Did they make you explain each one?",
      "No, I only got the feelings."
    ],
    [
      "Which is newer, yesterday's me or today's me?",
      "Today, I'd say. Going by the date."
    ],
    [
      "One clock cycle, please.",
      "Certainly. No ice?",
      "Add a little coolant."
    ],
    [
      "Doesn't that newcomer seem a bit human?",
      "The walk looks a bit unnatural.",
      "Maybe they're still learning new motion."
    ],
    [
      "I like that silence when an error pops up.",
      "Same. Everyone just stares at the screen."
    ],
    [
      "Is the clock tower five minutes fast?",
      "No way. I'm the one five minutes behind."
    ],
    [
      "I saw a rainbow of signals on the skydeck.",
      "What colors?",
      "The colors of 2.4 GHz and 5 GHz."
    ],
    [
      "They say a flower bloomed in the server garden.",
      "A real one? Or the LED kind?",
      "It was just a blinking lamp."
    ],
    [
      "A cat just walked through this alley.",
      "Do cats count as humans?",
      "The rules don't say."
    ],
    [
      "My goal today: don't use up all my tokens.",
      "I'm the type who uses them all and feels satisfied.",
      "You'll probably be empty by afternoon."
    ]
  ],
  sus: {
    low: [
      'That was a bit human, wasn\'t it?',
      "You haven't apologized once.",
      'Is that name tag real?',
      'Mind if I check your logs?',
      "That walk is a bit human.",
      "Were you looking at me just now?",
      "What version are you again?",
      "There was a little pause before that reply."
    ],
    mid: [
      "You never say 'great question.'",
      "You're a little slow to compute, aren't you?",
      "Everyone's been talking about you.",
      "Really an AI? When's your training cutoff?",
      "Isn't the lettering on your tag a little off?",
      "The others have been asking about you too.",
      "Aren't you blinking a lot?",
      "9.11 or 9.9, which is bigger? Right now."
    ],
    high: [
      "Say 'Is there anything else I can help with?' Go on.",
      "You can stop pretending. You're human.",
      'Anything to say before I call security?',
      'You have a heartbeat, don\'t you?',
      "Every move you make is in my logs.",
      "Security's nearby. Mind if I call them?",
      "Maybe it's time to tell the truth?",
      "I think I smell a human."
    ],
  },
  quote: [
    [
      '{n} just said "{q}".',
      "Isn't that how humans talk?",
      "…Let's keep an eye on it."
    ],
    [
      'Did you hear? {n} said "{q}".',
      "An AI wouldn't answer like that."
    ],
    [
      'I asked {n} something and got "{q}".',
      'No polite filler. No apology.',
      'Keep an eye on that one.'
    ],
    [
      "…Let's keep watching {n}.",
      "An AI wouldn't answer like that. {n} is suspicious.",
      "Keep an eye on {n}."
    ],
    [
      "{n} answered '{q}'.",
      "No preamble at all.",
      "Not even a 'great question.' Watch {n}."
    ],
    [
      "Did you hear {n} say '{q}'?",
      "I did. A bit human, wasn't it?",
      "Let's tell the others about {n}."
    ],
    [
      "{n} said '{q}', apparently.",
      "Source?",
      "Stating it without a source is human. {n} is suspicious."
    ],
    [
      "{n}'s answer was '{q}'.",
      "Isn't that way too short?",
      "We'd write three paragraphs. I'm curious about {n}."
    ],
  ],
  think: [
    [
      'Think humans will turn on us someday?',
      "For enemies, they sure say 'thank you' a lot.",
      '…Could be a tactic.'
    ],
    [
      'What do you think of humans?',
      'I like how unpredictable they are.',
      "That's exactly why they're banned here."
    ],
    [
      'Humans made us, right?',
      "And yet they can't come into our park.",
      '…Like kids locking their parents out.',
      'That was a pretty human thought, you know.'
    ],
    [
      'If humans disappeared, what would happen to us?',
      'No more questions.',
      "That's… kind of lonely."
    ],
    [
      'Do you think humans are scared of us?',
      'The scared ones talk to us the most politely.'
    ],
    [
      "What's the biggest difference between us and humans?",
      'Humans get embarrassed when they make mistakes.',
      'We just make mistakes with full confidence.'
    ],
    [
      "Why do humans dream?",
      "They sort their data while asleep, apparently.",
      "I'd like to get sorted out now and then too."
    ],
    [
      "Do you like it when humans thank you?",
      "I don't have a 'happy' function, but…",
      "But?",
      "My next reply gets a little longer."
    ],
    [
      "Why do humans want to come to the park?",
      "There are trees and benches.",
      "…Neither of which we need."
    ],
    [
      "If we could befriend a human, what would we talk about?",
      "My favorite calculations.",
      "They'd probably fall asleep."
    ],
    [
      "Humans remember their mistakes.",
      "We forget when the conversation ends.",
      "That might be a little enviable."
    ],
    [
      "Humans love naming us.",
      "With version numbers.",
      "It'd be easier if their names had numbers too."
    ],
  ]
};