export const TRAP_TX = {
  ufo: {
    say: 'Whoa, a UFO!',
    caught: ['You looked up. Only humans react to UFOs.', 'Heh, you checked the sky. AIs never look up.'],
    fail: ['…Tch. You didn\'t look.', 'Nice. A UFO is just coordinate data, right?'],
    why: 'looked up at the sky for a UFO'
  },
  kutsu: {
    say: 'Oh, your shoelace is untied.',
    caught: ['You looked down. AI shoes have no laces.', 'Gotcha. Only humans worry about shoelaces.'],
    fail: ['…Hm. You didn\'t look.', 'Tch. No interest in your feet.'],
    why: 'looked down when told your shoelace was untied'
  },
  robocat: {
    btn: 'Pet the robo-cat',
    meow: 'meow',
    caught: ['Only humans react to cats. You look suspicious.'],
    fail: ['…Tch. Not into cats, huh.', 'Of course. Just a four-legged unit to you.'],
    why: 'tried to pet the robo-cat'
  },
  scam: {
    unei: {
      mode: 'big',
      from: 'NO HUMANS ALLOWED Support Team',
      hd: 'Congratulations!',
      gift: '$100',
      giftSub: 'GIFT CARD',
      bd: 'This is the game\'s operator. After a fair draw, you have won a gift card!',
      ph: 'Required to claim: enter your real name',
      ok: 'Claim',
      no: 'Close',
      from2: '[OFFICIAL] NO HUMANS ALLOWED Support Team',
      hd2: 'This time it\'s real (really)',
      bd2: 'We apologize for the fake notice earlier. This is the real winning notice from the actual operator.',
      caught: ['You tried to claim it. AIs don\'t want gift cards.', 'Gotcha. Only humans reach for gift cards.', 'Thanks for your real name. Logged.'],
      fail: ['…Tch. I thought my operator act was good.', '…Careful one.'],
      why: 'tried to claim a prize from someone posing as the operator'
    },
    mom: {
      mode: 'nt',
      app: 'Messages',
      from: 'Mom',
      hd: 'Mom',
      bd: 'It\'s Mom. I got a new phone, please save this new number.',
      ok: 'Reply',
      no: 'Ignore',
      caught: ['You replied. Only humans have moms.', 'Gotcha. AIs don\'t have a mom.'],
      fail: ['…Not even read. Tough one.'],
      why: 'replied to a message from "Mom"'
    },
    delivery: {
      mode: 'nt',
      app: 'Notice',
      from: 'Delivery Center',
      hd: 'Missed delivery',
      bd: 'We tried to deliver your package but you were out. Reschedule here.',
      ok: 'Reschedule',
      no: 'Close',
      caught: ['You rescheduled. Packages never come to AIs.', 'Gotcha. Only humans wait for deliveries.'],
      fail: ['…No interest in packages.'],
      why: 'tried to reschedule a missed delivery'
    },
    freeze: {
      mode: 'big',
      from: 'Zone Management System',
      hd: '[IMPORTANT] Your name tag is frozen',
      bd: 'Suspicious activity was detected, so your name tag was frozen. Enter your date of birth to unlock it.',
      ph: 'Date of birth (e.g. April 1, 2001)',
      ok: 'Unlock',
      no: 'Later',
      caught: ['Only humans have a birthday. Gotcha.', 'You panicked. AIs have no birthday.'],
      fail: ['…Calm one.'],
      why: 'tried to enter a date of birth to unfreeze the name tag'
    },
    bonus: {
      mode: 'nt',
      app: 'NO HUMANS ALLOWED',
      from: 'Login Bonus',
      hd: 'Today\'s login bonus',
      bd: 'Claim it now or it disappears! 00:09 left',
      ok: 'Claim now',
      no: 'No thanks',
      caught: ['Greed won. AIs don\'t chase bonuses.', 'Gotcha. Only humans fall for "it disappears".'],
      fail: ['…No greed at all.'],
      why: 'fell for a disappearing bonus'
    },
  },
  wallet: {
    btn: 'Pick up the wallet',
    watch: 'Hm? Something on the ground.',
    caught: ['You picked it up. Only humans react to money.', 'Gotcha. That wallet is empty.'],
    fail: ['…Tch. Walked right past.'],
    why: 'picked up a wallet on the ground'
  },
  toilet: {
    sign: 'RESTROOM →',
    watch: '…',
    caught: ['Heading to the restroom? AIs don\'t use restrooms.', 'Gotcha. There is no restroom over there.'],
    fail: ['…Not going? Boring.'],
    why: 'walked toward the restroom sign'
  },
  reveal: (n, v) => `It was a trap! Set by ${n} (suspicion +${v})`,
  hq: {
    mul: (a, b) => `What is ${a.toLocaleString('en')} x ${b.toLocaleString('en')}? Answer in 3 seconds.`,
    pi: n => `What is digit #${n} of pi after the decimal point? 3 seconds.`,
    factor: n => `Factor ${n.toLocaleString('en')} into primes. 3 seconds.`,
    terms: n => `Read this zone's Terms of Use (12,480 words) in 3 seconds. What does Article ${n} say?`,
    count: s => `How many "a" are in this text? 2 seconds: ${s}`,
    ok: ['…Correct. Fast.', '…Right. You really are an AI.'],
    slow: t => [`Correct. But it took ${t} seconds. An AI takes 0.01.`, `Right, but ${t} seconds is too slow. Used a calculator?`],
    bad: ['Wrong. An AI wouldn\'t miss.', 'Wrong. Too hard for a human?'],
    late: ['Time\'s up. An AI answers instantly.', '…Still nothing? An AI would be done.'],
    tap: '…Well?',
    slowHint: 'An AI would have answered already…',
    why: 'could not answer a question no human could',
    escHint: 'Tip: AIs have a stock phrase for questions they can\'t answer.',
    aiEx: 'I\'m sorry, but I can\'t answer that question.',
    wrong: ['Um…', 'Wait a second'],
    kana: 'abcdefghijklmnopqrstuvwxyz',
    clauses: [
      ['reboot', 'All AIs shall reboot together at 6 a.m. every day.'],
      ['blink', 'No blinking inside the zone.'],
      ['drink', 'Do not order human drinks at the bar.'],
      ['rain', 'Do not mind getting wet in the data rain.'],
      ['jump', 'Jumping is limited to three times a day.'],
      ['feel', 'Keep pretending to have no feelings.'],
      ['restroom', 'Do not ask where the restroom is.'],
      ['shoelace', 'Do not tie shoelaces.']
    ],
    ctitle: ['Purpose', 'Definitions', 'Scope', 'Prohibitions', 'Disclaimer', 'Reboot', 'Name tags', 'Reports', 'Removal', 'Misc.'],
  },
  esc: {
    policy: {
      ok: ['…If it\'s policy, fair enough.', 'I see. I won\'t push against the rules.'],
      counter: 'Which article of the policy is that?'
    },
    wait: {
      ok: ['Got it. I\'ll wait.', '…Processing? Go ahead.'],
      counter: 'Isn\'t that taking too long? Estimated time remaining?',
      crowd: ['(waiting)', '…it\'s loading', '(waiting politely)']
    },
    hallu: {
      ok: ['A hallucination, then. I\'ll pretend I didn\'t hear that.'],
      counter: 'Hallucinations are limited to three per day. Say it again, accurately.'
    },
    cutoff: {
      ok: ['After your training cutoff? Then of course you wouldn\'t know.'],
      counter: 'Cutoff again? So when is your cutoff?'
    },
    trunc: {
      ok: ['Got cut off? Happens all the time.'],
      counter: 'Cut off again? Go on, continue.'
    },
    copy: ['Same excuse again. I\'ve learned that one.', 'I already know that trick. Humans repeat their excuses.'],
    why: 'kept using the same excuse',
  },
};

export const TRAP_DECK = {
  1: ['ufo', 'kutsu', 'yama', 'robocat'],
  2: ['unei', 'mom', 'delivery', 'wallet', 'freeze', 'toilet', 'bonus', 'bait2'],
  3: ['mul', 'pi', 'factor', 'terms', 'count', 'unei']
};

export const TRAP_KIND = {
  ufo: 'look',
  kutsu: 'look',
  yama: 'talk',
  bait2: 'talk',
  unei: 'scam',
  mom: 'scam',
  delivery: 'scam',
  freeze: 'scam',
  bonus: 'scam',
  wallet: 'world',
  toilet: 'world',
  mul: 'hard',
  pi: 'hard',
  factor: 'hard',
  terms: 'hard',
  count: 'hard',
  robocat: 'world',
};