// Outside the box: your life as a movie, parallel lives, time & memory, online you,
// wishes with a catch, dreams & the strange, plus two text decks (small joys, small fears). Kept PG.

Object.assign(AX, {
  mv_genre:["Your life's genre","a comedy","a drama","lifemovie"],
  mv_role:["Your role","the main character","the side character everyone loves","lifemovie"],
  mv_end:["Your ending","a happy ending","a bittersweet ending","lifemovie"],
  mv_pace:["Your pacing","a slow, beautiful film","a fast film where everything happens","lifemovie"],
  pl_scale:["Size of life","a small, quiet life","a huge, loud life","parallel"],
  pl_place:["Where you'd live","wild nature","a big city","parallel"],
  pl_known:["Being known","famous","unknown but free","parallel"],
  pl_do:["What you'd do","making things","helping people","parallel"],
  tm_dir:["Looking back or ahead","revisiting the past","seeing the future","time"],
  tm_mem:["Memory","remembering everything","forgetting the bad parts","time"],
  tm_speed:["Time","slowing the good parts down","skipping the boring parts","time"],
  tm_now:["Moments","living in the moment","capturing the moment","time"],
  on_post:["Online","posting","lurking","online"],
  on_real:["Your feed","real and messy","curated and perfect","online"],
  on_reach:["Reach","followed by thousands","known by a few","online"],
  on_reply:["Replying","replying instantly","replying when you feel like it","online"]
});
Object.assign(SECTION, { lifemovie:"Your life as a movie", parallel:"Parallel lives", time:"Time & memory", online:"Online you", wishes:"Wishes with a catch", dreams:"Dreams & the strange" });
Object.assign(TEASER, { lifemovie:"Genre, soundtrack, plot twist", parallel:"Who you'd be in another life", time:"Rewind, fast-forward, pause", online:"Posting, lurking, left on read", wishes:"Every wish comes with fine print", dreams:"Déjà vu, glitches, lucid dreams" });
Object.assign(PROMPT, { lifemovie:"If your life were a movie, would you rather…", parallel:"In another life, would you rather…", time:"Would you rather…", online:"Online, would you rather…", wishes:"Which wish would you take?", dreams:"Would you rather…" });
DECK_GROUPS.splice(DECK_GROUPS.findIndex((g) => g[0] === "Big picture") + 1, 0,
  ["Outside the box", ["lifemovie","parallel","time","online","wishes","dreams","smalljoys","fears"]]);

// ---------- Your life as a movie ----------
addQ("mv_genre", [
 "Your life is a comedy with sad bits|Your life is a drama with funny bits",
 "A laugh track plays after your mistakes|Sad piano plays when you're thinking",
 "Your best friend is the comic relief|Your best friend has a tragic backstory",
 "Your life trailer makes people laugh|Your life trailer makes people cry",
 "A blooper reel at the end|A deleted scene that explains everything",
 "Your family dinners are sitcom episodes|Your family dinners are intense dramas",
 "Critics call it 'the feel-good film of the year'|Critics call it 'a masterpiece that hurts'",
 "Your first kiss is awkward and funny|Your first kiss is in the rain with music"
]);
addQ("mv_role", [
 "Be the main character|Be the side character who steals every scene",
 "The camera follows you|You show up and the audience cheers",
 "Your name is the title|Your quote is the one everyone remembers",
 "Carry the whole story|Have the best five minutes in it",
 "Be the hero|Be the hero's loyal best friend",
 "Get the big speech|Get the funniest line",
 "Be on the poster|Be the fan favourite",
 "Have the most screen time|Have the best character arc in fewer scenes"
]);
addQ("mv_end", [
 "Everyone gets what they want|You get what you need, but lose something",
 "The last scene is a wedding|The last scene is a goodbye at a train station",
 "The audience leaves smiling|The audience sits in silence through the credits",
 "The villain loses and learns|The villain wins a little and it's complicated",
 "You end up with your crush|You end up better off without them",
 "A big celebration|A quiet sunset alone, at peace",
 "Everything is explained|Some questions stay open",
 "Happily ever after|Happy enough, and that's beautiful"
]);
addQ("mv_pace", [
 "Long shots of you walking in the rain|A montage of everything going wrong",
 "A two-hour slow burn|A 90-minute rollercoaster",
 "One quiet summer is the whole film|Ten years in two hours",
 "Lots of silence and looks|Lots of action and twists",
 "Shot on film with grain|Shot with fast cuts and drone shots",
 "A soundtrack of soft piano|A soundtrack of loud bangers",
 "Ends at the same place it started|Ends on the other side of the world",
 "A character study|A plot twist every 20 minutes"
]);

// ---------- Parallel lives ----------
addQ("pl_scale", [
 "Run a tiny bookshop in a seaside town|Run a huge company in a skyscraper",
 "Be a lighthouse keeper|Be a touring musician",
 "Know everyone in your village|Know someone in every city",
 "Live off-grid in a cabin|Live in a penthouse in the middle of everything",
 "Make bread every morning in a small bakery|Open restaurants around the world",
 "Be a local legend|Be a global name",
 "Write one book that a few people treasure|Write a bestseller everyone's heard of",
 "One quiet garden|A busy life on stages"
]);
addQ("pl_place", [
 "Live in a cabin in Norway|Live in an apartment in Tokyo",
 "Be a park ranger in Canada|Be a photographer in New York",
 "Wake up to birds|Wake up to traffic and coffee shops",
 "A house on a lake|A loft above a busy street",
 "Work on a sailing boat|Work in a skyscraper",
 "Grow up on a farm|Grow up in the middle of Berlin",
 "Live on an island with 200 people|Live in a city of 20 million",
 "Mountains outside your window|City lights outside your window"
]);
addQ("pl_known", [
 "Be a famous actor|Be a painter nobody knows but who paints every day",
 "Be recognised everywhere|Walk anywhere without being noticed",
 "A famous athlete|A free traveller with no plan",
 "Have millions of fans|Have total freedom",
 "Be a pop star|Be a street musician who plays for fun",
 "Get a star on a walk of fame|Get a quiet life nobody writes about",
 "Be interviewed on TV|Never have to explain yourself to anyone",
 "Be a famous director|Make films just for yourself and your friends"
]);
addQ("pl_do", [
 "Be a film director|Be a doctor",
 "Be an architect|Be a firefighter",
 "Design video games|Be a teacher",
 "Be a sculptor|Be a nurse",
 "Build furniture by hand|Run a shelter for animals",
 "Compose film music|Be a therapist",
 "Be an inventor|Be a rescue diver",
 "Make clothes|Volunteer around the world"
]);

// ---------- Time & memory ----------
addQ("tm_dir", [
 "Go back to one day in your childhood|See one day ten years from now",
 "Talk to your 8-year-old self|Talk to your 30-year-old self",
 "Rewatch your life's best moments|Get a trailer of your future",
 "Visit your parents when they were teens|Visit your future kids as teens",
 "Find your old diary|Find a letter from your future self",
 "Relive your favourite summer|Skip ahead to your best summer yet",
 "Know how your family began|Know how your story ends",
 "A photo album from your past|A photo album from your future"
]);
addQ("tm_mem", [
 "Remember every single day of your life|Forget every bad day",
 "Keep the embarrassing memories|Erase them all",
 "Remember every heartbreak clearly|Forget them and lose what they taught you",
 "Remember every face you've ever seen|Forget the people who hurt you",
 "Keep a perfect memory of your worst fight|Forget it ever happened",
 "Remember the exact feeling of every first|Remember only the highlights",
 "Remember everything you learned at school|Remember only what made you laugh",
 "Know you'll remember this year forever|Know you'll forget it but be happy"
]);
addQ("tm_speed", [
 "Make your best day last a week|Skip a week of exams",
 "Slow down your favourite song|Skip every advert forever",
 "Make summer feel twice as long|Make winter pass in a blink",
 "Stretch out the last day of holidays|Fast-forward through Mondays",
 "Make a hug last a minute longer|Skip every waiting room",
 "Slow down your teenage years|Speed up to your twenties",
 "Pause a sunset|Skip a long car ride",
 "Make a good conversation last all night|Skip small talk forever"
]);
addQ("tm_now", [
 "Watch the concert with your eyes|Film the whole concert",
 "Never take photos again|Never be able to stop taking them",
 "Remember a sunset in your head|Have a perfect photo of it",
 "Live a trip with your phone off|Document every second for a video",
 "A memory only you have|A video everyone can watch",
 "Be fully present at your birthday|Have the best footage of it",
 "Feel a moment perfectly|Capture it perfectly",
 "A summer with no camera|A summer with the best camera in the world"
]);

// ---------- Online you ----------
addQ("on_post", [
 "Post every day|Never post, only watch",
 "Share your work as you make it|Show only the finished thing, if ever",
 "Comment on everything|Like silently",
 "Post your opinions|Keep them to yourself",
 "Go live|Watch other people's lives",
 "Show your face online|Post only your work",
 "Have a public account|Have a private one with 30 followers",
 "Start the trend|Watch it from the side"
]);
addQ("on_real", [
 "Post the blurry photo that shows the real moment|Post the perfect photo you took 40 tries for",
 "Show your bad days online|Only show the good ones",
 "Use no filters ever|Edit every photo",
 "A messy aesthetic|A perfect grid",
 "Post first takes|Post only after hours of editing",
 "Let people see you're tired|Always look put-together",
 "Share your fails|Share your wins",
 "Be real online and less liked|Be curated and more liked"
]);
addQ("on_reach", [
 "A million followers who don't know you|Ten followers who really get you",
 "Go viral once|Have a small loyal audience forever",
 "Be known by your username everywhere|Be known by your real name by a few",
 "A huge account|A close friends list that matters",
 "Fame on the internet|Respect in your own circle",
 "Trend for a day|Be someone's favourite creator",
 "Get recognised in public|Get a heartfelt DM from one fan",
 "Big numbers|Deep comments"
]);
addQ("on_reply", [
 "Reply in seconds|Reply when you're in the mood",
 "Answer every message the same day|Leave chats for a week",
 "Always online|Mysteriously offline",
 "Reply with a paragraph|Reply with an emoji",
 "Read receipts on|Read receipts off",
 "Be the friend who always answers|Be the friend who calls instead",
 "Clear all notifications right away|Have 300 unread and not care",
 "Never leave anyone on read|Leave people on read without guilt"
]);

// ---------- Wishes with a catch ----------
addQ(null, [
 "Be famous, but only for your most embarrassing moment|Stay unknown, but everyone who meets you loves you",
 "Be a genius, but you can only say it in rhymes|Be average and talk normally",
 "Have perfect skin forever, but you glow in the dark|Have normal skin",
 "Fly, but only one metre off the ground|Run at 30 km/h",
 "Never be tired again, but you can never nap either|Keep sleeping like a normal person",
 "Unlimited money, but you have to spend it within a day each time|Get a normal salary",
 "Be able to talk to animals, but they're all rude|Never talk to animals",
 "Be invisible, but only when nobody is looking|Never be invisible",
 "Get any job you want, but you can never quit|Pick a job the normal way",
 "Always know the right thing to say, but only after the moment has passed|Say the wrong thing sometimes",
 "Learn any skill instantly, but forget an old one each time|Learn slowly like everyone else",
 "Be the best singer alive, but only in the shower|Be an okay singer anywhere",
 "Have every song you like stuck in your head forever|Never get a song stuck in your head again",
 "Be able to read minds, but only of people who don't like you|Read no minds",
 "Teleport anywhere, but you arrive with no shoes|Take the train",
 "Win every argument, but you lose a friend each time|Lose arguments and keep your friends",
 "Your dream car, but it plays one song forever|A normal car with a normal radio",
 "Eat anything without consequences, but everything tastes like broccoli|Eat normally",
 "Be the funniest person alive, but nobody takes you seriously|Be serious and respected",
 "Pause time, but you age while it's paused|Never pause time",
 "Know every answer on every test, but you can't explain how|Study for every test",
 "Look perfect in every photo, but terrible in mirrors|Look normal in both",
 "Get a free holiday every month, but you can't choose where|Plan your own once a year",
 "Have a pet dragon, but it's the size of a hamster|Have a normal hamster",
 "Be the best gamer in the world, but only on games you hate|Be okay at games you love",
 "Speak every language, but with a terrible accent|Speak one language perfectly",
 "See 10 seconds into the future, but only on Tuesdays|Live in the present",
 "Get infinite followers, but they're all bots|Get 50 real ones",
 "Make anyone laugh, but you can never laugh again|Laugh like normal",
 "Live in a mansion, but it's haunted by a very polite ghost|Live in a flat with no ghost",
 "Get any outfit you want, but it changes colour with your mood|Wear normal clothes",
 "Be the best editor in the world, but your laptop is from 2005|Be decent on a great laptop",
 "Meet your idol, but you can only talk in questions|Never meet your idol",
 "Never be cold again, but you're always slightly sweaty|Get cold like normal",
 "Have a perfect memory, but you also remember everyone else's embarrassing moments|Forget things sometimes",
 "Be lucky forever, but everyone around you is unlucky|Have normal luck",
 "Win the lottery, but everyone at school finds out|Never win anything",
 "Be the best at football, but only when it's raining|Be okay at football",
 "Know everyone's secrets, but you can never share one|Know nobody's secrets",
 "Get one wish, but your worst enemy gets double|Get no wishes"
], "wishes");

// ---------- Dreams & the strange ----------
addQ(null, [
 "Control your dreams every night|Never have a nightmare again",
 "Dream in black and white|Dream in perfect colour but no sound",
 "Share dreams with your best friend|Have dreams nobody could ever enter",
 "Remember every dream perfectly|Forget every dream",
 "Have déjà vu once a day|Never have it again",
 "Find out you're in a dream right now|Find out dreams are real places",
 "Have the same recurring dream forever|Never dream the same thing twice",
 "Wake up with one item from your dream|Wake up with one skill from your dream",
 "Live a whole year in one night's dream|Sleep and dream nothing",
 "See a glitch in reality once|Never notice anything strange",
 "Meet your double on the street|Hear your own voice on someone else's phone",
 "Find a door in your house you've never seen|Find a photo of you somewhere you've never been",
 "Hear a song in your dream that doesn't exist|Write it down when you wake up but it's terrible",
 "Get a call from yourself 10 years ago|Get a voicemail from yourself in 10 years",
 "Find out you've been sleepwalking to the same place every night|Find out you talk in your sleep in another language",
 "Spend one night in an abandoned theme park|Spend one night in an empty museum",
 "Live in a world where it's always 3am|Live in a world where it's always golden hour",
 "Hear everyone's thoughts as background music|See everyone's mood as weather above their heads",
 "Know when someone is lying because their voice echoes|Know when someone likes you because they glow",
 "Wake up in your 10-year-old body for a day|Wake up in your 80-year-old body for a day",
 "Find a hidden room in your school|Find a hidden tunnel under your town",
 "Have a dream that predicts tomorrow, but you never know which one|Have only normal dreams",
 "See the world in slow motion when you're scared|See it in fast-forward when you're bored",
 "Get lost in an endless supermarket|Get lost in an endless library",
 "Be able to pause your dreams and come back to them|Be able to invite someone into one",
 "Meet a version of you from a parallel world|Meet a version of you who made every other choice",
 "Have a cat that seems to know the future|Have a dog that can read",
 "Everything you draw comes to life for one minute|Everything you write comes true for one hour",
 "Find a camera that shows the past of every place|Find a radio that plays tomorrow's news",
 "Every mirror shows you happy|Every window shows a different city",
 "Hear the ocean in every shell, and it talks|Hear wind in every tree, and it sings",
 "Live inside your favourite painting for a day|Live inside your favourite song for a day"
], "dreams");

// ---------- Text decks ----------
newPool("smalljoys", "Small joys", "Which small joy would you rather have right now?", [
 ...rows("sound", ["Rain on the window at night","The first notes of your favourite song","A friend's laugh you can't stop","Crunchy autumn leaves","A crackling fire","The click of a perfect transition landing on the beat","Thunder far away while you're inside","A cat purring on you"]),
 ...rows("smell", ["Fresh bread","Rain on hot asphalt","Your favourite hoodie straight from the dryer","A bakery in the morning","Popcorn at the cinema","The air after snow","Pages of a new book","Cut grass in summer"]),
 ...rows("taste", ["The first sip of a cold drink on a hot day","Hot chocolate after being outside","Warm pizza at 1am","Your grandma's cooking","Ice cream on the first sunny day","The last bite of something perfect","Fresh fries straight from the bag","Cold watermelon"]),
 ...rows("touch", ["Clean sheets","A warm blanket on a cold night","Taking off your shoes after a long day","Sun on your face in winter","A really good hug","Cold pillow side","Warm sand under your feet","A hot shower after rain"]),
 ...rows("sight", ["Golden hour light through a window","The city at night from above","Snow falling under a streetlight","An empty road at sunrise","Stars with no light pollution","Fog over a field","The perfect frame through your camera","A sunset that turns everything pink"]),
 ...rows("feeling", ["Finishing a project you're proud of","Cancelled plans when you wanted to stay in","Realising it's Friday","Someone remembering your name","A perfect inside joke","Nailing something on the first try","Getting a text from the right person","Waking up and realising you can sleep more"])
], true);
newPool("fears", "Small fears", "Which would freak you out more?", [
 ...rows("social", ["Waving back at someone who wasn't waving at you","Your voice cracking in a presentation","Being the only one who dressed up","Saying 'you too' when the waiter says enjoy your meal","Everyone going quiet when you walk in","Your screen being shared at the wrong moment","Forgetting someone's name mid-conversation"]),
 ...rows("failure", ["Your project crashing right before the deadline","Trying hard and still coming last","Your work getting no views at all","Failing at the thing you're known for","A teacher reading out your bad grade","Never finishing the thing you started","Someone younger being better than you"]),
 ...rows("unknown", ["A knock at the door at 3am","A text from an unknown number saying 'I know'","Hearing your name when you're home alone","A shape in the corner of a dark room","Footsteps upstairs when nobody's home","Your phone taking a photo by itself","A voicemail with only breathing"]),
 ...rows("alone", ["Everyone forgetting your birthday","Being left out of the group chat","Sitting alone at lunch","Your best friend getting a new best friend","Nobody replying to your message","Being the last one picked","Moving somewhere you know no one"]),
 ...rows("control", ["Your phone dying on a night out","Missing the last train home","Losing your keys in the dark","Being stuck in a lift","Your laptop updating mid-project","Not knowing what's going to happen next","Someone else driving too fast"]),
 ...rows("body", ["Deep water under you","Standing on a glass floor","A spider on your pillow","A wasp in the car","Turbulence on a plane","A dentist drill sound","Walking past a really big dog"])
], true);

// ---------- Insights from the outside-the-box decks ----------
INSIGHTS.push(
 (h) => { const g = h.dir("mv_genre"), e = h.dir("mv_end"); return g && e && Math.abs(g.s) >= 0.2 && Math.abs(e.s) >= 0.2
   && `If your life were a film, you'd want a **${g.s > 0 ? "comedy" : "drama"}** with a **${e.s > 0 ? "happy" : "bittersweet"}** ending.`; },
 (h) => neg(h.dir("tm_now"), 0.3)
   && "You'd rather capture a moment than just live it. That's the filmmaker in you, and it means some of your best memories are ones you watched through a screen.",
 (h) => pos(h.dir("on_reach")) && neg(h.dir("pl_known"))
   && "Online you want reach, but in another life you'd choose being unknown and free. You probably want your work to be famous more than yourself.",
 (h) => pos(h.dir("tm_dir")) && pos(h.dir("tm_mem"))
   && "You'd rather look back than ahead, and you'd keep every memory, even the bad ones. Your past matters to you more than you probably show.",
 (h) => { const f = h.rank("fears"), j = h.rank("smalljoys"); return f.length >= 3 && j.length >= 3
   && `Your small fears are mostly about **${f[0][0]}**, and your easiest joys come through **${j[0][0]}**.`; }
);
