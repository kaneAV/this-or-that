// More love & romance: 5 question decks (flirting, heartbreak, real life, scenarios, what-ifs)
// and 10 option decks (red/green flags, sweet words, pick-up lines, couples, romance movies, love songs,
// proposals, weddings, romance through the ages). Kept PG.

Object.assign(AX, {
  fl_bold:["Flirting style","bold and direct","subtle and playful","flirt"],
  fl_charm:["Charm","making them laugh","making them feel seen","flirt"],
  fl_signal:["Reading signals","asking straight out","decoding hints","flirt"],
  hb_cope:["Getting over someone","feeling it all","distracting yourself","heartbreak"],
  hb_contact:["After a breakup","staying friends","cutting contact","heartbreak"],
  lr_money:["Money as a couple","keeping it separate","sharing it all","lovelife"],
  lr_social:["Social life as a couple","mostly together","mostly with your own friends","lovelife"],
  lr_phone:["Phones in love","open phones","private phones","lovelife"],
  lr_home:["Home life together","routines and clear roles","going with the flow","lovelife"]
});
Object.assign(SECTION, { flirt:"Crushes & flirting", heartbreak:"Heartbreak & moving on", lovelife:"Love in real life", lovescen:"Love scenarios", lovewhatif:"Love what-ifs" });
Object.assign(TEASER, { flirt:"Hints, DMs, confessions", heartbreak:"Sad songs or the gym?", lovelife:"Bills, phones, chores, blankets", lovescen:"What would you actually do?", lovewhatif:"Soulmate timers, robots, time travel" });
Object.assign(PROMPT, { flirt:"With a crush, would you rather…", heartbreak:"After heartbreak, would you rather…", lovelife:"As a couple, would you rather…", lovescen:"What would you do?", lovewhatif:"Would you rather…" });
{
  const i = DECK_GROUPS.findIndex((g) => g[0] === "Love & romance");
  DECK_GROUPS.splice(i, 1,
    ["Love & romance", ["romance","deeplove","flirt","heartbreak","lovelife","lovescen","lovewhatif","love"]],
    ["Love: your type", ["lovelang","partner","greenflags","redflags","lines","pickup","dates"]],
    ["Love: stories & songs", ["lovesongs","romcoms","couples","proposals","weddings","loveeras"]]);
}

// ---------- Crushes & flirting ----------
addQ("fl_bold", [
 "Tell your crush you like them|Drop hints for weeks",
 "Ask for their number in person|Follow them and hope they notice",
 "Compliment them directly|Tease them a little",
 "Say you'd like to take them out|Say you should hang out sometime",
 "Hold eye contact|Look away and smile",
 "Send a clear DM|React to their stories and wait",
 "Sit next to them on purpose|Hope you end up nearby",
 "Confess with flowers|Confess with a meme"
]);
addQ("fl_charm", [
 "Make them laugh until it hurts|Remember something small they said weeks ago",
 "Be the funniest person in the room|Be the best listener in the room",
 "Witty banter|A sincere compliment",
 "Send a funny meme|Send a song that reminds you of them",
 "Joke about the awkward moment|Admit you're nervous",
 "Win them over with charm|Win them over with honesty",
 "A playful nickname|Saying their name softly",
 "Impress them|Understand them"
]);
addQ("fl_signal", [
 "Just ask if they like you|Read their texts ten times for clues",
 "Figure it out yourself|Ask their friends",
 "Clear words|Body language",
 "Ask what you are|Let actions show it",
 "Get a straight answer|Overthink every text",
 "Ask them out and risk it|Wait for a sign that may never come",
 "A clear no|Never knowing",
 "Say it in person|Say it over text"
]);
addQ(null, [
 "A crush on a friend|A crush on a stranger",
 "Have a secret admirer|Be someone's secret admirer",
 "Your crush finds your old embarrassing posts|Your crush hears you sing in the shower",
 "Accidentally like their photo from 2019|Accidentally send them a text that was about them",
 "One crush that lasts years|A new crush every month",
 "A love letter in your locker|A sweet message at midnight",
 "Be asked out in front of everyone|Be asked out privately",
 "Your crush likes you back but moves away|Your crush never likes you back but stays",
 "Butterflies every time you see them|Total calm around them",
 "Your crush finds out you like them|Take it to your grave"
], "flirt");

// ---------- Heartbreak & moving on ----------
addQ("hb_cope", [
 "Cry it out to sad songs|Hit the gym and stay busy",
 "Talk about it with friends for hours|Not talk about it at all",
 "Write a letter you never send|Delete every photo",
 "Let yourself be sad for a month|Push through and act normal",
 "Rewatch old memories|Lock them away",
 "Take time alone|Go out every night",
 "Journal about it|Throw yourself into a project",
 "Feel the whole heartbreak|Numb it and move on"
]);
addQ("hb_contact", [
 "Stay friends with your ex|Never speak again",
 "Keep following them|Unfollow everywhere",
 "Return their things in person|Leave them at their door",
 "Talk it through after the breakup|A clean break, no talk",
 "Still wish them happy birthday|Let birthdays pass",
 "Be fine seeing them with someone new|Never want to know",
 "Keep the gifts|Give them all back",
 "Meet for closure|Find closure on your own"
]);
addQ(null, [
 "Be dumped by text|Be dumped in public",
 "Know exactly why it ended|Never know why",
 "Get back together after a year|Meet someone new after a year",
 "Your ex dates your friend|Your ex moves to another country",
 "Be the one who ended it|Be the one who got left",
 "Heal fast but forget the lessons|Heal slowly but grow a lot",
 "Have a breakup song written about you|Write one about them",
 "Jump into something new|Stay single for a year",
 "Keep one photo|Keep nothing",
 "Friends who can't stand your ex|Friends who stay neutral",
 "Your ex regrets it|Your ex is genuinely happy",
 "Run into your ex looking your best|Never run into them",
 "A dramatic movie breakup|A quiet, kind ending",
 "Forget the whole relationship|Remember all of it, good and bad",
 "Fall in love again quickly|Take years to trust again",
 "Get an I-miss-you text from them|Never hear from them again"
], "heartbreak");

// ---------- Love in real life ----------
addQ("lr_money", [
 "Split every bill 50/50|Pay for whatever, it evens out",
 "Separate bank accounts|A joint account",
 "Take turns paying for dates|Whoever pays, pays",
 "Save for your own goals|Save for shared goals",
 "Never talk about how much you earn|Know exactly what each other earns",
 "Make your own money decisions|Decide every big purchase together",
 "Pay for yourself on the first date|Treat each other"
]);
addQ("lr_social", [
 "Go to every party together|Go to some alone",
 "Couple friends|Keep your own friend groups",
 "Every holiday as a couple|Some holidays with your friends",
 "Merge your group chats|Keep them separate",
 "Bring them to everything|Keep some things just yours",
 "Double dates|Nights out with your own friends",
 "Shared hobbies|Separate hobbies"
]);
addQ("lr_phone", [
 "Know each other's passcodes|Keep phones private",
 "Feel free to read each other's messages|Never look",
 "Share locations all the time|Share only when needed",
 "Post each other often|Keep couple stuff offline",
 "Follow each other everywhere|Keep some accounts to yourself",
 "Phones face up on the table|Phones away",
 "Answer every call from them|Call back later"
]);
addQ("lr_home", [
 "A cleaning schedule|Clean when it bothers someone",
 "Cook together every night|Whoever's hungry cooks",
 "Plan the week together|Wing it",
 "A fixed weekly date night|Dates whenever it feels right",
 "Divide chores clearly|Do whatever needs doing",
 "Go to bed at the same time|Keep your own rhythms",
 "A tidy, designed home|A cosy, messy home"
]);
addQ(null, [
 "Move in together after six months|Move in after three years",
 "A partner who snores|A partner who steals the blanket",
 "Argue about dishes|Argue about plans",
 "Meet their parents early|Meet them much later",
 "A partner who's always early|A partner who's always late",
 "Adopt a pet together soon|Wait until you're sure",
 "Matching pyjamas|Absolutely not",
 "Celebrate every month together|Only celebrate the years"
], "lovelife");

// ---------- Love scenarios ----------
addQ(null, [
 "Your crush asks you out on your best friend's birthday: go on the date|Go to the birthday",
 "Your partner forgot your birthday: tell them it hurt|Act fine and see if they notice",
 "You find out a friend secretly likes your partner: talk to them|Quietly keep an eye on it",
 "Your date is 40 minutes late: leave|Stay and hear them out",
 "You both reach for the bill: let them pay|Insist on paying",
 "Your partner gets a dream offer abroad: tell them to go|Ask them to stay",
 "Your ex texts I miss you at 2am: reply|Leave it on read",
 "Your crush posts a photo with someone else: ask about it|Quietly move on",
 "A first date is going badly: leave politely early|Stick it out",
 "Your partner cooks something terrible: be honest|Eat it and smile",
 "They say I love you and you're not sure yet: say it back|Say you need a little time",
 "Your friend's partner flirts with you: tell your friend|Shut it down and stay quiet",
 "Your partner wants a huge anniversary party: go along with it|Ask for something small",
 "Your parents don't like your partner: defend them|Hear your parents out",
 "A heart-emoji name lights up your partner's phone: ask|Let it go",
 "Your date is rude to the waiter: end it there|Give one more chance",
 "Your partner says they need space: give it completely|Ask how long",
 "You overhear that your crush likes you: act on it|Wait for them to say it",
 "Your partner loves a show you can't stand: watch it with them|Find something else to share",
 "You want to live in different cities: try long distance|Pick one city together",
 "Your best friend starts dating your ex: be happy for them|Tell them it hurts",
 "Your partner sends a long emotional text: reply with a long text|Call them right away",
 "Your crush is really shy: make the first move|Give them time",
 "You lost the anniversary gift: confess|Improvise something new",
 "Your partner wants to move in after two months: yes|Not yet",
 "Your partner is jealous of your friend: reassure them|Ask them to trust you",
 "Someone confesses they like you and you don't feel it: say so kindly right away|Take time to answer",
 "Your partner proposes in public: say yes on the spot|Ask to talk somewhere private",
 "Your date only talks about themselves: point it out|Let it go",
 "Their family invites you on a week-long trip: go|Make an excuse",
 "You catch feelings for your best friend: tell them|Protect the friendship"
], "lovescen");

// ---------- Love what-ifs ----------
addQ(null, [
 "Date someone from 100 years in the past|Date someone from 100 years in the future",
 "Fall in love with a robot who truly loves you|Never fall in love at all",
 "A red string that shows you your soulmate|Find love with no hints at all",
 "Read your partner's mind once a year|Have them read yours once a year",
 "Fall in love in a parallel universe|Fall in love in this one, but later",
 "A love potion that works on anyone|Real love that might never happen",
 "Live the same perfect date on repeat|Never have the same date twice",
 "Swap bodies with your partner for a day|Swap memories for a day",
 "Know the exact day you'll meet your soulmate|Be surprised",
 "Your soulmate is your rival right now|Your soulmate is a total stranger",
 "Fall in love with a ghost|Fall in love with a time traveller",
 "A relationship where you can only write|A relationship where you can only speak",
 "A timer on your wrist counting down to your soulmate|No timer",
 "See the moment your partner fell for you|See the two of you growing old",
 "Fall in love on a space station|Fall in love on a desert island",
 "Live a love story written by Shakespeare|Live one written by an animation studio",
 "Your love story narrated by a famous voice|Your love story filmed as a documentary",
 "A text from your future partner today|A letter from them in ten years",
 "Your crush hears your thoughts for a day|You hear theirs for a day",
 "Meet your soulmate as a child|Meet them at 30",
 "Date someone famous|Be the famous one",
 "A partner who's a superhero|Be the superhero yourself",
 "Fall in love inside a video game|Fall in love inside a cartoon",
 "Live 300 years with one love|Live 80 years with three loves",
 "Only speak in love songs|Only speak in poetry",
 "A pet that tells you if someone loves you|Find out yourself",
 "Your partner is secretly royalty|Your partner is secretly a spy",
 "Time freezes whenever you kiss|Music plays whenever you hug",
 "Undo one argument|Relive one perfect moment",
 "Meet your future kids from the future|Meet your future partner from the future",
 "Fall for someone you've only met in dreams|Fall for someone you meet tomorrow",
 "A love written in the stars|A love you write yourself",
 "Get married in zero gravity|Get married underwater",
 "A soulmate in another country|A soulmate next door",
 "Know your partner's past lives|Know your future together",
 "Love that glows when it's real|Love you have to trust"
], "lovewhatif");

// ---------- option decks ----------
newPool("redflags", "Red flags", "Which is the bigger red flag?", [
 ...rows("dishonesty", ["Lies about small things","Hides their phone","Has a secret account","Exaggerates every story","Never admits a mistake"]),
 ...rows("control", ["Tells you what to wear","Checks your location constantly","Wants you to drop your friends","Makes every decision","Gets angry when you're busy"]),
 ...rows("disrespect", ["Rude to waiters","Makes fun of you in front of others","Constantly trashes their exes","Ignores your boundaries","Interrupts you all the time"]),
 ...rows("flakiness", ["Cancels plans last minute","Takes days to reply","Never makes plans","Always late","Forgets important dates"]),
 ...rows("immaturity", ["Can't handle any criticism","Gives the silent treatment","Blames everyone else","Tries to make you jealous on purpose","Sulks when they don't get their way"]),
 ...rows("selfishness", ["Only talks about themselves","Never asks how you are","Always picks the restaurant","Doesn't celebrate your wins","Only reaches out when they need something"]),
 ...rows("jealousy", ["Jealous of your friends","Upset when you talk to anyone","Goes through your followers","Needs constant proof you care"]),
 ...rows("habits", ["Never cleans up","Poor hygiene","Always on their phone","Spends money recklessly","No goals at all"])
], true);

newPool("greenflags", "Green flags", "Which is the bigger green flag?", [
 ...rows("kindness", ["Kind to animals","Polite to strangers","Gentle with kids","Checks in when you're sick","Shares their food"]),
 ...rows("communication", ["Says what they feel","Apologises properly","Asks instead of assuming","Talks problems through calmly","Texts back when they say they will"]),
 ...rows("reliability", ["Always on time","Keeps every promise","Remembers what you told them","Shows up when it matters","Plans ahead with you in mind"]),
 ...rows("support", ["Hypes your wins","Comes to your events","Supports your dreams","Listens without trying to fix","Stays calm when you're stressed"]),
 ...rows("respect", ["Respects your no","Gives you space when you need it","Likes your friends","Never pressures you","Treats your family well"]),
 ...rows("effort", ["Plans surprise dates","Learns your favourite things","Makes time even when busy","Writes you little notes","Gets into your hobbies"]),
 ...rows("growth", ["Works on themselves","Admits when they're wrong","Reads and stays curious","Has their own goals","Learns from arguments"]),
 ...rows("humour", ["Laughs at themselves","Makes bad days better","Gets silly with you in public"])
], true);

newPool("lines", "Sweet words", "Which would melt you more?", [
 ...rows("simple", ["“I'm glad you exist”","“I saved you the last bite”","“Text me when you're home”","“Seeing you happy makes me happy”","“I missed you”"]),
 ...rows("poetic", ["“You're my favourite place to be”","“Of all the timelines, I'm glad I'm in this one with you”","“You feel like a song I already know”","“I'd find you in every universe”","“The stars look jealous tonight”"]),
 ...rows("funny", ["“I'd share my fries with you, and I don't share fries”","“You're the reason I check my phone 40 times a day”","“I like you more than pizza, and that's saying a lot”","“You're my favourite notification”","“I'd even let you pick the music in the car”"]),
 ...rows("deep", ["“You make me want to be better”","“I feel safe with you”","“You see parts of me nobody else does”","“I don't have to pretend around you”","“You're my calm”"]),
 ...rows("devoted", ["“I'll always choose you”","“I'm not going anywhere”","“Whatever happens, we'll figure it out together”","“I'd wait for you”","“You're my person”"]),
 ...rows("proud", ["“I'm so proud of you”","“I showed everyone your work”","“You're going to do amazing things”","“Watching you do what you love is my favourite thing”"])
], true);

newPool("pickup", "Pick-up lines", "Which line would actually work on you?", [
 ...rows("cheesy", ["Are you a magician? Whenever I look at you, everyone else disappears","Do you have a map? I keep getting lost in your eyes","Do you believe in love at first sight, or should I walk by again?","If you were a vegetable, you'd be a cute-cumber","Are you a parking ticket? You've got fine written all over you"]),
 ...rows("nerdy", ["Are you made of copper and tellurium? Because you're Cu-Te","You must be the square root of -1, because you can't be real","Are you a keyboard? Because you're just my type","Are you Wi-Fi? Because I'm feeling a connection","Is your name Google? You have everything I've been searching for","You must be a 90-degree angle, because you're looking right"]),
 ...rows("smooth", ["I was going to wait for the right moment, but you seem like the right moment","I don't usually do this, but I'd regret not saying hi","You have a really nice laugh, I heard it from across the room","I think we'd make a great team"]),
 ...rows("punny", ["Are you a bank loan? Because you've got my interest","I'm not a photographer, but I can picture us together","Are you French? Because Eiffel for you","If you were a fruit, you'd be a fineapple","Are you a cat? Because I'm feline a connection","Do you like raisins? How about a date?"]),
 ...rows("honest", ["Hi, I'm nervous, but I really wanted to talk to you","I think you're cute. That's it, that's the line","I've wanted to say hi for weeks","Would you like to get a coffee with me sometime?","I liked your story. Want to see that movie together?"])
], true);

newPool("couples", "Fictional couples", "Whose love story would you rather have?", [
 ...rows("sweet", ["Carl & Ellie (Up)","Jim & Pam (The Office)","Marshall & Lily (How I Met Your Mother)","Shrek & Fiona","Aang & Katara (Avatar)","Jake & Amy (Brooklyn Nine-Nine)","Chandler & Monica (Friends)","Leslie & Ben (Parks and Recreation)","Rapunzel & Flynn (Tangled)","WALL-E & EVE","Anna & Kristoff (Frozen)"]),
 ...rows("epic", ["Jack & Rose (Titanic)","Han & Leia (Star Wars)","Aragorn & Arwen","Westley & Buttercup (The Princess Bride)","Tony & Pepper (Iron Man)","Peter Parker & MJ","Katniss & Peeta (The Hunger Games)","Belle & the Beast"]),
 ...rows("bittersweet", ["Romeo & Juliet","Mia & Sebastian (La La Land)","Jesse & Céline (Before Sunrise)","Joel & Clementine (Eternal Sunshine)","Noah & Allie (The Notebook)","Hazel & Gus (The Fault in Our Stars)","Jon Snow & Ygritte"]),
 ...rows("slow burn", ["Elizabeth & Darcy (Pride & Prejudice)","Ron & Hermione (Harry Potter)","Sophie & Howl (Howl's Moving Castle)","Mulan & Shang","Kaguya & Shirogane (Kaguya-sama)","Ryuji & Taiga (Toradora!)"]),
 ...rows("chaotic", ["Ross & Rachel (Friends)","Gomez & Morticia Addams","Mr. & Mrs. Smith","Barney & Robin (How I Met Your Mother)","Loid & Yor (Spy x Family)"]),
 ...rows("anime", ["Taki & Mitsuha (Your Name)","Kousei & Kaori (Your Lie in April)","Hori & Miyamura (Horimiya)"]),
 ...rows("classic", ["Homer & Marge (The Simpsons)","Ariel & Eric (The Little Mermaid)","Tiana & Naveen (The Princess and the Frog)","Danny & Sandy (Grease)","Johnny & Baby (Dirty Dancing)"])
], true);

newPool("romcoms", "Romance movies", "Which romance movie would you rather watch on a date night?", [
 ...rows("classic", ["The Notebook|The Notebook (2004 film)","Titanic|Titanic (1997 film)","Pride & Prejudice|Pride & Prejudice (2005 film)","Notting Hill|Notting Hill (film)","When Harry Met Sally...","Pretty Woman","Sleepless in Seattle","You've Got Mail","Dirty Dancing","Grease|Grease (film)","Moonstruck","Romeo + Juliet|Romeo + Juliet"]),
 ...rows("comedy", ["Crazy, Stupid, Love","10 Things I Hate About You","The Proposal|The Proposal (2009 film)","Crazy Rich Asians|Crazy Rich Asians (film)","Love Actually","The Holiday","Anyone but You","Clueless|Clueless (film)","She's the Man","Set It Up","Silver Linings Playbook","Mamma Mia!|Mamma Mia! (film)"]),
 ...rows("modern", ["La La Land","About Time|About Time (2013 film)","To All the Boys I've Loved Before|To All the Boys I've Loved Before (film)","Love, Rosie|Love, Rosie (film)","Past Lives|Past Lives (film)","Her|Her (film)","Call Me by Your Name|Call Me by Your Name (film)","Love & Basketball"]),
 ...rows("sad", ["The Fault in Our Stars|The Fault in Our Stars (film)","A Walk to Remember","Me Before You|Me Before You (film)","The Vow|The Vow (2012 film)","Dear John|Dear John (film)","Eternal Sunshine of the Spotless Mind","500 Days of Summer"]),
 ...rows("indie", ["Before Sunrise","Before Sunset","Lost in Translation|Lost in Translation (film)","Amélie","In the Mood for Love","The Shape of Water"]),
 ...rows("animated", ["Your Name","Weathering with You","Up|Up (2009 film)","Shrek","Beauty and the Beast|Beauty and the Beast (1991 film)","Tangled","Howl's Moving Castle"])
]);

newPool("lovesongs", "Love songs", "Which love song would you rather slow dance to?", [
 ...rows("r&b", ["Adorn – Miguel","Best Part – Daniel Caesar","Get You – Daniel Caesar","Love On Top – Beyoncé","Crazy in Love – Beyoncé","Leave the Door Open – Silk Sonic","All of Me – John Legend","Ordinary People – John Legend","Earned It – The Weeknd","Die For You – The Weeknd","Snooze – SZA","Pink + White – Frank Ocean","Thinkin Bout You – Frank Ocean","Location – Khalid"]),
 ...rows("pop", ["Perfect – Ed Sheeran","Thinking Out Loud – Ed Sheeran","Lover – Taylor Swift","Love Story – Taylor Swift","Enchanted – Taylor Swift","Until I Found You – Stephen Sanchez","Die With A Smile – Lady Gaga","Just the Way You Are – Bruno Mars","Marry You – Bruno Mars","Golden Hour – JVKE","Sweet Creature – Harry Styles","Adore You – Harry Styles","Birds of a Feather – Billie Eilish","A Thousand Years – Christina Perri","Say You Won't Let Go – James Arthur","Lucky – Jason Mraz","Yellow – Coldplay"]),
 ...rows("classic", ["Can't Help Falling in Love – Elvis Presley","At Last – Etta James","Unchained Melody – The Righteous Brothers","Stand by Me – Ben E. King","Your Song – Elton John","Wonderful Tonight – Eric Clapton","Something – The Beatles","My Girl – The Temptations","I Will Always Love You – Whitney Houston","Fly Me to the Moon – Frank Sinatra","La Vie en rose – Édith Piaf","Let's Stay Together – Al Green","Lovely Day – Bill Withers"]),
 ...rows("indie", ["Sweater Weather – The Neighbourhood","Apocalypse – Cigarettes After Sex","Sunflower – Rex Orange County","Lover Is a Day – Cuco","Space Song – Beach House","Cherry Wine – Hozier","Electric Love – BØRNS","Riptide – Vance Joy","I Wanna Be Yours – Arctic Monkeys","Lovers Rock – TV Girl","Heather – Conan Gray"]),
 ...rows("heartbreak", ["Someone Like You – Adele","Happier – Ed Sheeran","drivers license – Olivia Rodrigo","The Night We Met – Lord Huron","Let Her Go – Passenger","Too Good at Goodbyes – Sam Smith","Lose You to Love Me – Selena Gomez"]),
 ...rows("german", ["Ich lass für dich das Licht an – Revolverheld","Halt dich an mir fest – Revolverheld","Wenn sie tanzt – Max Giesinger","Ohne dich – Münchener Freiheit","Küssen verboten – Die Prinzen"])
]);

newPool("proposals", "Dream proposals", "Which proposal would you rather have?", [
 ...rows("private", ["On a quiet beach at sunset","At home over your favourite dinner","On a snowy night walk","In a cosy cabin by the fire","No proposal, you just decide together"]),
 ...rows("classic", ["In front of the Eiffel Tower","In the place you first met","On a rooftop under fairy lights","On a boat at sunset","In a field of flowers"]),
 ...rows("public", ["At a concert of your favourite artist","With a flash mob","At a big family gathering","Written in the sky by a plane","On the big screen at a game"]),
 ...rows("adventurous", ["On a mountain top after a hike","In a hot-air balloon","Under the northern lights","At the end of a long road trip","Underwater while diving","In Tokyo at night"]),
 ...rows("quirky", ["Inside a video game","At the end of a scavenger hunt","In a photo booth","Hidden in a book they read to you"])
], true);

newPool("weddings", "Dream weddings", "Which wedding would you rather have?", [
 ...rows("intimate", ["A small beach wedding at sunset","A courthouse wedding, then a big dinner","A garden wedding with fairy lights","A rooftop wedding in the city","A lake wedding with a boat exit","A backyard wedding with family","A sunrise wedding","A tiny wedding with two witnesses","A wedding where you first met"]),
 ...rows("grand", ["A huge party with 300 guests","A castle wedding","A destination wedding in Italy","A wedding on a yacht","A wedding in a museum","A ballroom wedding with a live band","A black-tie wedding"]),
 ...rows("adventurous", ["Eloping on a mountain","A forest wedding","A wedding under cherry blossoms in Japan","A winter wedding in the snow","A desert wedding under the stars","No wedding, just a big trip"]),
 ...rows("traditional", ["A classic church wedding","A barn wedding in the countryside","A wedding full of family customs"]),
 ...rows("quirky", ["A Las Vegas wedding","A themed wedding based on your favourite film","A wedding at a festival","A wedding in a library","A wedding with a food-truck feast"])
], true);

newPool("loveeras", "Romance through the ages", "Which era's romance would you rather live?", [
 ...rows("classic", ["Regency balls and secret glances","Victorian love letters sealed with wax","Renaissance Florence and painted portraits","Pen pals writing across oceans","Love telegrams in 1900","Letters across the world in the 1940s"]),
 ...rows("glam", ["Roaring Twenties jazz-club dates","Paris cafés in the 1920s","Hollywood golden-age premieres"]),
 ...rows("retro", ["1950s diner milkshakes for two","A 1960s road trip in a convertible","Summer of love in 1969","1970s disco nights","Roller-rink dates","1980s mixtape romance","1990s calls on the landline","Wild West saloon dances"]),
 ...rows("digital", ["2000s MSN Messenger flirting","Y2K flip-phone texting","2010s Snapchat streaks","Today's dating apps"]),
 ...rows("ancient", ["Medieval knights and serenades","Poetry and festivals in ancient Rome","Festival nights in Edo Japan","Love at sea in the age of pirates"]),
 ...rows("future", ["VR dates across the world in 2050","Romance on a space colony in 2200"])
], true);
