// ==========================================================================
// ARISE — Discipline Reset & Identity Engine
// Core Logic, Analytics Visualizers, Habit Engine & Data Persistence
// ==========================================================================

const JEND = '2026-12-31';
const STORAGE_KEY = 'arise_progress_v2';

const PROFILE = {
  name: 'Bayo',
  age: 23,
  goals: [
    'become a footballer (plays for church youth fellowship team)',
    'build a web design/Shopify & WordPress business',
    'pay off debt and become financially free',
    'grow a home farm/garden: moringa, turmeric, soursop, miracle leaf, ginger, plantain',
    'write books one day from his journals, for his family'
  ],
  struggles: [
    '10 years recovering from pornography/masturbation',
    'performance anxiety and shaking hands when watched or evaluated',
    'past bullying (called vibrator) tied to nervous-system sensitivity',
    'debt and financial pressure, trusting other people promises over diligence',
    'eating, then watching movies, then falling asleep watching (habit he wants to cut)'
  ],
  practices: [
    '50 push-ups daily',
    'journaling, saved as documents toward future books',
    'Bible study — Proverbs, Psalms, Romans, Ephesians',
    'learning chess',
    'HP EliteBook, builds Shopify/WordPress stores'
  ],
  faith: 'Christian; believes courage is staying despite fear, not the absence of fear; believes confidence comes after repeated obedience, not before it.'
};

const IDENTITY = [
  "You are not your shaking hands. You raised your grades from 2.90 to 3.70 after a bad first year. You already know how to rebuild.",
  "SwiftGlamour pays you every month to build their store. That's not luck. That's years of patience paying off.",
  "It's you versus you. No one else can win this for you. No one else can lose it for you either.",
  "You saw a disabled man sing with full confidence. You wrote it yourself: disability starts in the mind. So does confidence.",
  "The people you fear judging you are mostly in your head. You said it yourself — you feared being judged, not the task.",
  "Being afraid is normal. Fear is what happens when you let being afraid control you. You already wrote this down once.",
  "Debt made you feel like a slave. It did not make you one. You are still the man choosing to work and build.",
  "Knowledge plus action equals power. You don't need to know more about who you are. You need to act like you already know.",
  "You already changed once — from a boy who skipped class to play games, to a man who runs a real business. You can change again.",
  "Some mornings you feel like a stranger to yourself. That's normal, not a warning sign. Go do one small thing and you'll find yourself again.",
  "Your father wants a united family, not a divided one. Even wolves move in packs — strength shared, not carried alone. That's the house you come from.",
  "You mapped your own path from being afraid, to standing anyway, to seeing your fears exposed as lies. You are further along that path than you give yourself credit for.",
  "Confidence was never something you forced. It came from standing your ground again and again until your body stopped believing the lie.",
  "Your first paid job online paid you $15. You didn't stop there — Fiverr, then Upwork, then Shopify, until it became a real business.",
  "You blamed the laptop, then the PC, then the lack of money for tools. When you finally had all three, the real answer was patience — and you found that too.",
  "You let go of a relationship because you didn't see a future in it and wanted to focus on what you were building. That kind of clarity is rare. You already have it.",
  "You once believed everyone had to like you, and that failing meant you weren't enough. You wrote down that those are lies. Read that again until you believe it.",
  "You picked Proverbs 1:33 for yourself — whoever listens to God lives without fear. That's a promise you chose, not one forced on you.",
  "You already explained your own healing in plain terms — face the fear enough times and it loses its grip. You worked that out yourself, nobody handed it to you.",
  "A client contact went quiet after you sent a real proposal. That stung. It didn't stop you from sending the next one. That's the difference between disappointment and defeat.",
  "Shaking legs during a speech don't mean you have nothing to say. You already wrote that the fear was about being judged, not about the task. Naming it is already progress.",
  "The past matters less than the next right step. You wrote that yourself. There is always one next step, no matter how stuck things feel.",
  "You once wondered if wanting to play football was unrealistic. Today you play for your church team. Some 'unrealistic' dreams just take longer than you expect.",
  "You replaced 'I'm waiting for my luck' with 'I'm preparing for opportunities when they come.' That's not just nicer wording. That's a different way of living.",
  "You still hear whispers of judgment in your head sometimes. You already wrote that those whispers are lies, and that you're not fighting them by yourself.",
  "You wrote that courage is showing up while still afraid, not waiting for the fear to disappear first. Do the thing while you're still shaking. That still counts.",
  "Yesterday is gone. Tomorrow isn't guaranteed. You already know today is the only day you actually get to use.",
  "The more you walk with God, the more the lies you believed get exposed. You wrote that yourself. It's still working, even on the days it doesn't feel like it.",
  "You did the math yourself: at 23, you've only lived a quarter of a long life. There's no need to panic about being behind.",
  "Confidence isn't pretending the fear isn't there. It's trusting what's true more than what you feel in the moment. You wrote that down once — read it again when you forget.",
  "Some people live a hundred years far from God. Others live twenty years knowing Him deeply. You already believe length was never the real measure."
];

const PROMPTS = [
  "Nobody in church is watching you. They're fighting their own silent war. What would you do today if you truly believed that?",
  "You said you're full of surprises. Name one thing you've been hiding from yourself that you're actually capable of.",
  "What's one fear you've been calling 'being realistic'?",
  "If the version of you from 6 months ahead came back, what's the first thing he'd tell you to stop doing?",
  "What does the man you want to become do at 2pm when he's bored and alone?",
  "You've relapsed. You've restarted. What does that tell you about who you actually are?",
  "Discipline isn't motivation. What's one thing you can do today that doesn't require feeling ready?",
  "What are you escaping when you pick up your phone with no purpose?",
  "A slip is not a slide. You logged it. You're back. What's the very next small action?",
  "The man you're becoming doesn't need a perfect past. He just needs the next right move.",
  "Paul said 'I do what I don't want to do.' He still wrote most of the New Testament. What does that tell you?",
  "Shame wants you to hide. Accountability wants you to grow. Which one are you choosing today?",
  "Your trembling hand held a pen in school. What did it draw? That was still you.",
  "The moringa is growing in your yard. What else is right in front of you that you're not using?",
  "When you are alone and calm, you are exactly who you want to be. What would it mean to bring that person into the world?",
  "Fifty push-ups a day is not exercise. It is a man speaking to his own body: I am not done becoming.",
  "What would change tomorrow if you slept before midnight every night for 30 days?",
  "God said the fruit is for you. What else has He put in your environment that you haven't used yet?",
  "You said the debt makes you feel like a slave. What's one thing today that's fully in your control, debt or not?",
  "After eating tonight, what will you do instead of reaching for a movie?",
  "You learned web design, Shopify, WordPress, football — none of that came easy at first. What does that prove about chess, or anything else you're starting now?"
];

const DEFAULT_HABITS = [
  { id: 'ondo', n: 'Learn Ondo language', s: 'Priority — a few new words or phrases today', avg: '1-2 new words', block: 'morning' },
  { id: 'prayer', n: 'Prayer / quiet reflection', s: 'Set your mind before the day begins', avg: '2 min short prayer', block: 'morning' },
  { id: 'water_morning', n: 'Drink 1 bottle of water (Morning)', s: 'Hydrate first thing — 1st of 3 daily bottles', avg: 'Half bottle / 1 glass', block: 'morning' },
  { id: 'pushups', n: '50 Push-ups', s: 'Chest, arms & upper body power', avg: '20-25 push-ups', block: 'morning' },
  { id: 'situps', n: '50 Sit-ups / Crunches', s: 'Abs & core strength — controlled reps', avg: '20-25 sit-ups', block: 'morning' },
  { id: 'squats', n: '50 Squats', s: 'Legs & lower foundation — full depth squats', avg: '20-25 squats', block: 'morning' },
  { id: 'water_afternoon', n: 'Drink 1 bottle of water (Afternoon)', s: 'Stay sharp midday — 2nd of 3 daily bottles', avg: 'Half bottle / 1 glass', block: 'midday' },
  { id: 'study', n: 'Skill study / Shopify', s: '30 min — anything that compounds your craft', avg: '10-15 min focused study', block: 'midday' },
  { id: 'wisdombooks', n: 'Daily dose of wisdom books', s: 'A portion of Proverbs, Psalms, or wisdom literature', avg: '3 verses / 1 short passage', block: 'evening' },
  { id: 'reading', n: '10 pages of a book', s: 'Any book that builds your character or skill', avg: '3-5 pages (even 1 > 0)', block: 'evening' },
  { id: 'journal', n: '10 min journaling', s: "Write it down, don't just keep it in your head", avg: '3-5 min / a few lines', block: 'evening' },
  { id: 'chess', n: 'Chess practice', s: 'A puzzle or a match — just keep learning tactical foresight', avg: '1 quick puzzle', block: 'evening' },
  { id: 'reflect', n: '10 min quiet reflection', s: 'Quiet. No phone. Just you and God.', avg: '3-5 min stillness', block: 'evening' },
  { id: 'water_night', n: 'Drink 1 bottle of water (Night)', s: 'Finish hydrated — 3rd of 3 daily bottles', avg: 'Half bottle / 1 glass', block: 'night' },
  { id: 'nomovie', n: 'No movie-into-sleep tonight', s: 'Eat, then walk away from the screen', avg: 'Delayed screen / stopped early', block: 'night' },
  { id: 'noporn', n: 'No porn · No masturbation', s: 'The battle that matters most tonight', avg: 'Resisted urges & reset fast', block: 'night' }
];

const TBLOCKS = {
  morning: { label: 'MORNING', color: '#F59E0B' },
  midday: { label: 'AFTERNOON', color: '#10B981' },
  evening: { label: 'EVENING', color: '#6366F1' },
  night: { label: 'NIGHT', color: '#8B5CF6' }
};

const BLOCKS = [
  { id: 'morning', label: 'MORNING', color: '#F59E0B', tasks: ['Wake up at same time', '1 bottle of water', 'Prayer / quiet reflection', 'Cold shower or splash water on face', '50 push-ups / 50 sit-ups / 50 squats'] },
  { id: 'midday', label: 'AFTERNOON', color: '#10B981', tasks: ['1 bottle of water', 'Deep work / client stores session', 'Shopify course (30 min)'] },
  { id: 'evening', label: 'EVENING', color: '#6366F1', tasks: ['Reading (10 pages)', '10 min journaling', '10 min reflection', 'Chess puzzle'] },
  { id: 'night', label: 'NIGHT', color: '#8B5CF6', tasks: ['1 bottle of water', 'Wash face + moisturize', 'Eat, then walk away from screens — no movie into sleep', 'Phone outside the bedroom', 'Screens off 30 min before bed', 'Sleep before midnight'] }
];

const REWARD_MILESTONES = [
  { id: 'streak_3', type: 'streak', target: 3, icon: '🔥', title: '3-Day Spark', msg: 'You broke the inertia and showed up 3 days in a row. Keep stacking!' },
  { id: 'streak_7', type: 'streak', target: 7, icon: '⚡', title: '7-Day Warrior', msg: 'A full week of showing up! You are building real, undeniable momentum.' },
  { id: 'streak_10', type: 'streak', target: 10, icon: '🛡️', title: '10-Day Unbreakable', msg: '10 DAYS CONSISTENT! Most people quit before day 10 — you are that guy who keeps going.' },
  { id: 'streak_14', type: 'streak', target: 14, icon: '⚔️', title: '14-Day Fortnight', msg: 'Two full weeks locked in. Discipline is turning into your natural default.' },
  { id: 'streak_21', type: 'streak', target: 21, icon: '🧠', title: '21-Day Neural Rewire', msg: 'Three straight weeks! Your brain is physically rewiring around your new standard.' },
  { id: 'streak_30', type: 'streak', target: 30, icon: '👑', title: '30-Day Monthly King', msg: 'A full month of mastery! This is no longer hype — this is who you are.' },
  { id: 'streak_60', type: 'streak', target: 60, icon: '💎', title: '60-Day Iron Will', msg: 'Two whole months clean & consistent. Pressure came and you refused to fold.' },
  { id: 'streak_90', type: 'streak', target: 90, icon: '🦅', title: '90-Day Transformed', msg: 'Quarter-year mastery achieved. The old version of you no longer runs the show.' },
  { id: 'month_active_10', type: 'month_active', target: 10, icon: '🌟', title: '10+ Active Days This Month', msg: 'You showed up at least 10 days this month — consistency compounds fast!' },
  { id: 'month_gold', type: 'month_score', target: 75, icon: '🥇', title: 'Gold Month (75%+ Score)', msg: 'Over 75% consistency this month! Elite execution and self-respect.' }
];

const SPIRITUAL = [
  { phase: 1, passages: [
    { id: 'gen1', ref: 'Genesis 1-3', note: 'Where you came from + why everything feels broken' },
    { id: 'ps139', ref: 'Psalm 139', note: 'You are not random, you are designed' },
    { id: 'jer1', ref: 'Jeremiah 1:4-10', note: 'Purpose before birth' },
    { id: 'eph1', ref: 'Ephesians 1', note: 'Your identity in Christ — read slowly' },
    { id: '1pet2', ref: '1 Peter 2:9', note: 'Who you are now' }
  ]},
  { phase: 2, passages: [
    { id: '2tim1', ref: '2 Timothy 1:7', note: 'You quoted it — now understand it' },
    { id: 'phil4', ref: 'Philippians 4:4-9', note: 'The practical system to kill anxiety' },
    { id: 'isa41', ref: 'Isaiah 41:10', note: "God's response to fear" },
    { id: 'rom12', ref: 'Romans 12:1-2', note: 'Transformation happens in the mind' },
    { id: 'ps23', ref: 'Psalm 23', note: 'Security, not hype' }
  ]},
  { phase: 3, passages: [
    { id: 'mat6', ref: 'Matthew 6:25-33', note: 'Seek first... not results first' },
    { id: 'luk10', ref: 'Luke 10:38-42', note: 'Martha vs Mary — doing vs being' },
    { id: 'joh15', ref: 'John 15', note: 'Connection to the source' },
    { id: 'hos6', ref: 'Hosea 6:6', note: 'God wants relationship, not empty actions' },
    { id: 'mat7', ref: 'Matthew 7:21-23', note: 'The warning — read it carefully' }
  ]},
  { phase: 4, passages: [
    { id: 'gal5', ref: 'Galatians 5:16-26', note: 'The war inside you' },
    { id: 'rom7', ref: 'Romans 7', note: "Paul himself struggled — you're not crazy" },
    { id: 'rom8', ref: 'Romans 8', note: 'Victory over that struggle' },
    { id: 'col3', ref: 'Colossians 3', note: 'Practical way to live it out' }
  ]}
];

const MCATS = {
  fear: { label: 'Fear & Anxiety', color: '#6366F1', dot: '#6366F1' },
  identity: { label: 'Identity', color: '#F59E0B', dot: '#F59E0B' },
  rewire: { label: 'Body & Brain', color: '#10B981', dot: '#10B981' },
  bounce: { label: 'Bounce Back', color: '#EF4444', dot: '#EF4444' },
  consistency: { label: 'Consistency', color: '#8B5CF6', dot: '#8B5CF6' }
};

const MT = [
  { id: 'm1', cat: 'fear', title: "Your fear is not a personality flaw.", truth: "You didn't 'become weak.' Your nervous system was trained over years to associate being seen with danger. It learned: attention = threat, speaking = embarrassment. So it protects you by shutting you down. That shaking, that blank mind? Your system doing its job too well. It's not you failing. It's conditioning.", reflect: "What's one specific moment from the past that taught your body being seen is dangerous? Name it." },
  { id: 'm2', cat: 'fear', title: "You can't think your way out of a feeling your body learned.", truth: "The fear doesn't live in your logic. It lives in your nervous system. That's why 'I know I'm safe' doesn't stop the shaking. Your thinking brain can know you're fine. Your survival brain doesn't care — it fires before you can think. You don't fight it. You retrain it through repetition.", reflect: "Next time fear hits, instead of arguing with it — what if you just said: 'Yeah, I expected you.' How does that change things?" },
  { id: 'm3', cat: 'rewire', title: "Your brain has two systems. Only one listens to you.", truth: "Thinking brain: logic, intention — 'I'm safe.' Survival brain: automatic, faster than thought. When you're exposed, the survival system takes over. Heart races. Hands shake. Mind blanks. That system doesn't ask for permission. You don't beat it by willpower. You train it the same way it was trained against you — through repetition.", reflect: "What's one small daily action that would start feeding the survival brain new evidence that you're safe?" },
  { id: 'm4', cat: 'rewire', title: "Porn doesn't just affect your urges. It rewires your baseline.", truth: "Years of compulsive use trains the brain toward easy dopamine. Real-world effort becomes harder. Anxiety increases because the brain constantly expects a shortcut. Confidence erodes not from laziness — but from a nervous system accustomed to reward without discomfort. You can't fix confidence while feeding that loop daily.", reflect: "What's one thing in your real life that got harder to enjoy because the brain got used to something easier?" },
  { id: 'm5', cat: 'identity', title: "You are not the version of you that's been conditioned.", truth: "The version of you that hides, shakes, and goes quiet — that's a trained response, not your identity. The fact that you speak well in private, think clearly, and want change proves the real version is already there. It's just buried under conditioning and habits. You are not broken. You are untrained.", reflect: "Who were you before you learned to make yourself small? What do you remember about that version?" },
  { id: 'm6', cat: 'identity', title: "Being seen is not the same as being judged.", truth: "Your brain learned to treat visibility as a threat. Most people are too caught up in their own inner noise to scrutinize you the way you fear. The judgment you're hiding from mostly exists inside you, not outside. The audience isn't as large or as harsh as your nervous system believes.", reflect: "Think of the last time you judged someone harshly just for existing in a room. Did that actually happen?" },
  { id: 'm7', cat: 'bounce', title: "A slip is data, not a verdict.", truth: "Every relapse, every missed day — it's not proof that you're weak. It's information. What was happening before it? What time of day? What emotion? What trigger? The person who logs it honestly and asks those questions is further along than the person who pretends it didn't happen.", reflect: "What pattern do you notice about when you slip? Be specific — time, mood, what preceded it." },
  { id: 'm8', cat: 'bounce', title: "Paul said: I do what I don't want to do. He still wrote most of the New Testament.", truth: "Romans 7 is Paul describing his own internal war — doing the thing he hates, not doing the thing he loves. He didn't resolve it through willpower. He resolved it through identity shift. He named it. He got back up. He didn't let the struggle define his output.", reflect: "What would change if you stopped seeing your struggle as your identity and started seeing it as just the war — one you're still fighting?" },
  { id: 'm9', cat: 'bounce', title: "The man who falls and gets back up is stronger than the man who never fell.", truth: "Every reset builds resilience if you use it right. The fall is not the end of the story — the return is. What makes a man is not whether he stayed clean for 6 months straight. It's whether, after the slip at 3am, he woke up the next morning and did the first habit anyway. That's character.", reflect: "After your last slip, how fast did you get back up? What could you do to make that window shorter next time?" },
  { id: 'm10', cat: 'consistency', title: "Confidence comes after the reps. Not before.", truth: "You're waiting to feel ready before you act. That's the trap. Confidence is the result of doing the thing you were afraid of, enough times, and surviving it. The feeling follows the action — never the other way. The man waiting to feel ready will wait forever.", reflect: "Name one thing you've been postponing until you feel ready. What's the smallest possible version you could do today?" },
  { id: 'm11', cat: 'consistency', title: "Motivation is a guest. Discipline is the house.", truth: "You can't build anything on motivation because motivation leaves whenever it wants. It depends on mood, sleep, circumstances. Discipline is what runs the system when motivation is gone. The days you don't feel it and show up anyway are the ones that build the most.", reflect: "What's one habit you'd do today even if you felt terrible? That's where your real foundation is." },
  { id: 'm12', cat: 'rewire', title: "The wiring can be changed. Not by decision — by reps.", truth: "Exposure isn't about not feeling fear. It's about staying in the discomfort long enough for your brain to update: 'Nothing bad happened.' At first 100% fear. After reps: 70% to 40% to 10%. Eventually the trigger doesn't fire the same way. Not because you decided to be calm. Because your brain accumulated enough evidence.", reflect: "Think about one thing you're already not afraid of that you once were. How did that shift happen?" },
  { id: 'm13', cat: 'identity', title: "You can't hate yourself into becoming someone better.", truth: "Self-criticism feels productive because it's intense. But intensity is not the same as effectiveness. Self-compassion after failure leads to more effort and fewer future slips than self-punishment does. The internal voice that calls you weak is not your coach. It's the same system trying to keep you small.", reflect: "What would you tell a close friend who was going through exactly what you're going through right now?" },
  { id: 'm14', cat: 'consistency', title: "The reps you do when nobody is watching are the ones that change you.", truth: "Nobody will see you pray at 6am. Nobody will see you put the phone down and pick up a book. Nobody will see you do the 50 push-ups when you're exhausted. But your nervous system sees every rep. Your brain records every time you chose the harder thing. Character is built in private.", reflect: "What's one thing you do consistently in private that the best version of you would do? Build on that." },
  { id: 'm15', cat: 'fear', title: "Shame wants you to hide. Growth wants you to show up.", truth: "After a slip, shame says: stay quiet, disappear, you don't deserve to be here. That voice is a liar. Shame keeps the loop running by isolating you. Growth says: log it, name it, show up the next morning, do the first habit anyway. The antidote to shame isn't perfection. It's accountability followed by action.", reflect: "What does shame usually tell you to do after a hard day? What would accountability tell you to do instead?" },
  { id: 'm16', cat: 'rewire', title: "Your brain is not fixed. It is always updating.", truth: "Every time you avoid, the avoidance pathway gets stronger. Every time you stay in the discomfort, the 'nothing bad happened' pathway gets built. You are not locked into who you are today. You are building tomorrow's default responses right now with every decision you make.", reflect: "What is one thing you've already changed about yourself in the last few years — proof that your brain updates?" },
  { id: 'm17', cat: 'bounce', title: "You don't need a perfect past. You need the next right move.", truth: "The idea that you have to start clean to matter is a trap. The slate doesn't need to be blank for today to count. You relapsed yesterday and did 5 habits today? That is the story of a man becoming. Progress is not a straight line. It's a direction. Stay pointed the right way.", reflect: "If this week didn't count toward anything, what would you do differently? Now ask yourself why it actually does count." },
  { id: 'm18', cat: 'identity', title: "The trembling hand is not the whole story.", truth: "They called you 'vibrator.' Children mock what they don't understand. But biology is not morality. A nervous system more sensitive than average picks up more — more emotion, more awareness, more creativity. The same wiring that shakes in crowds is the wiring that makes you feel things deeply. That is not a defect. That is design.", reflect: "What has your sensitivity allowed you to notice, feel, or understand that others might have missed?" },
  { id: 'm19', cat: 'consistency', title: "Small and daily beats big and occasional every time.", truth: "Your brain changes through frequency, not intensity. One massive effort every two weeks builds less than one small rep every day. The body learns through repetition — not episodes. These habits aren't goals. They're reps on a machine that rewires you.", reflect: "What is one action so small that even on your worst day you could still do it? That's your non-negotiable." },
  { id: 'm20', cat: 'fear', title: "You are not escaping fear. You are training it.", truth: "The goal was never to become a person who feels no fear. The goal is to become a person who acts in spite of it, repeatedly, until the nervous system updates its threat assessment. Every time you show up shaking and do it anyway — you are not just surviving. You are training. The next rep will be 1% easier.", reflect: "What would it look like to treat your fear as a training partner, not an enemy?" }
];

const FQ = [
  "A tree that survives a storm grows roots you cannot see. Your shaking hands are not weak. They have already survived a lot.",
  "God put moringa and turmeric in your yard before you needed them. He gave you strength before you needed that too.",
  "The boys who mocked you didn't understand you. You feel things deeply. That is not a flaw. That is how you were made.",
  "Your hand shakes because you feel more than most people do. Don't ask God to remove that. Ask Him what it's for.",
  "Fifty push-ups a day is not just exercise. It's you telling your body: I am still becoming a stronger man.",
  "Soil doesn't rush the seed. It just holds it and waits. You are in that season now. It's not failure. It's growth happening quietly.",
  "Six months from now, a different man will look back at you. Choose today who that man will be.",
  "You called your debt a cage. Even in a cage, a man can still build the key out. Keep building.",
  "You once dreamed with a broken pink laptop. Now you build with a real one. Keep going — the next win is already on its way.",
  "Chess doesn't punish you for being new. It only punishes you for standing still. Make your next move."
];

const RECORDING_QUOTES = [
  { q: 'At first, you choose a partner based on appearance, until you realize children are raised based on values.', t: 'Relationships' },
  { q: 'No amount of success can compensate for failure at home.', t: 'Work & Achievement' },
  { q: 'If people took back the pain they caused you, you would lose the strength you gained.', t: 'Resilience & Healing' },
  { q: 'The average of five is real. Look at the five people you spend the most time with.', t: 'Life Wisdom' },
  { q: 'The magic you are looking for is in the work you are avoiding.', t: 'Work & Diligence' },
  { q: 'Your world is not going to end because you do not have a fixed income. Something else will work out.', t: 'Life Wisdom' },
  { q: 'Sometimes when you are in a dark place, you think you have been buried, but actually you have been planted.', t: 'Faith & Growth' },
  { q: 'The world does not care about your potential. It cares about what you have done.', t: 'Action & Execution' },
  { q: 'Worry is the ultimate bully. It takes everything and gives nothing.', t: 'Mindset' },
  { q: 'When you get up in the morning, remember what you promised yourself at night.', t: 'Discipline' },
  { q: 'To have what you never had, you have to do what you never did.', t: 'Transformation' },
  { q: 'The rocket loses ninety percent of its fuel during takeoff. The beginning is always the hardest.', t: 'Patience' },
  { q: 'Defeat is not declared when you fall down. It is declared when you refuse to get back up.', t: 'Resilience' },
  { q: 'Time is your most valuable resource. There are no refunds for the time you waste.', t: 'Priorities' },
  { q: 'Slow success builds character. Fast success builds ego.', t: 'Character' },
  { q: 'The easiest way to destroy your self-confidence is to constantly break the promises you make to yourself.', t: 'Integrity' },
  { q: 'You are the only person you can control. Master your own mind first.', t: 'Self-Control' },
  { q: 'When you react, you lose power. When you respond with calm, you keep power.', t: 'Wisdom' },
  { q: 'Perfectionism is a disease. Procrastination is a disease. Action is the cure.', t: 'Execution' },
  { q: 'Fix your body before you fix anything else. Physical discipline trains mental fortitude.', t: 'Physical Mastery' },
  { q: 'When you build in silence, no one knows where to attack.', t: 'Focus' }
];

const PROVERBS_VERSES = [33,22,35,27,23,35,27,36,18,32,31,28,25,35,33,33,28,24,29,30,31,29,35,34,28,28,27,28,27,33,31];
const PROVERBS_TOTAL = 915;

function proverbsRef(pos) {
  let acc = 0;
  for (let c = 0; c < PROVERBS_VERSES.length; c++) {
    if (pos <= acc + PROVERBS_VERSES[c]) {
      return (c + 1) + ':' + (pos - acc);
    }
    acc += PROVERBS_VERSES[c];
  }
  return '31:31';
}

function def() {
  return {
    wins: [],
    manualWins: [],
    cleanDays: [],
    winMode: 'clean_day',
    habitClickTarget: 1,
    streak: 0,
    totalMins: 0,
    checked: [],
    halfChecked: [],
    todos: { morning: [], midday: [], evening: [], night: [] },
    habitMisses: {},
    habitDoneByDay: {},
    habitHalfByDay: {},
    habits: DEFAULT_HABITS.map(h => ({ ...h })),
    autoSave: true,
    unlockedRewards: [],
    reviews: [],
    spRead: [],
    relapses: [],
    mindRead: [],
    mindExpanded: [],
    mindIdx: 0,
    lastExport: null,
    lastCheckedDate: null,
    recentQuotes: [],
    programs: [],
    proverbsVerse: 0,
    proverbsLastMarkedDate: null,
    proverbsDates: [],
    cachedQuoteText: null,
    cachedQuoteDate: null,
    meditatedVerses: [],
    verseDailyIndex: 0,
    wisdomSessionOffset: 0,
    wisdomUserOffset: 0,
    growthHorizon: 'daily'
  };
}

function migrateState(state) {
  if (!Array.isArray(state.habits)) {
    state.habits = DEFAULT_HABITS.map(h => ({ ...h }));
  } else {
    // Migrate legacy single 'water' habit to 3 spread-out water habits if still present unmodified
    const legacyWaterIdx = state.habits.findIndex(h => h.id === 'water');
    if (legacyWaterIdx > -1) {
      const morningWater = DEFAULT_HABITS.find(h => h.id === 'water_morning');
      const afternoonWater = DEFAULT_HABITS.find(h => h.id === 'water_afternoon');
      const nightWater = DEFAULT_HABITS.find(h => h.id === 'water_night');
      state.habits.splice(legacyWaterIdx, 1);
      if (morningWater && !state.habits.some(h => h.id === 'water_morning')) state.habits.splice(2, 0, { ...morningWater });
      if (afternoonWater && !state.habits.some(h => h.id === 'water_afternoon')) state.habits.splice(6, 0, { ...afternoonWater });
      if (nightWater && !state.habits.some(h => h.id === 'water_night')) state.habits.push({ ...nightWater });
    }
    // Backfill default avg hints for existing default habits
    state.habits.forEach(h => {
      if (!h.avg) {
        const match = DEFAULT_HABITS.find(dh => dh.id === h.id);
        if (match && match.avg) h.avg = match.avg;
      }
    });
  }
  if (!Array.isArray(state.wins)) state.wins = [];
  if (!Array.isArray(state.manualWins)) state.manualWins = state.wins.slice();
  if (!Array.isArray(state.cleanDays)) state.cleanDays = [];
  if (!state.winMode) state.winMode = 'clean_day';
  if (state.habitClickTarget == null) state.habitClickTarget = 1;
  if (!Array.isArray(state.checked)) state.checked = [];
  if (!Array.isArray(state.halfChecked)) state.halfChecked = [];
  if (!state.habitDoneByDay) state.habitDoneByDay = {};
  if (!state.habitHalfByDay) state.habitHalfByDay = {};
  if (!state.habitMisses) state.habitMisses = {};
  if (!Array.isArray(state.unlockedRewards)) state.unlockedRewards = [];
  if (typeof state.autoSave !== 'boolean') state.autoSave = true;
  return state;
}

function getActiveHabits() {
  return Array.isArray(S.habits) ? S.habits : DEFAULT_HABITS;
}

function escapeHtml(str) {
  return String(str || '').replace(/[&<>"']/g, ch => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
  }[ch]));
}

function hasWS() {
  return typeof window.storage !== 'undefined' && window.storage && typeof window.storage.get === 'function';
}

async function load() {
  if (hasWS()) {
    try {
      const r = await window.storage.get('progress', false);
      if (r) return migrateState(Object.assign(def(), JSON.parse(r.value)));
    } catch (e) {}
  }
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? migrateState(Object.assign(def(), JSON.parse(raw))) : migrateState(def());
  } catch (e) {
    return migrateState(def());
  }
}

let hasUnsavedChanges = false;

async function save(force = false) {
  if (!force && S.autoSave === false) {
    hasUnsavedChanges = true;
    updAutoSaveUI();
    return;
  }

  if (hasWS()) {
    try {
      await window.storage.set('progress', JSON.stringify(S), false);
    } catch (e) {
      console.error('window.storage save failed:', e);
    }
  }
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(S));
  } catch (e) {
    console.error('localStorage save failed:', e);
  }
  hasUnsavedChanges = false;
  updAutoSaveUI();
  updBK();
}

function updAutoSaveUI() {
  const isOn = S.autoSave !== false;
  const pill = document.getElementById('autosave-pill');
  const lbl = document.getElementById('autosave-label');
  const manualBtn = document.getElementById('manual-save-btn');
  const settingsBtn = document.getElementById('settings-autosave-btn');

  if (pill) pill.classList.toggle('active', isOn);
  if (lbl) lbl.textContent = isOn ? 'Auto-Save ON' : (hasUnsavedChanges ? 'Auto-Save OFF*' : 'Auto-Save OFF');
  if (manualBtn) manualBtn.style.display = (!isOn && hasUnsavedChanges) ? 'inline-flex' : 'none';
  if (settingsBtn) {
    settingsBtn.textContent = isOn ? 'ON' : 'OFF';
    settingsBtn.classList.toggle('active', isOn);
  }
}

function toggleAutoSave() {
  S.autoSave = !(S.autoSave !== false);
  save(true);
  showToast(S.autoSave ? 'Auto-Save ON ✓ Every tap saves instantly.' : 'Auto-Save OFF — use Save button to store changes.');
}

function manualSaveNow() {
  save(true);
  showToast('All changes saved ✓');
}

let S = migrateState(def());
let urgeOpen = false;
let tInt = null;
let tSecs = 600;
let mFil = 'all';
let currentVerseSec = 'all';
let verseSearchQuery = '';
let identitySessionOffset = 0;
let rqSessionOffset = 0;
let currentGrowthHorizon = 'daily';
let wisdomSessionOffset = 0;
let vaultThemeFilter = 'all';
let currentFocusHubTab = 'wisdom';
let promptSessionOffset = 0;
let manageHabitsMode = false;
let newHabitBlock = 'morning';

const today = new Date().toISOString().slice(0, 10);

function updBK() {
  const el = document.getElementById('bknote');
  if (el) {
    const l = S.lastExport ? new Date(S.lastExport).toLocaleDateString() : 'never';
    const modeNote = S.autoSave !== false ? 'Auto-saves on every tap.' : 'Manual save mode active.';
    el.textContent = 'Last export: ' + l + ' \u00b7 ' + modeNote;
  }
}

function autoClose() {
  if (!S.habitDoneByDay) S.habitDoneByDay = {};
  if (!S.habitHalfByDay) S.habitHalfByDay = {};
  const lcd = S.lastCheckedDate;
  if (lcd && lcd !== today) {
    if (S.checked && S.checked.length > 0) {
      S.habitDoneByDay[lcd] = S.checked.slice();
      S.checked = [];
    }
    if (S.halfChecked && S.halfChecked.length > 0) {
      S.habitHalfByDay[lcd] = S.halfChecked.slice();
      S.halfChecked = [];
    }
  }
  S.lastCheckedDate = today;
  save(true);
}

// ==========================================================================
// UNIFIED SCORING, STREAK & CONSISTENCY REWARDS ENGINE
// ==========================================================================
function formatScore(val) {
  return Number.isInteger(val) ? String(val) : val.toFixed(1);
}

function getDayHabitArrays(dateStr) {
  if (dateStr === today) {
    return {
      fullIds: Array.isArray(S.checked) ? S.checked : [],
      halfIds: Array.isArray(S.halfChecked) ? S.halfChecked : [],
      missIds: (S.habitMisses && S.habitMisses[today]) || []
    };
  }
  return {
    fullIds: (S.habitDoneByDay && S.habitDoneByDay[dateStr]) || [],
    halfIds: (S.habitHalfByDay && S.habitHalfByDay[dateStr]) || [],
    missIds: (S.habitMisses && S.habitMisses[dateStr]) || []
  };
}

function getDayScore(dateStr) {
  const activeHabits = getActiveHabits();
  const activeIds = new Set(activeHabits.map(h => h.id));
  const { fullIds, halfIds } = getDayHabitArrays(dateStr);

  const uniqueFull = new Set(fullIds.filter(id => activeIds.has(id)));
  const uniqueHalf = new Set(halfIds.filter(id => activeIds.has(id) && !uniqueFull.has(id)));

  const fullCount = uniqueFull.size;
  const halfCount = uniqueHalf.size;
  const score = fullCount + halfCount * 0.5;
  const total = activeHabits.length;
  const pct = total > 0 ? Math.min(100, Math.round((score / total) * 100)) : 0;

  return {
    score,
    fullCount,
    halfCount,
    total,
    pct,
    hasActivity: score > 0
  };
}

function getFirstTrackedDate() {
  const candidates = [today];
  (S.wins || []).forEach(d => { if (d) candidates.push(d); });
  Object.keys(S.habitDoneByDay || {}).forEach(d => { if ((S.habitDoneByDay[d] || []).length) candidates.push(d); });
  Object.keys(S.habitHalfByDay || {}).forEach(d => { if ((S.habitHalfByDay[d] || []).length) candidates.push(d); });
  candidates.sort();
  return candidates[0] || today;
}

function getScoreGrade(pct) {
  if (pct >= 90) return 'S (Elite)';
  if (pct >= 80) return 'A+';
  if (pct >= 70) return 'A';
  if (pct >= 55) return 'B';
  if (pct >= 35) return 'C';
  return 'Starter';
}

function getMonthTier(pct) {
  if (pct >= 90) return '💎 Diamond';
  if (pct >= 75) return '🥇 Gold';
  if (pct >= 60) return '🥈 Silver';
  if (pct >= 40) return '🥉 Bronze';
  return '🌱 Building';
}

function getPeriodConsistency(startDateStr, endDateStr) {
  const firstTracked = getFirstTrackedDate();
  const effectiveStart = startDateStr > firstTracked ? startDateStr : firstTracked;
  if (effectiveStart > endDateStr) {
    return { avgPct: 0, wins: 0, activeDays: 0, dayCount: 0, grade: 'Starter', tier: '🌱 Building', totalScore: 0 };
  }

  let sumPct = 0;
  let wins = 0;
  let activeDays = 0;
  let dayCount = 0;
  let totalScore = 0;

  const cur = new Date(effectiveStart + 'T12:00:00');
  const end = new Date(endDateStr + 'T12:00:00');

  while (cur <= end) {
    const ds = cur.toISOString().slice(0, 10);
    const dayRes = getDayScore(ds);
    const isWin = (S.wins || []).includes(ds);
    const dayPct = isWin && dayRes.pct === 0 ? 100 : dayRes.pct;
    sumPct += dayPct;
    totalScore += dayRes.score;
    if (isWin) wins++;
    if (dayRes.score > 0 || isWin) activeDays++;
    dayCount++;
    cur.setDate(cur.getDate() + 1);
  }

  const avgPct = dayCount > 0 ? Math.round(sumPct / dayCount) : 0;
  return {
    avgPct,
    wins,
    activeDays,
    dayCount,
    totalScore,
    grade: getScoreGrade(avgPct),
    tier: getMonthTier(avgPct)
  };
}

function getAllConsistencySnapshots() {
  const now = new Date();
  const wkStart = getWK(now);
  const monthStart = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-01`;
  const yearStart = `${now.getFullYear()}-01-01`;

  return {
    week: getPeriodConsistency(wkStart, today),
    month: getPeriodConsistency(monthStart, today),
    year: getPeriodConsistency(yearStart, today)
  };
}

function checkAndUnlockRewards(notify = false) {
  if (!Array.isArray(S.unlockedRewards)) S.unlockedRewards = [];
  const snaps = getAllConsistencySnapshots();
  const streak = S.streak || 0;
  const newlyUnlocked = [];

  REWARD_MILESTONES.forEach(m => {
    let met = false;
    if (m.type === 'streak') met = streak >= m.target;
    if (m.type === 'month_active') met = snaps.month.activeDays >= m.target;
    if (m.type === 'month_score') met = snaps.month.activeDays >= 5 && snaps.month.avgPct >= m.target;

    if (met && !S.unlockedRewards.includes(m.id)) {
      S.unlockedRewards.push(m.id);
      newlyUnlocked.push(m);
    }
  });

  if (notify && newlyUnlocked.length > 0) {
    const latest = newlyUnlocked[newlyUnlocked.length - 1];
    showToast(`${latest.icon} Reward Unlocked: ${latest.title}!`);
  }
  return newlyUnlocked;
}

function recomputeStreak() {
  const winSet = new Set(S.wins || []);
  let cursor = new Date();
  if (!winSet.has(today)) {
    cursor.setDate(cursor.getDate() - 1);
    const yStr = cursor.toISOString().slice(0, 10);
    if (!winSet.has(yStr)) {
      S.streak = 0;
      return;
    }
  }
  let count = 0;
  while (winSet.has(cursor.toISOString().slice(0, 10))) {
    count++;
    cursor.setDate(cursor.getDate() - 1);
  }
  S.streak = count;
}

// ==========================================================================
// CLEAN / PORN-FREE OVERCOME TRACKING & WIN CALCULATION ENGINE
// ==========================================================================
function hasRelapseOn(ds) {
  return (S.relapses || []).some(r => r.date === ds);
}

function getCleanStreak() {
  const cleanSet = new Set((S.cleanDays || []).filter(ds => !hasRelapseOn(ds)));
  let cursor = new Date();
  if (!cleanSet.has(today)) {
    cursor.setDate(cursor.getDate() - 1);
    const yStr = cursor.toISOString().slice(0, 10);
    if (!cleanSet.has(yStr)) return 0;
  }
  let count = 0;
  while (cleanSet.has(cursor.toISOString().slice(0, 10))) {
    count++;
    cursor.setDate(cursor.getDate() - 1);
  }
  return count;
}

function getWinModeLabel() {
  if (S.winMode === 'clean_day') return 'Porn-Free Day = Win';
  if (S.winMode === 'habit_clicks') {
    if (S.habitClickTarget === 'half_pct') return '50%+ Habits = Win';
    const t = Number(S.habitClickTarget) || 1;
    return `${t}+ Habit Click${t === 1 ? '' : 's'} = Win`;
  }
  return 'Manual Complete Only';
}

function syncWinForDate(ds) {
  if (!Array.isArray(S.wins)) S.wins = [];
  if (!Array.isArray(S.manualWins)) S.manualWins = [];
  if (!Array.isArray(S.cleanDays)) S.cleanDays = [];

  if (hasRelapseOn(ds)) {
    S.cleanDays = S.cleanDays.filter(d => d !== ds);
    S.wins = S.wins.filter(d => d !== ds);
    S.manualWins = S.manualWins.filter(d => d !== ds);
    return;
  }

  let shouldWin = S.manualWins.includes(ds);
  if (S.winMode === 'clean_day') {
    shouldWin = shouldWin || S.cleanDays.includes(ds);
  } else if (S.winMode === 'habit_clicks') {
    const { fullIds, halfIds } = getDayHabitArrays(ds);
    const activeIds = new Set(getActiveHabits().map(h => h.id));
    const clicks = new Set([...fullIds, ...halfIds].filter(id => activeIds.has(id))).size;
    const met = S.habitClickTarget === 'half_pct'
      ? getDayScore(ds).pct >= 50
      : clicks >= (Number(S.habitClickTarget) || 1);
    shouldWin = shouldWin || met;
  }

  if (shouldWin && !S.wins.includes(ds)) {
    S.wins.push(ds);
  } else if (!shouldWin && S.wins.includes(ds)) {
    S.wins = S.wins.filter(d => d !== ds);
  }
}

function recomputeAllWinsForMode() {
  const allDates = new Set([
    ...(S.wins || []),
    ...(S.manualWins || []),
    ...(S.cleanDays || []),
    ...Object.keys(S.habitDoneByDay || {}),
    ...Object.keys(S.habitHalfByDay || {}),
    today
  ]);
  allDates.forEach(ds => syncWinForDate(ds));
  recomputeStreak();
  checkAndUnlockRewards(false);
}

function updateHeroAndWinButtons() {
  const hnsEl = document.getElementById('hns');
  const hnwEl = document.getElementById('hnw');
  const snumEl = document.getElementById('snum');
  if (hnsEl) hnsEl.textContent = S.streak || 0;
  if (hnwEl) hnwEl.textContent = (S.wins || []).length;
  if (snumEl) snumEl.textContent = S.streak || 0;

  const won = (S.wins || []).includes(today);
  const btn = document.getElementById('logbtn');
  const unlogBtn = document.getElementById('unlogbtn');
  if (btn) {
    btn.textContent = won ? 'Today Logged As Won ✓ (Tap to Celebrate)' : 'Mark Today Complete';
    btn.disabled = false;
    won ? btn.classList.add('won') : btn.classList.remove('won');
  }
  if (unlogBtn) unlogBtn.style.display = won ? 'block' : 'none';
}

function renderCleanVictoryCard() {
  const totalEl = document.getElementById('clean-days-total');
  const streakEl = document.getElementById('clean-streak-pill');
  const todayEl = document.getElementById('clean-today-pill');
  const cleanBtn = document.getElementById('cleanbtn');
  const modeDescEl = document.getElementById('clean-mode-desc');
  const modeBadgeBtn = document.getElementById('win-mode-badge-btn');
  const settingsModeDesc = document.getElementById('settings-winmode-desc');

  const cleanList = (S.cleanDays || []).filter(ds => !hasRelapseOn(ds));
  const cleanStreak = getCleanStreak();
  const isCleanToday = cleanList.includes(today);
  const relapsedToday = hasRelapseOn(today);
  const modeLbl = getWinModeLabel();

  if (totalEl) totalEl.textContent = cleanList.length;
  if (streakEl) streakEl.innerHTML = `🛡️ Porn-Free Streak: <strong>${cleanStreak}</strong> day${cleanStreak === 1 ? '' : 's'}`;
  if (todayEl) {
    todayEl.innerHTML = relapsedToday
      ? `Today: <strong style="color:#F87171;">Slip Logged</strong>`
      : isCleanToday
      ? `Today: <strong style="color:var(--green-light);">Clean & Overcome ✓</strong>`
      : `Today: <strong style="color:var(--amber-light);">Pending</strong>`;
  }
  if (cleanBtn) {
    cleanBtn.classList.toggle('active', isCleanToday);
    cleanBtn.textContent = isCleanToday
      ? '🛡️ Today Marked Clean & Overcome ✓ (Tap to Undo)'
      : '🛡️ I Overcame Today — Clean & Porn-Free ✓';
  }
  if (modeBadgeBtn) modeBadgeBtn.textContent = `⚙️ ${modeLbl}`;
  if (settingsModeDesc) settingsModeDesc.textContent = modeLbl;
  if (modeDescEl) {
    modeDescEl.textContent = S.winMode === 'clean_day'
      ? 'Clean days without porn or masturbation automatically count as Wins.'
      : S.winMode === 'habit_clicks'
      ? `Active rule: ${modeLbl} (clean days still tracked here).`
      : 'Manual Win rule active — clean days tracked independently here.';
  }
}

function toggleCleanDay(ds, fromModal = false) {
  if (!Array.isArray(S.cleanDays)) S.cleanDays = [];
  if (!Array.isArray(S.manualWins)) S.manualWins = [];
  if (!Array.isArray(S.checked)) S.checked = [];

  if (hasRelapseOn(ds)) {
    if (!confirm(`A slip was logged on ${ds}. Clear that slip log and mark ${ds} as Clean & Overcome instead?`)) {
      return;
    }
    S.relapses = (S.relapses || []).filter(r => r.date !== ds);
  }

  const wasClean = S.cleanDays.includes(ds);
  if (wasClean) {
    S.cleanDays = S.cleanDays.filter(d => d !== ds);
    if (ds === today) {
      S.checked = S.checked.filter(id => id !== 'noporn');
    }
    if (S.winMode === 'clean_day') {
      S.manualWins = S.manualWins.filter(d => d !== ds);
    }
    syncWinForDate(ds);
    recomputeStreak();
    save();
    render();
    if (fromModal) renderCleanDaysModalBody();
    showToast(`Unmarked ${ds === today ? 'today' : ds} ↩`);
  } else {
    S.cleanDays.push(ds);
    if (ds === today && getActiveHabits().some(h => h.id === 'noporn')) {
      clearHabitStateForId('noporn');
      S.checked.push('noporn');
    }
    syncWinForDate(ds);
    recomputeStreak();
    const newly = checkAndUnlockRewards(true);
    save();
    render();
    if (fromModal) renderCleanDaysModalBody();
    if (!newly.length) {
      showToast(S.winMode === 'clean_day'
        ? `🛡️ ${ds === today ? 'Today' : ds} marked Clean & counted as a Win! 🔥`
        : `🛡️ ${ds === today ? 'Today' : ds} marked Clean & Porn-Free ✓`);
    }
  }
}

function toggleCleanToday() {
  toggleCleanDay(today, false);
}

function openWinModeModal() {
  const modal = document.getElementById('winmode-modal');
  if (!modal) return;
  renderWinModeModalBody();
  modal.classList.add('open');
}

function closeWinModeModal() {
  const modal = document.getElementById('winmode-modal');
  if (modal) modal.classList.remove('open');
}

function renderWinModeModalBody() {
  const body = document.getElementById('winmode-modal-body');
  if (!body) return;

  const mode = S.winMode || 'clean_day';
  const target = S.habitClickTarget ?? 1;
  const targets = [
    { val: 1, label: '1+ Click' },
    { val: 3, label: '3+ Clicks' },
    { val: 5, label: '5+ Clicks' },
    { val: 'half_pct', label: '50%+ Habits' }
  ];

  body.innerHTML = `
    <div style="font-size:12.5px;color:var(--text-secondary);line-height:1.5;margin-bottom:14px;">
      Choose how the system calculates your <strong>Total Wins & Streak</strong> when you click through your day:
    </div>

    <div class="winmode-option-card ${mode === 'clean_day' ? 'active' : ''}" onclick="setWinMode('clean_day')">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:4px;">
        <div style="font-family:'Space Grotesk',sans-serif;font-size:14px;font-weight:700;color:var(--text-main);">🛡️ Porn-Free / Overcome Day = Win</div>
        <span class="font-mono" style="font-size:10px;color:${mode === 'clean_day' ? 'var(--green)' : 'var(--text-muted)'};">${mode === 'clean_day' ? 'ACTIVE ✓' : 'SELECT'}</span>
      </div>
      <div style="font-size:12px;color:var(--text-muted);line-height:1.45;">
        Every day you mark <strong>Clean (no porn & no masturbation)</strong> or check off <em>No porn · No masturbation</em> automatically counts as a successful Overcome Win and adds to your Streak.
      </div>
    </div>

    <div class="winmode-option-card ${mode === 'habit_clicks' ? 'active' : ''}" onclick="setWinMode('habit_clicks')">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:4px;">
        <div style="font-family:'Space Grotesk',sans-serif;font-size:14px;font-weight:700;color:var(--text-main);">⚡ Habit Clicks = Win</div>
        <span class="font-mono" style="font-size:10px;color:${mode === 'habit_clicks' ? 'var(--green)' : 'var(--text-muted)'};">${mode === 'habit_clicks' ? 'ACTIVE ✓' : 'SELECT'}</span>
      </div>
      <div style="font-size:12px;color:var(--text-muted);line-height:1.45;">
        Automatically counts any day you click and complete your habits (with no relapse) as a successful Overcome Day.
      </div>
      <div class="click-target-pills" onclick="event.stopPropagation()">
        ${targets.map(t => `
          <button type="button" class="filter-chip ${String(target) === String(t.val) ? 'active' : ''}" onclick="setHabitClickTarget(${typeof t.val === 'string' ? `'${t.val}'` : t.val})">${t.label}</button>
        `).join('')}
      </div>
    </div>

    <div class="winmode-option-card ${mode === 'manual' ? 'active' : ''}" onclick="setWinMode('manual')">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:4px;">
        <div style="font-family:'Space Grotesk',sans-serif;font-size:14px;font-weight:700;color:var(--text-main);">✅ Manual "Mark Today Complete" Only</div>
        <span class="font-mono" style="font-size:10px;color:${mode === 'manual' ? 'var(--green)' : 'var(--text-muted)'};">${mode === 'manual' ? 'ACTIVE ✓' : 'SELECT'}</span>
      </div>
      <div style="font-size:12px;color:var(--text-muted);line-height:1.45;">
        Only days where you explicitly tap the <strong>Mark Today Complete</strong> button count toward Total Wins & Streak.
      </div>
    </div>
  `;
}

function setWinMode(newMode) {
  S.winMode = newMode;
  recomputeAllWinsForMode();
  save();
  render();
  renderWinModeModalBody();
  showToast(`Win system set to: ${getWinModeLabel()} ✓`);
}

function setHabitClickTarget(val) {
  S.habitClickTarget = val;
  S.winMode = 'habit_clicks';
  recomputeAllWinsForMode();
  save();
  render();
  renderWinModeModalBody();
  showToast(`Updated click target: ${getWinModeLabel()} ✓`);
}

function openCleanDaysModal() {
  const modal = document.getElementById('cleandays-modal');
  if (!modal) return;
  renderCleanDaysModalBody();
  modal.classList.add('open');
}

function closeCleanDaysModal() {
  const modal = document.getElementById('cleandays-modal');
  if (modal) modal.classList.remove('open');
}

function renderCleanDaysModalBody() {
  const body = document.getElementById('cleandays-modal-body');
  if (!body) return;

  const cleanSet = new Set((S.cleanDays || []).filter(d => !hasRelapseOn(d)));
  const cleanStreak = getCleanStreak();
  const M = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

  let cellsHtml = '';
  const now = new Date();
  for (let i = 34; i >= 0; i--) {
    const d = new Date(now);
    d.setDate(d.getDate() - i);
    const ds = d.toISOString().slice(0, 10);
    const isClean = cleanSet.has(ds);
    const isSlip = hasRelapseOn(ds);
    const isToday = ds === today;
    const cls = isSlip ? 'relapse' : isClean ? 'clean' : '';
    const sub = isSlip ? '✗' : isClean ? '✓' : M[d.getMonth()];
    cellsHtml += `
      <button type="button" class="cleanday-cell ${cls} ${isToday ? 'today-cell' : ''}" onclick="toggleCleanDay('${ds}', true)" title="${ds}">
        <span>${d.getDate()}</span>
        <span style="font-size:8px;opacity:0.85;">${sub}</span>
      </button>
    `;
  }

  body.innerHTML = `
    <div style="display:flex;justify-content:space-between;align-items:center;background:rgba(16,185,129,0.08);border:1px solid rgba(16,185,129,0.25);border-radius:var(--radius-md);padding:12px 14px;margin-bottom:12px;">
      <div>
        <div style="font-family:'DM Mono',monospace;font-size:9px;color:var(--green);letter-spacing:0.1em;">TOTAL CLEAN OVERCOME DAYS</div>
        <div style="font-family:'Space Grotesk',sans-serif;font-size:22px;font-weight:800;color:var(--text-main);">${cleanSet.size} Days</div>
      </div>
      <div style="text-align:right;">
        <div style="font-family:'DM Mono',monospace;font-size:9px;color:var(--amber);letter-spacing:0.1em;">PORN-FREE STREAK</div>
        <div style="font-family:'Space Grotesk',sans-serif;font-size:22px;font-weight:800;color:var(--amber);">🔥 ${cleanStreak}</div>
      </div>
    </div>

    <div style="font-size:12px;color:var(--text-secondary);line-height:1.45;">
      Tap any day below you completed <strong>without going back to porn or masturbation</strong> (tap again to undo):
    </div>
    <div class="cleanday-grid">${cellsHtml}</div>

    <div style="margin-top:16px;padding-top:12px;border-top:1px solid var(--border-subtle);">
      <div style="font-family:'DM Mono',monospace;font-size:10px;color:var(--text-muted);margin-bottom:6px;">MARK ANY OTHER PAST DATE CLEAN:</div>
      <div class="input-row" style="margin-top:0;">
        <input type="date" class="app-input" id="custom-clean-date" max="${today}" value="${today}"/>
        <button type="button" class="btn-primary" onclick="markCustomCleanDate()">Mark Clean</button>
      </div>
    </div>
  `;
}

function markCustomCleanDate() {
  const inp = document.getElementById('custom-clean-date');
  const ds = inp ? inp.value : '';
  if (!ds) return;
  if (ds > today) {
    showToast('Cannot mark a future date clean.');
    return;
  }
  toggleCleanDay(ds, true);
}

// ==========================================================================
// Navigation & Routing
// ==========================================================================
function nav(id, tabBtn) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.querySelectorAll('.nav-tab').forEach(t => t.classList.remove('active'));
  
  const targetPage = document.getElementById('pg-' + id);
  if (targetPage) targetPage.classList.add('active');
  if (tabBtn) tabBtn.classList.add('active');

  if (id === 'home') render();
  if (id === 'identity') renderIdentitySection();
  if (id === 'stats') renderStats();
  if (id === 'plan') renderPlan();
  if (id === 'review') renderReview();
  if (id === 'mind') renderMind();
}

// ==========================================================================
// Dashboard (Today) Rendering
// ==========================================================================
function render() {
  const now = new Date();
  const DD = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  const MM = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

  document.getElementById('tday').textContent = DD[now.getDay()];
  document.getElementById('tdate').textContent = now.getDate() + ' ' + MM[now.getMonth()];

  const left = Math.max(0, Math.ceil((new Date(JEND + 'T23:59:59') - now) / 864e5));
  document.getElementById('hnl').textContent = left;
  document.getElementById('hns').textContent = S.streak || 0;
  document.getElementById('hnw').textContent = (S.wins || []).length;
  document.getElementById('snum').textContent = S.streak || 0;

  document.getElementById('pq').textContent = currentPrompt();
  document.getElementById('idtxt').textContent = currentIdentity();

  updAutoSaveUI();
  renderGrowthEngine();
  renderMasterWisdom();
  renderRQ();
  if (!S.checked) S.checked = [];
  if (!S.halfChecked) S.halfChecked = [];
  renderHabits();
  renderTodayProg();
  renderConsistencyRewardsCard();
  renderCleanVictoryCard();
  renderTodayR();
  renderWeekG();

  const pct = Math.min(100, Math.round(((S.totalMins || 0) / 1080) * 100));
  const courseDone = (S.totalMins || 0) >= 1080;
  document.getElementById('cpct').textContent = pct + '%';
  document.getElementById('barf').style.width = pct + '%';
  document.getElementById('cctitle').textContent = courseDone ? 'Shopify Course \u2014 Completed ✓' : 'Shopify Course Mastery';
  document.getElementById('minsin').disabled = courseDone;
  document.getElementById('minsin').placeholder = courseDone ? 'Course complete' : 'Minutes watched today';
  document.getElementById('cmeta').textContent = courseDone 
    ? '1080 / 1080 min \u00b7 Done! "Skill study" is now open for your next goal'
    : (S.totalMins || 0) + ' / 1080 min \u00b7 ' + Math.ceil(Math.max(0, 1080 - (S.totalMins || 0)) / 60) + ' hrs remaining';

  updateHeroAndWinButtons();
}

function renderTodayProg() {
  const { score, fullCount, halfCount, total, pct } = getDayScore(today);
  const wrap = document.getElementById('tdprog');
  if (!wrap) return;
  if (score === 0 || total === 0) {
    wrap.innerHTML = '';
    return;
  }
  const c = pct >= 100 ? 'var(--green)' : pct >= 50 ? 'var(--amber)' : 'var(--red)';
  const halfNote = halfCount > 0 ? ` (${fullCount} full · ${halfCount} half)` : '';
  wrap.innerHTML = `
    <div class="progress-summary-bar">
      <div style="font-family:'DM Mono',monospace;font-size:11px;color:var(--text-muted);">${formatScore(score)}/${total} Pts${halfNote}</div>
      <div class="progress-track">
        <div class="progress-fill" style="width:${pct}%;background:${c};"></div>
      </div>
      <div class="progress-pct" style="color:${c};">${pct}%</div>
    </div>
  `;
}

function renderHabits() {
  const list = document.getElementById('hlist');
  if (!list) return;
  list.innerHTML = '';
  const activeHabits = getActiveHabits();
  const { score, total } = getDayScore(today);
  const order = ['morning', 'midday', 'evening', 'night'];

  const manageBtn = document.getElementById('manage-habits-btn');
  if (manageBtn) {
    manageBtn.classList.toggle('active', manageHabitsMode);
    manageBtn.textContent = manageHabitsMode ? '✓ Done' : '✏️ Edit';
  }

  const restoreWrap = document.getElementById('restore-habits-wrap');
  if (restoreWrap) {
    const missingDefaults = DEFAULT_HABITS.some(dh => !activeHabits.some(h => h.id === dh.id));
    restoreWrap.style.display = (manageHabitsMode && missingDefaults) ? 'block' : 'none';
  }

  if (activeHabits.length === 0) {
    list.innerHTML = `<div class="card" style="text-align:center;color:var(--text-muted);font-size:13px;">No habits yet. Tap <strong>+ Add</strong> above to create your first daily habit!</div>`;
    document.getElementById('hcount').textContent = '0 / 0';
    return;
  }

  order.forEach(bk => {
    const items = activeHabits.filter(h => h.block === bk);
    if (!items.length) return;
    const tb = TBLOCKS[bk];

    const lbl = document.createElement('div');
    lbl.className = 'timeblock-header';
    lbl.innerHTML = `<span class="tb-dot" style="background:${tb.color}"></span>${tb.label}`;
    list.appendChild(lbl);

    if (bk === 'morning') {
      const triadIds = ['pushups', 'situps', 'squats'];
      const hasTriad = triadIds.every(id => activeHabits.some(h => h.id === id));
      const triadDone = hasTriad && triadIds.every(id => (S.checked || []).includes(id));
      if (triadDone) {
        const badge = document.createElement('div');
        badge.className = 'triad-badge';
        badge.innerHTML = `💪 Physical Triad Complete &bull; 150 Reps (50 Push / 50 Sit-ups / 50 Squats)`;
        list.appendChild(badge);
      }
    }

    items.forEach(h => {
      const i = activeHabits.indexOf(h);
      const isDone = (S.checked || []).includes(h.id);
      const isHalf = !isDone && (S.halfChecked || []).includes(h.id);
      const isMissed = !isDone && !isHalf && (S.habitMisses || {})[today] && S.habitMisses[today].includes(h.id);

      const shopifyDone = (S.totalMins || 0) >= 1080;
      const dispName = (h.id === 'study') ? (shopifyDone ? 'Skill study' : 'Skill study / Shopify') : escapeHtml(h.n);
      const dispSub = (h.id === 'study' && shopifyDone) ? 'Shopify course completed — pick your next skill' : escapeHtml(h.s || '');
      const avgTag = isHalf
        ? `<span class="habit-avg-tag">½ Avg (0.5)${h.avg ? ' · ' + escapeHtml(h.avg) : ''}</span>`
        : (h.avg ? ` <span style="opacity:0.65;">· Avg: ${escapeHtml(h.avg)}</span>` : '');

      const d = document.createElement('div');
      d.className = 'habit-item' + (isDone ? ' done' : isHalf ? ' half' : isMissed ? ' missed' : '');
      d.dataset.id = h.id;
      d.onclick = () => toggleHabitFull(h.id);

      d.innerHTML = `
        <div class="habit-checkbox">
          <svg class="check-icon" viewBox="0 0 10 10" fill="none" stroke="#042F1A" stroke-width="2.5" width="12" height="12">
            <polyline points="1.5,5 4,7.5 8.5,2.5"/>
          </svg>
          <span class="half-icon">½</span>
          <span class="cross-icon">&#x2715;</span>
        </div>
        <div class="habit-info">
          <div class="habit-title">${dispName}${isHalf ? '<span class="habit-avg-tag">0.5 pt</span>' : ''}</div>
          <div class="habit-desc">${dispSub}${!isHalf && h.avg ? avgTag : (isHalf && h.avg ? 'Half logged: ' + escapeHtml(h.avg) : '')}</div>
        </div>
        <div class="habit-actions-group">
          <button type="button" class="habit-half-btn" title="Log Average / Half Version (0.5)" onclick="event.stopPropagation();toggleHabitHalf('${h.id}')">½</button>
          <button type="button" class="habit-miss-btn" title="Mark Missed" onclick="event.stopPropagation();toggleHabitMiss('${h.id}')">✕</button>
          ${manageHabitsMode ? `<button type="button" class="habit-del-btn" title="Remove Habit" onclick="event.stopPropagation();removeCustomHabit('${h.id}')">−</button>` : `<div class="habit-num">${String(i + 1).padStart(2, '0')}</div>`}
        </div>
      `;
      list.appendChild(d);
    });
  });

  document.getElementById('hcount').textContent = `${formatScore(score)} / ${total}`;
}

function clearHabitStateForId(id) {
  S.checked = (S.checked || []).filter(x => x !== id);
  S.halfChecked = (S.halfChecked || []).filter(x => x !== id);
  if (S.habitMisses && S.habitMisses[today]) {
    S.habitMisses[today] = S.habitMisses[today].filter(x => x !== id);
  }
}

function refreshHabitViews() {
  syncWinForDate(today);
  recomputeStreak();
  save();
  updateHeroAndWinButtons();
  renderCleanVictoryCard();
  renderHabits();
  renderTodayProg();
  renderGrowthEngine();
  renderConsistencyRewardsCard();
  renderWeekG();
}

function toggleHabitFull(id) {
  if (!S.checked) S.checked = [];
  if (!S.halfChecked) S.halfChecked = [];
  if (!Array.isArray(S.cleanDays)) S.cleanDays = [];
  const wasFull = S.checked.includes(id);

  if (id === 'noporn' && !wasFull && hasRelapseOn(today)) {
    if (!confirm('You logged a slip today. Remove today\'s slip log and mark No Porn · No Masturbation complete instead?')) {
      return;
    }
    S.relapses = (S.relapses || []).filter(r => r.date !== today);
    renderTodayR();
  }

  clearHabitStateForId(id);
  if (!wasFull) {
    S.checked.push(id);
    if (id === 'noporn' && !S.cleanDays.includes(today)) {
      S.cleanDays.push(today);
    }
    syncWinForDate(today);
    recomputeStreak();
    checkAndUnlockRewards(true);
  } else {
    if (id === 'noporn') {
      S.cleanDays = S.cleanDays.filter(d => d !== today);
      if (S.winMode === 'clean_day') {
        S.manualWins = (S.manualWins || []).filter(d => d !== today);
      }
    }
    showToast('Habit reverted to undone ↩');
  }

  refreshHabitViews();
}

function toggleHabitHalf(id) {
  if (!S.checked) S.checked = [];
  if (!S.halfChecked) S.halfChecked = [];
  const wasHalf = S.halfChecked.includes(id);

  clearHabitStateForId(id);
  if (!wasHalf) {
    S.halfChecked.push(id);
    checkAndUnlockRewards(true);
    showToast('Average / Half logged (0.5) — better than zero! ⚡');
  } else {
    showToast('Half habit reverted ↩');
  }

  refreshHabitViews();
}

function toggleHabitMiss(id) {
  if (!S.habitMisses) S.habitMisses = {};
  if (!S.habitMisses[today]) S.habitMisses[today] = [];
  const wasMissed = S.habitMisses[today].includes(id);

  clearHabitStateForId(id);
  if (!wasMissed) {
    S.habitMisses[today].push(id);
  } else {
    showToast('Miss mark cleared ↩');
  }

  refreshHabitViews();
}

function toggleAddHabitPanel(forceState) {
  const panel = document.getElementById('add-habit-panel');
  if (!panel) return;
  const show = typeof forceState === 'boolean' ? forceState : (panel.style.display === 'none' || !panel.style.display);
  panel.style.display = show ? 'block' : 'none';
  if (show) {
    const inp = document.getElementById('new-habit-name');
    if (inp) inp.focus();
  }
}

function selectNewHabitBlock(blockId, btn) {
  newHabitBlock = blockId;
  document.querySelectorAll('#new-habit-block-pills .block-pick-btn').forEach(b => b.classList.remove('active'));
  if (btn) btn.classList.add('active');
}

function addCustomHabit() {
  const nameInp = document.getElementById('new-habit-name');
  const avgInp = document.getElementById('new-habit-avg');
  const name = nameInp ? nameInp.value.trim() : '';
  const avg = avgInp ? avgInp.value.trim() : '';

  if (!name) {
    showToast('Please enter a habit name.');
    return;
  }

  if (!Array.isArray(S.habits)) S.habits = DEFAULT_HABITS.map(h => ({ ...h }));
  const newHabit = {
    id: 'custom_' + Date.now(),
    n: name,
    s: 'Custom daily discipline',
    avg: avg || 'Half effort',
    block: newHabitBlock || 'morning'
  };

  S.habits.push(newHabit);
  if (nameInp) nameInp.value = '';
  if (avgInp) avgInp.value = '';
  toggleAddHabitPanel(false);
  refreshHabitViews();
  showToast(`Added "${name}" to ${TBLOCKS[newHabit.block].label} ✓`);
}

function toggleManageHabits() {
  manageHabitsMode = !manageHabitsMode;
  renderHabits();
}

function removeCustomHabit(id) {
  const active = getActiveHabits();
  const target = active.find(h => h.id === id);
  if (!target) return;
  if (!confirm(`Remove "${target.n}" from your daily habits? Percentages will readjust automatically.`)) return;

  S.habits = active.filter(h => h.id !== id);
  clearHabitStateForId(id);
  refreshHabitViews();
  showToast(`Removed "${target.n}". Scores readjusted.`);
}

function restoreDefaultHabits() {
  if (!Array.isArray(S.habits)) S.habits = [];
  let added = 0;
  DEFAULT_HABITS.forEach(dh => {
    if (!S.habits.some(h => h.id === dh.id)) {
      S.habits.push({ ...dh });
      added++;
    }
  });
  if (added > 0) {
    refreshHabitViews();
    showToast(`Restored ${added} default habit(s) ✓`);
  }
}

function renderConsistencyRewardsCard() {
  const snaps = getAllConsistencySnapshots();
  const wScoreEl = document.getElementById('home-week-score');
  const wGradeEl = document.getElementById('home-week-grade');
  const mScoreEl = document.getElementById('home-month-score');
  const mTierEl = document.getElementById('home-month-tier');
  const yScoreEl = document.getElementById('home-year-score');
  const yWinsEl = document.getElementById('home-year-wins');

  if (wScoreEl) wScoreEl.textContent = `${snaps.week.avgPct}%`;
  if (wGradeEl) wGradeEl.textContent = `Grade: ${snaps.week.grade}`;
  if (mScoreEl) mScoreEl.textContent = `${snaps.month.avgPct}%`;
  if (mTierEl) mTierEl.textContent = snaps.month.tier;
  if (yScoreEl) yScoreEl.textContent = `${snaps.year.avgPct}%`;
  if (yWinsEl) yWinsEl.textContent = `${snaps.year.wins} Wins`;

  const streak = S.streak || 0;
  const streakRewards = REWARD_MILESTONES.filter(m => m.type === 'streak');
  const nextReward = streakRewards.find(m => streak < m.target) || streakRewards[streakRewards.length - 1];
  const unlockedCount = (S.unlockedRewards || []).length;

  const titleEl = document.getElementById('next-reward-title');
  const progEl = document.getElementById('next-reward-prog');
  const fillEl = document.getElementById('next-reward-fill');
  const msgEl = document.getElementById('next-reward-msg');

  if (nextReward && titleEl && progEl && fillEl && msgEl) {
    const pct = Math.min(100, Math.round((streak / nextReward.target) * 100));
    if (streak >= nextReward.target) {
      titleEl.textContent = `${nextReward.icon} All Streak Tiers Unlocked! (${unlockedCount} Badges)`;
      progEl.textContent = `${streak} Day Streak`;
      fillEl.style.width = '100%';
      msgEl.textContent = 'You are living at the highest standard. Keep guarding your streak!';
    } else {
      const daysLeft = nextReward.target - streak;
      titleEl.textContent = `${nextReward.icon} Next Reward: ${nextReward.title}`;
      progEl.textContent = `${streak} / ${nextReward.target} days`;
      fillEl.style.width = `${Math.max(4, pct)}%`;
      msgEl.textContent = `${daysLeft} more consistent day${daysLeft === 1 ? '' : 's'} to unlock! Even half habits keep you moving.`;
    }
  }
}

function buildRewardsHTML() {
  const snaps = getAllConsistencySnapshots();
  const streak = S.streak || 0;
  const unlockedSet = new Set(S.unlockedRewards || []);

  // Also ensure any live earned milestones show unlocked
  checkAndUnlockRewards(false);
  (S.unlockedRewards || []).forEach(id => unlockedSet.add(id));

  // Monthly archive for current year
  const now = new Date();
  const curYear = now.getFullYear();
  const MNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const firstTracked = getFirstTrackedDate();
  const firstMonth = firstTracked.startsWith(String(curYear)) ? parseInt(firstTracked.slice(5, 7), 10) - 1 : 0;

  let monthRowsHtml = '';
  for (let m = now.getMonth(); m >= firstMonth; m--) {
    const mPrefix = `${curYear}-${String(m + 1).padStart(2, '0')}`;
    const mStart = `${mPrefix}-01`;
    const lastDayObj = new Date(curYear, m + 1, 0);
    const mEnd = m === now.getMonth() ? today : `${mPrefix}-${String(lastDayObj.getDate()).padStart(2, '0')}`;
    const mSnap = getPeriodConsistency(mStart, mEnd);
    monthRowsHtml += `
      <div class="monthly-archive-row">
        <div>
          <div style="font-size:13px;font-weight:700;font-family:'Space Grotesk',sans-serif;">${MNames[m]} ${curYear}</div>
          <div style="font-size:11px;color:var(--text-muted);">${mSnap.activeDays} active days &bull; ${mSnap.wins} full wins</div>
        </div>
        <div style="text-align:right;">
          <div style="font-family:'Space Grotesk',sans-serif;font-size:15px;font-weight:800;color:var(--green);">${mSnap.avgPct}%</div>
          <div style="font-size:10px;color:var(--amber-light);">${mSnap.tier}</div>
        </div>
      </div>
    `;
  }

  const trophiesHtml = REWARD_MILESTONES.map(m => {
    const isUnlocked = unlockedSet.has(m.id);
    let progressTxt = '';
    if (!isUnlocked) {
      if (m.type === 'streak') progressTxt = `${streak}/${m.target} days`;
      else if (m.type === 'month_active') progressTxt = `${snaps.month.activeDays}/${m.target} days`;
      else progressTxt = `${snaps.month.avgPct}%/${m.target}%`;
    }
    return `
      <div class="trophy-card ${isUnlocked ? 'unlocked' : ''}">
        <div class="trophy-icon">${m.icon}</div>
        <div class="trophy-name">${m.title}</div>
        <div class="trophy-desc">${m.msg}</div>
        <div class="trophy-status">${isUnlocked ? '✓ UNLOCKED' : '🔒 ' + progressTxt}</div>
      </div>
    `;
  }).join('');

  return `
    <div class="rewards-scores-row">
      <div class="reward-score-pill">
        <div class="rsp-label">WEEK SCORE</div>
        <div class="rsp-val">${snaps.week.avgPct}%</div>
        <div class="rsp-sub">${snaps.week.grade}</div>
      </div>
      <div class="reward-score-pill">
        <div class="rsp-label">MONTH SCORE</div>
        <div class="rsp-val" style="color:#60A5FA;">${snaps.month.avgPct}%</div>
        <div class="rsp-sub">${snaps.month.tier}</div>
      </div>
      <div class="reward-score-pill">
        <div class="rsp-label">YEAR SCORE</div>
        <div class="rsp-val" style="color:var(--amber);">${snaps.year.avgPct}%</div>
        <div class="rsp-sub">${snaps.year.wins} Wins</div>
      </div>
    </div>
    <div style="font-family:'DM Mono',monospace;font-size:10px;color:var(--text-muted);letter-spacing:0.12em;margin:14px 0 6px;">MONTHLY CONSISTENCY REPORT</div>
    ${monthRowsHtml}
    <div style="font-family:'DM Mono',monospace;font-size:10px;color:var(--text-muted);letter-spacing:0.12em;margin:16px 0 4px;">MILESTONE TROPHIES (${unlockedSet.size} / ${REWARD_MILESTONES.length})</div>
    <div class="trophy-grid">${trophiesHtml}</div>
  `;
}

function openRewardsModal() {
  const modal = document.getElementById('rewards-modal');
  const body = document.getElementById('rewards-modal-body');
  if (modal && body) {
    body.innerHTML = buildRewardsHTML();
    modal.classList.add('open');
  }
}

function closeRewardsModal() {
  const modal = document.getElementById('rewards-modal');
  if (modal) modal.classList.remove('open');
}

function currentIdentity() {
  const d = new Date().getDate();
  return IDENTITY[(d - 1 + identitySessionOffset) % IDENTITY.length];
}

function nextIdentity() {
  identitySessionOffset++;
  const el = document.getElementById('idtxt');
  if (el) el.textContent = currentIdentity();
  showToast('Next identity declaration ✝');
}

function currentPrompt() {
  const now = new Date();
  const base = (now.getDate() + now.getMonth() * 3 + promptSessionOffset) % PROMPTS.length;
  return PROMPTS[(base + PROMPTS.length) % PROMPTS.length];
}

function nextPrompt() {
  promptSessionOffset++;
  const el = document.getElementById('pq');
  if (el) el.textContent = currentPrompt();
  showToast('Next reflection question 🎯');
}

function setFocusHubTab(tabName, btn) {
  currentFocusHubTab = tabName;
  document.querySelectorAll('#focus-hub-tabs .focus-tab').forEach(b => b.classList.remove('active'));
  if (btn) btn.classList.add('active');
  document.querySelectorAll('.focus-hub-pane').forEach(p => p.classList.remove('active'));
  const targetPane = document.getElementById('pane-' + tabName);
  if (targetPane) targetPane.classList.add('active');
  if (tabName === 'reflection') {
    fetchQ();
  }
}

// ==========================================================================
// LIFE GROWTH ENGINE (Daily, Monthly, Annual, Decadal Progress)
// ==========================================================================
function setGrowthHorizon(horizon, btn) {
  currentGrowthHorizon = horizon;
  if (S) S.growthHorizon = horizon;
  document.querySelectorAll('#horizon-tabs .horizon-pill').forEach(b => b.classList.remove('active'));
  if (btn) btn.classList.add('active');
  renderGrowthEngine();
}

function renderGrowthEngine() {
  const card = document.getElementById('growth-card');
  if (!card) return;

  const now = new Date();
  const curYear = now.getFullYear();
  const curMonth = now.getMonth();
  const monthNames = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  const curMonthName = monthNames[curMonth];

  // 1. Daily Calculation (uses unified full + half scoring)
  const dayRes = getDayScore(today);
  const habitsDone = dayRes.score;
  const totHabits = dayRes.total;
  const habitPct = dayRes.pct;

  // Daily growth velocity percentage
  let baseVelocity = totHabits > 0 ? (habitsDone / totHabits) * 1.5 : 0;
  if ((S.streak || 0) > 0) baseVelocity += Math.min(0.5, (S.streak || 0) * 0.05);
  if ((S.totalMins || 0) > 0) baseVelocity += 0.2;
  if ((S.meditatedVerses || []).length > 0) baseVelocity += 0.15;
  const dailyGain = Math.round(baseVelocity * 10) / 10;

  const velBadge = document.getElementById('growth-velocity-badge');
  if (velBadge) velBadge.textContent = `+${dailyGain.toFixed(1)}% Velocity`;

  // 2. Monthly Calculation
  const dayOfMonth = now.getDate();
  const monthPrefix = `${curYear}-${String(curMonth + 1).padStart(2, '0')}`;
  const monthWins = (S.wins || []).filter(w => w.startsWith(monthPrefix)).length;

  let monthDoneHabitsTotal = 0;
  let trackedDaysInMonth = 0;
  for (let d = 1; d <= dayOfMonth; d++) {
    const dStr = `${curYear}-${String(curMonth + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
    const dScore = getDayScore(dStr);
    if (dScore.hasActivity || dStr === today) {
      monthDoneHabitsTotal += dScore.score;
      trackedDaysInMonth++;
    }
  }
  const monthHabitPct = (trackedDaysInMonth > 0 && totHabits > 0) ? Math.min(100, Math.round((monthDoneHabitsTotal / (trackedDaysInMonth * totHabits)) * 100)) : habitPct;
  const monthCompoundGain = Math.round((Math.pow(1.01, monthWins) - 1) * 100 * 10) / 10;

  // 3. Annual (2026 Arise Journey) Calculation
  const yearWins = (S.wins || []).filter(w => w.startsWith(String(curYear))).length;
  const annualTargetDays = 214;
  const annualTargetPct = Math.min(100, Math.round((yearWins / annualTargetDays) * 100));
  const yearDaysElapsed = Math.floor((now - new Date(curYear, 0, 1)) / 864e5) + 1;
  const yearWinRate = Math.round((yearWins / Math.max(1, yearDaysElapsed)) * 100);

  // 4. Decadal (10-Year Horizon 2026–2036) Calculation
  const totalLifetimeWins = (S.wins || []).length;
  const decadalTargetWins = 3650;

  let tierLevel = 1;
  let tierName = 'Spark of Discipline';
  let nextTierTarget = 100;
  let tierProgressPct = Math.min(100, Math.round((totalLifetimeWins / 100) * 100));

  if (totalLifetimeWins >= 1000) {
    tierLevel = 5;
    tierName = 'Legacy Architect';
    nextTierTarget = 3650;
    tierProgressPct = Math.min(100, Math.round((totalLifetimeWins / 3650) * 100));
  } else if (totalLifetimeWins >= 500) {
    tierLevel = 4;
    tierName = 'Master of Systems';
    nextTierTarget = 1000;
    tierProgressPct = Math.min(100, Math.round(((totalLifetimeWins - 500) / 500) * 100));
  } else if (totalLifetimeWins >= 250) {
    tierLevel = 3;
    tierName = 'Sovereign Disciple';
    nextTierTarget = 500;
    tierProgressPct = Math.min(100, Math.round(((totalLifetimeWins - 250) / 250) * 100));
  } else if (totalLifetimeWins >= 100) {
    tierLevel = 2;
    tierName = 'Iron Will Builder';
    nextTierTarget = 250;
    tierProgressPct = Math.min(100, Math.round(((totalLifetimeWins - 100) / 150) * 100));
  }

  let totalLifetimeHabits = (S.checked || []).length + ((S.halfChecked || []).length * 0.5);
  if (S.habitDoneByDay) {
    Object.entries(S.habitDoneByDay).forEach(([ds, arr]) => {
      if (ds !== today && Array.isArray(arr)) totalLifetimeHabits += arr.length;
    });
  }
  if (S.habitHalfByDay) {
    Object.entries(S.habitHalfByDay).forEach(([ds, arr]) => {
      if (ds !== today && Array.isArray(arr)) totalLifetimeHabits += arr.length * 0.5;
    });
  }

  // Update UI Elements
  const stageLbl = document.getElementById('horizon-stage-label');
  const pctVal = document.getElementById('horizon-pct-val');
  const barFill = document.getElementById('horizon-bar-fill');
  const m1Val = document.getElementById('h-met-1'), m1Lbl = document.getElementById('h-lbl-1');
  const m2Val = document.getElementById('h-met-2'), m2Lbl = document.getElementById('h-lbl-2');
  const m3Val = document.getElementById('h-met-3'), m3Lbl = document.getElementById('h-lbl-3');
  const insText = document.getElementById('horizon-insight-text');

  if (!stageLbl || !pctVal || !barFill) return;

  const h = currentGrowthHorizon || 'daily';

  document.querySelectorAll('#horizon-tabs .horizon-pill').forEach(b => {
    b.classList.toggle('active', b.dataset.horizon === h);
  });

  if (h === 'daily') {
    stageLbl.textContent = "Today's Discipline Execution";
    pctVal.textContent = `${habitPct}%`;
    pctVal.style.color = habitPct >= 100 ? 'var(--green)' : habitPct >= 50 ? 'var(--amber)' : '#38BDF8';
    barFill.style.width = `${Math.max(4, habitPct)}%`;
    barFill.style.background = 'linear-gradient(90deg, #10B981, #06B6D4)';

    m1Val.textContent = `${formatScore(habitsDone)} / ${totHabits}`;
    m1Lbl.textContent = 'Habits Pts';
    m2Val.textContent = `+${dailyGain.toFixed(1)}%`;
    m2Val.style.color = 'var(--green-light)';
    m2Lbl.textContent = 'Daily Gain';
    const isWonToday = (S.wins || []).includes(today);
    const readyThreshold = Math.max(1, Math.ceil(totHabits * 0.75));
    m3Val.textContent = isWonToday ? 'Won ✓' : (habitsDone >= readyThreshold ? 'Ready to Log' : 'In Progress');
    m3Val.style.color = isWonToday ? 'var(--green)' : 'var(--amber)';
    m3Lbl.textContent = 'Day Status';

    insText.textContent = habitPct >= 100 
      ? '🔥 Perfect daily execution. Your discipline is actively re-wiring your baseline.'
      : habitPct >= 60 
      ? `⚡ Strong momentum today. ${formatScore(Math.max(0, totHabits - habitsDone))} pts left to hit 100%.`
      : 'Focus on one timeblock at a time. Even half habits add real compound velocity.';

  } else if (h === 'monthly') {
    stageLbl.textContent = `${curMonthName} Consistency & Compounding`;
    pctVal.textContent = `${monthHabitPct}%`;
    pctVal.style.color = '#38BDF8';
    barFill.style.width = `${Math.max(4, monthHabitPct)}%`;
    barFill.style.background = 'linear-gradient(90deg, #0284C7, #38BDF8)';

    m1Val.textContent = `${monthWins} / ${dayOfMonth}`;
    m1Lbl.textContent = 'Days Won';
    m2Val.textContent = `${monthHabitPct}%`;
    m2Val.style.color = '#38BDF8';
    m2Lbl.textContent = 'Consistency';
    m3Val.textContent = `+${monthCompoundGain.toFixed(1)}%`;
    m3Val.style.color = 'var(--green)';
    m3Lbl.textContent = '30-Day Growth';

    insText.textContent = `You have locked in ${monthWins} full day wins in ${curMonthName}. Consistency is compounding into unshakable character.`;

  } else if (h === 'annual') {
    stageLbl.textContent = `2026 Arise Journey Target`;
    pctVal.textContent = `${annualTargetPct}%`;
    pctVal.style.color = 'var(--amber-light)';
    barFill.style.width = `${Math.max(4, annualTargetPct)}%`;
    barFill.style.background = 'linear-gradient(90deg, #D97706, #F59E0B)';

    m1Val.textContent = `${yearWins} Wins`;
    m1Lbl.textContent = 'Total in 2026';
    m2Val.textContent = `${yearWinRate}%`;
    m2Val.style.color = 'var(--amber)';
    m2Lbl.textContent = 'Win Rate';
    m3Val.textContent = `${S.streak || 0} Days`;
    m3Val.style.color = 'var(--green-light)';
    m3Lbl.textContent = 'Active Streak';

    insText.textContent = `2026 Transformation: ${yearWins} wins achieved towards your 214-day Arise milestone. Keep stacking daily victories.`;

  } else if (h === 'decadal') {
    stageLbl.textContent = `10-Year Decadal Mastery (Tier ${tierLevel})`;
    pctVal.textContent = `Level ${tierLevel}`;
    pctVal.style.color = '#C084FC';
    barFill.style.width = `${Math.max(4, tierProgressPct)}%`;
    barFill.style.background = 'linear-gradient(90deg, #7C3AED, #C084FC)';

    m1Val.textContent = tierName;
    m1Val.style.fontSize = '12px';
    m1Lbl.textContent = `Tier ${tierLevel} Title`;
    m2Val.textContent = `${totalLifetimeWins} Wins`;
    m2Val.style.color = '#C084FC';
    m2Lbl.textContent = 'Lifetime Wins';
    m3Val.textContent = formatScore(totalLifetimeHabits);
    m3Val.style.color = 'var(--green-light)';
    m3Lbl.textContent = 'Habits Checked';

    insText.textContent = `10-Year Horizon (2026–2036): ${totalLifetimeWins} / ${decadalTargetWins} days towards full decadal self-sovereignty. Next tier unlocked at ${nextTierTarget} wins.`;
  }
}

// ==========================================================================
// 474 MASTER WISDOM LESSONS & DAILY PROGRESSION ENGINE
// ==========================================================================
function currentMasterWisdom() {
  if (typeof getDailyWisdomQuote === 'function') {
    return getDailyWisdomQuote(wisdomSessionOffset, S.wisdomUserOffset || 0);
  }
  return {
    quote: { id: 1, t: 'Life wisdom', q: 'The average of five is real. Look at the five people you spend the most time with.' },
    index: 1,
    total: 474,
    cycle: 1,
    isFinalInCycle: false
  };
}

function renderMasterWisdom() {
  const data = currentMasterWisdom();
  const qItem = data.quote;
  
  const themeTag = document.getElementById('wisdom-theme-tag');
  const progTag = document.getElementById('wisdom-prog-tag');
  const bodyEl = document.getElementById('wisdom-quote-body');

  if (themeTag && qItem) {
    const meta = (typeof WISDOM_THEMES !== 'undefined' && WISDOM_THEMES[qItem.t]) ? WISDOM_THEMES[qItem.t] : { label: qItem.t, color: '#60A5FA', icon: '💡' };
    themeTag.innerHTML = `${meta.icon || '💡'} ${meta.label.toUpperCase()}`;
    themeTag.style.color = meta.color;
    themeTag.style.background = `${meta.color}22`;
  }

  if (progTag) {
    progTag.textContent = `Quote #${data.index} of ${data.total} \u00b7 Cycle ${data.cycle}`;
  }

  if (bodyEl && qItem) {
    bodyEl.textContent = `"${qItem.q}"`;
  }
}

function navWisdom(dir) {
  wisdomSessionOffset += dir;
  renderMasterWisdom();
}

function shuffleWisdom() {
  if (typeof TOTAL_WISDOM_QUOTES !== 'undefined' && TOTAL_WISDOM_QUOTES > 0) {
    wisdomSessionOffset = Math.floor(Math.random() * TOTAL_WISDOM_QUOTES);
    renderMasterWisdom();
    showToast('Shuffled wisdom lesson 🔀');
  }
}

function toggleAIPerspective() {
  const box = document.getElementById('ai-perspective-box');
  if (!box) return;
  const isHidden = box.style.display === 'none' || !box.style.display;
  box.style.display = isHidden ? 'block' : 'none';
  if (isHidden) fetchQ();
}

// ==========================================================================
// QUOTES VAULT MODAL (Search & Filter all 474 Wisdom Quotes)
// ==========================================================================
function openQuotesVault() {
  const modal = document.getElementById('vault-modal');
  if (modal) {
    modal.classList.add('open');
    filterVaultQuotes();
  }
}

function closeQuotesVault() {
  const modal = document.getElementById('vault-modal');
  if (modal) modal.classList.remove('open');
}

function setVaultThemeFilter(theme, btn) {
  vaultThemeFilter = theme;
  document.querySelectorAll('#vault-theme-filters .filter-chip').forEach(b => b.classList.remove('active'));
  if (btn) btn.classList.add('active');
  filterVaultQuotes();
}

function filterVaultQuotes() {
  const container = document.getElementById('vault-list-container');
  const searchInput = document.getElementById('vault-search-input');
  const countBadge = document.getElementById('vault-results-count');
  if (!container || typeof ALL_WISDOM_QUOTES === 'undefined') return;

  const query = (searchInput ? searchInput.value : '').trim().toLowerCase();
  
  let list = ALL_WISDOM_QUOTES;
  if (vaultThemeFilter !== 'all') {
    list = list.filter(item => item.t === vaultThemeFilter);
  }

  if (query) {
    list = list.filter(item => item.q.toLowerCase().includes(query) || item.t.toLowerCase().includes(query));
  }

  if (countBadge) {
    countBadge.textContent = `${list.length} of 474 Quotes`;
  }

  if (!list.length) {
    container.innerHTML = '<div style="font-size:13px;color:var(--text-muted);font-style:italic;padding:24px 0;text-align:center;">No quotes match your search.</div>';
    return;
  }

  container.innerHTML = list.slice(0, 100).map(item => {
    const meta = item.themeMeta || { label: item.t, color: '#F59E0B', icon: '💡' };
    return `
      <div class="vault-item-card" onclick="selectVaultQuote(${item.id})">
        <div class="vault-item-top">
          <span style="font-family:'DM Mono',monospace;font-size:10px;color:${meta.color};font-weight:700;">${meta.icon} ${meta.label}</span>
          <span style="font-family:'DM Mono',monospace;font-size:10px;color:var(--text-muted);">#${item.id}</span>
        </div>
        <div class="vault-item-quote">"${item.q}"</div>
      </div>
    `;
  }).join('') + (list.length > 100 ? `<div style="text-align:center;font-size:11px;color:var(--text-muted);padding:10px 0;">Showing first 100 of ${list.length} quotes. Type to refine search.</div>` : '');
}

function selectVaultQuote(id) {
  if (typeof getWisdomDayIndex === 'function' && typeof ALL_WISDOM_QUOTES !== 'undefined') {
    const baseDay = getWisdomDayIndex();
    const targetIdx = id - 1;
    wisdomSessionOffset = (targetIdx - (baseDay % TOTAL_WISDOM_QUOTES) + TOTAL_WISDOM_QUOTES) % TOTAL_WISDOM_QUOTES;
    renderMasterWisdom();
    closeQuotesVault();
    showToast(`Quote #${id} loaded on dashboard ✓`);
  }
}

// Backwards compatibility helpers for RQ
const RQ_EPOCH = new Date('2026-01-01T00:00:00');
function currentRQ() {
  const dayIdx = Math.floor((new Date() - RQ_EPOCH) / 864e5);
  const n = RECORDING_QUOTES.length;
  const idx = ((dayIdx + rqSessionOffset) % n + n) % n;
  return RECORDING_QUOTES[idx];
}

function renderRQ() {
  const item = currentRQ();
  const t = document.getElementById('rqtxt');
  const m = document.getElementById('rqmeta');
  if (!t || !m) return;
  t.textContent = item.q;
  const n = RECORDING_QUOTES.length;
  const dayIdx = Math.floor((new Date() - RQ_EPOCH) / 864e5);
  const idx = ((dayIdx + rqSessionOffset) % n + n) % n;
  m.textContent = item.t + ' \u00b7 ' + (idx + 1) + ' / ' + n;
}

function nextRQ() {
  rqSessionOffset++;
  renderRQ();
}

function renderWeekG() {
  const c = document.getElementById('gbars');
  if (!c) return;
  const days = [];
  let sumPct = 0;

  for (let i = 6; i >= 0; i--) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    const k = d.toISOString().slice(0, 10);
    const dayScore = getDayScore(k);
    const pct = (S.wins || []).includes(k) && dayScore.pct === 0 ? 100 : dayScore.pct;
    sumPct += pct;
    days.push({ pct, label: ['S', 'M', 'T', 'W', 'T', 'F', 'S'][d.getDay()], isToday: i === 0 });
  }

  const avgPct = Math.round(sumPct / 7);
  const sumEl = document.getElementById('week-summary-pct');
  if (sumEl) sumEl.textContent = avgPct + '% 7-day avg';

  c.innerHTML = days.map(d => {
    const h = d.pct > 0 ? Math.max(Math.round((d.pct / 100) * 58), 6) : 4;
    const barBg = d.isToday ? 'linear-gradient(180deg, var(--amber), #D97706)' : 'linear-gradient(180deg, rgba(255,255,255,0.25), rgba(255,255,255,0.08))';
    return `
      <div style="flex:1;display:flex;flex-direction:column;align-items:center;justify-content:flex-end;height:100%;gap:4px;">
        <div style="font-family:'DM Mono',monospace;font-size:8px;color:var(--text-muted);">${d.pct > 0 ? d.pct + '%' : ''}</div>
        <div style="width:100%;height:${h}px;background:${barBg};border-radius:4px 4px 0 0;"></div>
        <div style="font-family:'DM Mono',monospace;font-size:9px;color:${d.isToday ? 'var(--amber)' : 'var(--text-muted)'};font-weight:${d.isToday ? '700' : '500'};">${d.isToday ? '●' : d.label}</div>
      </div>
    `;
  }).join('');
}

// Modal Slip Logging
function openRM() {
  document.getElementById('mwhat').value = '';
  document.getElementById('mnext').value = '';
  document.getElementById('rmodal').classList.add('open');
}

function closeRM() {
  document.getElementById('rmodal').classList.remove('open');
}

function confirmR() {
  if (!S.relapses) S.relapses = [];
  const what = document.getElementById('mwhat').value.trim();
  const next = document.getElementById('mnext').value.trim();

  S.relapses = S.relapses.filter(r => r.date !== today);
  S.relapses.push({
    date: today,
    what,
    next,
    habitsCompleted: (S.checked || []).length,
    loggedAt: new Date().toISOString()
  });

  // Honest reset: a slip today removes today from cleanDays, noporn habit, and wins
  S.checked = (S.checked || []).filter(id => id !== 'noporn');
  S.halfChecked = (S.halfChecked || []).filter(id => id !== 'noporn');
  syncWinForDate(today);
  recomputeStreak();

  save();
  closeRM();
  render();
  showToast('Logged honestly. Breathe. Arise and conquer.');
}

function renderTodayR() {
  const tr = (S.relapses || []).find(r => r.date === today);
  const se = document.getElementById('rstatus');
  const btn = document.getElementById('rbtn');

  if (tr) {
    btn.textContent = "Update Today's Relapse Log";
    se.innerHTML = `
      <div class="card" style="background:var(--red-dim);border-color:rgba(239,68,68,0.3);margin-bottom:8px;">
        <div class="aff-tag" style="color:var(--red);">LOGGED TODAY &bull; STAND BACK UP</div>
        ${tr.what ? `<div style="font-size:13px;color:var(--text-secondary);margin-bottom:4px;"><strong>Trigger:</strong> ${tr.what}</div>` : ''}
        ${tr.next ? `<div style="font-size:13px;color:var(--green-light);"><strong>Next time:</strong> ${tr.next}</div>` : ''}
        <div style="margin-top:8px;font-size:12px;color:var(--text-muted);font-style:italic;">"The man who falls and gets up is stronger than the man who never fell."</div>
      </div>
    `;
  } else {
    btn.textContent = 'I watched porn / masturbated today';
    se.innerHTML = '';
  }
}

function addMins() {
  if ((S.totalMins || 0) >= 1080) return;
  const v = parseInt(document.getElementById('minsin').value) || 0;
  if (v <= 0) return;
  const was = (S.totalMins || 0);
  S.totalMins = Math.min(1080, was + v);
  document.getElementById('minsin').value = '';
  save();
  render();
  if (S.totalMins >= 1080 && was < 1080) {
    showToast('Shopify Course Complete! 🎉 Skill study is open for your next craft.');
  }
}

// ==========================================================================
// VICTORY CELEBRATION ENGINE (Confetti & Audio Fanfare)
// ==========================================================================
let confettiActive = false;
let confettiReqId = null;

function playVictorySound() {
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const now = ctx.currentTime;

    // Victory fanfare chords (C5, E5, G5, C6)
    const notes = [
      { freq: 523.25, time: 0.00, dur: 0.18 }, // C5
      { freq: 659.25, time: 0.12, dur: 0.18 }, // E5
      { freq: 783.99, time: 0.24, dur: 0.22 }, // G5
      { freq: 1046.50, time: 0.38, dur: 0.60 } // C6
    ];

    notes.forEach(n => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(n.freq, now + n.time);
      
      gain.gain.setValueAtTime(0, now + n.time);
      gain.gain.linearRampToValueAtTime(0.25, now + n.time + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.001, now + n.time + n.dur);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + n.time);
      osc.stop(now + n.time + n.dur);
    });
  } catch (e) {
    // Audio context may require user interaction
  }
}

function startConfetti() {
  const canvas = document.getElementById('confetti-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  canvas.style.display = 'block';
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  const colors = ['#10B981', '#3B82F6', '#F59E0B', '#EC4899', '#8B5CF6', '#FDE68A', '#06B6D4'];
  const particles = [];
  const particleCount = 130;

  for (let i = 0; i < particleCount; i++) {
    particles.push({
      x: window.innerWidth * 0.5 + (Math.random() - 0.5) * 220,
      y: window.innerHeight * 0.45 + (Math.random() - 0.5) * 120,
      w: Math.random() * 8 + 5,
      h: Math.random() * 6 + 4,
      vx: (Math.random() - 0.5) * 18,
      vy: Math.random() * -14 - 6,
      rot: Math.random() * 360,
      vrot: (Math.random() - 0.5) * 12,
      color: colors[Math.floor(Math.random() * colors.length)],
      opacity: 1,
      gravity: 0.36 + Math.random() * 0.14
    });
  }

  confettiActive = true;
  let startTime = Date.now();

  function renderFrame() {
    if (!confettiActive) return;
    const elapsed = Date.now() - startTime;
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    let aliveCount = 0;
    particles.forEach(p => {
      p.x += p.vx;
      p.y += p.vy;
      p.vy += p.gravity;
      p.vx *= 0.985;
      p.rot += p.vrot;

      if (elapsed > 2000) {
        p.opacity = Math.max(0, p.opacity - 0.015);
      }

      if (p.y < canvas.height + 50 && p.opacity > 0) {
        aliveCount++;
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate((p.rot * Math.PI) / 180);
        ctx.globalAlpha = p.opacity;
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
        ctx.restore();
      }
    });

    if (aliveCount > 0 && elapsed < 4500) {
      confettiReqId = requestAnimationFrame(renderFrame);
    } else {
      stopConfetti();
    }
  }

  if (confettiReqId) cancelAnimationFrame(confettiReqId);
  confettiReqId = requestAnimationFrame(renderFrame);
}

function stopConfetti() {
  confettiActive = false;
  if (confettiReqId) cancelAnimationFrame(confettiReqId);
  const canvas = document.getElementById('confetti-canvas');
  if (canvas) {
    const ctx = canvas.getContext('2d');
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    canvas.style.display = 'none';
  }
}

function triggerCelebrationModal(newlyUnlocked = []) {
  const modal = document.getElementById('celebration-modal');
  if (!modal) return;

  const streakEl = document.getElementById('cel-streak-val');
  const habitsEl = document.getElementById('cel-habits-val');
  const workoutEl = document.getElementById('cel-workout-val');
  const winsEl = document.getElementById('cel-wins-val');
  const declEl = document.getElementById('cel-decl-text');
  const rewardBanner = document.getElementById('cel-reward-banner');
  const rewardText = document.getElementById('cel-reward-text');

  const dayRes = getDayScore(today);
  const isWorkoutDone = ['pushups', 'situps', 'squats'].every(id => (S.checked || []).includes(id));

  if (streakEl) streakEl.textContent = `🔥 ${S.streak || 1} Days`;
  if (habitsEl) habitsEl.textContent = `${formatScore(dayRes.score)} / ${dayRes.total} (${dayRes.pct}%)`;
  if (workoutEl) workoutEl.textContent = isWorkoutDone ? '150 Reps (Triad ✓)' : '150 Reps Target';
  if (winsEl) winsEl.textContent = `${(S.wins || []).length} Days`;
  if (declEl) declEl.textContent = `"${currentIdentity()}"`;

  if (rewardBanner && rewardText) {
    if (Array.isArray(newlyUnlocked) && newlyUnlocked.length > 0) {
      const m = newlyUnlocked[newlyUnlocked.length - 1];
      rewardBanner.style.display = 'block';
      rewardText.textContent = `${m.icon} ${m.title} — ${m.msg}`;
    } else {
      rewardBanner.style.display = 'none';
    }
  }

  modal.classList.add('open');
  startConfetti();
  playVictorySound();
}

function closeCelebrationModal() {
  const modal = document.getElementById('celebration-modal');
  if (modal) modal.classList.remove('open');
  stopConfetti();
}

function logDay() {
  if ((S.wins || []).includes(today)) {
    triggerCelebrationModal([]);
    return;
  }
  if (!S.wins) S.wins = [];
  if (!S.manualWins) S.manualWins = [];
  if (!S.wins.includes(today)) S.wins.push(today);
  if (!S.manualWins.includes(today)) S.manualWins.push(today);
  if (!S.habitDoneByDay) S.habitDoneByDay = {};
  if (!S.habitHalfByDay) S.habitHalfByDay = {};
  S.habitDoneByDay[today] = (S.checked || []).slice();
  S.habitHalfByDay[today] = (S.halfChecked || []).slice();

  recomputeStreak();
  const newlyUnlocked = checkAndUnlockRewards(false);

  save();
  render();
  triggerCelebrationModal(newlyUnlocked);
  showToast('Day Logged as Won! 🔥 Streak: ' + S.streak);
}

function unlogDay() {
  if (!(S.wins || []).includes(today)) return;
  if (!confirm("Revert today's completion? Use this if you tapped Mark Today Complete by mistake.")) return;

  S.wins = (S.wins || []).filter(d => d !== today);
  S.manualWins = (S.manualWins || []).filter(d => d !== today);
  if (S.winMode === 'clean_day') {
    S.cleanDays = (S.cleanDays || []).filter(d => d !== today);
    S.checked = (S.checked || []).filter(id => id !== 'noporn');
  }
  recomputeStreak();
  save();
  render();
  showToast("Today's completion reverted ↩");
}

async function resetAll() {
  if (confirm('Are you sure you want to reset all data? This cannot be undone.')) {
    if (hasWS()) {
      try { await window.storage.delete('progress', false); } catch (e) {}
    }
    try { localStorage.removeItem(STORAGE_KEY); } catch (e) {}
    S = migrateState(def());
    hasUnsavedChanges = false;
    render();
    showToast('All progress reset.');
  }
}

// ==========================================================================
// WHO I AM IN CHRIST (140 NLT NEW TESTAMENT GUIDE)
// ==========================================================================
function renderIdentitySection() {
  if (typeof IDENTITY_VERSES === 'undefined' || !IDENTITY_VERSES.length) return;
  if (!S.meditatedVerses) S.meditatedVerses = [];
  if (S.verseDailyIndex == null) S.verseDailyIndex = 0;

  // Daily highlighted passage
  const now = new Date();
  const dayOffset = Math.floor((now - new Date('2026-01-01T00:00:00')) / 864e5);
  const dailyIdx = (dayOffset + S.verseDailyIndex) % IDENTITY_VERSES.length;
  const item = IDENTITY_VERSES[dailyIdx];

  document.getElementById('daily-id-tag').textContent = `TODAY'S DECLARATION (#${item.id})`;
  document.getElementById('daily-id-sec').textContent = `${item.secNum}. ${item.secTitle}`;
  document.getElementById('daily-id-ref').textContent = item.ref;
  document.getElementById('daily-id-summary').textContent = item.summary;
  document.getElementById('daily-id-decl').textContent = `"${item.declaration}"`;

  const nltLink = document.getElementById('daily-nlt-link');
  if (nltLink) {
    nltLink.href = `https://www.biblegateway.com/passage/?search=${encodeURIComponent(item.ref.replace('–', '-'))}&version=NLT`;
  }

  renderFilteredVerses();
}

function shuffleDailyPassage() {
  S.verseDailyIndex = (S.verseDailyIndex || 0) + 1;
  save();
  renderIdentitySection();
}

function markDailyMeditated() {
  const now = new Date();
  const dayOffset = Math.floor((now - new Date('2026-01-01T00:00:00')) / 864e5);
  const dailyIdx = (dayOffset + (S.verseDailyIndex || 0)) % IDENTITY_VERSES.length;
  const v = IDENTITY_VERSES[dailyIdx];
  toggleVerseMeditated(v.id);
}

function setVerseSection(secId, btn) {
  currentVerseSec = secId;
  document.querySelectorAll('#verse-categories .filter-chip').forEach(b => b.classList.remove('active'));
  if (btn) btn.classList.add('active');
  renderFilteredVerses();
}

function filterVerses() {
  verseSearchQuery = (document.getElementById('verse-search').value || '').trim().toLowerCase();
  renderFilteredVerses();
}

function renderFilteredVerses() {
  const container = document.getElementById('verses-list');
  if (!container || typeof IDENTITY_VERSES === 'undefined') return;

  let list = IDENTITY_VERSES;
  if (currentVerseSec !== 'all') {
    list = list.filter(v => v.secId === currentVerseSec);
  }

  if (verseSearchQuery) {
    list = list.filter(v => 
      v.ref.toLowerCase().includes(verseSearchQuery) ||
      v.summary.toLowerCase().includes(verseSearchQuery) ||
      v.declaration.toLowerCase().includes(verseSearchQuery) ||
      v.secTitle.toLowerCase().includes(verseSearchQuery)
    );
  }

  const totalMeditated = (S.meditatedVerses || []).length;
  document.getElementById('verse-count-badge').textContent = `${totalMeditated} / 140 Meditated`;

  if (!list.length) {
    container.innerHTML = '<div style="font-size:13px;color:var(--text-muted);font-style:italic;padding:16px 0;text-align:center;">No passages match your search.</div>';
    return;
  }

  container.innerHTML = list.map(v => {
    const isMed = (S.meditatedVerses || []).includes(v.id);
    const nltUrl = `https://www.biblegateway.com/passage/?search=${encodeURIComponent(v.ref.replace('–', '-'))}&version=NLT`;
    return `
      <div class="scripture-card ${isMed ? 'memorized' : ''}">
        <div class="sc-header">
          <div class="sc-ref">${v.ref}</div>
          <span class="sc-badge">#${v.id} &bull; Section ${v.secNum}</span>
        </div>
        <div class="sc-verse" style="color:#CBD5E1;font-style:normal;">${v.summary}</div>
        <div class="sc-decl" style="background:var(--bg-surface);margin-top:8px;">
          <span style="color:var(--amber);font-weight:700;">DECLARATION:</span> "${v.declaration}"
        </div>
        <div class="sc-footer">
          <button class="btn-text ${isMed ? 'active' : ''}" onclick="toggleVerseMeditated(${v.id})">
            ${isMed ? '✓ Meditated' : '○ Mark as Meditated'}
          </button>
          <a href="${nltUrl}" target="_blank" rel="noopener noreferrer" style="font-family:'DM Mono',monospace;font-size:11px;color:var(--amber);text-decoration:none;">
            Read in NLT ↗
          </a>
        </div>
      </div>
    `;
  }).join('');
}

function toggleVerseMeditated(id) {
  if (!S.meditatedVerses) S.meditatedVerses = [];
  const idx = S.meditatedVerses.indexOf(id);
  if (idx > -1) {
    S.meditatedVerses.splice(idx, 1);
  } else {
    S.meditatedVerses.push(id);
    showToast('Passage meditated ✓ Identity rooted in Christ');
  }
  save();
  renderFilteredVerses();
}

function copyConfession() {
  if (typeof COMPACT_CONFESSION === 'undefined') return;
  navigator.clipboard.writeText(COMPACT_CONFESSION).then(() => {
    showToast('Compact Confession copied to clipboard ✓');
  }).catch(() => {
    showToast('Selected confession text.');
  });
}

// ==========================================================================
// DAY PLANNER
// ==========================================================================
function renderPlan() {
  const now = new Date();
  const D = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const M = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  document.getElementById('pdate').textContent = D[now.getDay()] + ', ' + now.getDate() + ' ' + M[now.getMonth()];

  if (!S.todos) S.todos = { morning: [], midday: [], evening: [], night: [] };
  const wrap = document.getElementById('bwrap');
  wrap.innerHTML = '';

  BLOCKS.forEach(b => {
    const todos = (S.todos[b.id] || []);
    const dc = todos.filter(t => t.done).length;
    const card = document.createElement('div');
    card.className = 'card';

    const preset = b.tasks.map(t => `
      <div style="display:flex;align-items:center;gap:10px;padding:9px 12px;background:var(--bg-surface);border-radius:var(--radius-sm);margin-bottom:6px;">
        <div style="width:18px;height:18px;border-radius:4px;background:var(--green);display:flex;align-items:center;justify-content:center;flex-shrink:0;">
          <svg viewBox="0 0 10 10" fill="none" stroke="#042F1A" stroke-width="2.5" width="9" height="9"><polyline points="1.5,5 4,7.5 8.5,2.5"/></svg>
        </div>
        <div style="font-size:13px;color:var(--text-muted);font-family:'Space Grotesk',sans-serif;">${t}</div>
      </div>
    `).join('');

    const custom = todos.map((t, i) => `
      <div style="display:flex;align-items:center;gap:10px;padding:9px 12px;background:var(--bg-surface);border-radius:var(--radius-sm);margin-bottom:6px;">
        <div style="width:18px;height:18px;border-radius:4px;border:1.5px solid var(--border-medium);background:${t.done ? 'var(--green)' : 'var(--bg-card)'};display:flex;align-items:center;justify-content:center;flex-shrink:0;cursor:pointer;" onclick="toggleTD('${b.id}', ${i})">
          ${t.done ? '<svg viewBox="0 0 10 10" fill="none" stroke="#042F1A" stroke-width="2.5" width="9" height="9"><polyline points="1.5,5 4,7.5 8.5,2.5"/></svg>' : ''}
        </div>
        <div style="flex:1;font-size:13px;color:var(--text-main);font-family:'Space Grotesk',sans-serif;${t.done ? 'text-decoration:line-through;color:var(--text-muted);' : ''}">${t.text}</div>
        <button style="background:none;border:none;color:var(--text-muted);cursor:pointer;font-size:12px;" onclick="delTD('${b.id}', ${i})">&#x2715;</button>
      </div>
    `).join('');

    card.innerHTML = `
      <div style="display:flex;align-items:center;gap:8px;margin-bottom:12px;">
        <div style="width:8px;height:8px;border-radius:50%;background:${b.color};"></div>
        <div style="font-family:'DM Mono',monospace;font-size:10px;font-weight:700;color:var(--text-secondary);letter-spacing:0.16em;">${b.label}</div>
        ${todos.length ? `<span class="font-mono" style="font-size:10px;color:var(--text-muted);margin-left:auto;">${dc}/${todos.length} custom done</span>` : ''}
      </div>
      <div>${preset}${custom}</div>
      <div class="input-row">
        <input class="app-input" id="inp-${b.id}" placeholder="Add custom task..." onkeydown="if(event.key==='Enter')addTD('${b.id}')"/>
        <button class="btn-primary" style="height:44px;padding:0 14px;" onclick="addTD('${b.id}')">+</button>
      </div>
    `;
    wrap.appendChild(card);
  });
}

function addTD(bid) {
  const inp = document.getElementById('inp-' + bid);
  const txt = inp.value.trim();
  if (!txt) return;
  if (!S.todos[bid]) S.todos[bid] = [];
  S.todos[bid].push({ text: txt, done: false });
  inp.value = '';
  save();
  renderPlan();
}

function toggleTD(bid, idx) {
  S.todos[bid][idx].done = !S.todos[bid][idx].done;
  save();
  renderPlan();
}

function delTD(bid, idx) {
  S.todos[bid].splice(idx, 1);
  save();
  renderPlan();
}

function clearDone() {
  if (!S.todos) return;
  Object.keys(S.todos).forEach(k => {
    S.todos[k] = S.todos[k].filter(t => !t.done);
  });
  save();
  renderPlan();
  showToast('Completed tasks cleared.');
}

// ==========================================================================
// DETAILED ANALYTICS & MONTHLY RELAPSE REPORTS
// ==========================================================================
function getHD(ds) {
  return S.habitDoneByDay && S.habitDoneByDay[ds] ? S.habitDoneByDay[ds] : null;
}

function renderStats() {
  const now = new Date();
  const cg = document.getElementById('cgrid');
  cg.innerHTML = '';
  let wins28 = 0;

  for (let i = 27; i >= 0; i--) {
    const d = new Date(now);
    d.setDate(d.getDate() - i);
    const ds = d.toISOString().slice(0, 10);
    const div = document.createElement('div');
    div.className = 'cal-day-cell';
    div.textContent = d.getDate();
    div.style.cursor = 'pointer';
    div.title = `${ds} — Tap to mark/unmark Clean Day`;
    div.onclick = () => {
      toggleCleanDay(ds, false);
      renderStats();
    };

    const hr = (S.relapses || []).some(r => r.date === ds);
    if (hr) {
      div.classList.add('relapse');
    } else if ((S.wins || []).includes(ds) || (S.cleanDays || []).includes(ds)) {
      div.classList.add('win');
      wins28++;
    } else if (ds === today) {
      div.classList.add('current');
    } else {
      const dayScore = getDayScore(ds);
      if (dayScore.score > 0 && dayScore.score < dayScore.total) {
        div.classList.add('partial');
      }
    }
    cg.appendChild(div);
  }

  const winRate = Math.round((wins28 / 28) * 100);
  document.getElementById('wrate').textContent = winRate + '% Win Rate';
  document.getElementById('stat-win-rate').textContent = winRate + '%';
  document.getElementById('stat-streak').textContent = S.streak || 0;
  document.getElementById('stat-total-wins').textContent = (S.wins || []).length;

  // Render Consistency Scores & Trophy Cabinet in Analytics
  const cabinetEl = document.getElementById('stats-rewards-cabinet');
  const rewardsCountEl = document.getElementById('stats-rewards-count');
  if (cabinetEl) {
    cabinetEl.innerHTML = buildRewardsHTML();
  }
  if (rewardsCountEl) {
    rewardsCountEl.textContent = `${(S.unlockedRewards || []).length} / ${REWARD_MILESTONES.length} Unlocked`;
  }

  // Monthly Slips Calculation
  const currentMonthPrefix = today.slice(0, 7); // e.g. "2026-09"
  const slipsThisMonth = (S.relapses || []).filter(r => r.date.startsWith(currentMonthPrefix)).length;
  document.getElementById('stat-month-slips').textContent = slipsThisMonth;
  document.getElementById('stat-month-slip-label').textContent = slipsThisMonth === 0 ? 'Clean Month ✓' : `${slipsThisMonth} Slips Logged`;

  // Chart 1: Monthly Relapse Report (12 Months)
  renderMonthlyRelapseChart();

  // Chart 2: 60-Day Streak Trajectory
  renderStreakLineChart();

  // Chart 3: Weekly Relapse Trend (Last 8 weeks)
  renderWeeklyRelapseChart();

  // Habit Breakdown Matrix
  renderHabitMatrix();

  // Historical Day-by-Day List
  renderPDList();
}

function renderMonthlyRelapseChart() {
  const ctx = document.getElementById('monthlyRelapseChart');
  if (!ctx) return;

  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const curYear = new Date().getFullYear();
  const counts = Array(12).fill(0);

  (S.relapses || []).forEach(r => {
    if (r.date) {
      const d = new Date(r.date + 'T12:00:00');
      if (d.getFullYear() === curYear) {
        counts[d.getMonth()]++;
      }
    }
  });

  const totalSlips = counts.reduce((a, b) => a + b, 0);
  const totalEl = document.getElementById('monthly-relapse-total');
  if (totalEl) totalEl.textContent = `${totalSlips} Total in ${curYear}`;

  if (window._mrc) window._mrc.destroy();
  window._mrc = new Chart(ctx.getContext('2d'), {
    type: 'bar',
    data: {
      labels: months,
      datasets: [{
        label: 'Relapses',
        data: counts,
        backgroundColor: counts.map(c => c > 0 ? 'rgba(239, 68, 68, 0.75)' : 'rgba(255, 255, 255, 0.08)'),
        borderColor: counts.map(c => c > 0 ? '#EF4444' : 'transparent'),
        borderWidth: 1,
        borderRadius: 5
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: { legend: { display: false } },
      scales: {
        x: {
          ticks: { color: '#64748B', font: { size: 10, family: 'DM Mono' } },
          grid: { display: false }
        },
        y: {
          beginAtZero: true,
          ticks: { stepSize: 1, color: '#64748B', font: { size: 10, family: 'DM Mono' } },
          grid: { color: 'rgba(255, 255, 255, 0.04)' }
        }
      }
    }
  });
}

function renderStreakLineChart() {
  const ctx = document.getElementById('sc');
  if (!ctx) return;

  const now = new Date();
  const lbs = [], dat = [];
  let rs = 0;

  for (let i = 59; i >= 0; i--) {
    const d = new Date(now);
    d.setDate(d.getDate() - i);
    const ds = d.toISOString().slice(0, 10);
    rs = (S.wins || []).includes(ds) ? rs + 1 : 0;
    lbs.push(i === 0 ? 'Today' : i === 1 ? 'Yday' : '' + (60 - i));
    dat.push(rs);
  }

  if (window._sc) window._sc.destroy();
  window._sc = new Chart(ctx.getContext('2d'), {
    type: 'line',
    data: {
      labels: lbs,
      datasets: [{
        data: dat,
        borderColor: '#F59E0B',
        backgroundColor: 'rgba(245, 158, 11, 0.08)',
        borderWidth: 2,
        pointRadius: 0,
        fill: true,
        tension: 0.35
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: { legend: { display: false } },
      scales: {
        x: { display: false },
        y: {
          beginAtZero: true,
          ticks: { stepSize: 1, color: '#64748B', font: { size: 10, family: 'DM Mono' } },
          grid: { color: 'rgba(255, 255, 255, 0.04)' }
        }
      }
    }
  });
}

function renderWeeklyRelapseChart() {
  const ctx = document.getElementById('rc');
  if (!ctx) return;

  const weeks = [];
  const n2 = new Date();
  for (let w = 7; w >= 0; w--) {
    const wS = new Date(n2);
    wS.setDate(n2.getDate() - w * 7 - n2.getDay() + (n2.getDay() === 0 ? -6 : 1));
    wS.setHours(0, 0, 0, 0);
    const wE = new Date(wS);
    wE.setDate(wS.getDate() + 7);
    const cnt = (S.relapses || []).filter(r => {
      const d = new Date(r.date + 'T12:00:00');
      return d >= wS && d < wE;
    }).length;
    weeks.push({ label: 'W' + (8 - w), cnt });
  }

  if (window._rc) window._rc.destroy();
  window._rc = new Chart(ctx.getContext('2d'), {
    type: 'bar',
    data: {
      labels: weeks.map(w => w.label),
      datasets: [{
        data: weeks.map(w => w.cnt),
        backgroundColor: weeks.map((w, i) => i === 7 ? 'rgba(239, 68, 68, 0.85)' : 'rgba(239, 68, 68, 0.35)'),
        borderRadius: 5
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: { legend: { display: false } },
      scales: {
        x: { ticks: { color: '#64748B', font: { size: 10, family: 'DM Mono' } }, grid: { display: false } },
        y: { beginAtZero: true, ticks: { stepSize: 1, color: '#64748B', font: { size: 10, family: 'DM Mono' } }, grid: { color: 'rgba(255, 255, 255, 0.04)' } }
      }
    }
  });
}

function renderHabitMatrix() {
  const hb = document.getElementById('hbreak');
  if (!hb) return;
  hb.innerHTML = '';
  if (!S.habitMisses) S.habitMisses = {};
  const activeHabits = getActiveHabits();
  let tm = 0;

  activeHabits.forEach(h => {
    const ms = Object.values(S.habitMisses).filter(a => a.includes(h.id)).length;
    tm += ms;
    const td = (S.wins || []).length;
    const pct = td > 0 ? Math.round(((td - ms) / Math.max(td, 1)) * 100) : 0;
    const row = document.createElement('div');
    row.className = 'habit-matrix-row';
    row.innerHTML = `
      <div style="flex:1;min-width:0;">
        <div class="matrix-label">${escapeHtml(h.n)}</div>
        <div class="matrix-bar-track">
          <div class="matrix-bar-fill" style="width:${pct}%;"></div>
        </div>
      </div>
      <div class="matrix-stat" style="color:${ms > 0 ? 'var(--red)' : 'var(--green)'};">
        ${ms > 0 ? ms + ' missed' : '100% clean ✓'}
      </div>
    `;
    hb.appendChild(row);
  });

  document.getElementById('mtotal').textContent = tm > 0 ? tm + ' Total Misses' : 'All Clean ✓';
}

function renderPDList() {
  const wrap = document.getElementById('pdlist');
  if (!wrap) return;
  wrap.innerHTML = '';
  const now = new Date();
  const activeHabits = getActiveHabits();
  const all = [];

  for (let i = 1; i <= 60; i++) {
    const d = new Date(now);
    d.setDate(d.getDate() - i);
    const ds = d.toISOString().slice(0, 10);
    const dh = getHD(ds) || [];
    const hh = (S.habitHalfByDay && S.habitHalfByDay[ds]) || [];
    const mh = (S.habitMisses && S.habitMisses[ds]) || [];
    if (dh.length > 0 || hh.length > 0 || mh.length > 0 || (S.wins || []).includes(ds) || (S.relapses || []).some(r => r.date === ds)) {
      all.push({ ds, dh, hh, mh });
    }
  }

  document.getElementById('pdcount').textContent = all.length > 0 ? all.length + ' Days Logged' : '';
  if (all.length === 0) {
    wrap.innerHTML = '<div style="font-size:13px;font-style:italic;color:var(--text-muted);padding:8px 0;">Your historical habit log will build up here day by day.</div>';
    return;
  }

  const M = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const D = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  all.forEach(({ ds, dh, hh, mh }) => {
    const d = new Date(ds + 'T12:00:00');
    const iw = (S.wins || []).includes(ds);
    const hr = (S.relapses || []).some(r => r.date === ds);
    const dayScore = getDayScore(ds);
    const pct = dayScore.pct;

    const card = document.createElement('div');
    card.className = 'card';
    card.style.padding = '14px 16px';
    card.style.marginBottom = '8px';

    const dots = activeHabits.map(h => {
      const c = dh.includes(h.id) ? 'var(--green)' : hh.includes(h.id) ? 'var(--amber)' : mh.includes(h.id) ? 'var(--red)' : 'var(--bg-surface)';
      return `<div style="width:7px;height:7px;border-radius:50%;background:${c};"></div>`;
    }).join('');

    const sc = iw ? 'var(--green)' : hr ? 'var(--red)' : pct >= 50 ? 'var(--amber)' : 'var(--text-muted)';
    const hrows = activeHabits.map(h => {
      const dn = dh.includes(h.id);
      const hf = !dn && hh.includes(h.id);
      const ms = !dn && !hf && mh.includes(h.id);
      const c = dn ? 'var(--green)' : hf ? 'var(--amber)' : ms ? 'var(--red)' : 'var(--border-medium)';
      return `
        <div style="display:flex;align-items:center;gap:10px;padding:4px 0;font-size:12px;">
          <div style="width:6px;height:6px;border-radius:50%;background:${c};"></div>
          <span style="color:${(dn || hf) ? 'var(--text-main)' : 'var(--text-muted)'};">${escapeHtml(h.n)}</span>
          <span class="font-mono" style="margin-left:auto;font-size:10px;color:${c};font-weight:700;">${dn ? '✓' : hf ? '½' : ms ? '✗' : '—'}</span>
        </div>
      `;
    }).join('');

    card.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;cursor:pointer;" onclick="this.nextElementSibling.classList.toggle('open')">
        <div style="font-size:13px;font-weight:700;font-family:'Space Grotesk',sans-serif;">${D[d.getDay()]}, ${d.getDate()} ${M[d.getMonth()]}</div>
        <div style="display:flex;align-items:center;gap:8px;">
          <div style="display:flex;gap:3px;">${dots}</div>
          <span class="font-mono" style="color:${sc};font-size:10px;font-weight:700;">${iw ? 'WIN' : hr ? 'SLIP' : pct + '%'}</span>
        </div>
      </div>
      <div class="pdbody" style="display:none;margin-top:12px;padding-top:12px;border-top:1px solid var(--border-subtle);">
        ${hrows}
        ${hr ? `<div style="margin-top:8px;padding:8px 12px;background:var(--red-dim);border-radius:var(--radius-sm);font-size:12px;color:var(--red);">⚠️ Relapse logged on this day</div>` : ''}
      </div>
    `;
    wrap.appendChild(card);
  });
}

// ==========================================================================
// MINDSET & COGNITIVE REWIRING
// ==========================================================================
function renderMind() {
  if (S.mindIdx == null) S.mindIdx = 0;
  renderMF();
  renderMFils();
  renderMCards();
}

function renderMF() {
  const t = MT[S.mindIdx ?? 0];
  const cat = MCATS[t.cat];
  document.getElementById('mhcat').textContent = cat.label.toUpperCase() + ' \u00b7 ' + ((S.mindIdx ?? 0) + 1) + ' OF ' + MT.length;
  document.getElementById('mhq').textContent = t.title;
  document.getElementById('mhtr').textContent = t.truth;
  document.getElementById('mhref').textContent = t.reflect;

  const de = document.getElementById('mhdots');
  de.innerHTML = '';
  for (let i = 0; i < MT.length; i++) {
    const dot = document.createElement('div');
    dot.style.width = i === S.mindIdx ? '16px' : '6px';
    dot.style.height = '6px';
    dot.style.borderRadius = '99px';
    dot.style.background = i === S.mindIdx ? 'var(--green)' : 'rgba(255,255,255,0.15)';
    dot.style.cursor = 'pointer';
    dot.style.transition = 'all 0.2s';
    dot.onclick = () => { S.mindIdx = i; save(); renderMF(); };
    de.appendChild(dot);
  }
}

function mindNav(dir) {
  S.mindIdx = ((S.mindIdx ?? 0) + dir + MT.length) % MT.length;
  save();
  renderMF();
}

function renderMFils() {
  const wrap = document.getElementById('mfils');
  wrap.innerHTML = '';
  const all = document.createElement('button');
  all.className = 'filter-chip' + (mFil === 'all' ? ' active' : '');
  all.textContent = 'All Cards';
  all.onclick = () => { mFil = 'all'; renderMFils(); renderMCards(); };
  wrap.appendChild(all);

  Object.entries(MCATS).forEach(([k, v]) => {
    const chip = document.createElement('button');
    chip.className = 'filter-chip' + (mFil === k ? ' active' : '');
    chip.textContent = v.label;
    chip.onclick = () => { mFil = k; renderMFils(); renderMCards(); };
    wrap.appendChild(chip);
  });
}

function renderMCards() {
  if (!S.mindRead) S.mindRead = [];
  const filtered = mFil === 'all' ? MT : MT.filter(t => t.cat === mFil);
  const rc = MT.filter(t => S.mindRead.includes(t.id)).length;
  document.getElementById('mrc').textContent = rc + '/' + MT.length + ' Reflected';

  const wrap = document.getElementById('mcards');
  wrap.innerHTML = '';

  filtered.forEach(t => {
    const cat = MCATS[t.cat];
    const ir = (S.mindRead || []).includes(t.id);
    const ie = (S.mindExpanded || []).includes(t.id);
    const card = document.createElement('div');
    card.className = 'card';
    card.style.marginBottom = '8px';
    card.style.cursor = 'pointer';
    if (ie) card.style.borderColor = 'rgba(16, 185, 129, 0.35)';

    card.innerHTML = `
      <div style="display:flex;align-items:flex-start;gap:12px;" onclick="toggleMC('${t.id}')">
        <div style="width:7px;height:7px;border-radius:50%;background:${cat.dot};margin-top:6px;flex-shrink:0;"></div>
        <div style="flex:1;">
          <div class="font-mono" style="font-size:9px;color:${cat.color};letter-spacing:0.12em;text-transform:uppercase;">${cat.label}</div>
          <div style="font-size:14px;font-weight:700;font-family:'Space Grotesk',sans-serif;margin-top:2px;">${t.title}</div>
        </div>
        <div style="width:24px;height:24px;border-radius:50%;border:1.5px solid var(--border-medium);background:${ir ? 'var(--green)' : 'var(--bg-surface)'};display:flex;align-items:center;justify-content:center;flex-shrink:0;" onclick="event.stopPropagation();toggleMR('${t.id}')">
          <svg viewBox="0 0 10 10" fill="none" stroke="${ir ? '#042F1A' : 'var(--text-muted)'}" stroke-width="2.5" width="9" height="9"><polyline points="1.5,5 4,7.5 8.5,2.5"/></svg>
        </div>
      </div>
      <div style="display:${ie ? 'block' : 'none'};margin-top:14px;padding-top:14px;border-top:1px solid var(--border-subtle);">
        <div style="font-size:13px;color:var(--text-secondary);line-height:1.7;margin-bottom:12px;">${t.truth}</div>
        <div style="background:var(--green-dim);border-left:3px solid var(--green);padding:10px 14px;border-radius:0 var(--radius-sm) var(--radius-sm) 0;">
          <div class="aff-tag" style="color:var(--green);">SIT WITH THIS</div>
          <div style="font-size:13px;color:#D1FAE5;font-style:italic;">${t.reflect}</div>
        </div>
      </div>
    `;
    wrap.appendChild(card);
  });
}

function toggleMC(id) {
  if (!S.mindExpanded) S.mindExpanded = [];
  const idx = S.mindExpanded.indexOf(id);
  if (idx > -1) S.mindExpanded.splice(idx, 1);
  else S.mindExpanded.push(id);
  save();
  renderMCards();
}

function toggleMR(id) {
  if (!S.mindRead) S.mindRead = [];
  const idx = S.mindRead.indexOf(id);
  if (idx > -1) S.mindRead.splice(idx, 1);
  else S.mindRead.push(id);
  save();
  renderMCards();
}

// ==========================================================================
// URGE SHIELD & EMERGENCY PROTOCOL
// ==========================================================================
function toggleUrge() {
  urgeOpen = !urgeOpen;
  document.getElementById('usteps').classList.toggle('open', urgeOpen);
  document.getElementById('ubtn').classList.toggle('active', urgeOpen);
  document.getElementById('ubtntxt').textContent = urgeOpen ? 'Close Shield — I Am Grounded' : "I'm Feeling an Urge — Protect Me";
}

let breathCycle = 0;
function startTimer() {
  const btn = document.getElementById('timerbtn');
  const circle = document.getElementById('bcircle');

  if (tInt) {
    clearInterval(tInt);
    tInt = null;
    tSecs = 600;
    btn.textContent = 'Start 10-Minute Timer';
    btn.classList.remove('running');
    if (circle) circle.textContent = 'Breathe';
    return;
  }

  btn.classList.add('running');
  tInt = setInterval(() => {
    tSecs--;
    const m = Math.floor(tSecs / 60);
    const s = tSecs % 60;
    btn.textContent = `${m}:${s < 10 ? '0' : ''}${s} Remaining — Tap to Stop`;

    // Breathing Animation Cycles (Inhale 4s, Exhale 4s)
    breathCycle++;
    if (circle) {
      if (breathCycle % 8 < 4) {
        circle.classList.add('inhale');
        circle.classList.remove('exhale');
        circle.textContent = 'Inhale';
      } else {
        circle.classList.add('exhale');
        circle.classList.remove('inhale');
        circle.textContent = 'Exhale';
      }
    }

    if (tSecs <= 0) {
      clearInterval(tInt);
      tInt = null;
      tSecs = 600;
      btn.textContent = 'Timer Complete — Urge Wave Has Passed ✓';
      btn.classList.remove('running');
      if (circle) circle.textContent = 'Safe';
      showToast('10-Minute wave conquered! Stand tall.');
    }
  }, 1000);
}

// ==========================================================================
// GROWTH, REVIEW & PROVERBS
// ==========================================================================
function getWK(date) {
  const d = new Date(date || Date.now());
  const day = d.getDay();
  const mon = new Date(d);
  mon.setDate(d.getDate() - (day === 0 ? 6 : day - 1));
  return mon.toISOString().slice(0, 10);
}

function getWL(wk) {
  const s = new Date(wk + 'T12:00:00');
  const e = new Date(wk + 'T12:00:00');
  e.setDate(e.getDate() + 6);
  const M = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  return M[s.getMonth()] + ' ' + s.getDate() + ' – ' + M[e.getMonth()] + ' ' + e.getDate();
}

function renderReview() {
  const now = new Date();
  document.getElementById('sbanner').style.display = now.getDay() === 0 ? 'block' : 'none';

  const wk = getWK();
  document.getElementById('rwlbl').textContent = getWL(wk);
  if (!S.reviews) S.reviews = [];
  const ex = S.reviews.find(r => r.week === wk);

  const sd = document.getElementById('sdots');
  sd.innerHTML = '';
  for (let i = 1; i <= 7; i++) {
    const dot = document.createElement('div');
    const isSel = ex && ex.score === i;
    dot.style.width = '36px';
    dot.style.height = '36px';
    dot.style.borderRadius = '50%';
    dot.style.border = '1.5px solid var(--border-medium)';
    dot.style.background = isSel ? 'var(--green)' : 'var(--bg-surface)';
    dot.style.color = isSel ? '#042F1A' : 'var(--text-secondary)';
    dot.style.display = 'flex';
    dot.style.alignItems = 'center';
    dot.style.justifyContent = 'center';
    dot.style.fontFamily = 'DM Mono, monospace';
    dot.style.fontWeight = '700';
    dot.style.cursor = 'pointer';
    dot.textContent = i;
    dot.onclick = () => {
      document.querySelectorAll('#sdots div').forEach(d => {
        d.style.background = 'var(--bg-surface)';
        d.style.color = 'var(--text-secondary)';
      });
      dot.style.background = 'var(--green)';
      dot.style.color = '#042F1A';
      dot.dataset.selected = 'true';
    };
    if (isSel) dot.dataset.selected = 'true';
    sd.appendChild(dot);
  }

  if (ex) {
    document.getElementById('rvq1').value = ex.q1 || '';
    document.getElementById('rvq2').value = ex.q2 || '';
    document.getElementById('rvq3').value = ex.q3 || '';
  } else {
    document.getElementById('rvq1').value = '';
    document.getElementById('rvq2').value = '';
    document.getElementById('rvq3').value = '';
  }

  // Past reviews
  const past = [...S.reviews].filter(r => r.week !== wk).sort((a, b) => b.week.localeCompare(a.week));
  document.getElementById('rcount').textContent = past.length > 0 ? past.length + ' Saved' : '';
  const pw = document.getElementById('prvwrap');
  pw.innerHTML = '';

  if (past.length === 0) {
    pw.innerHTML = '<div style="font-size:13px;font-style:italic;color:var(--text-muted);padding:6px 0;">No past reviews yet.</div>';
  } else {
    past.forEach(r => {
      const card = document.createElement('div');
      card.className = 'card';
      card.style.padding = '14px 16px';
      card.style.marginBottom = '8px';
      card.innerHTML = `
        <div style="display:flex;justify-content:space-between;align-items:center;cursor:pointer;" onclick="this.nextElementSibling.classList.toggle('open')">
          <div style="font-size:13px;font-weight:700;font-family:'Space Grotesk',sans-serif;">${getWL(r.week)}</div>
          <div class="font-mono" style="color:var(--green);font-size:12px;">Score: ${r.score ? r.score + '/7' : 'N/A'} &#x25BE;</div>
        </div>
        <div class="prvb" style="display:none;margin-top:12px;padding-top:12px;border-top:1px solid var(--border-subtle);">
          ${r.q1 ? `<div class="aff-tag">DID YOU FOLLOW YOUR SYSTEM?</div><div style="font-size:13px;color:var(--text-secondary);margin-bottom:10px;">${r.q1}</div>` : ''}
          ${r.q2 ? `<div class="aff-tag">TRIGGERS FACED</div><div style="font-size:13px;color:var(--text-secondary);margin-bottom:10px;">${r.q2}</div>` : ''}
          ${r.q3 ? `<div class="aff-tag">ONE CHANGE NEXT WEEK</div><div style="font-size:13px;color:var(--text-secondary);">${r.q3}</div>` : ''}
        </div>
      `;
      pw.appendChild(card);
    });
  }

  renderSP();
  renderPV();
  renderPrograms();
  updAutoSaveUI();
  renderCleanVictoryCard();
  updBK();
}

function saveReview() {
  if (!S.reviews) S.reviews = [];
  const wk = getWK();
  const selDot = Array.from(document.querySelectorAll('#sdots div')).find(d => d.dataset.selected === 'true' || d.style.background.includes('rgb(16, 185, 129)') || d.style.background.includes('var(--green)'));
  const score = selDot ? parseInt(selDot.textContent) : null;
  const q1 = document.getElementById('rvq1').value.trim();
  const q2 = document.getElementById('rvq2').value.trim();
  const q3 = document.getElementById('rvq3').value.trim();

  const idx = S.reviews.findIndex(r => r.week === wk);
  const review = { week: wk, score, q1, q2, q3, savedAt: new Date().toISOString() };
  if (idx > -1) S.reviews[idx] = review;
  else S.reviews.push(review);

  save();
  renderReview();
  showToast('Weekly review saved ✓');
}

function togglePhase(id) {
  const pbody = document.getElementById(id.replace('phase', 'pbody'));
  if (pbody) {
    pbody.style.display = pbody.style.display === 'block' ? 'none' : 'block';
  }
}

function togglePass(id) {
  if (!S.spRead) S.spRead = [];
  const idx = S.spRead.indexOf(id);
  if (idx > -1) S.spRead.splice(idx, 1);
  else S.spRead.push(id);
  save();
  renderSP();
}

function renderSP() {
  if (!S.spRead) S.spRead = [];
  let td = 0, ta = 0;

  SPIRITUAL.forEach(ph => {
    const done = ph.passages.filter(p => S.spRead.includes(p.id)).length;
    td += done;
    ta += ph.passages.length;
    const pctEl = document.getElementById('pct-' + ph.phase);
    if (pctEl) pctEl.textContent = done + '/' + ph.passages.length;

    const wrap = document.getElementById('passages-' + ph.phase);
    if (wrap) {
      wrap.innerHTML = ph.passages.map(p => {
        const ir = S.spRead.includes(p.id);
        return `
          <div style="display:flex;align-items:flex-start;gap:12px;padding:10px 12px;background:var(--bg-surface);border-radius:var(--radius-sm);cursor:pointer;${ir ? 'border:1px solid rgba(16,185,129,0.3);background:var(--green-dim);' : ''}" onclick="togglePass('${p.id}')">
            <div style="width:18px;height:18px;border-radius:4px;border:1.5px solid var(--border-medium);background:${ir ? 'var(--green)' : 'transparent'};display:flex;align-items:center;justify-content:center;flex-shrink:0;margin-top:2px;">
              ${ir ? '<svg viewBox="0 0 10 10" fill="none" stroke="#042F1A" stroke-width="2.5" width="9" height="9"><polyline points="1.5,5 4,7.5 8.5,2.5"/></svg>' : ''}
            </div>
            <div>
              <div style="font-size:13px;font-weight:700;color:${ir ? 'var(--green-light)' : 'var(--text-main)'};">${p.ref}</div>
              <div style="font-size:11px;color:var(--text-muted);">${p.note}</div>
            </div>
          </div>
        `;
      }).join('');
    }
  });

  document.getElementById('spprog').textContent = td + '/' + ta + ' Read';
}

function setProverbsPosition() {
  const ch = parseInt(document.getElementById('pvch').value);
  const vs = parseInt(document.getElementById('pvvs').value);
  if (!ch || ch < 1 || ch > 31) {
    showToast('Chapter must be 1-31.');
    return;
  }
  if (!vs || vs < 1 || vs > PROVERBS_VERSES[ch - 1]) {
    showToast('Proverbs ' + ch + ' only has ' + PROVERBS_VERSES[ch - 1] + ' verses.');
    return;
  }

  let pos = 0;
  for (let c = 0; c < ch - 1; c++) pos += PROVERBS_VERSES[c];
  pos += vs - 1;
  S.proverbsVerse = Math.max(0, pos);
  S.proverbsLastMarkedDate = null;

  document.getElementById('pvch').value = '';
  document.getElementById('pvvs').value = '';
  document.getElementById('pvsetbody').classList.remove('open');
  document.getElementById('pvsetbody').style.display = 'none';

  save();
  renderPV();
  showToast('Set! Next up: Proverbs ' + ch + ':' + vs);
}

function renderPV() {
  if (S.proverbsVerse == null) S.proverbsVerse = 0;
  const done = S.proverbsVerse >= PROVERBS_TOTAL;
  const markedToday = S.proverbsLastMarkedDate === today;
  const pct = Math.round((S.proverbsVerse / PROVERBS_TOTAL) * 100);
  document.getElementById('pvprog').textContent = S.proverbsVerse + '/' + PROVERBS_TOTAL + ' Verses';

  const wrap = document.getElementById('pvwrap');
  if (!wrap) return;

  const nowRef = done ? '31:31' : proverbsRef(S.proverbsVerse + 1);
  const btnLabel = done ? 'Proverbs Complete — All 915 Verses Read' : markedToday ? "Today's 3 Verses Logged ✓" : "Mark Today's 3 Verses Read";

  wrap.innerHTML = `
    <div class="card">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
        <div style="font-size:15px;font-weight:700;font-family:'Space Grotesk',sans-serif;">${done ? 'Proverbs Complete ✓' : 'Next Up: Proverbs ' + nowRef}</div>
        <div class="font-mono" style="font-size:11px;color:var(--green);">${pct}% Complete</div>
      </div>
      <div class="progress-track" style="margin-bottom:12px;">
        <div class="progress-fill" style="width:${pct}%;background:linear-gradient(90deg,var(--green),#06B6D4);"></div>
      </div>
      <div style="font-size:12px;color:var(--text-muted);line-height:1.5;margin-bottom:12px;font-style:italic;">
        Read slowly. Ask: What does this say about God? What does this say about me? Apply 1 sentence today.
      </div>
      <button class="btn-primary" style="width:100%;height:42px;" ${(done || markedToday) ? 'disabled' : ''} onclick="markProverbs()">${btnLabel}</button>
    </div>
  `;
}

function markProverbs() {
  if (S.proverbsVerse >= PROVERBS_TOTAL) return;
  if (S.proverbsLastMarkedDate === today) {
    showToast('Already logged today.');
    return;
  }
  S.proverbsVerse = Math.min(PROVERBS_TOTAL, (S.proverbsVerse || 0) + 3);
  S.proverbsLastMarkedDate = today;
  if (!S.proverbsDates) S.proverbsDates = [];
  if (!S.proverbsDates.includes(today)) S.proverbsDates.push(today);
  save();
  renderPV();
  showToast('3 verses logged ✓ Proverbs ' + proverbsRef(S.proverbsVerse));
}

// Custom Programs Tracker
function addProgram() {
  const nameEl = document.getElementById('pgname');
  const daysEl = document.getElementById('pgdays');
  const name = nameEl.value.trim();
  const days = parseInt(daysEl.value) || 0;
  if (!name || days <= 0) {
    showToast('Please enter a program name and day count.');
    return;
  }
  if (!S.programs) S.programs = [];
  S.programs.push({ id: 'pg' + Date.now(), name, totalDays: days, startDate: today, doneDates: [] });
  nameEl.value = '';
  daysEl.value = '';
  save();
  renderPrograms();
  showToast('Program started — Day 1 of ' + days);
}

function progDay(p) {
  const start = new Date(p.startDate + 'T12:00:00');
  const now = new Date(today + 'T12:00:00');
  const diff = Math.floor((now - start) / 864e5);
  return Math.min(p.totalDays, Math.max(1, diff + 1));
}

function toggleProgDay(id) {
  const p = S.programs.find(x => x.id === id);
  if (!p) return;
  if (!p.doneDates) p.doneDates = [];
  const idx = p.doneDates.indexOf(today);
  if (idx > -1) p.doneDates.splice(idx, 1);
  else p.doneDates.push(today);
  save();
  renderPrograms();
}

function deleteProgram(id) {
  if (!confirm('Remove this program?')) return;
  S.programs = (S.programs || []).filter(p => p.id !== id);
  save();
  renderPrograms();
}

function renderPrograms() {
  if (!S.programs) S.programs = [];
  document.getElementById('progcount').textContent = S.programs.length ? S.programs.length + ' Active' : '';
  const wrap = document.getElementById('progwrap');
  wrap.innerHTML = '';

  if (!S.programs.length) {
    wrap.innerHTML = '<div style="font-size:13px;font-style:italic;color:var(--text-muted);padding:4px 0 12px;">No active program. Launch one below.</div>';
    return;
  }

  S.programs.forEach(p => {
    const day = progDay(p);
    const pct = Math.round((day / p.totalDays) * 100);
    const done = day >= p.totalDays;
    const markedToday = (p.doneDates || []).includes(today);

    const card = document.createElement('div');
    card.className = 'card';
    card.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
        <div style="font-size:14px;font-weight:700;font-family:'Space Grotesk',sans-serif;">${p.name} ${done ? '✓ Completed' : ''}</div>
        <div class="font-mono" style="font-size:11px;color:var(--green);">Day ${day}/${p.totalDays}</div>
      </div>
      <div class="progress-track" style="margin-bottom:12px;">
        <div class="progress-fill" style="width:${pct}%;background:var(--green);"></div>
      </div>
      <div style="display:flex;gap:8px;">
        <button class="btn-primary" style="flex:1;height:40px;" ${done ? 'disabled' : ''} onclick="toggleProgDay('${p.id}')">
          ${markedToday ? 'Today Logged ✓' : 'Mark Today Done'}
        </button>
        <button class="btn-cancel" style="flex:0 0 70px;height:40px;" onclick="deleteProgram('${p.id}')">Remove</button>
      </div>
    `;
    wrap.appendChild(card);
  });
}

// Backup Export & Import
function exportD() {
  S.lastExport = new Date().toISOString();
  save();
  const blob = new Blob([JSON.stringify(S, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'arise_backup_' + today + '.json';
  a.click();
  URL.revokeObjectURL(url);
  showToast('Backup Exported ✓ Store it safely.');
}

function importD(e) {
  const file = e.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = ev => {
    try {
      const data = JSON.parse(ev.target.result);
      if (!data.wins && !data.streak) throw new Error();
      if (confirm('Restore backup? Existing data will be replaced.')) {
        S = migrateState(Object.assign(def(), data));
        save(true);
        render();
        showToast('Backup Restored Successfully ✓');
      }
    } catch {
      showToast('Could not parse that JSON backup file.');
    }
  };
  reader.readAsText(file);
  e.target.value = '';
}

// Daily Wisdom Fetcher (Offline Fallback + Claude API)
const JOURNAL_FACTS = [
  "raised his university CGPA from 2.90 to 3.70 (Second Class Lower to Second Class Upper) after a first year wrecked by playing PES instead of studying",
  "landed SwiftGlamour, his first real ongoing Shopify client, on a N100k/month contract tied to sales performance",
  "went from a barely-working pink laptop, borrowing friends' PCs, to owning an HP EliteBook — years of patience, not one lucky break",
  "wrote his own theological distinction between 'being afraid' (biology) and 'fear' (letting it run him) during a birthday fast",
  "is carrying about N64,000 in debt and described himself as feeling like 'a slave to the lender', while still choosing diligence over other people's promises",
  "root-caused his performance anxiety to fear of evaluation, not fear of performing — 'the audience in my head'",
  "watched a physically disabled man sing confidently at the Media Place in Akure and wrote that 'disability starts in the mind'",
  "coined his own line: 'it is me versus me' — external circumstances don't define him, what happens internally does",
  "his own framework: 'Knowledge + Action = Power' — knowledge that isn't acted on is wasted",
  "wants unity in his family, a wish he ties to his father, Cisero"
];

async function fetchQ(force) {
  if (!force && S.cachedQuoteDate === today && S.cachedQuoteText) {
    document.getElementById('qtxt').textContent = S.cachedQuoteText;
    document.getElementById('qmeta').textContent = "Today's Wisdom";
    return;
  }

  const el = document.getElementById('qtxt');
  el.innerHTML = '<span class="loading-dots"><span></span><span></span><span></span></span>';
  if (!S.recentQuotes) S.recentQuotes = [];

  const fact = JOURNAL_FACTS[Math.floor(Math.random() * JOURNAL_FACTS.length)];
  const prompt = `You are a wise mentor speaking to a young man, age ${PROFILE.age}, named Bayo. Use SIMPLE, PLAIN English — short sentences, everyday words.
This is a TRUE fact from his story — build today's wisdom quote around this one fact:
"${fact}"
Rules: Maximum 2 short sentences. Simple everyday English. Reply ONLY with the quote.`;

  try {
    const res = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        model: 'claude-sonnet-4-6',
        max_tokens: 1000,
        messages: [{ role: 'user', content: prompt }]
      })
    });
    const data = await res.json();
    const text = data.content?.find(b => b.type === 'text')?.text;
    if (text && text.length > 10) {
      el.textContent = text;
      document.getElementById('qmeta').textContent = "Today's Wisdom";
      S.recentQuotes.push(text.slice(0, 60));
      S.cachedQuoteText = text;
      S.cachedQuoteDate = today;
      save();
      return;
    }
  } catch (e) {
    // Fallback to local pool
  }

  let pool = FQ.filter(q => !S.recentQuotes.some(r => q.startsWith(r.slice(0, 20))));
  if (!pool.length) pool = FQ;
  const pick = pool[Math.floor(Math.random() * pool.length)];
  el.textContent = pick;
  document.getElementById('qmeta').textContent = "Today's Wisdom";
  S.recentQuotes.push(pick.slice(0, 60));
  S.cachedQuoteText = pick;
  S.cachedQuoteDate = today;
  save();
}

function showToast(msg) {
  const t = document.getElementById('toast');
  if (!t) return;
  t.textContent = msg;
  t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), 2400);
}

// App Initialization
async function init() {
  S = await load();
  autoClose();
  render();
  fetchQ();
}

window.addEventListener('DOMContentLoaded', () => {
  init();
  setInterval(() => {
    if (S && S.autoSave !== false) save();
  }, 60000);
});
