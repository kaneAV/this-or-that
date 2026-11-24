// Love & romance: its own question deck (8 traits + philosophy), love languages, partner priorities, love hot takes.

Object.assign(AX, {
  r_pace:["Falling in love","falling fast","a slow burn","romance"],
  r_show:["Showing love","openly, for everyone to see","privately, just between you","romance"],
  r_fate:["What love is","fate and soulmates","a choice you keep making","romance"],
  r_spark:["Attraction","chemistry and spark","compatibility and calm","romance"],
  r_meet:["Finding love","letting it happen naturally","actively looking","romance"],
  r_reassure:["Security","lots of reassurance","quiet trust","romance"],
  r_plan:["Romance style","planned and thoughtful","spontaneous and messy","romance"],
  r_first:["First moves","making the move yourself","waiting for them to","romance"]
});
SECTION.romance = "Love & romance";
TEASER.romance = "Soulmates, slow burns, first moves";
PROMPT.romance = "In love, would you rather…";

addQ("r_pace", [
 "Fall for someone in one night|Fall for someone over a year",
 "Say I love you after a month|Wait until you're completely sure",
 "A whirlwind summer romance|A friendship that slowly turns into more",
 "Move fast and see|Take it slow and be sure",
 "Instant butterflies|Feelings that sneak up on you",
 "Start dating the week you meet|Get to know them for months first",
 "Love at first sight|Love at hundredth sight"
]);
addQ("r_show", [
 "Couple photos on your profile|Keep your relationship offline",
 "Hold hands everywhere|Keep it low-key in public",
 "Tell all your friends about them right away|Keep it to yourself at first",
 "A public birthday post|A private birthday message",
 "Matching outfits|Nobody can tell you're together",
 "Introduce them to your family early|Keep family out of it for a while",
 "A goodbye kiss at the station|A quick wave"
]);
addQ("r_fate", [
 "There's one person meant for you|You could love many people and you choose one",
 "Real love feels effortless|Real love takes work",
 "You just know when it's right|You decide it's right",
 "Destiny brought you together|Timing and luck did",
 "True love never fades|Love fades unless you keep choosing it",
 "Wait for the one|Build the one with someone good",
 "Signs and coincidences matter|Only actions matter"
]);
addQ("r_spark", [
 "Electric chemistry but lots of fights|Calm and easy but less spark",
 "Someone who makes your heart race|Someone who makes your heart rest",
 "Opposites who challenge you|Someone a lot like you",
 "Intense passion|Deep friendship",
 "A thrilling, unpredictable partner|A steady, reliable partner",
 "Butterflies forever|Comfort forever",
 "Someone mysterious|Someone who's an open book"
]);
addQ("r_meet", [
 "Meet by chance in a café|Meet on a dating app",
 "Wait for love to find you|Go out and look for it",
 "Meet through friends|Meet a total stranger",
 "Love at a random party|Love from a carefully chosen match",
 "Let it happen when it happens|Make it a priority now",
 "Fall for a friend|Fall for someone new",
 "A movie-style meet-cute|An algorithm that's 99% sure you match"
]);
addQ("r_reassure", [
 "Hear I love you every day|Know it without hearing it",
 "Texts throughout the day|Trust that silence means all is fine",
 "Talk about where it's going|Let it be without labels for now",
 "Be told often you're the only one|Never doubt it in the first place",
 "Regular check-ins about feelings|Only talk when something's wrong",
 "A partner who gets a little jealous|A partner who's never jealous",
 "Good-morning and good-night texts|No routine, just real moments"
]);
addQ("r_plan", [
 "A perfectly planned anniversary|A random spontaneous adventure",
 "A booked dinner reservation|Ending up at a kebab shop at midnight",
 "A scrapbook of your relationship|Memories you never wrote down",
 "A planned first-kiss moment|Letting it happen whenever",
 "A surprise party they planned for weeks|Being whisked away on a whim",
 "Celebrate every anniversary|Every day is the same",
 "Love letters you can keep|Little moments you can't capture"
]);
addQ("r_first", [
 "Text first|Wait for them to text",
 "Ask them out|Wait to be asked",
 "Confess your crush|Drop hints and hope",
 "Go in for the first kiss|Wait for them to",
 "Say I love you first|Say it back",
 "Start the what-are-we talk|Wait for them to start it",
 "Apologise first after a fight|Wait for them to apologise"
]);

// philosophy of love (no trait, listed as raw choices)
addQ(null, [
 "Love someone who doesn't love you back|Be loved by someone you don't love",
 "Have loved and lost|Never have loved at all",
 "Know your soulmate exists but never meet them|Never know if they exist",
 "One great love that ends|A good love that lasts forever",
 "Be with someone who loves you more|Be with someone you love more",
 "Forget your first love completely|Remember every detail forever",
 "Find the love of your life at 18|Find them at 35",
 "Know exactly how your relationship ends|Never know",
 "A love story worth a movie|A quiet love story nobody would film",
 "Your partner can hear your thoughts|You can hear theirs",
 "A partner who's your best friend|A partner who's your biggest fan",
 "Someone perfect for you on paper|Someone wrong for you but magnetic",
 "Get back together with your first love|Meet someone completely new",
 "Have your heart badly broken once|Be a little heartbroken many times",
 "Marry your best friend|Marry your great passion",
 "Live far apart and deeply in love|Live together and just okay",
 "Be loved for your looks|Be loved for your mind",
 "Love that's comfortable|Love that's exciting",
 "Know everything about your partner's past|Leave the past in the past",
 "A love that changes you|A love that accepts you exactly as you are",
 "One lifelong romance|Different great loves in different chapters",
 "Love that feels like home|Love that feels like an adventure",
 "Believe love is a feeling|Believe love is a decision",
 "Fall for a stranger in a foreign city for one day|Never have that story",
 "Be the one who loves more|Be the one who is loved more",
 "Have someone write a song about you|Have someone paint you",
 "Love without trust|Trust without love",
 "Someone who challenges you|Someone who supports you no matter what",
 "A partner who remembers every little detail|A partner who plans the big moments",
 "Grow old together|Stay young forever but never meet"
], "romance");

newPool("lovelang", "Love languages", "Which would make you feel more loved?", [
 ...rows("words", ["Hearing “I'm proud of you”","A long heartfelt text out of nowhere","A handwritten letter","Being hyped up in front of your friends","Hearing I love you every day","Compliments on something you made","A voice note saying they miss you","Being told exactly why they like you","A sweet note hidden in your bag","A post about how much they appreciate you"]),
 ...rows("quality time", ["A whole day with phones off together","Late-night talks until 3am","A weekly date night","Cooking dinner together","A long walk with no destination","Watching your favourite show together","A road trip, just the two of you","Them putting their phone away when you talk","Learning a hobby together","A lazy Sunday doing nothing together"]),
 ...rows("acts of service", ["Them making you breakfast","Being picked up without asking","Help with your project when you're stressed","Them doing your chores when you're tired","Fixing something that's been broken for ages","Booking the appointment you kept putting off","Food brought to you when you're working late","Them editing your video for you","Your phone charged while you sleep","The whole trip planned so you don't have to"]),
 ...rows("gifts", ["A small souvenir from their trip","A playlist made just for you","Your favourite snack, unannounced","A really thoughtful birthday present","Flowers for no reason","A printed photo of you two","Something you mentioned wanting months ago","A handmade gift","Tickets to see your favourite artist","A matching bracelet"]),
 ...rows("physical touch", ["A long hug after a bad day","Holding hands in public","Cuddling during a movie","Their head on your shoulder","Them playing with your hair","A forehead kiss","Leaning on each other on the train","A hand on your back in a crowd","A hug from behind","Slow dancing in the kitchen"])
], true);

newPool("partner", "What matters in a partner", "Which matters more in a partner?", [
 ...rows("humour", ["Makes you laugh every day","Laughs at your jokes","Can banter back"]),
 ...rows("kindness", ["Kind to strangers and waiters","Gentle when you're struggling","Remembers small things about you"]),
 ...rows("looks", ["You find them stunning","A great smile","Takes care of how they look"]),
 ...rows("ambition", ["Has big goals","Works hard for their dreams","Pushes you to grow"]),
 ...rows("intelligence", ["Can talk about anything","Smarter than you","Curious about the world"]),
 ...rows("loyalty", ["Always has your back","Never talks behind your back","Would choose you every time"]),
 ...rows("style", ["Great fashion sense","Has their own aesthetic","Good taste in music"]),
 ...rows("creativity", ["Makes art or music","Gets your creative work","Has wild ideas"]),
 ...rows("calm", ["Stays calm in a crisis","Never dramatic","Makes you feel safe"]),
 ...rows("adventure", ["Always up for a trip","Spontaneous","Tries new things with you"]),
 ...rows("shared interests", ["Likes the same shows and games","Shares your sense of humour","Wants the same future"]),
 ...rows("emotional depth", ["Talks about feelings openly","Deep conversations","Understands you without words"]),
 ...rows("confidence", ["Confident but not arrogant","Stands up for themselves","Comfortable in any room"]),
 ...rows("family", ["Gets along with your family","Wants kids someday","Close to their own family"]),
 ...rows("honesty", ["Brutally honest","Never lies, not even small lies","Admits when they're wrong"])
], true);

TAKES.push(
 "Love at first sight is real","Soulmates exist","Everyone has a type","You should never date a friend's ex",
 "A little jealousy shows you care","Your first love is the strongest","Dating apps ruined romance","Couples should share passwords",
 "The talking stage is the worst part of dating","Opposites make the best couples","You can deeply love more than one person in a lifetime","Romance movies set unrealistic expectations",
 "Grand gestures are overrated","Small acts of love matter more than big ones","You should be friends before dating","Long distance is harder than people admit",
 "Distance makes the heart grow fonder","Getting back with an ex never works","Love can't fix someone","Anyone can make the first move",
 "Being single is underrated","Anniversaries should be celebrated","Couple goals on social media are fake","You should never change yourself for a partner"
);
