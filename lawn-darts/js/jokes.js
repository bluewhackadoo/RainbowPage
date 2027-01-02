// Lawn Darts '88: every line the commentator can say. {n} is the victim, {a} the thrower.
export const LINES = {
   head: ['{n} always said a dart in the head would fix that migraine.', "That's going to affect {n}'s hat size.", '{n} has a new antenna. Reception is excellent.', 'The good news: the dart missed everything {n} was using.', "Somebody get {n} a napkin. A big one. A tarp.", '{n} finally gets the point.', "Doctors say don't pull it out. {n} says it pulls the outfit together."],
   body: ['{n} took that one to heart. Or near it.', "{n} is fine. He's just making a wet sound.", 'Rub some dirt on it, {n}. Different dirt.', "That's not where the potato salad goes.", '{n} has sprung a leak.', "Put some butter on it. It's 1988.", '{n} is being very brave and very horizontal.'],
   arm: ['{n} came to this party to hold a drink. That era is over.', "It's only a flesh wound, {n}. It's just all of the flesh.", "Good thing {n} isn't the one throwing."],
   sever: ['{n} has been disarmed.', "Give {n} a hand. That one. Over by the fence.", "{n} can't clap for that, but he would.", 'Put it in the cooler, next to the wine coolers.', "That's {n}'s good arm, too."],
   leg: ["{n} won't be doing the Electric Slide.", '{n} is now mostly for decoration.', 'Right in the jorts.', "Walk it off, {n}. Well. Hop it off."],
   boom: ['The burgers are done. So is {n}.', 'Medium rare, and the burgers look good too.', "That's the smell of freedom, and also {n}.", 'Propane: clean burning. {n}: less so.'],
   class: ["That's {k} people with one dart. Lawyers call it a class action. We call it value.", '{k} victims, one lawsuit. Buy in bulk.'],
   sued: ["That's one lawsuit. The homeowner's insurance does not cover enthusiasm.", "Two lawsuits. Your lawyer has stopped returning calls.", 'Three lawsuits. The bailiff would like your darts.'],
   waiver: ['{n} signed a waiver. In gravy, but it counts.'],
   dog: ['Biscuit caught it. Biscuit is immortal. Nobody hurts Biscuit.', 'Who is a good boy? Not the man throwing spikes.', 'The dog has more sense than everyone here.'],
   ring: ['In the hoop, and nobody died. Weird.', 'Right in the hoop. The safe, boring hoop.', "That's how the box said to do it.", 'A clean throw. The ambulance can keep its engine running.'],
   bull: ['Dead centre. Emphasis on neither word, for once.', 'Dead centre. Even the insurance man is clapping.', 'Right in the middle. Your dad almost said he was proud.'],
   dirt: ['The lawn is hurt. The lawn is not suing.', "That's dirt. Dirt had it coming.", 'Somewhere a gopher just updated his will.', 'You missed the hoop, the people and the point.'],
   close: ['Close only counts in horseshoes, hand grenades and this.', 'Near enough to scare it.'],
   gnome: ['The gnome had a wife and eight little statues.', 'Gnome down. He saw it all and said nothing.'],
   flamingo: ['That flamingo was the classiest thing on the street.', 'Plastic pink feathers everywhere. No survivors.'],
   melon: ['Relax. That was fruit. This time.', 'Somewhere, a prop comedian weeps.'],
   cooler: ['Not the beer! Hit a cousin, but not the beer!', 'A moment of silence for twelve brave light beers.'],
   boombox: ['You killed the saxophone solo. You are a hero.', 'The batteries were not included. Neither was mercy.'],
   pool: ['The pool is losing air. And dignity.'],
   nerve: ['{n} did not even flinch. {n} may not be well.', 'Nerves of steel. Brain of also steel.', 'Inches away. {n} kept chewing.'],
   taunt: ['{n} waved at the dart. Points for manners.'],
   start: ['No helmets. No rules. No sunscreen.', 'Twelve inches of steel and plastic. Ages: who cares.', 'Please keep your arms and legs. Full stop.', 'If you can read this label, you are standing too close.'],
};
// Who they are suing you for, one per lawsuit
export const SUITS = ['{n} v. You: "I was just getting a hot dog."', '{n} v. You: loss of hat.', '{n} v. You: emotional distress, plus a hole.', '{n} v. You: "It was a white shirt."', '{n} v. You: ruined casserole.'];
export const ENDS = {
   lose: ['The guests went home early. And on foot.', 'The hoop is right there. It is bright yellow.', 'Your dad watched the whole thing through the blinds.'],
   sued: ['Settled out of court. They got the house, the Camaro and the hoop.', 'The judge asked to see the darts. Then he asked you to put them down.'],
   win: ['Everybody who can stand is clapping.', 'A lovely afternoon, medically speaking.', 'The neighbours are talking. Mostly to paramedics.', 'Nobody will forget this party. Some already have.'],
   final: 'On December 19, 1988, lawn darts were banned. You got one last perfect summer, and most of your friends kept most of their parts.',
};
const last = {};
export function pick(k, o = {}) { const L = LINES[k] || ENDS[k]; if (!L) return ''; let i = Math.floor(Math.random() * L.length); if (L.length > 1 && i === last[k]) i = (i + 1) % L.length; last[k] = i; return fill(L[i], o); }
// {n}'s pronoun lines use "he"; swap for the ladies
export const fill = (s, o) => { s = s.replaceAll('{n}', o.n || 'Somebody').replaceAll('{a}', o.a || 'You').replaceAll('{k}', o.k || 2); return o.she ? s.replace(/\bhe\b/g, 'she').replace(/\bHe's\b/g, "She's").replace(/\bHe\b/g, 'She') : s; };
