// v1.9 tripling, part 2: Personality (self-view, everyday situations, social battery, pressure, inner voice,
// drive, mind, petty side). First option = the axis's first pole. Everyday = "Situation: choice|choice".

// ---------- How you see yourself ----------
addQ("sv_direct", [
 "If a friend's plan is bad, I tell them|If a friend's plan is bad, I help anyway",
 "I'd rather have one awkward talk than months of tension|I'd rather keep the vibe nice",
 "My face shows what I think|I keep a polite face",
 "I correct people when they're wrong|I let small mistakes slide",
 "I say no straight away|I say maybe and hope it goes away",
 "People ask me for brutal opinions|People ask me for comfort",
 "I'd tell a teacher their test was unfair|I'd complain only to friends",
 "Arguments don't scare me|I avoid arguments when I can"
]);
addQ("sv_new", [
 "I rearrange my room often|My room has looked the same for years",
 "New apps excite me|New apps annoy me",
 "I'd move cities for fun|I'd only move if I had to",
 "I like meeting new people at random|I like my familiar faces",
 "I order the special|I order my usual",
 "I get bored of songs fast|I can loop one song for months",
 "Surprises make my day|Surprises stress me out",
 "I change my style every year|I've had my style for ages"
]);
addQ("sv_plan", [
 "My calendar is full of plans|My calendar is mostly empty",
 "I pack days early|I pack the morning I leave",
 "I have a list for everything|I keep it all in my head",
 "I know what I'm doing next summer|I'll decide next summer",
 "I'm early to things|I arrive exactly on time or a bit late",
 "I budget my money|I check my balance and hope",
 "I start projects with a plan|I start projects and see where they go",
 "Last-minute changes bother me|Last-minute changes are fun"
]);
addQ("sv_logic", [
 "I decide with my brain|I decide with my gut",
 "A good argument changes my mind|A good story changes my mind",
 "I explain my choices with reasons|I explain my choices with 'it felt right'",
 "I'd rather be right|I'd rather be understood",
 "In an argument I bring evidence|In an argument I bring how it made me feel",
 "I analyse a sad film|I just feel a sad film",
 "I stay calm in a debate|I get fired up in a debate",
 "People call me rational|People call me sensitive"
]);
addQ("sv_people", [
 "Group projects energise me|Group projects drain me",
 "I talk to strangers easily|I need time to warm up",
 "I'm happiest at parties|I'm happiest at home",
 "I'd hate to eat alone|I enjoy eating alone",
 "I make friends wherever I go|I keep a small circle",
 "A weekend alone sounds boring|A weekend alone sounds perfect",
 "I love being in a team|I prefer working solo",
 "I phone friends just to chat|I only call when I need to"
]);
addQ("sv_honest", [
 "I'd tell a friend their crush isn't into them|I'd let them keep hoping",
 "I don't lie even to get out of trouble|I'll lie to get out of trouble",
 "I admit when I haven't done my homework|I make up an excuse",
 "I'd give back extra change every time|I'd keep it sometimes",
 "My compliments are always real|I give fake compliments to be nice",
 "I'd tell my parents where I really was|I'd tell them a softer version",
 "I'd confess to breaking something|I'd hope nobody notices",
 "I can't keep a straight face when lying|I'm a decent liar when needed"
]);
addQ("sv_risk", [
 "I'd try skydiving|I'd watch the video instead",
 "I take dares|I turn down dares",
 "I'd quit something safe for a dream|I'd keep the safe thing",
 "I like fast rides|I like calm rides",
 "I'd spend all my savings on a big idea|I'd keep a safety cushion",
 "I'm first to jump in the lake|I'm last, after checking the temperature",
 "I go for it, then think|I think, then maybe go for it",
 "Risky choices excite me|Risky choices worry me"
]);
addQ("sv_lead", [
 "In group projects I end up in charge|In group projects I do my part",
 "I decide where the group eats|I'm happy with whatever",
 "People look at me when there's a problem|I look at someone else when there's a problem",
 "I'd love being team captain|I'd rather be a reliable player",
 "I organise the group chat plans|I just show up",
 "I give instructions|I follow them well",
 "I'd run for class rep|I'd vote for someone else",
 "I'm the one who starts the game|I'm the one who joins in"
]);
addQ("sv_open", [
 "Friends always know my mood|Friends often can't tell how I feel",
 "I talk about my feelings easily|I keep feelings to myself",
 "My stories are personal|My stories are about other things",
 "I tell people about my crush|I tell nobody",
 "My social media shows the real me|My social media shows a version of me",
 "I cry in front of friends|I cry alone",
 "People know my secrets|People know very little about me",
 "I'm easy to read|I'm a mystery even to close friends"
]);
addQ("sv_cool", [
 "Exams don't make me panic|Exams make my heart race",
 "In an emergency I stay calm|In an emergency I freeze or panic",
 "Bad news doesn't knock me over|Bad news hits me hard",
 "I can perform on stage without shaking|My hands shake on stage",
 "I sleep fine before big days|I lie awake before big days",
 "Criticism slides off me|Criticism stays with me for days",
 "I'm calm in an argument|I get flustered in an argument",
 "I don't cry at films|I cry at films"
]);
addQ("sv_indep", [
 "I fix my problems alone|I ask friends for help",
 "I like going places by myself|I like going places with someone",
 "I make decisions without asking anyone|I like to check with people first",
 "I can be happy without a partner|I feel better with someone",
 "I don't need advice|I love getting advice",
 "I'd travel the world alone|I'd only travel with friends",
 "I rarely text people when I'm sad|I message friends when I'm sad",
 "I'd rather struggle than ask|I'd rather ask than struggle"
]);
addQ("sv_forgive", [
 "I forget fights quickly|I remember every fight",
 "I give second chances|I don't give second chances",
 "I accept apologies easily|I need time before accepting an apology",
 "I don't keep score with friends|I keep track of who owes what",
 "I can be friends with someone who hurt me|I keep my distance after being hurt",
 "I let go of embarrassing moments others caused|I never forget them",
 "I don't hold onto old drama|Old drama still annoys me",
 "I believe people change|I believe people show who they are once"
]);

// ---------- Everyday situations ----------
addQ("bh_speak", [
 "A classmate takes credit for your idea: call it out|Let it go",
 "The person behind you at the cinema keeps talking: ask them to stop|Put up with it",
 "A friend keeps borrowing your charger and not returning it: ask for it back|Buy a new one",
 "Someone spoils a show in the group chat: say something|Mute the chat",
 "Your teacher mispronounces your name: correct them|Answer to it anyway",
 "Someone is blasting music on the bus: ask them to turn it down|Put your headphones in",
 "A shop overcharges you by €2: point it out|Let it go",
 "Your friend is always late: tell them it bothers you|Just plan around it",
 "Someone sits in your reserved seat on the train: ask them to move|Sit somewhere else",
 "A friend copies your outfit: say something|Take it as a compliment",
 "Your sibling uses your stuff without asking: confront them|Sigh and move on",
 "A waiter forgets your drink: remind them|Go without",
 "A classmate keeps kicking your chair: tell them to stop|Move your chair",
 "Your friend makes fun of your music: defend it|Laugh it off",
 "Someone takes the last parking spot you were waiting for: say something|Drive on",
 "Your group leaves you out of a photo: point it out|Pretend you didn't notice"
]);
addQ("bh_help", [
 "Someone drops their shopping on the street: help pick it up|Keep walking",
 "A kid is lost in the supermarket: help them find their parent|Tell a staff member and leave",
 "Someone is struggling with a heavy suitcase on stairs: offer to carry it|Walk past",
 "A classmate is crying in the hallway: ask if they're okay|Give them privacy",
 "Two strangers start arguing loudly: step in to calm them|Stay out of it",
 "Someone's card is declined and they're short €3: cover it|Look away",
 "A tourist looks confused at the map: offer directions|Let them figure it out",
 "Someone collapses on the bus: help right away|Wait for someone else to help",
 "A dog is running loose on a busy road: try to catch it|Call someone",
 "A friend is being pressured to do something: step in|Let them decide",
 "Someone is left out at a party: bring them into your group|Let them be",
 "An old neighbour struggles with their bins: take them out|Leave it",
 "A new student can't find their classroom: walk them there|Point vaguely",
 "Someone's being filmed without wanting it: say something|Ignore it",
 "A cyclist falls off their bike: stop and help|Keep going",
 "A stranger asks you to watch their bag for a minute: agree|Say you're in a rush"
]);
addQ("bh_lead", [
 "Your group can't decide where to eat: pick for everyone|Wait until someone decides",
 "The class trip has no organiser: organise it|Wait for someone else",
 "The football match needs teams: be a captain|Get picked",
 "Your friends want to plan a trip: organise it|Go along with whatever",
 "The fire alarm goes off in class and the teacher is out: guide people out|Follow the crowd",
 "Nobody starts the game night: start it|Wait",
 "Your family is lost on holiday: take the map|Let someone else navigate",
 "The group chat is silent about the birthday: plan the surprise|Chip in when asked",
 "Your team is losing: give a pep talk|Just play harder",
 "A class debate needs a speaker: volunteer|Let someone else",
 "Your friends argue about a film: decide the vote|Stay neutral",
 "The band needs a setlist: write it|Play what they choose",
 "The trip runs late: change the plan|Stick to the old plan",
 "A new club needs a leader: put your name forward|Join as a member",
 "Your friend group is bored: suggest something|Scroll your phone",
 "The video shoot has no direction: take over|Do what you're told"
]);
addQ("bh_new", [
 "A new café opens: try it on day one|Wait for reviews",
 "Your friend invites you to try climbing: go|Say it's not your thing",
 "There's a weird item on the menu: order it|Order your usual",
 "You can join a club you know nothing about: join|Stay with what you know",
 "Someone offers you a strange fruit: try it|Politely decline",
 "Your school offers a trip to a country you've never heard of: sign up|Skip it",
 "A new game everyone ignores comes out: try it|Wait until it's popular",
 "You're offered a seat at a new table at lunch: take it|Stay with your table",
 "There's a dance class at the community centre: go|Stay home",
 "Your town has a new festival: check it out|Stay in",
 "A friend suggests a new genre of music: listen|Stick to your playlist",
 "Your phone offers a big redesign: switch on day one|Keep the old look",
 "You can pick an unusual school subject: pick it|Pick the familiar one",
 "A stranger invites you to a board game night: go|Make an excuse",
 "There's a new route through the park: take it|Take the usual way",
 "Someone offers to teach you to skate: try it|Watch"
]);

// ---------- Social battery ----------
addQ("pe_charge", [
 "A movie night alone|A movie night with friends",
 "A long bath with music|A long dinner with family",
 "A day in nature by yourself|A day at a theme park with friends",
 "Read in a quiet café|Chat in a busy café",
 "Cook for yourself|Cook for a crowd",
 "A silent car ride|A road trip singalong",
 "A morning walk alone|A morning run with a group",
 "Sleep in on Sunday alone|Brunch with friends on Sunday",
 "A rainy afternoon drawing|A rainy afternoon at the arcade",
 "Headphones on the train|Talking on the train",
 "Solo sightseeing|A guided group tour",
 "Your room after school|The park with friends after school",
 "Editing alone all night|Hanging out all night",
 "A lazy day in pyjamas|A busy day out",
 "A walk in the woods alone|A barbecue with everyone",
 "Your own corner at a party|The middle of the dance floor"
]);
addQ("pe_spot", [
 "Give a toast at a wedding|Clap for the toast",
 "Be the face of the class video|Film the class video",
 "Sing the solo|Sing in the choir",
 "Be interviewed on the news|Watch the interview",
 "Have your birthday sung in a restaurant|Have a quiet cake at home",
 "Present the group project|Make the slides",
 "Win an award on stage|Get it in the post",
 "Be the main dancer|Be in the back row",
 "Tell the story to the whole table|Listen to someone tell it",
 "Be the MC of the event|Be in the audience",
 "Stand at the front in the class photo|Stand at the back",
 "Lead the cheer at a match|Cheer with the crowd",
 "Be the host of a podcast|Be the producer",
 "Answer the teacher's question in front of everyone|Whisper it to a friend",
 "Get your photo on the school wall|Take the photo on the school wall",
 "Model the outfit|Design it"
]);
addQ("pe_think", [
 "Brainstorm in a group|Brainstorm in a notebook",
 "Talk through a problem with a friend|Sleep on it",
 "Voice-note your ideas|Write your ideas down",
 "Decide in the conversation|Decide after the conversation",
 "Say your first idea|Say your best idea after a while",
 "Explain your homework to someone to understand it|Read it silently until it clicks",
 "Debate to learn|Read to learn",
 "Call someone when you're confused|Google it alone",
 "Answer quickly in class|Raise your hand once you're sure",
 "Plan a trip by talking it out|Plan it on your own",
 "Narrate your thoughts while gaming|Play silently and focused",
 "Share half-finished ideas|Only share finished ideas",
 "Think while walking with someone|Think while walking alone",
 "React out loud to a film|React inside",
 "Process feelings by talking|Process them by writing",
 "Pitch your idea right away|Polish it before pitching"
]);
addQ("pe_strangers", [
 "Chat with the person next to you on a plane|Watch a film the whole flight",
 "Join a new club|Stick to your current hobbies",
 "Go to a party with mostly new faces|Go to a party with your usual crew",
 "Make friends at a summer camp|Bring your best friend to camp",
 "Introduce yourself first|Wait to be introduced",
 "Talk to the new neighbours|Wave and go inside",
 "Play online with randoms|Play only with friends",
 "Join a language exchange|Practise with an app",
 "Sit at a shared table|Sit at your own table",
 "Go to a meetup for your hobby|Enjoy your hobby alone",
 "Ask a stranger for a photo|Take a selfie",
 "Start a conversation in a queue|Scroll your phone in a queue",
 "Talk to your friend's friends|Stay close to your friend",
 "Accept a random invite to an event|Decline politely",
 "Make a pen pal|Write to someone you already know",
 "Strike up a chat with a shop owner|Pay and leave"
]);

// ---------- Under pressure ----------
addQ("st_move", [
 "The deadline is in an hour: start typing immediately|Make a plan first",
 "Your phone falls in water: grab it out right away|Think about what to do",
 "You're lost in a new city: ask the first person you see|Stop and check the map",
 "A pan catches fire: act instantly|Step back and think",
 "Your team is losing at half-time: change tactics at once|Wait and analyse",
 "You get a hard exam question: write anything|Skip it and come back",
 "Your bike breaks down: fix it on the spot|Walk it home and figure it out",
 "You get bad news: react right away|Take time before reacting",
 "A friend asks for urgent help: drop everything|Ask what exactly they need",
 "Your laptop freezes mid-project: restart now|Wait to see if it recovers",
 "Your flight is cancelled: book the next one right now|Look at all options",
 "A storm hits on your hike: run for shelter|Find the best route",
 "You see an argument escalating: jump in|Watch to understand first",
 "Your file won't render: try fixes randomly|Read the error first",
 "Someone challenges your idea: answer instantly|Think before answering",
 "A pipe bursts at home: grab towels|Find the water valve calmly"
]);
addQ("st_share", [
 "Call a friend when exams stress you|Deal with it quietly",
 "Tell your family you're struggling|Keep it to yourself",
 "Rant to your group chat|Write in your notes app",
 "Ask a teacher for help|Push through alone",
 "Cry on someone's shoulder|Cry in private",
 "Vent while gaming with friends|Game alone to forget",
 "Share your worries before a big day|Keep them inside",
 "Talk to a counsellor|Figure it out yourself",
 "Post that you're having a rough day|Post nothing",
 "Tell your partner what's wrong|Say you're fine",
 "Ask for a hug|Go for a walk alone",
 "Talk through a fight with a third person|Think it through alone",
 "Tell your coach you're nervous|Hide your nerves",
 "Call your mum after a bad day|Sleep it off",
 "Ask a friend to study with you|Study alone in silence",
 "Message someone at 2am|Wait until morning"
]);
addQ("st_control", [
 "Take over the group project when it goes wrong|Trust the group to fix it",
 "Plan every detail of the trip|See what happens",
 "Drive yourself|Let someone else drive",
 "Re-check your friend's work|Trust them",
 "Decide the holiday itinerary|Follow someone else's",
 "Hold the camera yourself|Let others film",
 "Make your own revision schedule|Use the teacher's",
 "Do the important task yourself|Delegate it",
 "Choose the music in the car|Let others choose",
 "Cook dinner yourself|Let someone else cook",
 "Set the rules of the game|Play by whatever rules",
 "Control your own money completely|Share decisions",
 "Have the last say on the edit|Let the team decide",
 "Steer a conversation|Let it wander",
 "Book everything for the group|Let someone else book",
 "Plan your career step by step|Let it unfold"
]);
addQ("st_show", [
 "Look nervous before a presentation|Look relaxed even if you're not",
 "Show you're upset at dinner|Act normal at dinner",
 "Let your voice shake when angry|Keep it steady",
 "Show your disappointment after losing|Smile and shake hands",
 "Look stressed during exams|Look calm during exams",
 "Show you're hurt by a comment|Shrug it off in public",
 "Cry when you get bad news|Hold it in until you're alone",
 "Show excitement when you win|Play it cool",
 "Let friends see you panic|Hide the panic",
 "Show you're scared on a ride|Act brave",
 "Show your frustration in a game|Stay silent",
 "Let your face show you're bored|Look interested",
 "Show you're embarrassed|Laugh it off",
 "Show you're jealous|Hide it",
 "Show your nerves on a first date|Seem confident",
 "Show you're tired|Push through with a smile"
]);

// ---------- Your inner voice ----------
addQ("iv_critic", [
 "Replay your mistake in a match|Forget it by the next round",
 "Call yourself stupid for a small error|Laugh it off",
 "Hold yourself to perfect grades|Accept good grades",
 "Feel guilty for resting|Rest without guilt",
 "Think your work is never good enough|Feel proud of your work",
 "Criticise your photos|Enjoy your photos",
 "Notice every flaw in the mirror|Notice what you like",
 "Push yourself when ill|Take the day off",
 "Think you could have done better after winning|Enjoy the win",
 "Blame yourself when plans fail|Blame bad luck",
 "Rewrite a message ten times|Send it as is",
 "Expect more of yourself than anyone|Expect the same as everyone",
 "Feel bad about one bad day|Know one bad day is fine",
 "See your progress as too slow|See it as progress",
 "Feel embarrassed for days|Forget it the next day",
 "Never be satisfied|Know when it's enough"
]);
addQ("iv_compare", [
 "Check how many followers your friends have|Not even look",
 "Compare your grades with classmates|Only look at your own",
 "Feel behind when friends achieve things|Feel happy and keep your pace",
 "Watch better editors and feel bad|Watch them and learn",
 "Compare your room to friends' rooms|Love your own room",
 "Notice who's taller, faster, smarter|Not notice",
 "Rank yourself in your friend group|Never rank anyone",
 "Feel pressure from others' holidays online|Enjoy your own holidays",
 "Compare your progress at the gym|Track only your own numbers",
 "Wonder what others got for their birthday|Enjoy your own gifts",
 "Measure success by others' success|Measure it by your own goals",
 "Look at others' grades on the board|Look only at yours",
 "Compare your drawings to artists online|Compare to your old drawings",
 "Feel competitive in friendly games|Just play",
 "Check others' screen time|Check only yours",
 "Compare your life to influencers|Ignore influencers"
]);
addQ("iv_worry", [
 "Think the plane might crash|Enjoy the window view",
 "Expect a test to go badly|Expect it to go fine",
 "Think your friend is mad when they don't reply|Think they're busy",
 "Imagine the worst outcome first|Imagine the best outcome first",
 "Pack for every disaster|Pack light and hope",
 "Think a strange noise is a burglar|Think it's the cat",
 "Assume the weather will ruin plans|Assume it'll be nice",
 "Expect rejection when applying|Expect a yes",
 "Think a headache is serious|Think it's just a headache",
 "Expect the party to be awkward|Expect it to be fun",
 "Worry the bus won't come|Trust it will",
 "Think the teacher calling you means trouble|Think it's nothing",
 "Expect your video to flop|Expect it to do well",
 "Think your crush is just being polite|Think they might like you",
 "Assume the worst when parents want to talk|Assume it's nothing big",
 "Expect a surprise to be bad|Expect it to be good"
]);
addQ("iv_replay", [
 "Think about an awkward moment from years ago|Have forgotten it",
 "Replay an argument in the shower|Let it go after it ends",
 "Reread old messages to see what went wrong|Delete and move on",
 "Remember every bad grade|Remember only the last one",
 "Lie awake replaying a conversation|Fall asleep easily",
 "Think about what you should have said|Move on from it",
 "Rewatch your failed attempt|Try again without looking back",
 "Dwell on a missed chance|Look for the next one",
 "Go over a breakup again and again|Close the chapter",
 "Remember an embarrassing fall|Laugh it off forever",
 "Think about an old friendship that ended|Focus on current friends",
 "Replay a bad match in your head|Queue the next match",
 "Remember a teacher's harsh comment for years|Forget it in a week",
 "Rethink a decision after making it|Trust it once made",
 "Revisit old mistakes on bad days|Focus on today",
 "Count your regrets|Count your lessons"
]);

// ---------- What drives you ----------
addQ("mo_proof", [
 "Train harder because someone said you'd fail|Train because you love it",
 "Study to show your teacher|Study because the topic is interesting",
 "Make a great edit to shut up a hater|Make it because you love the film",
 "Get fit to prove your ex wrong|Get fit to feel good",
 "Win to prove your sibling wrong|Win for the fun of it",
 "Learn guitar because someone laughed|Learn because you love music",
 "Succeed to show your old school|Succeed to explore what's possible",
 "Get better because doubters exist|Get better because you're curious",
 "Finish a project because nobody believed you|Finish it because you wanted to see it done",
 "Apply to a hard school to prove a point|Apply because the course fascinates you",
 "Go viral to show the people who ignored you|Make videos to experiment",
 "Learn to code to prove you can|Learn because you want to build things",
 "Run a marathon to prove you're not lazy|Run it to see what it feels like",
 "Make money to prove you're successful|Make money to fund your ideas",
 "Do the dare to prove you're brave|Do it because it's interesting",
 "Practise to prove a coach wrong|Practise to see how good you can get"
]);
addQ("mo_win", [
 "Beat your friend's high score|Beat your own",
 "Win the race|Set a personal best",
 "Top the leaderboard|Improve your rank by one",
 "Get the best grade in class|Get your best grade ever",
 "Win the debate|Learn something from it",
 "Have the most followers in your group|Have more followers than last year",
 "Beat your rival at chess|Play a better game than last time",
 "Win the talent show|Perform better than at the last show",
 "Get picked first|Play better than you did last time",
 "Outrank your classmates|Outdo your old self",
 "Have the best edit in the competition|Make your best edit yet",
 "Be faster than everyone|Be faster than before",
 "Have the biggest collection|Complete your own collection",
 "Win every argument|Understand more each time",
 "Earn more than your friends|Earn more than last year",
 "Be number one|Be your best"
]);
addQ("mo_fear", [
 "Study to avoid failing|Study to ace it",
 "Practise so you don't embarrass yourself|Practise to impress",
 "Save money so you're never broke|Save to buy something exciting",
 "Train so you don't get dropped|Train to become a star",
 "Work hard to avoid disappointing parents|Work hard to make them proud",
 "Prepare so nothing goes wrong|Prepare so it goes amazingly",
 "Finish homework to avoid trouble|Finish it to free up the evening",
 "Show up early to avoid being late|Show up early to enjoy the build-up",
 "Rehearse to avoid forgetting lines|Rehearse to nail the performance",
 "Exercise to avoid getting ill|Exercise to feel strong",
 "Post carefully to avoid hate|Post boldly to get love",
 "Revise to not fall behind|Revise to get ahead",
 "Apply to many places so you're not left without|Apply to the dream place",
 "Back up files so you never lose them|Organise files to work faster",
 "Push yourself so you don't fail|Push yourself so you can fly",
 "Avoid mistakes|Chase wins"
]);
addQ("mo_approval", [
 "Want your parents to love your work|Want to love your work",
 "Change your outfit after a comment|Wear it anyway",
 "Delete a post with few likes|Keep it because you like it",
 "Choose a subject your friends approve of|Choose the one you want",
 "Feel good when teachers praise you|Feel good when you meet your goal",
 "Need a friend's opinion before buying|Buy what you like",
 "Rewrite your song after one bad review|Keep it as you wrote it",
 "Want compliments on your edit|Know your edit is good",
 "Pick a haircut friends will like|Pick the one you want",
 "Stop a hobby people call cringe|Keep it proudly",
 "Ask for feedback on everything|Trust your own judgement",
 "Hope people notice your effort|Not need them to notice",
 "Post what gets likes|Post what you're proud of",
 "Want your coach to be impressed|Want to feel your own progress",
 "Worry what the group thinks of your choice|Make the choice anyway",
 "Need a thumbs up before you share|Share without asking"
]);

// ---------- How your mind works ----------
addQ("th_big", [
 "Know where the story is going|Notice every detail in each scene",
 "Plan the whole year|Plan tomorrow perfectly",
 "See the overall look of a room|See the tiny decorations",
 "Remember a film's message|Remember its small Easter eggs",
 "Think about life goals|Think about today's tasks",
 "Design the concept of a game|Design the menus",
 "Describe a holiday by its feeling|Describe it by its moments",
 "Understand the topic|Memorise the facts",
 "Look at a painting from afar|Look at it up close",
 "Lead the vision of a project|Polish its final details",
 "Know the plot of a book|Know every character's name",
 "Think about the future of your town|Think about your street",
 "See the forest|See the trees",
 "Decide the theme of a party|Decide the snacks",
 "Write the storyline|Write the dialogue",
 "Get the gist of a lecture|Take detailed notes"
]);
addQ("th_idea", [
 "Start ten projects|Finish one project",
 "Pitch new ideas in meetings|Turn ideas into plans",
 "Dream up a new game|Ship a game",
 "Have a notebook full of ideas|Have a portfolio full of finished work",
 "Brainstorm the trip|Book the trip",
 "Invent a recipe|Cook it perfectly",
 "Imagine a film|Edit the film",
 "Start a new hobby every month|Keep one hobby going for years",
 "Come up with the band name|Book the gigs",
 "Write the first chapter|Write the last chapter",
 "Have a new business idea every week|Run one business well",
 "Design a cool logo concept|Create all the brand files",
 "Think of the party theme|Clean up after the party",
 "Write song ideas|Finish full songs",
 "Imagine the outfit|Sew it",
 "Spark the idea|Carry it home"
]);
addQ("th_abstract", [
 "Learn the theory of music|Learn songs by playing",
 "Talk about what time really is|Talk about what to do this weekend",
 "Read philosophy|Read a how-to guide",
 "Understand why a recipe works|Just cook it",
 "Discuss what makes a film good|Make a film",
 "Debate big questions|Solve practical problems",
 "Study physics|Build a robot",
 "Wonder about the universe|Fix your bike",
 "Think about what art means|Make art",
 "Learn editing theory|Learn by editing",
 "Discuss ideas for hours|Get to work",
 "Read about how cameras work|Take photos",
 "Plan in your head|Plan with sticky notes on a wall",
 "Learn languages through grammar|Learn through talking",
 "Think about why people act as they do|Watch what people do",
 "Imagine new worlds|Improve the real one"
]);
addQ("th_close", [
 "Choose a film in 10 seconds|Scroll for 30 minutes",
 "Order at a restaurant right away|Read the whole menu twice",
 "Pick a holiday destination today|Compare for weeks",
 "Answer an invitation instantly|Keep it open",
 "Pick an outfit fast|Try on five outfits",
 "Buy the first good jacket|Keep looking for the best",
 "Decide your university early|Keep options open",
 "Choose a game and start|Browse the store all night",
 "Commit to a plan|Keep backups ready",
 "Say yes or no right away|Say 'let me think'",
 "Choose a username in a minute|Spend an hour on it",
 "Pick a song for your edit fast|Test ten songs",
 "Make up your mind in a debate|Stay open in a debate",
 "Accept the first job offer|Wait for more offers",
 "Choose a gift quickly|Search until it's perfect",
 "Decide and move on|Reconsider later"
]);

// ---------- Your petty side ----------
addQ("sh_grudge", [
 "Remember who didn't invite you|Forget it by next week",
 "Stay cold to someone who was rude once|Be normal next time",
 "Unfollow someone after a fight|Keep following",
 "Remember a spoiler someone gave you forever|Forget who did it",
 "Not lend things to someone who broke one|Lend again",
 "Keep a mental list of who wronged you|Have no list",
 "Ignore a friend's message after they ignored yours|Reply normally",
 "Bring up an old fight in a new one|Keep old fights closed",
 "Stay mad at a sibling all day|Make up by dinner",
 "Not cheer for a team that beat yours unfairly|Move on",
 "Remember who laughed at you in year 5|Not even remember",
 "Refuse to shop at a store that was rude|Go back anyway",
 "Keep distance from a friend who told your secret|Give them another chance",
 "Avoid someone who copied your idea|Treat them normally",
 "Still be annoyed at an old teacher|Let it go",
 "Make them earn your trust again|Reset trust after an apology"
]);
addQ("sh_credit", [
 "Point out the idea was yours|Let the group take credit",
 "Want your name in the credits|Be happy it got made",
 "Mention you helped|Help quietly",
 "Want a shout-out for planning the party|Enjoy the party",
 "Correct someone who got the credit|Let it be",
 "Want your edit tagged|Not mind if it's reposted",
 "Need your boss to know you did it|Know it yourself",
 "Remind friends who paid last time|Not keep track",
 "Want thanks for every favour|Do favours without thanks",
 "Sign your artwork big|Sign it small",
 "Want people to know you were first|Not care who was first",
 "Want your effort noticed|Do the work and leave",
 "Brag a little after winning|Stay quiet after winning",
 "Want credit for a good idea in class|Be glad the idea helped",
 "Make sure your name's on the project|Not mind if it's left off",
 "Ask 'who made this?' hoping people say you|Let people enjoy it"
]);
addQ("sh_jeal", [
 "Feel a little sour when a friend gets a crush|Be excited for them",
 "Feel weird when your friend's video gets more views|Hype it",
 "Envy your friend's new shoes|Compliment them",
 "Feel left out when friends go on holiday together|Ask for photos",
 "Feel annoyed when someone younger is better|Admire them",
 "Feel bad when your sibling gets praised|Praise them too",
 "Feel jealous of a classmate's talent|Learn from them",
 "Wish you'd won the giveaway|Congratulate the winner",
 "Feel bitter about a friend's perfect family|Be glad they have it",
 "Feel jealous when your crush likes someone else|Wish them well",
 "Envy friends with more pocket money|Be fine with yours",
 "Feel jealous of a friend's new friend|Be happy they connect",
 "Envy someone's travel photos|Enjoy the photos",
 "Feel stung when you're not chosen|Cheer for who was",
 "Envy a friend's grades|Ask how they study",
 "Feel envious of someone's confidence|Be inspired by it"
]);
addQ("sh_last", [
 "Send one more message to end the argument|Let them have the final message",
 "Need to prove your point|Agree to disagree",
 "Reply to a rude comment with a clever comeback|Leave the rude comment unanswered",
 "Correct someone's grammar mid-argument|Stick to the point",
 "Argue until they admit it|Drop it once you've said it",
 "Have a comeback ready|Walk away",
 "Win the debate in the car|Let it go and enjoy the ride",
 "Send 'k' to end the fight|Not reply",
 "Keep arguing about a film|Accept you see it differently",
 "Bring receipts to an argument|Trust your memory and move on",
 "Insist you remembered it right|Let them have their version",
 "Fact-check your friend at dinner|Let the story go",
 "Reply to every point in a message|Reply to the main one",
 "Have the final word with your sibling|Let them have it",
 "Make one last joke at their expense|End it kindly",
 "Need them to say 'you're right'|Not need it"
]);
