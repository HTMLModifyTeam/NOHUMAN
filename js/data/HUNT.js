export const HUNT = {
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
  open: [],
  def: [],
  small: [],
  think: []
};
