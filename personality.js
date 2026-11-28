// Personality: self-image vs real choices, social energy, stress, inner voice, drive, thinking style, petty side,
// everyday scenarios, friend-group role, compliments and stings. MIRRORS + INSIGHTS turn answers into feedback.

Object.assign(AX, {
  pe_charge:["Recharging","alone time","time with people","energy"],
  pe_spot:["Spotlight","being in the spotlight","staying in the background","energy"],
  pe_think:["Thinking","thinking out loud","thinking it through first","energy"],
  pe_strangers:["New people","meeting new people","sticking with people you know","energy"],
  st_move:["First reaction","acting immediately","stepping back to think","pressure"],
  st_share:["Carrying stress","talking it out","handling it alone","pressure"],
  st_control:["Control","taking control","going with the flow","pressure"],
  st_show:["Showing it","letting it show","keeping a straight face","pressure"],
  iv_critic:["Inner critic","being hard on yourself","going easy on yourself","innervoice"],
  iv_compare:["Comparison","measuring yourself against others","staying in your own lane","innervoice"],
  iv_worry:["Expectations","expecting the worst","expecting the best","innervoice"],
  iv_replay:["The past","replaying what went wrong","moving on quickly","innervoice"],
  mo_proof:["Fuel","proving people wrong","your own curiosity","drive"],
  mo_win:["Winning","beating others","beating your old self","drive"],
  mo_fear:["Motivation","fear of failing","excitement about succeeding","drive"],
  mo_approval:["Standards","other people's approval","your own standards","drive"],
  th_big:["Focus","the big picture","the details","mind"],
  th_idea:["Strength","coming up with ideas","finishing them","mind"],
  th_abstract:["Thinking style","ideas and theories","hands-on and concrete","mind"],
  th_close:["Decisions","deciding fast","keeping options open","mind"],
  sh_grudge:["Grudges","holding a grudge","letting it go","petty"],
  sh_credit:["Credit","needing the credit","fine with going unseen","petty"],
  sh_jeal:["Envy","getting envious","being happy for others","petty"],
  sh_last:["Arguments","needing the last word","letting them have it","petty"],
  bh_speak:["Speaking up","speaking up","letting it slide","everyday"],
  bh_help:["Helping","stepping in","staying out of it","everyday"],
  bh_lead:["In a group","taking charge","going along","everyday"],
  bh_new:["Trying things","trying the new thing","sticking with the known","everyday"],
  sv_direct:["You see yourself: speaking your mind","someone who says what they think","someone who keeps the peace","selfview"],
  sv_new:["You see yourself: new things","someone who loves new things","someone who likes what they know","selfview"],
  sv_plan:["You see yourself: planning","a planner","someone who wings it","selfview"],
  sv_logic:["You see yourself: head or heart","led by logic","led by feelings","selfview"],
  sv_people:["You see yourself: social energy","a people person","a loner at heart","selfview"],
  sv_honest:["You see yourself: honesty","honest no matter what","willing to bend the truth","selfview"],
  sv_risk:["You see yourself: risk","a risk-taker","careful","selfview"],
  sv_lead:["You see yourself: in a group","a leader","a supporter","selfview"],
  sv_open:["You see yourself: openness","an open book","hard to read","selfview"],
  sv_cool:["You see yourself: under pressure","cool under pressure","someone who feels everything","selfview"],
  sv_indep:["You see yourself: independence","independent","someone who leans on people","selfview"],
  sv_forgive:["You see yourself: forgiveness","someone who forgives easily","someone who remembers","selfview"]
});

Object.assign(SECTION, { selfview:"How you see yourself", everyday:"Everyday situations", energy:"Social battery", pressure:"Under pressure",
  innervoice:"Your inner voice", drive:"What drives you", mind:"How your mind works", petty:"Your petty side" });
Object.assign(TEASER, { selfview:"Then we check it against your choices", everyday:"Queues, group chats, lost tourists", energy:"Recharge alone or with people?",
  pressure:"Stress, control, poker face", innervoice:"Critic, worrier, overthinker?", drive:"Doubters, trophies, curiosity",
  mind:"Big picture or details?", petty:"Grudges, credit, the last word" });
Object.assign(PROMPT, { selfview:"Which sounds more like you?", everyday:"What would you actually do?", energy:"Which is more you?",
  pressure:"When it gets hard, which is more you?", innervoice:"Which sounds more like the voice in your head?", drive:"What pushes you more?",
  mind:"Which is more how your brain works?", petty:"Be honest, which is more you?" });

// ---------- How you see yourself (compared with your real choices in MIRRORS) ----------
addQ("sv_direct", ["I say what I think, even when it's awkward|I keep things smooth, even if I bite my tongue", "I'm the friend who tells you the truth|I'm the friend who makes you feel better",
 "If something bugs me, people know|If something bugs me, I usually let it go", "I'd rather be honest than liked|I'd rather be liked than start drama"]);
addQ("sv_new", ["I always want to try the new place|I go back to the place I know is good", "I get bored of routines fast|Routines make me feel good",
 "I love change|I like things the way they are", "I'd try any food once|I know what I like and stick to it"]);
addQ("sv_plan", ["I plan things out|I figure it out as I go", "I like knowing what's next|I like surprises",
 "I start things early|I work best at the last minute", "My stuff is organised|My stuff is organised chaos"]);
addQ("sv_logic", ["I decide with my head|I decide with my gut", "I need reasons|I need a good feeling",
 "Facts change my mind|Feelings change my mind", "I think things through|I go with what feels right"]);
addQ("sv_people", ["People give me energy|People drain me, even ones I like", "I'm happiest in a group|I'm happiest on my own",
 "I'd hate a weekend alone|I'd love a weekend alone", "I'm outgoing|I'm quiet until I know you"]);
addQ("sv_honest", ["I tell the truth even when it hurts|I soften the truth when it helps", "I'm a terrible liar|I can lie when I need to",
 "Honesty is my top value|Kindness beats honesty sometimes", "I'd tell a friend their idea is bad|I'd find something nice to say"]);
addQ("sv_risk", ["I take chances|I play it safe", "I'd bet on myself|I'd want a backup plan",
 "I like a little danger|I like feeling secure", "I jump in|I test the water first"]);
addQ("sv_lead", ["I take charge|I back up whoever leads", "People look to me to decide|I help make the decision work",
 "I like being in charge|I like being the right-hand person", "I'm the captain|I'm the teammate everyone needs"]);
addQ("sv_open", ["People always know how I feel|People rarely know what I'm thinking", "I share a lot about my life|I keep most things private",
 "I open up quickly|It takes a long time to really know me", "I wear my heart on my sleeve|I keep my cards close"]);
addQ("sv_cool", ["I stay calm when things go wrong|I feel it all when things go wrong", "Stress rolls off me|Stress hits me hard",
 "I'm the calm one in a crisis|I'm the one who feels it most", "I keep my emotions in check|My emotions run the show sometimes"]);
addQ("sv_indep", ["I handle things myself|I lean on the people close to me", "I don't need much reassurance|I like hearing that people care",
 "I like a lot of space|I like a lot of closeness", "I'd rather figure it out alone|I'd rather figure it out together"]);
addQ("sv_forgive", ["I forgive quickly|I forgive slowly, if at all", "I give second chances|Once trust is gone, it's gone",
 "I can't stay mad for long|I can stay mad for a long time", "I let things go|I don't forget"]);

// ---------- Everyday situations ("Situation: choice A|choice B", the situation becomes the prompt) ----------
addQ("bh_speak", [
 "Someone cuts in front of you in a queue: say something|Let it go",
 "A friend keeps making jokes about you: tell them to stop|Laugh it off",
 "Your food arrives wrong: send it back|Eat it anyway",
 "A teacher marks a right answer wrong: point it out|Let it go",
 "Your friend is always late: bring it up|Get used to it",
 "Someone talks loudly in the cinema: shush them|Put up with it",
 "Your group picks a place you hate: say so|Go along with it",
 "A friend borrowed money and forgot: remind them|Never mention it"
]);
addQ("bh_help", [
 "Two friends are fighting: step in|Stay out of it",
 "Someone drops their stuff in the hallway: help pick it up|Keep walking",
 "A classmate is being picked on: say something|Keep your head down",
 "A tourist looks lost: offer help|Wait for them to ask",
 "A friend is about to post something embarrassing: warn them|Let them learn",
 "Someone is crying on the bus: ask if they're okay|Give them privacy",
 "Your friend's partner treats them badly: say something|Mind your own business",
 "A group chat is ganging up on someone: defend them|Stay silent"
]);
addQ("bh_lead", [
 "Nobody can decide where to eat: pick for everyone|Wait for someone else to pick",
 "A group project has no plan: make the plan|Wait for instructions",
 "Your friends are lost on a trip: take over the map|Follow whoever has it",
 "A game night needs the rules explained: explain them|Let someone else",
 "The group chat plan is going nowhere: set a date|Wait and see",
 "Your team is losing: give a pep talk|Just play your best",
 "A teacher asks for someone to lead the group: volunteer|Hope someone else does",
 "A party is getting boring: start a game|Go with the vibe"
]);
addQ("bh_new", [
 "Your favourite place has a new menu item: try it|Order your usual",
 "A friend invites you to a sport you've never played: go|Pass",
 "You can pick a new seat in class: sit somewhere new|Keep your seat",
 "Everyone's moving to a new app: try it|Stay where you are",
 "There's a different way home: take it|Take the usual way",
 "A school trip to a place you've never heard of: sign up|Skip it",
 "Someone recommends a weird music genre: listen to it|Stick to your playlist",
 "Your hairdresser suggests something new: go for it|Keep your usual cut"
]);

// ---------- Social battery ----------
addQ("pe_charge", ["A quiet night in after a long week|A night out after a long week", "A solo walk with headphones|A walk and talk with a friend",
 "An empty house for the weekend|A full house for the weekend", "Recharge by gaming alone|Recharge by calling a friend",
 "A day with no plans and nobody around|A day packed with people you like", "Leave a party early to get home|Stay until the very end",
 "Eat lunch alone with a video|Eat lunch with a group", "Travel solo|Travel with a crew"]);
addQ("pe_spot", ["Give the toast at a wedding|Clap from the back", "Be the main character of the group|Be the one who notices everything",
 "Present the project|Make the slides", "Have everyone sing you happy birthday|Celebrate quietly with two friends",
 "Post your face|Post your work without your face", "Tell the story to the whole table|Tell it to the person next to you",
 "Get called on stage at a concert|Watch someone else get called up", "Be known by everyone at school|Be known well by a few"]);
addQ("pe_think", ["Talk through a problem out loud|Figure it out in your head first", "Voice-note your ideas as they come|Write them down when they're finished",
 "Speak first in a discussion|Speak after you've listened", "Brainstorm in a group|Brainstorm alone, then share",
 "Say what you feel in the moment|Say it once you've processed it", "Call someone to help you decide|Decide, then tell people",
 "Figure out what you think while talking|Talk once you know what you think", "Reply instantly in a debate|Come up with the perfect point an hour later"]);
addQ("pe_strangers", ["A party full of strangers|A small hangout with old friends", "Chat with the person next to you on a train|Keep your headphones in",
 "Join a club where you know nobody|Stick with your current crew", "Go to an event alone and make friends|Skip it if nobody you know is going",
 "Sit with a new group at lunch|Sit with your usual people", "Make a new friend every month|Keep the same friends for ten years",
 "Talk to the new kid first|Wait until they find their people", "A summer camp abroad with strangers|A summer at home with your friends"]);

// ---------- Under pressure ----------
addQ("st_move", ["Fix the problem the second it shows up|Sleep on it before doing anything", "Answer an angry message right away|Wait an hour before replying",
 "Start the exam with the first question|Read every question first", "Jump in when something goes wrong|Watch for a moment, then act",
 "Make a quick call and adjust later|Make the right call even if it's slow", "Start working the minute you get a deadline|Make a plan when you get a deadline",
 "Grab the wheel in a crisis|Stay back and think clearly", "Say yes and figure it out|Say let me think about it"]);
addQ("st_share", ["Vent to a friend after a bad day|Deal with it alone in your room", "Tell your parents when school stresses you|Keep it to yourself until it's fixed",
 "Cry in front of someone you trust|Cry only when you're alone", "Ask for help early|Ask only when you really can't go on",
 "Tell a friend you're not okay|Tell nobody anything", "Have a friend come over when you're down|Have space until you're okay",
 "Talk about a problem while it's happening|Talk about it once it's over", "A long call when you're stressed|A long shower when you're stressed"]);
addQ("st_control", ["Plan the group trip yourself|Let someone else plan and just show up", "Take over a group project that's failing|Do your part and trust the others",
 "Know the plan for the whole day|See where the day takes you", "Drive|Be the passenger",
 "Hold the aux cable|Let anyone play music", "Redo someone's work so it's right|Let it be good enough",
 "Have a backup for the backup|Deal with it if it happens", "Pick the restaurant|Be happy anywhere"]);
addQ("st_show", ["Everyone can tell when you're upset|Nobody can tell when you're upset", "Show your nerves before a test|Look calm even when you're panicking",
 "Laugh out loud in a quiet room|Hold it in", "Your face gives everything away|You have a perfect poker face",
 "Admit you're scared|Act like it doesn't bother you", "Show you're hurt when someone jokes about you|Laugh along and deal with it later",
 "React big to good news|Smile and say nice", "Get visibly angry|Go quiet when angry"]);

// ---------- Your inner voice ----------
addQ("iv_critic", ["Rewatch your work and see every flaw|Rewatch it and feel proud", "Hold yourself to a higher standard than others|Give yourself the slack you give others",
 "Get a B and think about what went wrong|Get a B and celebrate", "Delete a post that didn't do well|Leave it up",
 "Call yourself out|Cut yourself some slack", "Feel bad for days about a small mistake|Forget it by dinner",
 "Hear one criticism louder than ten compliments|Let the compliments win", "Push through when you're tired|Rest without guilt"]);
addQ("iv_compare", ["Check how others did on the test|Only care about your own grade", "Feel behind when friends succeed|Feel happy and unbothered",
 "Track someone else's follower count|Never look at anyone else's numbers", "Know where you rank in class|Not care where you rank",
 "Get motivated by someone better than you|Get motivated by your own progress", "Compare your life to someone's posts|Scroll without comparing",
 "Want to be the best in the room|Want to be better than last year", "Wonder what others think of your work|Only care what you think of it"]);
addQ("iv_worry", ["Assume a 'we need to talk' text is bad news|Assume it's nothing", "Plan for everything going wrong|Expect it to work out",
 "Think you're in trouble when a teacher says 'see me after class'|Think it's no big deal", "Prepare for a no|Prepare for a yes",
 "Think a late reply means they're annoyed|Think they're just busy", "Picture the worst case on a plane|Picture the destination",
 "Expect the sequel to disappoint|Expect it to be great", "Read silence as a bad sign|Read silence as nothing"]);
addQ("iv_replay", ["Replay an awkward moment at 2am|Forget it the next day", "Rewrite old arguments in your head|Let old arguments go",
 "Reread old messages|Never scroll back", "Think about what you should have said|Move on to the next thing",
 "Remember every embarrassing moment|Remember mostly the good times", "Overthink a text before sending|Send it and forget it",
 "Analyse why a friendship ended|Accept it and move on", "Keep thinking about a bad grade|Focus on the next test"]);

// ---------- What drives you ----------
addQ("mo_proof", ["Succeed to show the doubters|Succeed because you were curious", "Remember everyone who said you couldn't|Never think about them",
 "Learn something because it helps you win|Learn it because it's interesting", "Train harder after someone laughs at you|Train because you enjoy it",
 "Make a video to prove a point|Make a video to try something new", "Get top marks to earn respect|Dig into a subject because you love it",
 "Be underestimated|Be left alone to do your thing", "A rival who pushes you|A puzzle that pulls you in"]);
addQ("mo_win", ["Win a game you played badly|Lose a game you played perfectly", "First place against weak players|Fifth place against the best",
 "Beat your friend at a game|Beat your own high score", "A trophy|A personal record",
 "Be the best in your class|Be twice as good as last year", "Win the argument|Learn something from it",
 "Be ranked number one|Be quietly excellent", "Win by luck|Lose by a hair after trying your best"]);
addQ("mo_fear", ["Study to avoid a bad grade|Study to get a great grade", "Practise so you don't embarrass yourself|Practise because you can't wait to show it",
 "Stay up late because you're worried|Stay up late because you're excited", "Avoid mistakes|Chase big wins",
 "Do it so you won't regret skipping it|Do it because it sounds amazing", "Prepare for what could go wrong|Daydream about what could go right",
 "Push yourself so you don't fall behind|Push yourself to get ahead", "Play not to lose|Play to win"]);
addQ("mo_approval", ["A project everyone loves that you think is okay|A project you love that nobody gets", "Your parents are proud|You're proud of yourself",
 "Lots of likes|Your own satisfaction", "Your teacher praises you|You know you did it right",
 "Fit in|Stand out on your own terms", "A compliment from someone you admire|Finishing something you've worked on for ages",
 "Change your edit after feedback|Keep it how you wanted it", "Be popular|Respect yourself"]);

// ---------- How your mind works ----------
addQ("th_big", ["Plan the story|Perfect each frame", "Know why|Know how",
 "See where it's going|See what's wrong right now", "Read the summary|Read the fine print",
 "Write the vision|Fix the typos", "Remember how a film felt|Remember every line",
 "Think about the next five years|Think about the next five steps", "Spot the pattern|Spot the mistake"]);
addQ("th_idea", ["Start ten projects|Finish two", "A notebook full of ideas|One finished thing",
 "Pitch the concept|Do the hard last 10%", "Brainstorm|Execute",
 "Love the start of a project|Love the end of a project", "Have a new idea every day|Make one idea great",
 "Be the dreamer of the group|Be the one who gets it done", "A wild first draft|A polished final version"]);
addQ("th_abstract", ["Talk about what time really is|Build a clock", "Learn the theory first|Learn by doing",
 "Philosophy class|Workshop class", "Imagine how the world could be|Fix something that's broken now",
 "Understand how it works before using it|Press buttons until it works", "Daydream|Tinker",
 "Discuss what a movie means|Discuss how it was shot", "Maths proofs|Science experiments"]);
addQ("th_close", ["Order the first thing that looks good|Read the whole menu twice", "Pick a career early|Keep your options open for years",
 "Buy it now|Compare ten versions first", "Commit to a plan|Wait and see",
 "Choose a film in two minutes|Scroll for half an hour", "Decide and never look back|Keep wondering about the other option",
 "Say yes or no straight away|Say maybe", "Book your holiday early|Book last minute"]);

// ---------- Your petty side ----------
addQ("sh_grudge", ["Remember who didn't invite you|Forget about it by next week", "Stay a little cold with someone who wronged you|Treat them normally",
 "Bring up an old mistake in an argument|Keep the past out of it", "Notice every friend who leaves you on read|Not keep score",
 "Forgive but never forget|Forgive and forget", "Unfollow someone who annoyed you|Keep following and move on",
 "Never lend to someone who broke your stuff|Give them another chance", "Keep a mental list|Have no list at all"]);
addQ("sh_credit", ["Make sure people know it was your idea|Let the idea win, whoever gets credit", "Your name in the credits|A great project nobody knows you worked on",
 "Call out someone who stole your joke|Let them have it", "Get thanked publicly|Know privately that you helped",
 "Get tagged in the edit|Stay anonymous", "Tell people you helped|Wait for them to notice",
 "Be the face of the group project|Be the reason it worked", "A shout-out|No shout-out needed"]);
addQ("sh_jeal", ["Feel a sting when a friend gets what you wanted|Feel only happy for them", "Secretly hope their video does a bit worse than yours|Hope it blows up",
 "Mute someone who's doing too well|Cheer them on", "Feel weird when your best friend gets a new best friend|Feel glad they have more people",
 "Get annoyed when someone copies your style|Feel flattered", "Feel jealous of the attention a sibling gets|Not mind at all",
 "Want to be the first in your group to do something|Not care who's first", "Feel competitive with a friend|Feel like a team"]);
addQ("sh_last", ["Send one more message to end the argument|Leave it", "Prove you were right later|Let it go once it's over",
 "Correct someone's wrong fact|Let it slide", "Win the comment war|Close the app",
 "Say 'told you so'|Just think it", "Argue until they admit it|Agree to disagree",
 "Fact-check your friend mid-story|Let them tell it their way", "Reply to a hate comment|Ignore it"]);

// ---------- Option decks: friend-group role, compliments, stings ----------
newPool("friendrole", "Your role in the group", "Which is more you in your friend group?", [
 ...rows("planner", ["The one who makes the plan in the group chat","The one who books everything","The one with the shared calendar","The one who knows when the last train leaves","The one who remembers everyone's birthday"]),
 ...rows("therapist", ["The one people call at 2am","The one who gives the advice","The one everyone vents to","The one who notices when someone's off","The one who keeps secrets safe"]),
 ...rows("comedian", ["The one who makes everyone laugh","The one with the best memes","The one who does impressions","The one who roasts everyone","The one who makes awkward moments funny"]),
 ...rows("chaos starter", ["The one with the wildest ideas","The one who says yes to anything","The one with the craziest stories","The one who's always late but worth it","The one who starts the adventure"]),
 ...rows("carer", ["The one with snacks in their bag","The one who makes sure everyone gets home","The one who brings plasters","The one who checks everyone ate","The one who remembers everyone's allergies"]),
 ...rows("hype person", ["The one who hypes everyone up","The one who films everything","The one who shares your posts","The one who cheers loudest","The one who makes you feel famous"]),
 ...rows("quiet observer", ["The quiet one who notices everything","The one who listens more than talks","The one who reads the room","The one people underestimate","The one with surprisingly deep comments"]),
 ...rows("walking encyclopedia", ["The one who knows random facts","The one who fixes tech problems","The one who explains the homework","The one who settles arguments with Google","The one with the best music taste"])
], true);
newPool("compliments", "Compliments", "Which compliment would mean more to you?", [
 ...rows("smart", ["You're so smart","You explain things so well","You always know the answer","You think differently"]),
 ...rows("kind", ["You're the kindest person I know","You make people feel safe","You have a good heart","You always notice when someone's sad"]),
 ...rows("funny", ["You're hilarious","You make every day better","You have the best humour","You can make anyone laugh"]),
 ...rows("creative", ["Your work is amazing","You're so talented","You see things nobody else sees","You make the coolest stuff"]),
 ...rows("good-looking", ["You look great today","You're really attractive","You have a great smile","You're so photogenic"]),
 ...rows("cool", ["You have amazing taste","Your style is so you","You're really cool","Your vibe is unmatched"]),
 ...rows("strong", ["You're so strong","You handle things so well","You never give up","You're brave"]),
 ...rows("reliable", ["I can always count on you","You're so loyal","You always show up","You keep your word"]),
 ...rows("genuine", ["You're so real","You're always yourself","You never pretend","You're refreshingly honest"])
], true);
newPool("stings", "Words that sting", "Which would hurt more to hear?", [
 ...rows("smart", ["You're not that smart","You never get it","That was a dumb idea","You don't think things through"]),
 ...rows("kind", ["You're selfish","You don't really care about people","You're cold","You only think about yourself"]),
 ...rows("funny", ["You're boring","Your jokes aren't funny","You're no fun","You kill the vibe"]),
 ...rows("creative", ["Your work is basic","You're not that talented","You just copy others","Your stuff is cringe"]),
 ...rows("good-looking", ["You're not as good-looking as you think","You look tired","That doesn't suit you","You're not photogenic"]),
 ...rows("cool", ["You have no taste","You try too hard","You're not as cool as you think","You're a try-hard"]),
 ...rows("strong", ["You're too sensitive","You give up too easily","You can't handle anything","You're weak"]),
 ...rows("reliable", ["You always let people down","You can't be trusted","You're flaky","You never show up"]),
 ...rows("genuine", ["You're fake","You're two-faced","You're a different person around everyone","You pretend all the time"])
], true);

DECK_GROUPS.splice(1, 0, ["Personality", ["selfview","everyday","energy","pressure","innervoice","drive","mind","petty","friendrole","compliments","stings"]]);

// ---------- Feedback ----------
// Self-image vs behaviour: [self-view axis, [[behaviour axis, +1 same direction / -1 flipped]], [text if they said pole A but act like B, text for the reverse]]
const MIRRORS = [
 ["sv_direct", [["conflict",1],["bh_speak",1]], ["You see yourself as someone who says what they think, but in real situations you mostly keep the peace. People close to you may not know when something bothers you.", "You call yourself a peacekeeper, but when it comes to it you speak up more than you think."]],
 ["sv_new", [["novel",1],["bh_new",1]], ["You call yourself someone who loves new things, but your actual picks lean towards the familiar. You like the idea of new more than new itself.", "You say you like what you know, yet your choices keep going for the new option. You're more adventurous than you give yourself credit for."]],
 ["sv_plan", [["plan",1],["r_plan",1],["st_control",1]], ["You think of yourself as a planner, but your choices lean towards winging it.", "You say you wing it, but your choices show you like a plan and some control. You plan more than you admit."]],
 ["sv_logic", [["head",1]], ["You think you decide with your head, but your choices follow your gut more often.", "You think you're led by feelings, but your choices are more logical than you expect."]],
 ["sv_people", [["social",-1],["pe_charge",-1],["pe_strangers",1]], ["You see yourself as a people person, but your choices show you need a lot of time alone to recharge.", "You call yourself a loner, but your choices keep picking people. You need company more than you let on."]],
 ["sv_honest", [["truth",1]], ["You put honesty first, but when it's your call you often choose comfort over the hard truth.", "You say you'd bend the truth, but your choices go for the hard truth more often than not."]],
 ["sv_risk", [["risk",1],["security",-1]], ["You see yourself as a risk-taker, but your choices play it safe more often.", "You call yourself careful, but your choices take more risks than you think."]],
 ["sv_lead", [["lead",1],["bh_lead",1]], ["You see yourself as a leader, but in group situations you tend to go along with others.", "You see yourself as a supporter, but you take charge more than you think."]],
 ["sv_open", [["s_open",1],["l_vulner",1],["st_share",1]], ["You think you're an open book, but your choices show you keep a lot to yourself.", "You think you're hard to read, but your choices show you open up more than you realise."]],
 ["sv_cool", [["s_emotion",-1],["st_show",-1]], ["You see yourself as calm under pressure, but your choices show you feel things strongly and let it show.", "You think you feel everything, but your choices show you hold it together better than you think."]],
 ["sv_indep", [["close",-1],["l_attach",-1],["st_share",-1],["r_reassure",-1]], ["You see yourself as independent, but your choices show you want closeness and reassurance more than you admit.", "You think you lean on people, but your choices show you handle a lot on your own."]],
 ["sv_forgive", [["sh_grudge",-1],["l_forgive",1]], ["You think you forgive easily, but your choices show you hold on to things.", "You think you hold grudges, but your choices show you forgive more than you expect."]]
];

// Each rule gets h = { dir(axis) -> {s: -1..1 (+ = pole A), n} or null under 3 answers, rank(pool) -> [[tag, wins, games]], chose(text), answers, deckOf, deckLabel }
const pos = (d, min = 0.2) => d && d.s >= min, neg = (d, min = 0.2) => d && d.s <= -min;
const SEEN_AS = { smart:"smart", kind:"kind", funny:"funny", creative:"talented", "good-looking":"good-looking", cool:"cool and stylish", strong:"strong", reliable:"reliable", genuine:"genuine" };
const INSIGHTS = [
 (h) => neg(h.dir("conflict"), 0.3) && (pos(h.dir("c_crit")) || h.chose("Know something painful that's true") || h.chose("Be right"))
   && "You want people to be honest with you, but you keep the peace when you'd be the one saying the hard thing. Small honest comments early tend to prevent the big blow-ups you're avoiding.",
 (h) => pos(h.dir("r_reassure")) && neg(h.dir("fl_signal"))
   && "You read hints instead of asking, and you need a lot of reassurance. Mixed signals will hit you harder than most people. Someone who is clear and openly affectionate will feel safest to you.",
 (h) => neg(h.dir("r_spark")) && (h.chose("Love that's exciting") || h.chose("Someone wrong for you but magnetic") || h.chose("Love that's alive"))
   && "On paper you want calm and compatibility, but in head-to-head picks you went for excitement and magnetism. You may fall for people who feel like fireworks while needing someone who feels like home.",
 (h) => pos(h.dir("money")) && pos(h.dir("circle"))
   && "You want a big name and a small circle: ambitious about the world, very choosy about people.",
 (h) => pos(h.dir("perfect")) && (pos(h.dir("iv_critic")) || pos(h.dir("iv_replay")) || pos(h.dir("th_idea")))
   && "You'd rather perfect something than ship it, and you're hard on yourself. The risk is finishing less, because nothing ever feels ready.",
 (h) => pos(h.dir("mo_proof")) && pos(h.dir("iv_compare"))
   && "A lot of your drive comes from comparing yourself and proving people wrong. It works as fuel, but it ties your mood to other people's results.",
 (h) => pos(h.dir("pe_charge")) && neg(h.dir("social"))
   && "You like being around people but you recharge alone. You're probably great company, and then you need a day to yourself.",
 (h) => neg(h.dir("novel")) && pos(h.dir("risk"))
   && "You'll take a risk, but mostly on familiar ground. Big bets on things you know feel better to you than jumping into the unknown.",
 (h) => pos(h.dir("sh_grudge")) && pos(h.dir("l_forgive"))
   && "You'd forgive a partner, but you hold grudges with almost everyone else. Love gets a pass that friends and strangers don't.",
 (h) => pos(h.dir("iv_worry")) && pos(h.dir("iv_replay"))
   && "You expect the worst and replay what went wrong, so your head spends a lot of time on things that never happen. Saying a worry out loud usually shrinks it faster than thinking it through again.",
 (h) => neg(h.dir("st_share")) && pos(h.dir("r_reassure"))
   && "You handle stress alone but want lots of reassurance in love. You may not ask for support and then feel hurt when it doesn't come.",
 (h) => pos(h.dir("mo_approval")) && pos(h.dir("audience"))
   && "You say you make what you love, but other people's approval drives you more than you'd like. Both are true, and they'll pull on each other every time you post something.",
 (h) => { const r = h.rank("lovelang"); if (r.length < 3) return null; const top = r[0][0], low = r[r.length - 1][0];
   return `When you're upset, the thing that helps most is **${top}** and the thing that helps least is **${low}**. Someone trying to make it up to you with ${low} probably won't reach you.`; },
 (h) => { const c = h.rank("compliments"), s = h.rank("stings"); if (c.length < 3 || s.length < 3) return null;
   const want = c[0][0], sore = s[0][0];
   return want === sore
     ? `The compliment you'd most want and the insult that would hurt most are about the same thing: being **${SEEN_AS[want]}**. That's the part of yourself you care about most.`
     : `You most want to be seen as **${SEEN_AS[want]}**, and your sore spot is being told you're not **${SEEN_AS[sore]}**.`; },
 (h) => { const r = h.rank("friendrole"); return r.length >= 3 && r[0][1] / r[0][2] >= 0.6 ? `In your friend group you're most likely **the ${r[0][0]}**.` : null; },
 (h) => { const t = h.answers.filter((a) => a.kind === "take"); if (t.length < 40) return null;
   const pct = Math.round((100 * t.filter((a) => a.pick === 0).length) / t.length);
   return pct >= 65 ? `You agreed with ${pct}% of hot takes. Most bold claims win you over, so you like picking a side.`
     : pct >= 55 ? `You agreed with ${pct}% of hot takes, so bold claims win you over a bit more often than not.`
     : pct <= 35 ? `You disagreed with ${100 - pct}% of hot takes. You're a sceptic, and bold claims rarely win you over.`
     : pct <= 45 ? `You disagreed with ${100 - pct}% of hot takes, so you lean sceptical.`
     : `You agreed with ${pct}% of hot takes, about half. You judge each claim on its own.`; },
 (h) => { const by = {};
   for (const a of h.answers) if (typeof a.ms === "number" && a.ms < 60000 && !TIMED[h.deckOf(a)]) (by[h.deckOf(a)] = by[h.deckOf(a)] || []).push(a.ms); // timed decks are fast by design
   const med = Object.entries(by).filter(([, v]) => v.length >= 10).map(([k, v]) => [k, v.sort((x, y) => x - y)[v.length >> 1]]).sort((x, y) => x[1] - y[1]);
   if (med.length < 4) return null;
   const [f, s] = [med[0], med[med.length - 1]], sec = (ms) => (ms / 1000).toFixed(1);
   return `You decide fastest on **${h.deckLabel(f[0])}** (${sec(f[1])} s per pick) and slowest on **${h.deckLabel(s[0])}** (${sec(s[1])} s). The fast ones are gut instinct; the slow ones are where your values pull against each other.`; }
];

// ---------- More hot takes ----------
TAKES.push(
 "Overthinking is just caring a lot","Introverts are better listeners","Everyone is a little bit fake online","Being blunt is a personality flaw",
 "People don't really change","First dates should be short","Your teenage years shape you more than anything","Most people are nicer than they seem",
 "Confidence can be learned","Being busy isn't the same as being productive","You can't be friends with everyone","It's fine to outgrow friends",
 "Jealousy is a natural feeling","Crying is a strength","Saying sorry too much is a bad habit","Silence is a valid answer",
 "Everyone has a toxic trait","Your music taste says a lot about you","Being late is disrespectful","People who never get angry are scary",
 "Small talk is pointless","Being mysterious is attractive","Dressing well changes how you feel","You can tell a lot from someone's room",
 "Being competitive is a good trait","Comparison is the thief of joy","Talking to yourself is normal","Night owls are more creative",
 "People who say they're honest usually aren't","A good apology needs no explanation","Being 'chill' is overrated","Trust should be earned, not given",
 "Group projects teach nothing","Teachers have favourites","Homework doesn't help you learn","School should start later",
 "Exams don't measure intelligence","Phones in class aren't the problem","Everyone should learn first aid at school","Uniforms would make school better",
 "Studying with music works","The last week before holidays is pointless","Group chats for class are mostly memes","Learning by video beats textbooks",
 "Movies were better before CGI","Every film should have a post-credits scene","Directors' cuts are usually worse","Trailers should be shorter",
 "Black-and-white films are underrated","Horror comedy is the best genre","Most biopics are boring","Animated films have better stories than live action",
 "Rewatching is better than watching something new","Films should be under two hours","Soundtracks make the movie","Practical effects always look better",
 "Lyrics nobody understands can still hit hard","Sad songs feel better than happy songs","Music sounds better at night","Live albums beat studio albums",
 "German rap is underrated","Old songs trending on TikTok is a good thing","Instrumentals are better for focus than silence","Headphones beat speakers",
 "Every album has at least one skip","Shuffle ruins albums","Music snobs ruin music","Song intros should be short",
 "Single-player games beat multiplayer","Games are too expensive now","Retro games are more fun than new ones","Open worlds are too big now",
 "Gaming with friends beats gaming alone","Cutscenes should be skippable","Battle passes ruined gaming","Minecraft is the greatest game ever made",
 "Difficulty settings ruin the challenge","Indie games are better than AAA games","Rage quitting is fair","Game soundtracks are underrated music",
 "Editing is the most important part of filmmaking","Silence in an edit is powerful","Every edit needs a beat drop","Too many effects ruin an edit",
 "Film grain makes everything better","Shaky cam is overused","Good lighting beats a good camera","Old cameras make better pictures than phones",
 "Short films are harder to make than long ones","Every creator should learn to draw","Remakes of edits are lazy","The algorithm decides too much",
 "Döner is the best fast food","Cold pizza is better than hot","Breakfast food is the best food","Chips with mayo beat chips with ketchup",
 "Spaghetti with ketchup is a crime","Fruit doesn't belong in salad","Water is the best drink","Sparkling water is disgusting",
 "Ice cream is a winter food too","Homemade food always beats restaurants","Snacks are better than meals","Sweet popcorn beats salty popcorn",
 "Christmas starts too early every year","Birthdays get less fun as you get older","New Year's resolutions never work","Summer holidays are too long",
 "Autumn is the best season","Sundays are the worst day","Monday is a fresh start","Evenings are better than mornings",
 "Most people care too much about what others think","Fame would ruin anyone","Money matters more than passion in a job","Your twenties are for mistakes",
 "Living in a big city makes you lonelier","Travelling alone is the best way to travel","Everyone should move away from home once","Pets make people kinder",
 "Getting bored is good for you","Doing nothing is productive","Hobbies don't have to be useful","Being good at many things beats being great at one",
 "Handwriting still matters","Paper books beat e-books","Print photos are better than digital ones","Watches are pointless now",
 "Smartwatches are a distraction","Dark mode is better","Notifications should be off by default","AI chatbots make people lazier",
 "Kids shouldn't have smartphones before 14","Social media should have age limits","Real friends don't need to text every day","Online friends are real friends",
 "Couples shouldn't post each other","Matching outfits for couples are cute","Valentine's Day is overrated","The first kiss is overrated",
 "Romantic gestures should be private","Exes should stay in the past","Dating in school is pointless","Love is mostly timing",
 "Fashion trends come back every 20 years","Wearing all black is a personality","Sneakers are better than any other shoe","Hoodies are acceptable anywhere",
 "Expensive clothes aren't worth it","Accessories make the outfit","Uniform dressing is smart","Tattoos are art"
);
