// Deeper love: your crush, what love means, hopes & fears, the long run, deeper what-ifs,
// plus three text decks (texts from them, moments with them, signs they like you). Kept PG.

Object.assign(AX, {
  cr_know:["Knowing where you stand","knowing exactly what they think of you","keeping the mystery","crush"],
  cr_pace:["The crush stage","getting to something real fast","making the butterflies last","crush"],
  cr_seen:["What you want them to see","you on your best day","you on a normal day","crush"],
  cr_risk:["Finding out","risking it to find out","keeping things safe as they are","crush"],
  lc_give:["Loving vs being loved","loving them more","being loved more","lovecore"],
  lc_choose:["Choosing","being the one who chooses","being the one who's chosen","lovecore"],
  lc_grow:["What love should do","feel like home","make you grow","lovecore"],
  lc_whole:["Two halves or two wholes","completing each other","two whole people side by side","lovecore"],
  lf_fear:["Biggest fear in love","being rejected","losing yourself in someone","lovefear"],
  lf_doubt:["Doubt","doubting their feelings","doubting your own feelings","lovefear"],
  lf_show:["Getting it wrong","showing too much too soon","hiding it until it's too late","lovefear"],
  lf_end:["Endings","being the one who's left","being the one who has to leave","lovefear"],
  lt_life:["Growing old together","a quiet, cosy life","a life full of adventures","lovelong"],
  lt_spark:["Keeping the spark","always trying new things together","little rituals that never change","lovelong"],
  lt_fight:["Arguing","rarely ever arguing","arguing honestly and making up","lovelong"],
  lt_space:["Over the years","growing into one team","staying two people with their own lives","lovelong"]
});
Object.assign(SECTION, { crush:"Your crush", lovecore:"What love means to you", lovefear:"Hopes & fears in love", lovelong:"Love: the long run", lovewhatif2:"Love what-ifs: deeper" });
Object.assign(TEASER, { crush:"Think of them while you answer", lovecore:"Loving, being loved, being chosen", lovefear:"The stuff you don't say out loud", lovelong:"Years from now, still you two", lovewhatif2:"Soulmates, timelines, second chances" });
Object.assign(PROMPT, { crush:"Thinking about them, would you rather…", lovecore:"Which feels truer to you?", lovefear:"Which hits closer to home?", lovelong:"Years from now, would you rather…", lovewhatif2:"Would you rather…" });
{
  const i = DECK_GROUPS.findIndex((g) => g[0] === "Love & romance");
  DECK_GROUPS.splice(i + 1, 0, ["Love: deeper", ["crush","crushtexts","crushmoments","lovesigns","lovecore","lovefear","lovelong","lovewhatif2"]]);
}

// ---------- Your crush ----------
addQ("cr_know", [
 "Find out exactly what they think of you|Keep wondering a little longer",
 "Read their diary page about you|Never know it exists",
 "Hear their honest first impression of you|Let them keep it to themselves",
 "Know if they've ever thought about you at night|Keep the mystery",
 "See your name in their phone|Never check",
 "Know their answer before you ask|Ask without knowing",
 "Get a clear yes or no today|Enjoy the maybe for a while",
 "Know how often they think of you|Let it stay a guess"
]);
addQ("cr_pace", [
 "Skip straight to being close|Live in the nervous stage a bit longer",
 "Become a thing within a week|Take a whole school year to get there",
 "Have the big talk early|Let it build slowly",
 "Be official fast|Stay in the almost-something for a while",
 "Hold hands on the first walk|Wait until it feels right months later",
 "Rush the first date|Make the texting phase last",
 "Have your first real talk tonight|Save it for the perfect moment",
 "Know where it's going|Not need to know yet"
]);
addQ("cr_seen", [
 "They see you at your most impressive|They see you at your most relaxed",
 "They catch you doing the thing you're best at|They catch you laughing at something stupid",
 "They see your best photos|They see you in old clothes on a lazy Sunday",
 "They hear your best story|They hear you ramble about something you love",
 "Try to impress them|Just be comfortable around them",
 "Have them see your work|Have them see your messy room",
 "Be cool around them|Be a bit awkward but real",
 "They meet the version of you at a party|They meet the version of you at 2am on a call"
]);
addQ("cr_risk", [
 "Tell them and risk it being weird|Keep things exactly as they are",
 "Ask them to hang out alone|Keep seeing them in a group",
 "Send the message you keep drafting|Delete it again",
 "Ask their friend what they think of you|Never let anyone find out",
 "Say something honest at the wrong moment|Say nothing at the right moment",
 "Be turned down and know|Never ask and never know",
 "Hold their hand and see what happens|Wait for a sign",
 "Ruin the friendship for a chance|Keep the friendship forever"
]);

// ---------- What love means to you ----------
addQ("lc_give", [
 "Love someone more than they love you|Be loved more than you love them",
 "Be the one who writes the long messages|Be the one who receives them",
 "Always think of them first|Always be thought of first",
 "Give the best gift|Get the best gift",
 "Be the one who remembers everything|Be the one who's remembered",
 "Care a bit too much|Be cared about a bit too much",
 "Make someone's whole day|Have someone make yours",
 "Be someone's safe place|Have someone be yours"
]);
addQ("lc_choose", [
 "Pick them out of everyone|Be picked out of everyone",
 "Be the one who asks|Be the one who's asked",
 "Fight for them|Have them fight for you",
 "Make the first move every time|Be chased a little",
 "Choose them on a hard day|Be chosen on your worst day",
 "Fall first|Be fallen for first",
 "Win them over|Be won over",
 "Be the first to say I love you|Be the first to hear it"
]);
addQ("lc_grow", [
 "Love that feels like coming home|Love that feels like a new chapter",
 "Someone who makes you calm|Someone who makes you better",
 "Feel safe exactly as you are|Feel pushed to become more",
 "A partner who's your comfort|A partner who's your challenge",
 "Stay the same person together|Both change together",
 "Love that heals old wounds|Love that wakes you up",
 "Someone who knows all your habits|Someone who breaks your habits",
 "Rest in love|Grow in love"
]);
addQ("lc_whole", [
 "Feel like you found your missing half|Feel like two full people who chose each other",
 "Share every hobby|Have your own worlds and swap stories",
 "Finish each other's sentences|Surprise each other forever",
 "Be completely needed|Be completely wanted",
 "Do absolutely everything together|Miss each other a little",
 "One shared dream|Two dreams you support",
 "Be lost without them|Be fine without them but happier with them",
 "Turn your friend groups into one|Keep your own friends"
]);

// ---------- Hopes & fears in love ----------
addQ("lf_fear", [
 "Being turned down|Changing who you are for someone",
 "Confessing and hearing no|Saying yes and losing yourself",
 "Never being picked|Being picked and feeling stuck",
 "Being laughed at for liking someone|Liking someone so much you forget your friends",
 "Being too much for someone|Disappearing into someone",
 "Them not feeling the same|Feeling it so much it takes over",
 "Being alone forever|Being with the wrong person forever",
 "Embarrassing yourself in front of them|Giving up your plans for them"
]);
addQ("lf_doubt", [
 "Wondering if they really mean it|Wondering if you really mean it",
 "Not trusting their feelings|Not trusting your own",
 "Thinking they'll get bored of you|Thinking you'll get bored of them",
 "Worrying they like someone else|Worrying you'll like someone else",
 "Asking yourself if they're just being nice|Asking yourself if it's just a crush",
 "Needing proof from them|Needing proof from yourself",
 "Rereading their texts for hidden meaning|Rereading your own feelings for hidden doubts",
 "Feeling not good enough for them|Feeling unsure they're right for you"
]);
addQ("lf_show", [
 "Say too much and scare them off|Say too little and lose them",
 "Text too often|Not text enough",
 "Look too keen|Look like you don't care",
 "Confess too early|Confess too late",
 "Show every feeling|Show none until it's obvious",
 "Be an open book from day one|Be a closed book until it's too late",
 "Cry in front of them too soon|Never let them see you cry",
 "Plan the future too fast|Never mention the future at all"
]);
addQ("lf_end", [
 "Be left|Be the one who has to leave",
 "Get the breakup text|Have to send it",
 "Watch them fall out of love|Fall out of love yourself",
 "Be forgotten by them|Forget them",
 "Get your heart broken|Break someone's heart",
 "Lose them to distance|Lose them to a fight",
 "Be replaced|Move on first",
 "Hear 'I'm sorry, I don't feel it anymore'|Have to say it"
]);

// ---------- Love: the long run ----------
addQ("lt_life", [
 "Grow old in the same cosy house|Grow old travelling the world",
 "Sunday mornings in bed with coffee|Sunday mornings on a mountain",
 "A garden you plant together|A map of every place you've been",
 "Know every neighbour by name|Live somewhere new every few years",
 "A quiet life full of small moments|A loud life full of big stories",
 "Same café every week for 50 years|A different country every summer",
 "Retire to a cottage by the sea|Retire to a camper van",
 "Photos on the fridge|Photos from every continent"
]);
addQ("lt_spark", [
 "A new date idea every week|The same perfect date on repeat",
 "Keep surprising each other for decades|Know exactly what the other one wants",
 "Learn a new hobby together every year|Have one shared hobby for life",
 "Try every restaurant in town|Have your restaurant",
 "Unpredictable anniversaries|The same anniversary tradition every year",
 "Keep discovering new things about them|Know them completely",
 "Spontaneous road trips|Your Friday film night, always",
 "Change things up when it feels boring|Love the boring bits"
]);
addQ("lt_fight", [
 "Almost never argue|Argue sometimes but always fix it properly",
 "Keep the peace|Say what bothers you, even if it starts a fight",
 "Let small things go|Talk about every small thing",
 "Calm silence|A loud argument that ends in a hug",
 "Never go to bed angry|Sleep on it and talk tomorrow",
 "Agree on everything|Disagree and respect it",
 "Avoid the hard talks|Have the hard talks early",
 "A smooth relationship|A real one with bumps"
]);
addQ("lt_space", [
 "Be a team in everything|Keep your own lives and meet in the middle",
 "Share one big friend group|Keep separate friends",
 "Make every decision together|Each decide your own stuff",
 "Spend every evening together|Have nights apart",
 "One shared bank account|Your own money plus a shared pot",
 "Holidays only together|A trip with your own friends sometimes",
 "Become 'us' completely|Stay 'you and me'",
 "Do every hobby as a pair|Keep one thing that's just yours"
]);

// ---------- Love what-ifs: deeper ----------
addQ(null, [
 "Feel a warm spark every time they think of you|Never know when they think of you",
 "Relive the moment you met forever|Skip straight to the moment you knew",
 "See your feelings for them as a colour above your head|Hide them perfectly forever",
 "Hear the song that's playing in their head when they see you|See what they dream about you",
 "Get one honest answer from them about anything|Get one second chance at any moment with them",
 "Meet them again for the first time|Remember every moment so far",
 "Know your love will last 50 years but start in 10|Start today and not know",
 "Share one memory with them that they forgot|Have them share one you forgot",
 "Swap one day of your lives|Spend one whole day together with no phones",
 "Live in the universe where you confessed|Stay in this one",
 "Get a letter from them written in 20 years|Write one to them for 20 years from now",
 "Find out they liked you all along but it's too late|Never find out they did",
 "Feel exactly what they feel for one minute|Have them feel what you feel for one minute",
 "Freeze one hug forever|Replay one laugh forever",
 "A love that starts as rivals|A love that starts as best friends",
 "Be someone's first love|Be the last person someone ever loves",
 "Love someone who'll forget you after a year|Be loved by someone you'll forget after a year",
 "Fall in love in the rain in a city|Fall in love in the snow in the mountains",
 "Meet your soulmate at 15 and lose them for 10 years|Meet them at 25 and keep them",
 "Hear every song that reminds them of you|See every photo they ever took of you",
 "A love that only exists in summer|A love that only exists in winter",
 "Your names written in the stars|Your names carved into an old tree",
 "One perfect day together and then never again|A whole life that's just okay",
 "Know the exact moment they fell for you|Know the exact moment they'll say it",
 "Be the main character in their story|Be the plot twist",
 "Get stuck in a time loop on your first date|Get stuck in a time loop on your hundredth",
 "Talk to them in your dreams every night|See them in real life once a year",
 "Find a note from them in every book you open|Hear their voice in every song you love",
 "Be in love in a black-and-white film|Be in love in an animated film",
 "Share an umbrella with them|Get completely soaked together",
 "Have them write a song about you|Have them make a short film about you",
 "Love someone you can never tell|Tell someone who can never love you back",
 "Be their favourite person|Be their favourite memory",
 "A soulmate who finds you|A soulmate you have to find",
 "Every day with them feels like the first|Every day feels more like home",
 "Meet their younger self|Meet their older self",
 "Your love story told by your grandkids|Your love story told by a narrator in a film",
 "Know they'll love you forever but never say it|Hear it every day but never be sure",
 "Be remembered by them as the one who got away|Be the one they ended up with",
 "Get one more conversation with a past crush|Skip to meeting your future one"
], "lovewhatif2");

// ---------- Text decks ----------
newPool("crushtexts", "Texts from them", "Which text would you rather get from them?", [
 ...rows("sweet", ["“Thought of you today”","“You looked really happy today, it was cute”","“Good morning :)”","“Text me when you're home safe”","“I saved you a seat”","“You make everything better”","“Can't stop smiling at your message”"]),
 ...rows("funny", ["“I need your opinion on something stupid”","“This meme is literally you”","“Why are you like this 😂”","“Rate my outfit, be honest”","“I just laughed at a joke you made three days ago”","“Settle an argument for me”","“You're a menace and I like it”"]),
 ...rows("deep", ["“Can I tell you something I've never told anyone?”","“What do you actually want in life?”","“You get me more than most people”","“I feel like I can be myself around you”","“Are you okay? Like, really?”","“I keep thinking about what you said”","“You're easy to talk to”"]),
 ...rows("bold", ["“Want to hang out, just us?”","“I like you. Like, like you”","“Be honest, do you like me?”","“Let's get food on Friday”","“I'd rather be talking to you right now”","“Come to the concert with me”","“You're kind of my favourite person”"]),
 ...rows("missing you", ["“I miss you”","“Today was boring without you”","“When are we hanging out again?”","“Wish you were here”","“Saw this and thought of you”","“Call me later?”","“Everything reminds me of you lately”"]),
 ...rows("curious", ["“What are you listening to right now?”","“Tell me about your day”","“What's your favourite film? I want to watch it”","“Send me a song you love”","“What were you like as a kid?”","“What are you working on lately?”","“What's something nobody knows about you?”"])
], true);
newPool("crushmoments", "Moments with them", "Which moment would you rather share with them?", [
 ...rows("quiet", ["Sitting in silence and it's not awkward","Listening to one song with shared earphones","Reading next to each other","Watching the sunset without talking","Falling asleep on a video call","Sitting on a wall eating chips","Watching the rain from a window"]),
 ...rows("adventure", ["Getting lost in a new city","A spontaneous train ride","Climbing somewhere to see the view","A night walk with no plan","Sneaking into the best seats at an empty cinema","Running for the last bus together","A day trip to the sea"]),
 ...rows("funny", ["Laughing so hard you can't breathe","Failing at cooking together","An inside joke nobody else gets","Getting caught in the rain and losing it","Pulling a prank on your friends together","Singing badly in the car","Losing at a game and blaming each other"]),
 ...rows("romantic", ["A slow dance in the kitchen","Holding hands for the first time","Sharing a jacket when it's cold","Stargazing on a blanket","A forehead kiss","Writing each other notes","Being walked home"]),
 ...rows("deep", ["A 3am talk about everything","Telling each other your fears","Talking about who you want to be","Showing them your old childhood photos","Talking about your families","Hearing them talk about their dream","Being honest about how you feel"]),
 ...rows("everyday", ["Doing homework together","Going grocery shopping","Waiting for the bus together","Walking their dog","Cooking pasta at midnight","Picking a film for an hour","Getting ready together before a party"])
], true);
newPool("lovesigns", "Signs they like you", "Which would make you surer they like you?", [
 ...rows("attention", ["They remember something tiny you said","They always notice when you're quiet","They look at you when something funny happens","They know your schedule","They notice your new haircut","They ask about the thing you were nervous about"]),
 ...rows("effort", ["They reply fast even when busy","They walk the long way to walk with you","They make time even when they can't","They start the conversation every day","They plan something just for you","They change plans to see you"]),
 ...rows("touch", ["They find excuses to sit close","They play with your hair","They lean on you","They bump your shoulder","They hold on to the hug a second longer","They fix your collar"]),
 ...rows("words", ["They say you're different from everyone","They tell their friends about you","They compliment you out of nowhere","They call you by a nickname","They say they missed you","They say good night every night"]),
 ...rows("jealousy", ["They get quiet when you talk about someone else","They ask who you were texting","They tease you about your other friends","They act weird when you're with someone","They ask if you like anyone","They suddenly care who you're going to the party with"]),
 ...rows("nerves", ["They get flustered around you","They laugh a bit too much at your jokes","They suddenly act shy","They mess up their words","They look away when you catch them looking","They're different around you than in a group"])
], true);

// ---------- Insights from the deeper love decks ----------
INSIGHTS.push(
 (h) => pos(h.dir("lf_fear")) && (neg(h.dir("cr_risk")) || neg(h.dir("fl_bold")))
   && "Being turned down scares you more than losing yourself in someone, and that fear is what keeps you waiting. You'd rather keep the maybe than risk a no, which also means they might never find out.",
 (h) => neg(h.dir("cr_seen")) && neg(h.dir("sv_open"))
   && "You want them to like the everyday you, not the impressive version, but you're hard to read. They can only fall for the parts of you that you actually let them see.",
 (h) => pos(h.dir("lc_give")) && pos(h.dir("r_reassure"))
   && "You'd rather love someone more than be loved more, but you also need a lot of reassurance. Giving more than you get will wear you down unless you say what you need.",
 (h) => neg(h.dir("lc_give")) && pos(h.dir("r_reassure"))
   && "You'd rather be loved a bit more than you love, and you need reassurance. Feeling chosen is what makes love feel safe to you.",
 (h) => pos(h.dir("lc_whole")) && neg(h.dir("lt_space"))
   && "You want to feel like someone's missing half, but day to day you want to keep your own life. The romance you dream about is more merged than the one you'd actually live.",
 (h) => pos(h.dir("lf_doubt")) && pos(h.dir("iv_worry"))
   && "In love your doubt points at them, not at yourself: you trust your own feelings but keep checking theirs. That's the same worry habit you have everywhere else.",
 (h) => { const r = h.rank("lovesigns"); return r.length >= 3 && `You'll believe someone likes you when they show **${r[0][0]}**. Signs of ${r[r.length - 1][0]} barely convince you.`; },
 (h) => { const t = h.rank("crushtexts"), m = h.rank("crushmoments"); return t.length >= 3 && m.length >= 3
   && `What you're hoping for from your crush: **${t[0][0]}** texts and **${m[0][0]}** moments.`; }
);
