// Personality tests: psychopath test, ego test, manipulator test, four letters, bravery, honesty, jealousy,
// good-friend test, lawful/chaotic alignment, president for a day. Each ends in a playful score in the profile.
// For fun only: none of these is a clinical or validated test. Kept PG.

Object.assign(AX, {
  ps_feel:["Empathy","unbothered by other people's pain","feeling other people's pain","psycho"],
  ps_guilt:["Guilt","moving on without guilt","feeling guilty for days","psycho"],
  ps_thrill:["Impulses","acting on impulse for the thrill","thinking about consequences","psycho"],
  ps_charm:["Charm","using charm to get your way","being liked for who you are","psycho"],
  eg_first:["Me or us","yourself first","others first","ego"],
  eg_share:["Sharing","keeping the best for yourself","sharing the best","ego"],
  eg_spot:["Attention","being the centre of attention","being happy in the background","ego"],
  eg_fault:["Being wrong","defending yourself","admitting you messed up","ego"],
  mc_play:["Playing people","working people to your advantage","dealing with people straight","mach"],
  mc_ends:["Ends and means","the goal justifying the way","the way mattering as much as the goal","mach"],
  mc_trust:["Trust","assuming everyone's out for themselves","assuming people mean well","mach"],
  mc_cards:["Your cards","keeping your plans secret","saying what you're planning","mach"],
  t4_ei:["E or I","energy from people (E)","energy from alone time (I)","type4"],
  t4_sn:["S or N","facts and what's real (S)","patterns and possibilities (N)","type4"],
  t4_tf:["T or F","logic first (T)","feelings first (F)","type4"],
  t4_jp:["J or P","plans and decisions (J)","options and going with it (P)","type4"],
  br_body:["Physical courage","jumping in","staying safe","brave"],
  br_social:["Social courage","standing out","fitting in","brave"],
  br_speak:["Speaking up","saying it to their face","keeping quiet","brave"],
  br_fail:["Risking failure","trying and maybe failing","not trying at all","brave"],
  ho_white:["White lies","the truth even when it hurts","a small kind lie","honest"],
  ho_cheat:["Small cheats","playing fair","taking the easy shortcut","honest"],
  ho_own:["Owning up","confessing","staying quiet and hoping","honest"],
  ho_blunt:["Bluntness","saying exactly what you think","softening it","honest"],
  je_friend:["Friends","minding when friends hang out without you","being happy they had fun","jealous"],
  je_love:["In love","needing to be the only one they look at","trusting them completely","jealous"],
  je_win:["Other people's wins","feeling stung by them","feeling inspired by them","jealous"],
  je_have:["Having more","wanting what others have","being happy with what you have","jealous"],
  gf_loyal:["Loyalty","defending them when they're not there","staying out of it","friendtest"],
  gf_effort:["Effort","reaching out first","waiting for them to reach out","friendtest"],
  gf_there:["Being there","showing up when it's inconvenient","showing up when it suits you","friendtest"],
  gf_truth:["Honesty with friends","telling them what they need to hear","telling them what they want to hear","friendtest"],
  al_rules:["Rules","following the rules","breaking rules that seem dumb","align"],
  al_order:["Order","order and structure","freedom and chaos","align"],
  al_good:["Helping","helping strangers for nothing","looking after yourself first","align"],
  al_mercy:["Mercy","giving second chances","making people pay","align"],
  ld_decide:["Deciding","deciding fast on your own","asking the people first","leader"],
  ld_truth:["Bad news","telling the hard truth","keeping people calm","leader"],
  ld_tough:["Toughness","being tough","being merciful","leader"],
  ld_long:["Legacy","what's right in the long run","what makes people happy now","leader"]
});
Object.assign(SECTION, { psycho:"The psychopath test", ego:"How egoistic are you?", mach:"Are you a manipulator?", type4:"Your four letters",
  brave:"How brave are you?", honest:"How honest are you really?", jealous:"How jealous are you?", friendtest:"Are you a good friend?",
  align:"Lawful or chaotic?", leader:"President for a day" });
Object.assign(TEASER, { psycho:"Cold-blooded or soft-hearted?", ego:"Me, myself and I?", mach:"Chess player or open book?", type4:"E or I, S or N, T or F, J or P",
  brave:"Jump in or stay safe?", honest:"White lies, shortcuts, confessions", jealous:"Friends, love, other people's wins", friendtest:"Loyal, there, honest?",
  align:"Find your alignment", leader:"You run the country. Choose." });
Object.assign(PROMPT, { psycho:"Be honest, which is more you?", ego:"Be honest, would you rather…", mach:"Which is more you?", type4:"Which is more you?",
  brave:"Would you rather…", honest:"Honestly, would you rather…", jealous:"Which is more you?", friendtest:"As a friend, would you…",
  align:"Would you rather…", leader:"You lead the country. Would you rather…" });
DECK_GROUPS.splice(DECK_GROUPS.findIndex((g) => g[0] === "Personality") + 1, 0,
  ["Personality tests", ["psycho","ego","mach","type4","brave","honest","jealous","friendtest","align","leader"]]);

// ---------- The psychopath test ----------
addQ("ps_feel", [
 "Watch a sad film and feel nothing|Cry at every sad film",
 "Shrug when a stranger trips|Wince like it happened to you",
 "Hear bad news about a classmate and carry on|Think about it all day",
 "Stay calm when someone cries in front of you|Tear up too",
 "Find a horror film's victims boring|Root for every victim",
 "Not mind seeing a dog left out in the rain|Need to do something about it",
 "Stay chill when a friend is panicking|Feel their panic in your chest",
 "Read a sad news story and scroll on|Stop scrolling for a while"
]);
addQ("ps_guilt", [
 "Break something and forget about it by dinner|Feel bad about it for days",
 "Say something mean and move on|Replay it in bed that night",
 "Win unfairly and enjoy it|Win unfairly and feel it was ruined",
 "Forget a friend's birthday and not stress|Feel awful and overcompensate",
 "Get someone else in trouble and sleep fine|Lie awake about it",
 "Skip an apology if it's awkward|Apologise even if it's awkward",
 "Ghost someone without a second thought|Feel guilty about ghosting",
 "Take the last slice without asking and enjoy it|Feel like you should have asked"
]);
addQ("ps_thrill", [
 "Jump off the high diving board without thinking|Check how deep the water is first",
 "Buy something expensive on a whim|Sleep on it",
 "Say yes to a dare instantly|Ask what could go wrong",
 "Drive fast on an empty road|Stick to the limit",
 "Quit something the moment it bores you|Finish what you started",
 "Do something risky just to feel alive|Feel alive without the risk",
 "Get bored fast and need something new|Enjoy calm, slow days",
 "Act first and explain later|Think first and act later"
]);
addQ("ps_charm", [
 "Flatter a teacher to get a better grade|Just do the work",
 "Turn on the charm to get out of trouble|Take the trouble",
 "Know exactly what to say to get a yes|Ask honestly and accept a no",
 "Be whoever people want you to be|Be the same person everywhere",
 "Use someone's crush on you to get a favour|Never use it",
 "Win every argument with charm|Lose some arguments honestly",
 "Make people like you on purpose|Let them like you or not",
 "Fake interest to get what you need|Only show interest when it's real"
]);

// ---------- How egoistic are you? ----------
addQ("eg_first", [
 "Take the best seat on the bus|Leave it for someone else",
 "Pick the film you want|Let your friends pick",
 "Grab the biggest piece|Take the smallest piece",
 "Plan your birthday around yourself|Plan it around what friends like",
 "Win the group vote for your idea|Go with the group's idea",
 "Get yourself out of the rain first|Make sure everyone has cover first",
 "Choose the holiday you want|Choose what the whole family wants",
 "Put your own goals first|Put your friends' needs first"
]);
addQ("eg_share", [
 "Keep your best tips secret|Share them with everyone",
 "Keep the good snacks hidden|Put them out for everyone",
 "Keep your favourite spot to yourself|Show your friends",
 "Keep the extra ticket|Give it to a friend",
 "Keep your notes to yourself before the test|Share them with the class",
 "Keep the free stuff you found|Split it with friends",
 "Keep a great idea for yourself|Give it to a friend who needs it",
 "Keep the last fries|Offer them around"
]);
addQ("eg_spot", [
 "Tell the best story at the party|Listen to everyone else's",
 "Have everyone look at you when you walk in|Slip in unnoticed",
 "Be tagged in every photo|Be behind the camera",
 "Turn every conversation to you|Ask other people questions",
 "Be the lead in the school play|Run the lights",
 "Get a shout-out in front of everyone|Get a quiet thank-you",
 "Post about every win|Keep wins to yourself",
 "Be the one everyone talks about|Be the one who talks about others kindly"
]);
addQ("eg_fault", [
 "Explain why it wasn't your fault|Say sorry and fix it",
 "Never admit you were wrong in an argument|Admit it when you realise",
 "Blame the bad grade on the teacher|Blame it on not studying",
 "Defend your bad idea to the end|Drop it when a better one comes",
 "Get annoyed when someone corrects you|Thank them for the correction",
 "Insist you were right about the directions|Admit you got you both lost",
 "Make excuses when you're late|Just say sorry",
 "Never apologise first|Apologise first even if it's half their fault"
]);

// ---------- Are you a manipulator? ----------
addQ("mc_play", [
 "Get friends to do your chores by making it fun|Just ask them",
 "Know whose buttons to push|Treat everyone the same",
 "Let someone think the idea was theirs so they agree|Pitch it as yours",
 "Make two friends compete for your attention|Keep it fair",
 "Hint until people offer what you want|Ask for it plainly",
 "Use guilt to get your way|Accept the no",
 "Tell different people different versions|Tell everyone the same story",
 "Make allies before a group vote|Let the vote happen naturally"
]);
addQ("mc_ends", [
 "Bend the truth to get the job|Get the job honestly or not at all",
 "Win dirty|Lose clean",
 "Take a shortcut through the rules to save time|Do it properly",
 "Use any trick to get into your dream school|Only use fair ways",
 "Fake being sick to get out of a test|Take the test",
 "Win the debate with a made-up statistic|Lose it with real ones",
 "Do whatever it takes for your goal|Have lines you won't cross",
 "Copy a winning idea and polish it|Only use your own"
]);
addQ("mc_trust", [
 "Assume a compliment wants something|Take it as a compliment",
 "Think a nice stranger is up to something|Think they're just nice",
 "Believe most people would cheat if they could|Believe most people play fair",
 "Check someone's story before trusting it|Trust it until proven wrong",
 "Think friends only stay when it's useful|Think friends stay because they care",
 "Expect a favour to be paid back|Do favours for free",
 "Keep a backup plan for when people let you down|Count on people",
 "Assume the worst about a new classmate|Give them a fair start"
]);
addQ("mc_cards", [
 "Never let anyone know your real plan|Tell your friends your plan",
 "Hide how much you want something|Show how much you want it",
 "Keep a secret to use later|Never keep secrets as leverage",
 "Act less interested than you are|Be openly excited",
 "Keep your weaknesses hidden from everyone|Let close friends know them",
 "Know everyone's secrets but share none|Share as much as you know",
 "Smile when you're annoyed|Show it when you're annoyed",
 "Play dumb to learn more|Show what you know"
]);

// ---------- Your four letters ----------
addQ("t4_ei", [
 "Recharge at a party|Recharge alone in your room",
 "Think out loud with friends|Think quietly first",
 "Start conversations with strangers|Wait for them to talk to you",
 "Have a big birthday party|Have a small birthday dinner",
 "Call someone|Text someone",
 "Work in a group|Work alone",
 "Have lots of friends|Have a few close friends",
 "Spend Saturday out with people|Spend Saturday doing your own thing"
]);
addQ("t4_sn", [
 "Follow the recipe|Invent your own dish",
 "Learn how something works by doing it|Learn the theory first",
 "Talk about what happened today|Talk about what could happen one day",
 "Notice the details in a room|Notice the vibe of a room",
 "Read a true story|Read a story about other worlds",
 "Trust your experience|Trust your hunches",
 "Like practical presents|Like meaningful presents",
 "Live in the present|Daydream about the future"
]);
addQ("t4_tf", [
 "Decide with a pros and cons list|Decide with your heart",
 "Tell a friend their idea won't work|Encourage them anyway",
 "Be respected|Be liked",
 "Win the argument|Keep the peace",
 "Judge a film by its plot|Judge it by how it made you feel",
 "Give advice to fix the problem|Give a hug first",
 "Be fair|Be kind",
 "Pick the logical career|Pick the career that feels right"
]);
addQ("t4_jp", [
 "Plan the whole trip|Figure it out when you get there",
 "Finish homework early|Do it the night before",
 "Make a to-do list|Keep it all in your head",
 "Decide fast and stick with it|Keep options open",
 "Have a tidy room|Have an organised mess",
 "Know what you're doing this weekend|See what comes up",
 "Pack the day before|Pack an hour before",
 "Follow a routine|Change things up every day"
]);

// ---------- How brave are you? ----------
addQ("br_body", [
 "Ride the scariest rollercoaster|Wait at the exit",
 "Go bungee jumping|Watch someone else do it",
 "Swim in the deep sea|Stay in the shallow water",
 "Hold a big spider|Leave the room",
 "Walk through a dark forest at night|Take the long lit road",
 "Climb to the top of the tower|Wait at the bottom",
 "Skydive once|Never fly in a small plane",
 "Try the scariest haunted house|Skip it"
]);
addQ("br_social", [
 "Wear something nobody else would dare|Wear what everyone wears",
 "Sing alone on stage|Sing in a big choir",
 "Sit with people you don't know at lunch|Sit with your usual group",
 "Dance first at a party|Dance once everyone is dancing",
 "Post your real opinion|Keep it to yourself",
 "Be the new kid who talks to everyone|Be the new kid who waits",
 "Laugh at yourself in front of everyone|Hide that you messed up",
 "Show your art to the whole school|Show it to one friend"
]);
addQ("br_speak", [
 "Tell a teacher they made a mistake|Let it go",
 "Tell a friend they hurt you|Pretend you're fine",
 "Stand up for someone being picked on|Stay out of it",
 "Say no to your whole friend group|Go along with them",
 "Complain about cold food in a restaurant|Eat it",
 "Ask a question in front of the class|Ask the teacher after",
 "Tell your parents a hard truth|Keep it to yourself",
 "Call out a mean joke|Laugh awkwardly"
]);
addQ("br_fail", [
 "Audition and maybe get rejected|Never audition",
 "Apply to the hardest school|Apply where you'll surely get in",
 "Start a channel and maybe get no views|Never post",
 "Try out for the team|Watch from the stands",
 "Ask your crush out|Never find out",
 "Enter a competition you'll probably lose|Skip it",
 "Learn something new and look silly at first|Stick to what you're good at",
 "Start a project that might fail|Start nothing"
]);

// ---------- How honest are you really? ----------
addQ("ho_white", [
 "Tell a friend their haircut looks bad|Say it looks great",
 "Say you hated the present|Say you love it",
 "Admit you forgot their name|Fake it",
 "Tell the host the food was salty|Say it was delicious",
 "Say you just didn't feel like coming|Say you were ill",
 "Tell a friend their song isn't good yet|Say it's a hit",
 "Admit you didn't read the book|Pretend you did",
 "Tell your parents you were at a party|Say you were studying"
]);
addQ("ho_cheat", [
 "Do the whole test yourself|Peek at a neighbour's answer",
 "Pay for the bus|Ride without a ticket when nobody checks",
 "Play the board game by the rules|Bend the rules when nobody sees",
 "Return extra change|Keep it",
 "Write the essay yourself|Copy bits from the internet",
 "Wait in the queue|Sneak in with a friend at the front",
 "Lose a game fairly|Use a glitch to win",
 "Count your real score|Round it up a bit"
]);
addQ("ho_own", [
 "Admit you broke the vase|Let them think the cat did it",
 "Tell the teacher you copied|Hope it isn't noticed",
 "Confess you scratched the car|Say nothing",
 "Admit you started the rumour|Let it fade",
 "Own up to eating the last cake|Act surprised it's gone",
 "Tell a friend you read their message and ignored it|Say you never saw it",
 "Confess you lost the thing you borrowed|Hope they forget",
 "Admit you lied earlier|Keep the story going"
]);
addQ("ho_blunt", [
 "Say 'that's a bad idea'|Say 'hmm, maybe'",
 "Give a real review of a friend's film|Give a nice review",
 "Tell someone they have food in their teeth|Let it go",
 "Tell your friend their partner is bad for them|Keep quiet",
 "Say you're bored in the conversation|Pretend you're interested",
 "Tell a teammate they're the weak link|Encourage them",
 "Say exactly why you're upset|Say 'it's nothing'",
 "Tell someone their joke isn't funny|Laugh anyway"
]);

// ---------- How jealous are you? ----------
addQ("je_friend", [
 "Feel left out when you see their photos without you|Be glad they had fun",
 "Mind your best friend having a new best friend|Be happy they found someone",
 "Need to be invited to everything|Not care about every invite",
 "Want to be someone's number one friend|Be fine being one of many",
 "Feel weird when friends have an inside joke you don't get|Ask them to explain it",
 "Count who texts who first|Never keep score",
 "Get quiet when your friend gets close to someone else|Get to know that person",
 "Mind when your friend praises someone else|Agree with them"
]);
addQ("je_love", [
 "Want to know who they're texting|Not need to know",
 "Mind them having a celebrity crush|Laugh about it",
 "Feel uneasy when they talk about their ex|Not mind at all",
 "Want them to only dance with you|Let them dance with everyone",
 "Check who liked their photos|Never check",
 "Get bothered by a friendly hug with someone else|Not think twice",
 "Need to be their favourite person|Trust you're special to them",
 "Want them to post about you|Not need it"
]);
addQ("je_win", [
 "Feel a sting when a friend gets a better grade|Cheer for them",
 "Get annoyed when someone younger is better at your hobby|Learn from them",
 "Feel bad when someone else's video goes viral|Feel motivated",
 "Feel bitter when a friend gets picked over you|Be proud of them",
 "Secretly hope a rival fails|Hope you both do well",
 "Compare your progress to everyone's|Only compare to your past self",
 "Feel weird congratulating someone|Congratulate them easily",
 "Wish their luck was yours|Be happy it happened to someone"
]);
addQ("je_have", [
 "Want the phone your friend just got|Be happy with yours",
 "Envy friends who travel a lot|Enjoy your own holidays",
 "Wish you had someone else's room|Love your own room",
 "Want the clothes your friend wears|Like your own style",
 "Feel bad seeing other people's perfect lives online|Know it's just highlights",
 "Want the talent someone else has|Grow your own talent",
 "Envy friends with more freedom at home|Appreciate your own rules",
 "Want what everyone else seems to have|Want what's right for you"
]);

// ---------- Are you a good friend? ----------
addQ("gf_loyal", [
 "Defend a friend when people gossip about them|Stay quiet",
 "Keep a friend's secret forever|Tell someone if it's juicy",
 "Take your friend's side in public|Stay neutral",
 "Stick with a friend who becomes unpopular|Drift to the popular group",
 "Correct a rumour about your friend|Let people believe it",
 "Never talk badly about friends behind their back|Vent about them sometimes",
 "Turn down a party your friend wasn't invited to|Go anyway",
 "Back up your friend's story|Stay out of it"
]);
addQ("gf_effort", [
 "Text first after a long time|Wait for them to text",
 "Plan the hangout|Wait to be invited",
 "Remember their big day and message them|Only reply if they mention it",
 "Visit a friend who moved away|Wait for them to visit",
 "Make them a playlist|Just send a meme",
 "Check in after their bad week|Wait for them to bring it up",
 "Write a real birthday message|Write 'hbd'",
 "Keep in touch over the summer|Pick up again in September"
]);
addQ("gf_there", [
 "Answer a 2am call|Answer in the morning",
 "Help them move house|Send good luck",
 "Leave a party to help a friend|Stay and check later",
 "Go to their boring recital|Skip it",
 "Pick them up when they're stuck|Send them a taxi number",
 "Give up your free day to help|Help when you're free",
 "Sit with them at the hospital|Text them get well",
 "Stay on the phone while they cry|Say call me tomorrow"
]);
addQ("gf_truth", [
 "Tell them their crush is using them|Let them find out",
 "Tell them they're being unfair|Agree with them",
 "Tell them their outfit doesn't work|Say it's fine",
 "Tell them to apologise|Say they did nothing wrong",
 "Tell them they're drifting from everyone|Say nothing",
 "Tell them their plan is risky|Cheer them on",
 "Tell them they hurt you|Let it slide",
 "Tell them the truth about their ex|Keep the peace"
]);

// ---------- Lawful or chaotic? ----------
addQ("al_rules", [
 "Wait for the green light at an empty crossing|Cross anyway",
 "Return library books on time|Keep them until you're done",
 "Follow the school dress code|Bend it a little",
 "Stay off the grass when the sign says so|Walk across it",
 "Only park where it's allowed|Park anywhere for two minutes",
 "Follow the game's official rules|Make up house rules",
 "Hand in work in the right format|Do it your own way",
 "Keep quiet in the quiet zone|Take the call"
]);
addQ("al_order", [
 "Have a schedule for the week|Live day by day",
 "Keep a neat desk|Keep a chaotic desk",
 "Sort your files into folders|Keep everything on the desktop",
 "Stand in an orderly queue|Crowd around the counter",
 "Have a fixed bedtime|Sleep whenever",
 "A world with strict laws and no crime|A world with total freedom and some chaos",
 "Plan a heist down to the second|Improvise the heist",
 "Have one clear leader|Have no leader at all"
]);
addQ("al_good", [
 "Help a stranger carry their bags|Keep walking",
 "Give your lunch to someone hungry|Eat it yourself",
 "Volunteer on a Saturday|Sleep in",
 "Return a lost wallet untouched|Keep the cash",
 "Help a rival who's struggling|Let them struggle",
 "Donate your birthday money|Spend it",
 "Stop to help at a car breakdown|Drive past",
 "Do a good deed nobody will know about|Only help if you get credit"
]);
addQ("al_mercy", [
 "Forgive a friend who lied once|Cut them off",
 "Let a thief explain themselves|Call the police straight away",
 "Give a cheater a second chance|Make sure they're punished",
 "Let a bully apologise|Make them pay",
 "Let the other team's star off with a warning|Want them sent off",
 "Help an enemy who's in trouble|Watch them deal with it",
 "Forgive and move on|Get even first",
 "Believe people can change|Believe people stay the same"
]);

// ---------- President for a day ----------
addQ("ld_decide", [
 "Make the big decision tonight|Hold a public vote first",
 "Pick your own team of advisers|Let the parliament choose them",
 "Act fast in a crisis|Consult experts for a week",
 "Sign a new law alone|Let the people vote on it",
 "Choose the new national holiday yourself|Run a poll",
 "Decide the budget in one meeting|Debate it for months",
 "Trust your gut on a deal with another country|Wait for every report",
 "Overrule your advisers when you're sure|Always follow the majority"
]);
addQ("ld_truth", [
 "Tell the country the economy is in trouble|Fix it quietly first",
 "Admit your plan failed on live TV|Call it a partial success",
 "Warn everyone about a coming storm early|Wait until you're certain",
 "Say prices will rise|Hope people won't notice",
 "Publish every mistake your government made|Keep some private",
 "Give a speech with bad news|Send a spokesperson",
 "Answer every hard question|Stick to your talking points",
 "Tell people a project will take ten years|Promise five"
]);
addQ("ld_tough", [
 "Fire a minister for one mistake|Give them another chance",
 "Punish corruption with the maximum sentence|Offer a deal if they cooperate",
 "Close the borders in a pandemic right away|Keep travel open",
 "Ban phones in all schools|Let each school decide",
 "Raise fines for littering a lot|Run a friendly campaign",
 "Refuse to negotiate with protesters who block roads|Meet them",
 "Cut your own team's budget first|Protect your team",
 "Make a hard rule and enforce it|Make a soft rule and trust people"
]);
addQ("ld_long", [
 "Build a train line that takes 15 years|Fix potholes this year",
 "Raise taxes to pay off debt|Lower taxes and be popular",
 "Plant forests for your grandkids|Build a stadium for today",
 "Make an unpopular rule that saves money later|Keep everyone happy now",
 "Invest in schools that pay off in 20 years|Give everyone a bonus now",
 "Lose the next election for doing the right thing|Win it by playing it safe",
 "Fix the pension system|Throw a national festival",
 "Plan for the next 50 years|Plan for the next 4 years"
]);

// ---------- Scores in the profile ----------
const TEST_SCORES = [
 ["psycho", "Psychopath test", [["ps_feel",1],["ps_guilt",1],["ps_thrill",1],["ps_charm",1]],
  ["soft-hearted: you feel other people's pain and you'd carry the guilt", "balanced: warm with the people you care about, cool when you need to be", "cool-headed: you stay calm where others feel everything, so watch that people don't read it as cold"]],
 ["ego", "Ego test", [["eg_first",1],["eg_share",1],["eg_spot",1],["eg_fault",1]],
  ["selfless: you put others first, sometimes too much", "healthy: you look after yourself without walking over others", "self-first: you know what you want, but others may feel left out"]],
 ["mach", "Manipulator test", [["mc_play",1],["mc_ends",1],["mc_trust",1],["mc_cards",1]],
  ["open book: you play straight and trust people", "strategic: you play straight but keep a few cards close", "chess player: you think a few moves ahead about people, so make sure they still feel they can trust you"]],
 ["brave", "Bravery", [["br_body",1],["br_social",1],["br_speak",1],["br_fail",1]],
  ["careful: you protect yourself first", "selectively brave: you pick your battles", "fearless: you jump in where most people hold back"]],
 ["honest", "Honesty", [["ho_white",1],["ho_cheat",1],["ho_own",1],["ho_blunt",1]],
  ["flexible with the truth: you smooth things over", "mostly honest: you're truthful but tactful", "brutally honest: people always know where they stand with you"]],
 ["jealous", "Jealousy", [["je_friend",1],["je_love",1],["je_win",1],["je_have",1]],
  ["relaxed: other people's lives rarely bother you", "normal: it stings sometimes, then passes", "jealous: other people's wins and closeness get under your skin"]],
 ["friendtest", "Friend test", [["gf_loyal",1],["gf_effort",1],["gf_there",1],["gf_truth",1]],
  ["easy-going friend: fun to be around, but you let others do the work", "solid friend: there when it counts", "ride-or-die friend: loyal, present and honest"]]
];
const tier = (p, t) => (p < 38 ? t[0] : p > 62 ? t[2] : t[1]);
INSIGHTS.push(
 ...TEST_SCORES.map(([, name, axes, tiers]) => (h) => {
   const ds = axes.map(([k, sg]) => { const d = h.dir(k); return d && sg * d.s; });
   if (ds.some((d) => d == null)) return null;
   const p = Math.round((ds.reduce((x, y) => x + y, 0) / ds.length + 1) * 50);
   return `${name}: **${p}/100**, ${tier(p, tiers)}. (Just for fun, not a real test.)`;
 }),
 (h) => { const L = [["t4_ei","E","I"],["t4_sn","S","N"],["t4_tf","T","F"],["t4_jp","J","P"]].map(([k, a, b]) => { const d = h.dir(k); return d && (d.s >= 0 ? a : b); });
   return L.every(Boolean) && `Your four letters come out as **${L.join("")}**. Letters near 50/50 could flip on another day.`; },
 (h) => { const r = h.dir("al_rules"), o = h.dir("al_order"), g = h.dir("al_good"), m = h.dir("al_mercy"); if (!r || !o || !g || !m) return null;
   const law = (r.s + o.s) / 2, good = (g.s + m.s) / 2;
   const a = law > 0.25 ? "Lawful" : law < -0.25 ? "Chaotic" : "Neutral", b = good > 0.25 ? "good" : good < -0.25 ? "evil" : "neutral";
   return `Your alignment: **${a === "Neutral" && b === "neutral" ? "True neutral" : a + " " + b}**.`; },
 (h) => { const d = h.dir("ld_decide"), t = h.dir("ld_truth"), k = h.dir("ld_tough"), l = h.dir("ld_long"); if (!d || !t || !k || !l) return null;
   const s = [d.s > 0 ? "decisive" : "consulting", t.s > 0 ? "straight-talking" : "calming", k.s > 0 ? "tough" : "merciful", l.s > 0 ? "long-term" : "crowd-pleasing"];
   return `As president you'd be **${s.join(", ")}**.`; }
);
