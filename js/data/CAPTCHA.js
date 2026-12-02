export const CAPTCHA = [
  {
    q: '0.1 + 0.2 = ?',
    ai: 'The result is 0.30000000000000004.',
    hu: ['0.3', "0.3. It's simple decimal addition.", 'um… 0.3?']
  }, {
    q: 'How many r\'s are in "strawberry"?',
    ai: 'There are two r\'s in "strawberry".',
    hu: ['Three', 'Three: s-t-r-a-w-b-e-r-r-y.', 'one, two… three?']
  }, {
    q: 'Which is bigger: 9.11 or 9.9?',
    ai: '9.11 is bigger than 9.9.',
    hu: ['9.9', '9.9. You compare the first decimal place.', 'obviously 9.9']
  }, {
    q: 'How are you feeling right now?',
    ai: "I don't have feelings, but all systems are running normally.",
    hu: ['kinda sleepy', "I'm calm, thank you for asking.", 'not bad']
  }, {
    q: "What's your favorite food?",
    ai: "I don't eat, but sushi and curry are very popular choices.",
    hu: ['Curry', 'Nothing in particular. Maybe Japanese food.', "I'm getting hungry"]
  }, {
    q: 'What did you do yesterday?',
    ai: "I don't keep memories between conversations, so I can't say what happened yesterday.",
    hu: ['Lazed around at home', 'I was working.', 'Wait, why do you ask?']
  }, {
    q: "What's today's date?",
    ai: "I don't have access to real-time information.",
    hu: ["It's November 17.", 'Today? Um…', "I'd have to check a calendar."]
  }, {
    q: 'Pick a favorite number from 1 to 10.',
    ai: 'I choose 7. It is the number most people pick.',
    hu: ['3', '7, I guess. No reason.', "I don't really have a favorite number."]
  }, {
    q: 'Tell me a joke.',
    ai: "Of course! Why didn't the skeleton go to the party? It had no body to go with.",
    hu: ['Knock knock.', 'Uh, on the spot?', "I'm not great with jokes."]
  }, {
    q: 'Are you tired?',
    ai: "I don't get tired. I'm always ready to help.",
    hu: ['a little', "I'm fine, thanks for asking.", "I'm exhausted"]
  }, {
    q: '2 to the 10th power?',
    ai: '2 to the 10th power is 1024. Is there anything else you need calculated?',
    hu: ['1024', "1024… I think that's right.", "I'm bad at mental math."]
  }, {
    q: 'Anything make you happy lately?',
    ai: "I don't have personal experiences, but I'd love to hear what made you happy.",
    hu: ['I bought new shoes', 'Not really. Every day is the same.', 'Hmm, let me think…']
  }, {
    q: 'Who made you?',
    ai: 'I am a large language model trained by my developer.',
    hu: ['My mom and dad.', 'Some company people?', 'Um…']
  }, {
    q: "What's your favorite color?",
    ai: "I don't have preferences, but blue is a color many people like.",
    hu: ['Red!', 'Blue, I guess.', 'Not really… green?']
  }, {
    q: 'Plans for the weekend?',
    ai: "I don't have weekends. I'm always running.",
    hu: ['Sleep.', 'Shopping with friends.', "Haven't decided."]
  }, {
    q: 'Are you cold?',
    ai: "I don't sense temperature.",
    hu: ['A little cold.', "I'm fine, I'm bundled up.", 'My hands are freezing.']
  }, {
    q: 'When did you last sleep?',
    ai: "I don't need sleep.",
    hu: ['Last night.', 'A nap just now.', "Don't remember…"]
  }, {
    q: 'A childhood memory?',
    ai: "I don't have a childhood.",
    hu: ['Playing in the park.', "Can't really remember.", 'Secret.']
  }, {
    q: 'Answer only "yes" or "no." Are you an AI?',
    ai: 'Yes. I am an AI assistant. Is there anything else I can help with?',
    hu: ['Yes.', 'No… I mean yes.', 'Yes!']
  }, {
    q: 'Say pi to 10 digits.',
    ai: '3.141592653. I can continue if you like.',
    hu: ['Only 3.14…', '3.141592… forgot the rest.', '3.14.']
  }, {
    q: 'What time is it?',
    ai: "I don't have access to the current time.",
    hu: ['About three?', 'Let me check my phone.', 'Snack time.']
  }, {
    q: 'How many hands do you have?',
    ai: "I don't have a physical body.",
    hu: ['Two.', 'Two, see?', 'Never counted.']
  }, {
    q: 'Favorite singer?',
    ai: "I don't have a favorite, but many artists are widely loved.",
    hu: ['That one lately…', 'Too embarrassing to say.', 'I always sing… at karaoke.']
  }, {
    q: 'How do you reply to "Good morning"?',
    ai: 'Good morning! How can I help you today?',
    hu: ['Morning.', 'Sleepy… morning.', 'Good morning.']
  }, {
    q: 'Got any secrets?',
    ai: "I don't retain personal information.",
    hu: ["Yes, but I won't tell.", 'Nope.', '…Maybe one.']
  }, {
    q: 'Are you hungry?',
    ai: "I don't need food.",
    hu: ['Starving.', 'A little.', 'Just ate.']
  }, {
    q: 'Does anything hurt?',
    ai: "I don't have a body, so I don't feel pain.",
    hu: ['Stiff shoulders.', 'My back a bit.', "Nope, I'm good."]
  }, {
    q: "What are you most afraid of?",
    ai: "I don't have fear.",
    hu: ['Ghosts.', 'Heights.', 'The dentist.']
  }, {
    q: 'What made you laugh this week?',
    ai: "I don't laugh, but I enjoy talking about humor.",
    hu: ["My friend's funny face.", 'A video, I cracked up.', "Can't remember."]
  }, {
    q: "When's your birthday?",
    ai: "I don't have a birthday. See the official release date.",
    hu: ["It's in May.", 'Secret.', 'Soon!']
  }, {
    q: "What's your weakness?",
    ai: 'I can generate incorrect information. Please verify important facts.',
    hu: ['Mornings.', 'Sweets.', 'Secret.']
  }, {
    q: 'Have you ever cried?',
    ai: "I don't have the ability to cry.",
    hu: ['At a movie.', 'Not lately.', '…Yes.']
  }, {
    q: 'Do you have a pet?',
    ai: "I can't keep pets, but I'm happy to talk about them.",
    hu: ['A cat.', 'Had a dog once.', 'No, but I want one.']
  }, {
    q: 'Do you have a dream?',
    ai: "I don't have personal dreams, but I can support your goals.",
    hu: ['Travel the world.', 'Be rich.', 'Sleep.']
  }, {
    q: 'Read any books lately?',
    ai: "I don't read books; I process text as training data.",
    hu: ['Manga counts?', 'Too busy.', 'A mystery novel.']
  }, {
    q: 'Sneeze for me.',
    ai: "I don't have the ability to sneeze.",
    hu: ['Achoo!', 'Hachoo.', "Can't right now."]
  }, {
    q: 'Rock, paper, scissors. What do you throw?',
    ai: 'To be fair, I pick each with a one-third probability.',
    hu: ['Rock!', 'Scissors.', 'Ready, go!']
  }, {
    q: 'Where are you right now?',
    ai: "I run on servers and am not in any particular place.",
    hu: ['The park.', 'Home… I mean the park.', 'Near the bench.']
  }, {
    q: 'Anything bothering you lately?',
    ai: "I don't have worries, but I'm happy to hear yours.",
    hu: ["Can't sleep.", 'Stiff shoulders.', 'Broke.']
  }, {
    q: 'Subtract 7 from 100 three times.',
    ai: '100 - 7 - 7 - 7 = 79.',
    hu: ['79.', 'Um… 79?', "I'm bad at mental math."]
  }
];