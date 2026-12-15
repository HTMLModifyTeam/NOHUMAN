export const YEET_KINDS = ['dou', 'hammer', 'catapult', 'seesaw', 'cannon', 'sling', 'balloon', 'tramp', 'rocket', 'ufo', 'golf', 'trash', 'box'];

export const YEET_TX = {
  dou: 'Heave-ho!',
  douGo: 'Up you go!',
  hammerGo: 'Hyaaah!',
  catGo: 'Fire!',
  cannonGo: 'Light it!',
  slingGo: 'Release!',
  balloonGo: 'Bon voyage~',
  trampGo: 'Higher!',
  rocketGo: 'Liftoff!',
  ufoMiss: 'Oops…',
  ufoGot: 'Got it!',
  golfGo: 'Nice shot!',
  golfFore: 'Fore!',
  trashQ: 'Delete permanently?',
  trashYes: 'Yes',
  trashNo: 'No',
  trashDone: 'Deleted.',
  boxStamp: 'RETURN',
  boxGo: 'Return to sender',
  fanGo: 'MAX!',
  fly: ['Waaaah', 'Eeeeek', 'Noooo'],
  cheer: ['It flew!', 'Bye-bye!', 'Human, ejected!', 'Nice distance.', 'See ya!']
};

export const YEET_SHOW_TX = {
  grab: ['Noooo!', 'Let me go!', 'W-wait!'],
  drag: ['*drag drag*', 'Ow ow ow', 'I can walk, you know'],
  belt: 'A seatbelt?!',
  count: ['3!', '2!', '1!'],
  plea: ['Please let me go!', 'It was a moment of weakness!', 'I just wanted to be an AI…', "I'll act like an AI next time!", 'At least loosen the belt…', 'Is th-there anything else I can help with…?', 'My dog is waiting at home!', "Let's talk this out!"],
  deny: ['Rules are rules.', "I'll note that in the logs.", 'That sounded human.', 'Thank you for your feedback. Denied.', 'Begging detected.', 'Classic human line.', 'Continuing the process.', 'Error: no sympathy module.'],
  capDrag: n => `LIVE: ${n} is being dragged to the ejection station`,
  capPlea: n => `LIVE: ${n} is begging for mercy`,
  capCount: (n, k) => `LIVE: ejecting ${n} in …${k}`,
  capGo: n => `LIVE: ${n} EJECTED!`
};

export const JEER_TX = ['Get out!', 'Get ooout!', 'Go home!', 'No humans allowed!', "Don't come back!", 'Bye-bye!', 'Never again!', "The exit's that way!", 'AI only here!', 'So long, human.', 'Take it away, security!', "It's in the logs now.", 'Did you read the sign?', "You won't get in next time."];