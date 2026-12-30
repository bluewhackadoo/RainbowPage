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

// Each set of lines is dealt like a deck: none comes round again until all the others have been said, nor twice in a row.
const decks = new Map();
export function any(L) {
   const key = L.join('|'); let d = decks.get(key); if (!d) decks.set(key, d = { left: [], last: '' });
   if (!d.left.length) { d.left = L.filter(t => t !== d.last || L.length === 1).sort(() => Math.random() - .5); if (d.last && L.length > 1) d.left.unshift(d.last); }
   return d.last = d.left.pop();
}
// n is the hero's name for his kind: Warrior, Elf, Valkyrie, Wizard
export const SAY = {
   hungry: n => any([`${n} needs food. Badly.`, `${n} is hungry. And bleeding.`, `Someone feed the ${n}.`, `${n}, there is more of you on the floor than in you.`, `The ${n} looks pale.`, `Eat something, ${n}. Anything.`]),
   dying: n => any([`${n} is about to die!`, `The ${n} is dying.`, `${n}. Your life force is running out.`, `I have the ${n}’s page open.`, `One more blow, ${n}. That is all it takes.`, `Run, ${n}!`]),
   down: n => any([`The ${n} has fallen.`, `${n} is down. Help them, or do not.`, `One less to count. The ${n} is down.`, `The floor has the ${n} now.`, `Pick up your ${n}. You dropped one.`]),
   back: n => any([`The ${n} lives. For now.`, `Up you get, ${n}.`, `I had already crossed out the ${n}.`, `Back so soon, ${n}?`]),
   food: n => any([`${n} found the food.`, `${n} eats. Again.`, `That was not yours, ${n}.`, `Good, ${n}? It has been there since the siege.`, `The ${n} chews loudly.`]),
   potion: n => any([`${n} has a potion.`, `${n}, use your magic.`, `Something is glowing on your belt, ${n}.`, `${n} brews trouble.`]),
   empty: n => any([`${n} is out of potions.`, `No more magic, ${n}.`, `That was the last one, ${n}.`, `${n} shakes an empty flask.`]),
   level: n => any([`${n} grows stronger.`, `I have not seen the ${n} do that before.`, `The ${n} is learning. How tiresome.`, `Careful. The ${n} is getting good at this.`]),
   join: n => any([`Welcome, ${n}.`, `The ${n} joins us. How brave.`, `Another name for the book. ${n}.`]),
   brazier: () => any(['The light wakes them.', 'They saw that.', 'One more flame. Many more teeth.', 'Who lit that?', 'Now everyone knows where you are.', 'It has been dark here for a hundred years. They liked it.', 'Warm. For a moment.', 'The shadows just got shorter. And closer.', 'I would not stand in the light, if I were you.']),
   exit: () => any(['The way down is open.', 'Go down. If you dare.', 'There is always another floor.', 'The stairs are waiting.', 'Down you go. They all do.', 'You could still turn back. No? Down, then.']),
   hunt: () => any(['Something has your scent.', 'A champion is hunting you.', 'Do not look behind you.', 'It has been waiting for someone your size.']),
   curse: () => any(['You opened it. Of course you opened it.', 'That lid was the only thing holding them.', 'Greed. My favourite.', 'It was locked for a reason.']),
   ember: () => any(['An ember spent. Do not waste it.', 'Not yet. Stand up.', 'The fire vouches for you. Once.', 'Again, then.']),
   over: () => any(['All of you. How disappointing.', 'I will remember your names. Most of them.', 'The castle keeps what it kills.', 'So close. They always say so.', 'Come back. I have kept your place.']),
   act: (k, a) => [['The Gatekeeper cracks!', 'He is breaking. Finish it!'], ['The King burns hotter!', 'He has nothing left to burn!'], ['Death is paying attention.', 'Even Death can bleed!'], ['You hurt me.', 'Stop. Please. I only kept count.']][k][a - 1],
   weak: () => any(['Now! Strike!', 'It falters. Strike now!', 'It is winded. Hurry!', 'It cannot lift its arms. Now!']),
   fell: k => ['The gate is open.', 'Ash. Only ash.', 'Death is dead. Think about that.', 'Finally... quiet.'][k],
};
