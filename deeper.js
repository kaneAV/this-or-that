// Deeper categories: politics & society, identity, meaning, moral grey zones, family, and love (deeper).
// Political questions are written so both sides sound reasonable; the report marks them as context only.

Object.assign(AX, {
  p_econ:["Economy","the state doing more","the market doing more","politics"],
  p_social:["Social change","embracing change","protecting tradition","politics"],
  p_liberty:["Freedom vs safety","individual freedom","collective safety","politics"],
  p_world:["Borders & the world","open and global","national first","politics"],
  p_green:["Climate vs growth","climate first","growth first","politics"],
  p_justice:["Justice","rehabilitation","punishment","politics"],
  s_change:["Self-image","becoming someone new","accepting who you are","self"],
  s_open:["Openness","showing your real self","keeping your inner world private","self"],
  s_worth:["Self-worth","coming from achievements","coming from who you are","self"],
  s_emotion:["Emotions","feeling everything fully","staying in control","self"],
  m_purpose:["Where meaning comes from","you create it","it exists out there","meaning"],
  m_death:["Mortality","facing it to live fully","not dwelling on it","meaning"],
  m_faith:["Belief","science and evidence","faith and mystery","meaning"],
  m_happy:["The good life","happiness","meaning, even when it's hard","meaning"],
  f_parent:["Upbringing","structure and rules","freedom and trust","family"],
  f_roots:["Roots","staying close to where you're from","leaving to start fresh","family"],
  l_attach:["Attachment","closeness makes you feel safe","space makes you feel safe","deeplove"],
  l_vulner:["Vulnerability","opening up early","opening up slowly","deeplove"],
  l_forgive:["After a betrayal","forgiving and rebuilding","walking away","deeplove"],
  l_sacrifice:["Love vs your own path","sacrificing for love","keeping your own path","deeplove"],
  l_forever:["Commitment","forever as the goal","love for the present chapter","deeplove"]
});
Object.assign(SECTION, { politics:"Politics & society", self:"Identity & inner life", meaning:"Life, death & meaning", morality:"Moral grey zones", family:"Family & growing up", deeplove:"Love, deeper" });
Object.assign(TEASER, { politics:"Taxes, borders, freedom, justice", self:"Who you are when nobody's watching", meaning:"Purpose, faith, mortality", morality:"No easy answers", family:"How you were raised, how you'd raise", deeplove:"Attachment, betrayal, forever" });
Object.assign(PROMPT, { politics:"Which would you rather see?", self:"Would you rather…", meaning:"Which feels truer to you?", morality:"What would you do?", family:"Would you rather…", deeplove:"In love, would you rather…" });
DECK_GROUPS.splice(1, 0, ["Big picture", ["politics","meaning","morality","self","family"]]);
DECK_GROUPS.find((g) => g[0] === "Love & romance")[1].splice(1, 0, "deeplove");

// ---------- Politics & society ----------
addQ("p_econ", [
 "Free public transport paid for by taxes|Cheaper tickets and lower taxes",
 "Free university for everyone|Lower taxes, and students pay their own way",
 "Higher taxes on the rich|Lower taxes so people keep what they earn",
 "Public healthcare for all|Private healthcare with more choice",
 "A higher minimum wage|Companies and workers set wages themselves",
 "Rent caps in big cities|More building by freeing up the housing market",
 "The state runs trains and energy|Private companies compete to run them",
 "Strong unions|Flexible job markets"
]);
addQ("p_social", [
 "Update traditions to fit modern life|Keep traditions as they are",
 "Schools teach modern social values|Schools stick to the core subjects",
 "Language evolves with society|Language rules stay stable",
 "Bold, fast change|Slow, careful change",
 "All family models get equal support|The classic family gets special support",
 "New art and ideas in public spaces|Classic monuments and history in public spaces",
 "Shops open on Sundays like any day|Keep Sundays quiet",
 "Lower the voting age to 16|Keep voting at 18"
]);
addQ("p_liberty", [
 "No speed limit on the motorway|A speed limit for safety",
 "Privacy even if it slows the police|More surveillance to catch criminals",
 "People decide their own risks|Rules that protect people from risky choices",
 "Free speech even for offensive views|Limits on hateful speech",
 "Fewer rules, more personal responsibility|More rules, fewer accidents",
 "Personal choice on vaccines|Vaccines required for school",
 "Legalise more things adults choose to do|Keep strict laws for public health",
 "Encryption nobody can break|A backdoor for police with a warrant"
]);
addQ("p_world", [
 "More power to the EU|More power to national governments",
 "Easier immigration for workers|Stricter limits on immigration",
 "Global free trade|Protecting local industry",
 "More foreign aid to poorer countries|Spending that money at home",
 "A world government one day|Strong independent nations",
 "Open borders for travel and work|Tight border control",
 "Taking in refugees generously|Taking in fewer refugees",
 "Global brands and culture|Local products and culture first"
]);
addQ("p_green", [
 "Ban new petrol cars soon|Let the market decide when",
 "Higher prices to cut emissions|Keep prices low for families",
 "Fewer flights, more trains|Cheap flights for everyone",
 "Strict rules for factories|Fewer rules so businesses grow",
 "A meat tax for the climate|No taxes on food",
 "Protect forests even if it costs jobs|Protect jobs even if it costs forests",
 "Act fast on climate even if it hurts the economy|Grow the economy and fund tech that solves it",
 "Wind farms on many hills|Leave landscapes untouched"
]);
addQ("p_justice", [
 "Prisons focused on rehabilitation|Prisons focused on punishment",
 "Second chances for young offenders|Tougher sentences to deter crime",
 "Shorter sentences with support programmes|Longer sentences to keep people safe",
 "Treat drug use as a health issue|Treat drug use as a crime",
 "Fund more social workers|Fund more police",
 "Criminal records cleared after some years|Records stay forever",
 "Victim and offender meet to repair harm|Courts and punishment only",
 "Focus on the causes of crime|Focus on the consequences of crime"
]);
addQ(null, [
 "Vote in every election|Only vote when you care about the topic",
 "A strong leader who gets things done|A slow parliament that compromises",
 "Frequent referendums|Elected representatives decide",
 "Mandatory voting|Voluntary voting",
 "Two big parties|Many small parties",
 "Politicians paid a lot so the best apply|Politicians paid an average salary",
 "A year of community service for everyone|No mandatory service",
 "Universal basic income|Targeted help for those who need it",
 "Talk politics with friends|Keep politics out of friendships",
 "Protest in the streets|Change things from inside the system",
 "Follow the news daily|Check in only on big events",
 "Vote for the person|Vote for the party"
], "politics");

// ---------- Identity & inner life ----------
addQ("s_change", [
 "Reinvent yourself completely|Become more of who you already are",
 "Change one big flaw|Learn to love yourself with it",
 "A fresh start where nobody knows you|Stay where people know the real you",
 "Constantly improve yourself|Be at peace with yourself",
 "Rewrite your personality from scratch|Keep it and grow it",
 "Chase your ideal self|Accept your real self",
 "Change how others see you|Stop caring how others see you",
 "Be unrecognisable in five years|Be a deeper version of yourself in five years"
]);
addQ("s_open", [
 "Let people see your weird side|Show it only to a few",
 "Share your struggles openly|Keep them private",
 "Tell people how you really feel|Keep your feelings to yourself",
 "Have one person know everything about you|Keep parts of you nobody knows",
 "Cry in front of friends|Cry alone",
 "Post your real life|Post only your best moments",
 "Talk problems through out loud|Work through them in your head",
 "Be fully known|Stay a bit of a mystery"
]);
addQ("s_worth", [
 "Be proud of what you've done|Be proud of who you are",
 "Feel worthy after a win|Feel worthy no matter what",
 "Be admired for your work|Be loved for your character",
 "Measure life by goals reached|Measure it by how you treated people",
 "A shelf of trophies|A box of letters from friends",
 "Be impressive|Be good",
 "Prove yourself to everyone|Prove nothing to anyone",
 "Your work speaks for you|Your kindness speaks for you"
]);
addQ("s_emotion", [
 "Feel every emotion intensely|Stay calm and steady",
 "Let anger out|Hold it in until it passes",
 "Cry at movies freely|Keep a straight face",
 "Decide while you're emotional|Wait until you've cooled down",
 "Be moved by everything|Be hard to shake",
 "Big highs and lows|A steady middle",
 "Wear your heart on your sleeve|Keep a poker face",
 "Feel deeply and hurt more|Feel less and hurt less"
]);
addQ(null, [
 "Know your biggest weakness|Know your biggest hidden talent",
 "Meet yourself as a stranger|Never see yourself from outside",
 "Be understood|Be admired",
 "A clear sense of who you are|Freedom to be anyone",
 "Hear your own eulogy now|Never hear what people will say",
 "Be more confident|Be more disciplined",
 "Feel at home everywhere|Have one place that's truly home",
 "Lose your memories but keep your personality|Keep your memories but lose your personality",
 "Be remembered as kind|Be remembered as brilliant",
 "Fix your past|Secure your future",
 "Live by a strict personal code|Decide case by case",
 "Spend a day inside your best friend's head|Spend a day inside a parent's head",
 "Be braver|Be wiser",
 "Never feel lonely|Never feel bored",
 "An inner voice that's kind|An inner voice that's honest"
], "self");

// ---------- Life, death & meaning ----------
addQ("m_purpose", [
 "You make your own purpose|Your purpose is waiting to be found",
 "Life has no built-in meaning, and that's freeing|Life has a deeper meaning we can sense",
 "Write your own rules for life|Follow wisdom passed down for centuries",
 "Meaning comes from what you build|Meaning comes from something bigger than you",
 "Choose your calling|Discover your calling",
 "The universe doesn't care, so you decide|The universe has an order you fit into",
 "Make your life a work of art|Fulfil a role you were meant for",
 "Things happen by chance|Things happen for a reason"
]);
addQ("m_death", [
 "Reflect on death to live fully|Avoid thinking about death",
 "Keep a bucket list|Live without a list",
 "Choose your own funeral music|Leave it to others",
 "Talk openly about death|Keep it a quiet topic",
 "Live every day like it's your last|Live every day like you have decades",
 "Look up your life-expectancy statistics|Never look",
 "Write letters for loved ones now|Trust they already know",
 "Remember you will die|Forget about it and enjoy"
]);
addQ("m_faith", [
 "Trust science for the big questions|Leave room for faith and mystery",
 "Everything can be explained eventually|Some things will always be a mystery",
 "Consciousness is just the brain|Consciousness is something more",
 "Death is the end|Something continues after death",
 "Meditation and prayer are psychology|They connect to something real",
 "Miracles have explanations|Miracles happen",
 "Evidence before belief|Belief before evidence",
 "A universe from physics alone|A universe with a creator"
]);
addQ("m_happy", [
 "A happy, easy life|A meaningful, hard life",
 "Feel good every day|Do good every day",
 "Comfort|Growth",
 "Pleasure|Purpose",
 "Avoid pain|Accept pain for something worth it",
 "A life you enjoy|A life you're proud of",
 "Contentment|Achieving something important",
 "Laugh a lot|Matter a lot"
]);
addQ(null, [
 "Know the meaning of life|Know how to be happy",
 "Live forever|Live a life that matters",
 "Find out there's no afterlife|Never find out",
 "Be part of something bigger|Be fully your own",
 "Change the world a little|Change a few lives a lot",
 "A short life full of meaning|A long ordinary life",
 "Believe something comforting that's false|Know something painful that's true",
 "Be reincarnated with your memories|Be reincarnated fresh",
 "A life of service|A life of adventure",
 "Know when you'll die|Know how you'll be remembered",
 "Be remembered by history|Be remembered by your family",
 "Die with no regrets|Die at peace with everyone",
 "See your whole life flash before your eyes now|Wait until the end",
 "Find out you're in a simulation|Never find out",
 "Leave the world better|Leave the people around you happier"
], "meaning");

// ---------- Moral grey zones ----------
addQ(null, [
 "Report a friend who drove after drinking|Stay quiet and drive them yourself next time",
 "Return a lost wallet with €500 in full|Keep €50 as a finder's fee and return the rest",
 "Tell the truth that gets a coworker fired|Stay silent and let it slide",
 "Save your own pet|Save a stranger",
 "Lie to protect someone's feelings|Be honest and hurt them",
 "Pirate a movie you'd never pay for|Never pirate anything",
 "Eat meat you know was farmed cruelly|Go without",
 "Hand in an AI-written essay nobody will check|Write it yourself",
 "Take a well-paid job at a company you think is unethical|Turn down the money",
 "Break a promise to a friend to help your family|Keep the promise",
 "Cheat to beat a cheater|Lose fairly",
 "Expose a celebrity's harmless secret|Keep it private",
 "Steal back something that was stolen from you|Report it and wait",
 "Take credit for an idea you half had|Give full credit to the other person",
 "Let a guilty friend go free|Turn them in",
 "Exaggerate on your CV to get a fair chance|Stay honest and risk not getting hired",
 "Kill one person to save a thousand|Refuse to kill",
 "Punish the whole class for one cheater|Let the cheater go unpunished",
 "Tell a friend their partner flirts with others|Mind your own business",
 "Read your partner's messages when you suspect something|Never look",
 "Keep extra change a cashier gave you by mistake|Give it back",
 "Do a group project alone to protect your grade|Let the lazy members drag it down",
 "Lie to the police to protect a sibling|Tell the truth",
 "Give money to someone begging|Give it to a charity instead",
 "Forgive someone who isn't sorry|Wait for an apology",
 "Break the law for a cause you believe in|Only protest legally",
 "Give a scarce medicine to the youngest|Decide by lottery",
 "Let a perfectly fair AI judge decide a court case|Keep human judges with flaws",
 "Save five strangers|Save your best friend",
 "Tell your parents a hard truth about yourself|Keep it hidden to keep the peace",
 "Stay friends with someone who did something awful years ago|Cut them off",
 "Buy cheap fast fashion|Buy fewer, ethical clothes",
 "Fire a loyal but bad employee|Keep them out of loyalty",
 "Use an exam answer key you found|Throw it away",
 "Shame someone online who deserves it|Let it go",
 "Cover for a friend cheating on their partner|Refuse to cover",
 "Allow animal testing for a cure that saves millions|Ban it even if cures come slower",
 "Reveal a dead friend's secret that would help their family|Take it to your grave",
 "Tell a white lie to get out of plans|Be honest that you don't want to go",
 "Take revenge on a bully years later|Let it go forever"
], "morality");

// ---------- Family & growing up ----------
addQ("f_parent", [
 "Strict rules growing up|Lots of freedom growing up",
 "Parents who push you hard|Parents who let you find your way",
 "A curfew|Come home whenever you want",
 "Raise kids with clear rules|Raise kids with lots of freedom",
 "Screen-time limits for kids|Let kids learn to regulate themselves",
 "Parents who check your grades|Parents who trust you",
 "Consequences for mistakes|Talking mistakes through",
 "High expectations|Unconditional acceptance"
]);
addQ("f_roots", [
 "Live in your hometown forever|Move far away",
 "Visit family every week|Visit on holidays",
 "Take over the family business|Build your own thing",
 "Raise kids where you grew up|Raise them somewhere new",
 "Keep family traditions|Start your own traditions",
 "Live near your parents when they're old|Visit often and help from afar",
 "Learn your family history deeply|Focus on your own story",
 "Big family gatherings|Small gatherings with your chosen family"
]);
addQ(null, [
 "Be an only child|Have five siblings",
 "Be the oldest sibling|Be the youngest",
 "Parents who are your friends|Parents who are your role models",
 "Have kids young|Have kids later",
 "Adopt|Have biological kids",
 "Raise kids in a city|Raise kids in the countryside",
 "Know everything about your parents' youth|Keep some mystery",
 "Grandparents nearby|Cousins nearby",
 "A loud, chaotic family|A quiet, calm family",
 "Tell your future kids every hard truth|Protect them from some of it",
 "Inherit a fortune|Inherit your family's wisdom",
 "Celebrate holidays big|Keep holidays low-key",
 "A family group chat|No family group chat",
 "Move back home at 25 to save money|Struggle on your own",
 "Your parents' approval|Your own approval",
 "Grow up exactly how you did|Grow up somewhere completely different"
], "family");

// ---------- Love, deeper ----------
addQ("l_attach", [
 "Feel safest when you're close all the time|Feel safest when you both have space",
 "Worry when they don't reply|Assume they're just busy",
 "Need to know where you stand|Prefer not to define things",
 "Miss them after a day|Enjoy a week apart",
 "Hold on tighter when things get hard|Pull back to think when things get hard",
 "Want to hear about their whole day|Just hear the highlights",
 "Feel loved through constant contact|Feel loved through trust and freedom"
]);
addQ("l_vulner", [
 "Share your deepest fears early|Share them after years",
 "Talk about past heartbreak on the third date|Keep it for much later",
 "Say exactly what you need|Hope they figure it out",
 "Let them see your worst days|Only let them see you once you're okay",
 "Cry in front of a partner early on|Wait until you fully trust them",
 "Admit your insecurities|Hide them",
 "Talk about the future early|Avoid it until it's serious"
]);
addQ("l_forgive", [
 "Forgive cheating and rebuild|End it immediately",
 "Give a second chance after a big lie|One big lie and it's over",
 "Work through a rough year together|Leave when it stops being good",
 "Try couples counselling|Call it quits",
 "Forgive and forget|Forgive but remember",
 "Get back together after a break|Never go back",
 "Stay after a betrayal for the good years|Leave for your self-respect"
]);
addQ("l_sacrifice", [
 "Move countries for your partner|Stay for your own dreams",
 "Give up a dream job for love|Give up love for a dream job",
 "Put your partner first|Put yourself first",
 "Change a habit they hate|Ask them to accept it",
 "Spend your savings on them|Keep your savings",
 "Drop friends they don't like|Keep your friends no matter what",
 "Follow their career|Have them follow yours"
]);
addQ("l_forever", [
 "Promise forever|Promise to try every day",
 "Love that lasts a lifetime|Love that's perfect for one chapter",
 "Get married one day|Never need marriage",
 "Plan a future together early|Enjoy now without plans",
 "Believe in the one|Believe in the right person at the right time",
 "Grow old with one person|Have several great loves",
 "Stay together for life even when it gets boring|Separate when the spark is gone"
]);
addQ(null, [
 "Be loved for who you are now|Be loved for who you could become",
 "Be someone's first choice|Be someone's last love",
 "Love that heals you|Love that excites you",
 "A partner who sees your flaws and stays|A partner who never sees them",
 "Fall out of love slowly|Be left suddenly",
 "Be the one who leaves|Be the one who is left",
 "Know if your ex still thinks about you|Never know",
 "Love someone deeply who will leave in a year|Never meet them",
 "A partner who needs you|A partner who wants you but doesn't need you",
 "Be loved loudly|Be loved quietly",
 "Be understood without words|Be told everything in words",
 "Share every secret|Keep one secret forever",
 "Lose the memory of a great love|Keep the memory and the pain",
 "Love that's safe|Love that's alive",
 "A relationship with no fights|Fights that bring you closer",
 "Be someone's comfort|Be someone's inspiration",
 "Love that asks nothing|Love that asks everything",
 "Your partner's happiness|Your own happiness",
 "Know their love language perfectly|Have them know yours perfectly",
 "Be their home|Be their adventure",
 "Love someone and never tell them|Tell them and lose them",
 "Fall in love with a person|Fall in love with who they make you",
 "Love that ends with gratitude|Love that never ends but slowly fades",
 "Choose love over pride|Keep your pride",
 "A heartbreak that teaches you everything|Never be heartbroken",
 "Be with your soulmate in another life|Be with someone good in this one",
 "A love that feels like peace|A love that feels like fire",
 "Grow together|Grow side by side",
 "One person who knows your whole story|Many people who know a chapter each",
 "Love unconditionally|Love with clear conditions"
], "deeplove");
