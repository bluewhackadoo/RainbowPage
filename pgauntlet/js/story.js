// pGAUNTLET: the tale, and everything the Voice says.
// The arc: four wings, four fallen guardians, and a Voice that counts your wounds. On the last floor you learn whose it is.
export const INTRO = 'The castle’s last flame is split among four fallen guardians. Take it back.';
export const TALE = [
   ['Light the braziers. The castle must see you.', 'The gate closed behind you. It was not the wind.', 'Others came before you. They are still here.', 'The Gatekeeper swore that none would pass. He was the first to break his oath.'],
   ['One ember is yours. The King holds the next.', 'He burned his own court to keep warm.', 'Do not pity him. He would not let you leave.', 'The Burning King. He asked me for more light. I gave it.'],
   ['Below the fire, it is cold. Watch your step.', 'Every hero I ever counted is buried here.', 'You are asking who I am. Keep walking.', 'Death does not hate you. He is only tired of my lists.'],
   ['You should have stopped at Death.', 'I kept the flame safe. I kept it from everyone.', 'Turn back, and I will still say your names.', 'It was always my voice. Come, then. Let me count you one last time.'],
];
export const AWAKE = ['', 'A second ember. Your weapons wake.', 'A third ember. Your weapons burn brighter.', 'The last wing. Your weapons blaze like the dawn.'];
export const DAWN = ['The dawn returns', 'The Seraph is silent, and the flame is whole. But a castle this old needs a Voice. It has started to sound like yours.'];
export const AGAIN = 'The castle dreams again, and its dreams are darker.';

const any = L => L[Math.floor(Math.random() * L.length)];
// n is the hero's name for his kind: Warrior, Elf, Valkyrie, Wizard
export const SAY = {
   hungry: n => any([`${n} needs food. Badly.`, `${n} is hungry. And bleeding.`, `Someone feed the ${n}.`]),
   dying: n => any([`${n} is about to die!`, `The ${n} is dying.`, `${n}. Your life force is running out.`]),
   down: n => any([`The ${n} has fallen.`, `${n} is down. Help them, or do not.`, `One less to count. The ${n} is down.`]),
   back: n => any([`The ${n} lives. For now.`, `Up you get, ${n}.`]),
   food: n => any([`${n} found the food.`, `${n} eats. Again.`]),
   potion: n => any([`${n} has a potion.`, `${n}, use your magic.`]),
   empty: n => any([`${n} is out of potions.`, `No more magic, ${n}.`]),
   level: n => any([`${n} grows stronger.`, `I have not seen the ${n} do that before.`]),
   join: n => any([`Welcome, ${n}.`, `The ${n} joins us. How brave.`]),
   brazier: () => any(['The light wakes them.', 'They saw that.', 'One more flame. Many more teeth.']),
   exit: () => any(['The way down is open.', 'Go down. If you dare.']),
   hunt: () => any(['Something has your scent.', 'A champion is hunting you.']),
   ember: () => any(['An ember spent. Do not waste it.', 'Not yet. Stand up.']),
   over: () => any(['All of you. How disappointing.', 'I will remember your names. Most of them.', 'The castle keeps what it kills.']),
   act: (k, a) => [['The Gatekeeper cracks!', 'He is breaking. Finish it!'], ['The King burns hotter!', 'He has nothing left to burn!'], ['Death is paying attention.', 'Even Death can bleed!'], ['You hurt me.', 'Stop. Please. I only kept count.']][k][a - 1],
   weak: () => any(['Now! Strike!', 'It falters. Strike now!']),
   fell: k => ['The gate is open.', 'Ash. Only ash.', 'Death is dead. Think about that.', 'Finally... quiet.'][k],
};
