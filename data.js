// Question content. Axes: [label, pole for option A, pole for option B, section]
const AX = {
  ends:["Outcomes vs rules","judging by outcomes","sticking to principles","values"],
  loyal:["Loyalty vs fairness","loyalty to close people","fairness to everyone","values"],
  self:["Self vs others","own path first","others first","values"],
  risk:["Risk","taking the risk","playing it safe","values"],
  truth:["Truth vs comfort","the hard truth","comfort","values"],
  now:["Now vs later","enjoying it now","investing in later","values"],
  depth:["Depth vs breadth","going deep on few things","going broad","values"],
  social:["Solitude vs people","solitude","being with people","values"],
  novel:["Novelty vs familiarity","the new and unknown","the familiar","values"],
  head:["Head vs gut","logic","gut feeling","values"],
  legacy:["Recognition vs private happiness","being known and remembered","private happiness","values"],
  plan:["Plan vs spontaneity","planning","winging it","values"],
  make:["Making vs experiencing","creating","experiencing others' work","values"],
  money:["Money vs time","money and status","time and meaning","values"],
  c_len:["Answer length","short and direct","thorough and detailed","talk"],
  c_rec:["Recommendation style","one clear pick","options to choose from","talk"],
  c_tone:["Tone","casual and blunt","polished and diplomatic","talk"],
  c_act:["Act vs ask","starting right away","asking questions first","talk"],
  c_show:["Show vs tell","being shown (mockup/example)","explanation in words","talk"],
  c_push:["Pushback","pushback when an idea is weak","doing exactly what was asked","talk"],
  c_jargon:["Vocabulary","technical terms","plain words","talk"],
  c_fmt:["Format","lists and tables","written prose","talk"],
  c_new:["Approach","safe and proven","bold and experimental","talk"],
  c_crit:["Feedback","honest critique","encouragement","talk"],
  c_lang:["Language","English","German","talk"],
  a_min:["Visual density","minimal and clean","bold and loud","taste"],
  a_tone:["Mood","dark and moody","bright and colourful","taste"],
  a_era:["Era","retro and analog","modern and digital","taste"],
  a_pace:["Pace","slow and atmospheric","fast and punchy","taste"]
};
Object.assign(AX, {
  ambition:["Ambition","achievement","contentment","life"],
  structure:["Work style","structure and routine","freedom and flexibility","life"],
  lead:["Role","leading","supporting","life"],
  security:["Career risk","a safe career","a risky passion","life"],
  close:["Closeness","lots of closeness","lots of independence","love"],
  conflict:["Conflict","saying it straight","keeping the peace","love"],
  romance:["Romance","grand gestures","quiet consistency","love"],
  circle:["Friend circle","a small tight circle","a big wide network","love"],
  perfect:["Perfect vs ship","perfecting it","shipping it","create"],
  original:["Originality","fully original ideas","remixing what works","create"],
  audience:["Audience","making what you love","making what performs","create"],
  craft:["Craft focus","story and emotion","visuals and technique","create"],
  tech:["Tech attitude","early adopter","sceptic","future"],
  privacy:["Privacy vs convenience","privacy","convenience","future"],
  progress:["Change","fast progress","slow and careful","future"]
});
const SECTION = {values:"Dilemmas", talk:"How Claude talks to you", taste:"Taste", big:"Big questions", takes:"Hot takes",
  life:"Work & ambition", love:"Friends & relationships", create:"Creativity & editing", future:"Tech & the future", absurd:"Absurd would-you-rathers"};
const TEASER = {mix:"A bit of everything, shuffled", values:"Trolley problems and hard trade-offs", talk:"Teach Claude how to answer you", taste:"Minimal or loud, retro or modern", big:"Immortality, free will, fame", takes:"Agree or disagree. No fence-sitting.",
  life:"Jobs, money, drive, risk", love:"Friends, dating, conflict, loyalty", create:"How you make things", future:"AI, privacy, the world in 2050", absurd:"Duck-sized horses and worse"};
// Home screen groups; anything not listed lands in "More"
const DECK_GROUPS = [
  ["Who you are", ["values","life","create","future","big","absurd","takes"]],
  ["Love & romance", ["romance","lovelang","partner","love","dates"]],
  ["How Claude should work with you", ["talk","taste","edits","fonts","colours","grades"]],
  ["Watch, listen, read, play", ["movies","shows","anime","songs","albums","artists","books","games"]],
  ["Style", ["clothes","sneakers","aesthetics","art"]],
  ["Food & drink", ["food","sweets","drinks"]],
  ["Life & places", ["places","homes","cars","pets","days","sports","instruments","tech","jobs","eras","weather"]],
  ["Pure imagination", ["powers","worlds","characters"]]
];

// Hot takes: agree (left) or disagree (right)
const TAKES = [
 "Pineapple belongs on pizza","Remakes are never as good as the original","Subtitles are better than dubs","Morning people have life figured out",
 "Social media does more harm than good","Money can buy happiness","Cats are better than dogs","The book is always better than the movie",
 "AI art is real art","Short-form video is killing attention spans","Everyone should learn to code","School teaches mostly the wrong things",
 "Talent matters more than hard work","Faking confidence until it's real is fine","You should never lend money to friends","Vinyl sounds better than streaming",
 "Most new music sounds the same","Esports are real sports","Being early is being on time","Breakfast is overrated",
 "Phones should be banned in schools","A bad ending can ruin a whole series","Winter is better than summer","Spoilers don't actually ruin anything",
 "Rules are meant to be broken","Luck matters more than people admit","Fan edits are a real art form","Sequels are usually cash grabs",
 "Anime is better than most live-action TV","Working from home beats an office","Reading the comments is always a mistake","Old movies were better",
 "Everyone should live alone at least once","It's okay to leave a movie halfway","Pop music is underrated by music snobs","Talking to strangers is fun"
];
const PROMPT = {values:"Would you rather…", talk:"When you ask Claude for something, would you rather…", taste:"Which do you prefer?", big:"Would you rather…",
  life:"Would you rather…", love:"Would you rather…", create:"When you make something, would you rather…", future:"Would you rather…", absurd:"Would you rather…"};

// Fixed questions: [axis or null, option A (pole 0), option B (pole 1)]
const FIXED = [
 ["ends","Pull the lever: the train kills 1 person instead of 5","Don't touch it: you won't be the one who caused a death"],
 ["ends","Break a promise to stop a bigger harm","Keep your word no matter what"],
 ["ends","Steal medicine a dying stranger can't afford","Respect the law and look for another way"],
 ["ends","Lie on a form so a good person gets help they deserve","Fill it out honestly even if they get nothing"],
 ["loyal","Cover for a friend who did something wrong","Tell the truth even though it hurts them"],
 ["loyal","Hire your friend who's good","Hire the stranger who's slightly better"],
 ["loyal","Side with your family in a fight they started","Side with whoever is actually right"],
 ["self","Take your dream job in a city far from everyone you love","Stay close to family in a job that's just okay"],
 ["self","Spend €1000 on yourself","Give €1000 to someone who needs it more"],
 ["self","Chase your own vision and lose some friends","Compromise your vision and keep everyone happy"],
 ["risk","A 50% chance at €1,000,000","A guaranteed €100,000"],
 ["risk","Drop everything and bet on your creative work","Build it slowly on the side while staying secure"],
 ["risk","Post the risky video that could flop hard","Post the safe one you know will do okay"],
 ["risk","Ask out the person you like, knowing it could be awkward forever","Stay friends and never find out"],
 ["truth","A friend who tells you your work is bad when it is","A friend who always hypes you up"],
 ["truth","Live in harsh reality","Live in a perfect simulation you'd never notice"],
 ["truth","Know exactly what everyone really thinks of you","Never find out"],
 ["truth","Erase your worst memory","Keep it because it made you who you are"],
 ["now","€100 today","€150 in a year"],
 ["now","An amazing 50 years","A decent 90 years"],
 ["now","Enjoy your 20s to the fullest","Grind through your 20s for an easy 40s"],
 ["now","Spend your savings on a trip of a lifetime","Keep it as a safety cushion"],
 ["depth","Be world-class at one skill","Be good at ten things"],
 ["depth","One best friend","Twenty good friends"],
 ["depth","Read one great book ten times","Read ten books once"],
 ["depth","Spend a year perfecting one video","Make fifty videos in a year"],
 ["social","A weekend alone with no plans","A weekend packed with friends"],
 ["social","Work alone on your own project","Work in a team on something bigger"],
 ["social","A quiet night in","A loud night out"],
 ["novel","Rewatch your favourite movie","Watch something you know nothing about"],
 ["novel","Order something you've never tried","Order your usual"],
 ["novel","Move to a new city every two years","Live in one place forever"],
 ["novel","Learn a completely new skill","Get even better at one you already have"],
 ["head","Decide with a pros-and-cons list","Go with your gut"],
 ["head","A partner who makes perfect sense on paper","One you can't explain but feel strongly about"],
 ["head","Pick a job by salary and stats","Pick it by how it feels"],
 ["legacy","Be famous but misunderstood","Be unknown but deeply understood by a few"],
 ["legacy","Your work lives on for centuries but you hated making it","You loved making it but it's forgotten when you die"],
 ["legacy","Get a million views","Get one message from a stranger saying your work changed their life"],
 ["plan","Plan a trip hour by hour","Book a flight and figure it out there"],
 ["plan","Know exactly how your next 10 years go (a good life)","Total uncertainty, with the chance of something better or worse"],
 ["plan","Script a video shot by shot","Film first and find the story in the edit"],
 ["make","Make something mediocre that's yours","Experience something perfect made by someone else"],
 ["make","Spend a free day making something","Spend it watching, playing or exploring"],
 ["make","Be the director","Be the audience at the best movie ever made"],
 ["money","Be rich but work 70 hours a week","Have enough and get 3-day weekends"],
 ["money","Go viral and get paid for work you don't love","Have a small audience for work you're proud of"],
 ["money","A huge salary at a boring company","Half the salary doing what you love"],
 ["c_len","Get a 3-line answer","Get the full breakdown"],
 ["c_len","Get just the command to run","Get the command plus why it works"],
 ["c_len","Get a quick summary of what changed","Get a walkthrough of every change"],
 ["c_len","Just the result","The result plus the reasoning behind it"],
 ["c_len","The one thing that matters most to fix","A list of everything that could be better"],
 ["c_rec","Claude picks the best option and does it","Claude shows 3 options and you choose"],
 ["c_rec","One strong pick for a song, font or colour","A shortlist to compare"],
 ["c_tone","Be talked to like a friend","Be talked to like a client"],
 ["c_tone","Hear \"this is bad, here's why\"","Hear it softened and diplomatic"],
 ["c_act","Claude starts building right away, you correct later","Claude asks a few questions before starting"],
 ["c_act","A rough version in 2 minutes","A polished version in 20"],
 ["c_show","See a quick mockup","Read a description of the plan"],
 ["c_show","Get an example","Get an explanation"],
 ["c_push","Claude tells you when your idea is weak","Claude builds exactly what you asked"],
 ["c_push","Get challenged on your plan","Get your plan carried out"],
 ["c_jargon","Technical terms","Plain everyday words"],
 ["c_fmt","Bullet points","Flowing paragraphs"],
 ["c_fmt","A table comparing options","A short written opinion"],
 ["c_new","The safe, proven way","Something weird and new"],
 ["c_new","A design that looks like a polished app","A design that looks like nothing you've seen"],
 ["c_crit","Brutally honest feedback on your edits","Feedback that focuses on what works"],
 ["c_crit","Hear the flaws first","Hear the strengths first"],
 ["c_lang","Replies in English","Replies in German"],
 ["a_min","A minimal Apple-style website","A loud, busy, poster-style website"],
 ["a_min","A clean sans-serif font","An expressive display font"],
 ["a_min","A plain black tee","A loud graphic tee"],
 ["a_min","A white, empty room","A room full of posters and stuff"],
 ["a_min","Subtle transitions","Flashy transitions"],
 ["a_tone","Dark mode","Light mode"],
 ["a_tone","A neon city at night","A sunny beach"],
 ["a_tone","A muted, desaturated grade","A saturated, punchy grade"],
 ["a_tone","Rainy autumn","Bright summer"],
 ["a_era","VHS and film grain","Crisp 4K"],
 ["a_era","A vintage car","An electric concept car"],
 ["a_era","Hand-drawn animation","Slick 3D animation"],
 ["a_era","Vinyl records","Lossless streaming"],
 ["a_era","A CCD digicam","The newest phone camera"],
 ["a_pace","A slow, atmospheric edit","A fast, flashy edit"],
 ["a_pace","Long takes","Quick cuts"],
 ["a_pace","Ambient music","A hard beat drop"],
 ["a_pace","A slow-burn movie","A non-stop action movie"],
 [null,"Be immortal","Live a normal lifespan"],
 [null,"Have free will in a meaningless universe","Have a destiny with a purpose you didn't choose"],
 [null,"Know the meaning of life but never be able to share it","Never know it but be able to talk about it with anyone"],
 [null,"Be the smartest person in the room","Be the happiest person in the room"],
 [null,"Be loved but not respected","Be respected but not loved"],
 [null,"Live in any past era","Live 200 years in the future"],
 [null,"A world without suffering but also without art","A world with both"],
 [null,"Read minds","Make it impossible for anyone to lie to you"],
 [null,"Know when you'll die","Know how you'll die"],
 [null,"Relive the best day of your life once more","Skip the worst day of your future"],
 [null,"Talk to your future self for 10 minutes","Talk to your 10-year-old self for 10 minutes"],
 [null,"Always say what you think","Never be able to speak again"],
 [null,"Lose all your memories","Never be able to make new ones"],
 [null,"Be a genius nobody listens to","Be average and everyone listens to you"],
 [null,"Find out aliens exist","Find out what happens after death"],
 [null,"Fix one big problem in the world","Make your own life perfect"],
 [null,"Be feared","Be forgotten"],
 [null,"Have unlimited money","Have unlimited time"]
];

// Pools: random pairs inside one pool. Items: [name, tag, lookup query (defaults to name)]
const POOLS = {
 movies:{label:"Movies", prompt:"Which would you rather watch tonight?", items:[
  ["Interstellar","sci-fi"],["Inception","sci-fi"],["The Dark Knight","action"],["Pulp Fiction","crime"],["Fight Club","drama"],["Spirited Away","animation"],["Your Name","animation"],["The Godfather","crime"],["Parasite","thriller","Parasite (2019 film)"],["Whiplash","drama","Whiplash (2014 film)"],["La La Land","romance"],["Mad Max: Fury Road","action"],["Blade Runner 2049","sci-fi"],["The Matrix","sci-fi"],["Joker","drama","Joker (2019 film)"],["Drive","crime","Drive (2011 film)"],["Superbad","comedy"],["The Grand Budapest Hotel","comedy"],["Get Out","horror"],["Hereditary","horror"],["Spider-Man: Into the Spider-Verse","animation"],["Avengers: Endgame","action"],["John Wick","action"],["The Social Network","drama"],["Gladiator","action","Gladiator (2000 film)"],["Shrek","animation"],["Forrest Gump","drama"],["Titanic","romance","Titanic (1997 film)"],["Eternal Sunshine of the Spotless Mind","romance"],["Dune","sci-fi","Dune (2021 film)"],["Oppenheimer","drama"],["Everything Everywhere All at Once","sci-fi"],["Toy Story","animation"],["The Shawshank Redemption","drama"],["Goodfellas","crime"],["Baby Driver","action"],["Knives Out","thriller"],["Se7en","thriller","Seven (1995 film)"],["The Lord of the Rings","fantasy","The Lord of the Rings: The Fellowship of the Ring"],["Harry Potter","fantasy","Harry Potter and the Philosopher's Stone"],["Top Gun: Maverick","action"],["Akira","animation","Akira (1988 film)"],["Amélie","romance"],["The Truman Show","drama"],["Scarface","crime","Scarface (1983 film)"],["The Shining","horror"],["Back to the Future","sci-fi"],["Kill Bill","action","Kill Bill: Volume 1"]]},
 songs:{label:"Music", prompt:"Which song would you rather hear right now?", items:[
  ["Blinding Lights – The Weeknd","pop"],["Bohemian Rhapsody – Queen","rock"],["Smells Like Teen Spirit – Nirvana","rock"],["HUMBLE. – Kendrick Lamar","rap"],["SICKO MODE – Travis Scott","rap"],["Lose Yourself – Eminem","rap"],["Billie Jean – Michael Jackson","pop"],["Get Lucky – Daft Punk","electronic"],["Strobe – deadmau5","electronic"],["Midnight City – M83","electronic"],["Redbone – Childish Gambino","r&b"],["Nights – Frank Ocean","r&b"],["Do I Wanna Know? – Arctic Monkeys","rock"],["Mr. Brightside – The Killers","rock"],["bad guy – Billie Eilish","pop"],["Levitating – Dua Lipa","pop"],["Clair de Lune – Debussy","classical"],["Time – Hans Zimmer","score"],["Comptine d'un autre été – Yann Tiersen","classical"],["Hotel California – Eagles","rock"],["Starboy – The Weeknd","pop"],["Mask Off – Future","rap"],["Juicy – The Notorious B.I.G.","rap"],["N.Y. State of Mind – Nas","rap"],["Pink + White – Frank Ocean","r&b"],["Kill Bill – SZA","r&b"],["As It Was – Harry Styles","pop"],["Heat Waves – Glass Animals","indie"],["Sweater Weather – The Neighbourhood","indie"],["Space Song – Beach House","indie"],["Something About Us – Daft Punk","electronic"],["Wonderwall – Oasis","rock"],["In the End – Linkin Park","rock"],["Duality – Slipknot","metal"],["Master of Puppets – Metallica","metal"],["Take Five – Dave Brubeck","jazz"],["So What – Miles Davis","jazz"],["Ojitos Lindos – Bad Bunny","latin"],["Murder In My Mind – Kordhell","phonk"],["Metamorphosis – INTERWORLD","phonk"],["Sweden – C418","ambient"],["Experience – Ludovico Einaudi","classical"],["Runaway – Kanye West","rap"],["Ivy – Frank Ocean","r&b"],["The Less I Know the Better – Tame Impala","indie"]]},
 clothes:{label:"Clothes", prompt:"Which would you rather buy and wear?", items:[
  ["Oversized black hoodie","street","black hoodie"],["White Oxford shirt","classic","white oxford shirt"],["Baggy cargo pants","street","cargo pants"],["Slim dark jeans","classic","dark denim jeans"],["Vintage leather jacket","vintage","leather jacket"],["Technical rain shell","techwear","rain jacket"],["Chunky sneakers","street","chunky sneakers"],["Clean white sneakers","minimal","white sneakers"],["Chelsea boots","classic","chelsea boots"],["Faded band tee","vintage","band t-shirt"],["Wool overcoat","classic","wool overcoat"],["Puffer jacket","street","puffer jacket"],["Chunky knit sweater","classic","knit sweater"],["Retro tracksuit","sport","tracksuit"],["Varsity jacket","vintage","varsity jacket"],["Linen shirt","classic","linen shirt"],["Flannel shirt","vintage","flannel shirt"],["Bomber jacket","street","bomber jacket"],["Tailored suit","formal","tailored suit"],["Running shoes","sport","running shoes"],["Bucket hat","street","bucket hat"],["Silver chain","street","silver chain necklace"],["Minimal watch","minimal","wristwatch"],["Loud printed shirt","bold","hawaiian shirt"],["Denim jacket","vintage","denim jacket"],["Corduroy pants","vintage","corduroy trousers"],["Grey sweatpants","sport","sweatpants"],["Loafers","classic","loafers shoes"],["Combat boots","techwear","combat boots"],["Black turtleneck","minimal","turtleneck sweater"],["Football jersey","sport","football jersey"]]},
 food:{label:"Food", prompt:"Which would you rather eat right now?", items:[
  ["Pizza","comfort"],["Sushi","fresh"],["Burger","comfort","Hamburger"],["Döner","comfort","Doner kebab"],["Ramen","asian"],["Tacos","spicy","Taco"],["Carbonara","comfort"],["Steak","hearty"],["Butter chicken","spicy"],["Poke bowl","fresh","Poke (dish)"],["Pancakes","sweet","Pancake"],["Croissant","sweet"],["Ice cream","sweet"],["Chocolate cake","sweet"],["Fries","comfort","French fries"],["Currywurst","comfort"],["Pho","asian","Phở"],["Dumplings","asian","Jiaozi"],["Falafel","fresh"],["BBQ ribs","hearty","Spare ribs"],["Fried chicken","comfort"],["Lasagna","hearty"],["Schnitzel","hearty"],["Käsespätzle","hearty","Spätzle"],["Nachos","spicy"],["Waffles","sweet","Waffle"],["Burrito","spicy"],["Greek salad","fresh"],["Pad thai","asian"],["Mac and cheese","comfort","Macaroni and cheese"]]},
 places:{label:"Places", prompt:"Where would you rather spend two weeks?", items:[
  ["Tokyo","city","Tokyo Shibuya night"],["New York","city","Manhattan skyline"],["Iceland","nature","Iceland waterfall"],["Bali","beach","Bali rice terrace"],["Paris","city","Paris Eiffel tower"],["The Swiss Alps","nature","Swiss Alps mountains"],["Los Angeles","city","Los Angeles skyline"],["Seoul","city","Seoul night skyline"],["The Norwegian fjords","nature","Norway fjord"],["The Maldives","beach","Maldives beach"],["Rome","history","Rome Colosseum"],["Barcelona","city","Barcelona Sagrada Familia"],["Kyoto","history","Kyoto temple"],["Dubai","luxury","Dubai skyline"],["The Sahara","nature","Sahara dunes"],["Cape Town","nature","Cape Town Table Mountain"],["Hong Kong","city","Hong Kong skyline night"],["London","city","London Big Ben"],["Lisbon","city","Lisbon tram"],["Mexico City","city","Mexico City skyline"],["Santorini","beach","Santorini Oia"],["Bangkok","city","Bangkok temple"],["Patagonia","nature","Patagonia mountains"],["A cabin in the woods","nature","cabin in the woods"],["A US desert road trip","nature","desert highway"],["Machu Picchu","history","Machu Picchu"],["Monaco","luxury","Monaco harbour"]]},
 shows:{label:"Shows", prompt:"Which would you rather binge?", items:[
  ["Breaking Bad","crime"],["Stranger Things","sci-fi"],["The Office","comedy"],["Game of Thrones","fantasy"],["Attack on Titan","anime"],["Peaky Blinders","crime"],["Dark","sci-fi"],["The Boys","action"],["Arcane","animation"],["Squid Game","thriller"],["Friends","comedy"],["Rick and Morty","comedy"],["Death Note","anime"],["One Piece","anime"],["Better Call Saul","crime"],["Severance","sci-fi"],["Succession","drama"],["The Bear","drama"],["Black Mirror","sci-fi"],["Narcos","crime"],["Jujutsu Kaisen","anime"],["Chainsaw Man","anime"],["Money Heist","thriller"],["True Detective","crime"],["Mr. Robot","thriller"]]},
 games:{label:"Games", prompt:"Which would you rather play for a whole weekend?", items:[
  ["Minecraft","sandbox"],["GTA V","open world","Grand Theft Auto V Enhanced"],["Fortnite","competitive"],["Elden Ring","story"],["The Last of Us","story","The Last of Us Part I"],["Red Dead Redemption 2","open world"],["EA FC","competitive","EA SPORTS FC 26"],["Valorant","competitive"],["League of Legends","competitive"],["Rocket League","competitive"],["Zelda: Breath of the Wild","open world","The Legend of Zelda: Breath of the Wild"],["Roblox","sandbox"],["Call of Duty","competitive","Call of Duty"],["Hollow Knight","story"],["Cyberpunk 2077","open world"],["Stardew Valley","chill"],["Mario Kart","party","Mario Kart 8 Deluxe"],["Counter-Strike 2","competitive"],["Portal 2","story"],["It Takes Two","party"]]},
 days:{label:"Free days", prompt:"How would you rather spend a free day?", items:[
  ["Gaming all day","chill","gaming controller"],["Editing a video","creative","video editing"],["Going to the gym","active","gym workout"],["Hiking","active","hiking trail"],["A movie marathon","chill","movie theater"],["Going to a concert","social","concert crowd"],["A big party","social","party night"],["Cooking something new","creative","cooking kitchen"],["Reading","chill","reading book"],["Skating","active","skateboarding"],["Shooting photos around town","creative","street photography"],["A road trip","social","road trip car"],["A beach day","chill","beach summer"],["Coding a side project","creative","laptop programming"],["Football with friends","social","football game friends"],["A museum","chill","art museum gallery"],["Shopping","social","shopping street"],["Sleeping in","chill","bed morning"],["Drawing","creative","sketchbook drawing"],["Making music","creative","music studio"],["Filming a short with friends","creative","film set camera"]]},
 powers:{label:"Superpowers", prompt:"Which power would you rather have?", items:[
  ["Flying",""],["Invisibility",""],["Teleportation",""],["Reading minds",""],["Pausing time",""],["Super strength",""],["Talking to animals",""],["Speaking every language",""],["Perfect memory",""],["Healing anyone",""],["Seeing 10 seconds into the future",""],["Never needing sleep",""],["Shape-shifting",""],["Breathing underwater",""],["Instantly learning any skill",""],["Rewinding the last minute",""]]},
 sneakers:{label:"Sneakers", prompt:"Which pair would you rather rock?", items:[
  ["Nike Air Force 1","classic","nike air force 1"],["Adidas Samba","retro","adidas samba"],["New Balance 550","retro","new balance 550"],["Converse Chuck 70","classic","converse chuck taylor"],["Vans Old Skool","skate","vans old skool"],["Air Jordan 1","hype","air jordan 1"],["Nike Dunk Low","hype","nike dunk"],["Salomon XT-6","technical","salomon xt-6"],["Asics Gel-Kayano","technical","asics gel kayano"],["Onitsuka Tiger Mexico 66","retro","onitsuka tiger"],["Dr. Martens 1460","boot","dr martens boots"],["Birkenstock Boston","comfort","birkenstock clog"],["Crocs","comfort","crocs shoes"],["Puma Suede","classic","puma suede"],["Reebok Club C","classic","reebok club c"],["Nike Air Max 90","hype","nike air max 90"],["Timberland boots","boot","timberland boots"],["Adidas Gazelle","retro","adidas gazelle"]]},
 homes:{label:"Dream homes", prompt:"Where would you rather live?", items:[
  ["Glass penthouse","modern","penthouse city view"],["Log cabin in the snow","cozy","log cabin snow"],["Beach house","nature","beach house"],["Brutalist concrete house","modern","brutalist house"],["Japanese minimalist house","modern","japanese house"],["Victorian townhouse","classic","victorian house"],["Industrial loft","modern","industrial loft apartment"],["Treehouse","quirky","treehouse"],["Houseboat","quirky","houseboat"],["Countryside farmhouse","cozy","farmhouse countryside"],["Mid-century modern house","classic","mid century modern house"],["A castle","quirky","castle"],["Tiny house","cozy","tiny house"],["Mansion with a pool","luxury","mansion pool"],["Camper van","quirky","camper van"],["Mediterranean villa","luxury","mediterranean villa"],["Tokyo micro apartment","modern","tokyo apartment"],["Lighthouse","quirky","lighthouse"]]},
 cars:{label:"Cars", prompt:"Which car would you rather own?", items:[
  ["Porsche 911","sports"],["Lamborghini Countach","supercar"],["Ferrari F40","supercar"],["Tesla Model S","electric"],["Toyota Supra","jdm"],["Nissan Skyline GT-R","jdm"],["Ford Mustang","muscle"],["Mercedes G-Class","luxury","Mercedes-Benz G-Class"],["VW Beetle","classic","Volkswagen Beetle"],["Classic Mini","classic","Mini"],["Range Rover","luxury"],["BMW M3","sports"],["Mazda MX-5","jdm"],["DeLorean","classic","DeLorean DMC-12"],["Rolls-Royce Phantom","luxury","Rolls-Royce Phantom VIII"],["Jeep Wrangler","offroad"],["Audi R8","supercar"],["McLaren F1","supercar"],["Dodge Challenger","muscle"],["Citroën 2CV","classic"],["Tesla Cybertruck","electric"],["Honda Civic Type R","jdm"],["Bugatti Chiron","supercar"],["Lancia Delta Integrale","classic","Lancia Delta"]]},
 pets:{label:"Pets", prompt:"Which would you rather have as a pet?", items:[
  ["Golden retriever","dog","Golden Retriever"],["Cat","cat"],["Shiba Inu","dog"],["Husky","dog","Siberian Husky"],["Corgi","dog","Pembroke Welsh Corgi"],["Capybara","exotic"],["Red panda","exotic"],["Rabbit","small","Domestic rabbit"],["Budgie","bird","Budgerigar"],["Axolotl","exotic"],["Bearded dragon","reptile","Central bearded dragon"],["Hedgehog","small"],["Ferret","small"],["Horse","big"],["Ball python","reptile"],["Tortoise","reptile","Hermann's tortoise"],["Maine Coon","cat"],["Sphynx cat","cat","Sphynx cat"],["Pug","dog"],["Dobermann","dog"]]},
 art:{label:"Paintings", prompt:"Which would you rather hang on your wall?", items:[
  ["The Starry Night","post-impressionism"],["The Scream","expressionism"],["Mona Lisa","renaissance"],["Girl with a Pearl Earring","baroque"],["The Great Wave off Kanagawa","ukiyo-e"],["The Persistence of Memory","surrealism"],["Nighthawks","realism","Nighthawks (painting)"],["The Birth of Venus","renaissance"],["Water Lilies","impressionism","Water Lilies (Monet series)"],["The Kiss","modernism","The Kiss (Klimt)"],["Wanderer above the Sea of Fog","romanticism"],["American Gothic","realism"],["Café Terrace at Night","post-impressionism"],["Impression, Sunrise","impressionism"],["The Son of Man","surrealism"],["Campbell's Soup Cans","pop art"],["The Creation of Adam","renaissance"],["The Garden of Earthly Delights","renaissance"],["Liberty Leading the People","romanticism"],["The Night Watch","baroque"],["Sunflowers","post-impressionism","Sunflowers (Van Gogh series)"],["Saturn Devouring His Son","romanticism"],["A Sunday on La Grande Jatte","impressionism","A Sunday Afternoon on the Island of La Grande Jatte"],["Guernica","modernism","Guernica (Picasso)"]]},
 colours:{label:"Colours", prompt:"Which colour feels more like you?", items:[
  ["Midnight navy","cool","#1b2a49"],["Forest green","cool","#2d5a3d"],["Burnt orange","warm","#c8581f"],["Blood red","warm","#8a1c1c"],["Mustard","warm","#d4a017"],["Dusty pink","warm","#d8a7a7"],["Lavender","cool","#b8a6d9"],["Teal","cool","#1f8a85"],["Cream","neutral","#efe6d2"],["Charcoal","neutral","#333638"],["Pure black","neutral","#050505"],["Pure white","neutral","#fafafa"],["Olive","warm","#6b6b2a"],["Electric blue","bold","#1f4bff"],["Neon green","bold","#39ff14"],["Hot pink","bold","#ff3ea5"],["Sky blue","cool","#8ec9f0"],["Chocolate brown","warm","#4a2c1d"],["Sage","cool","#9cae8f"],["Terracotta","warm","#c46a4a"],["Gold","warm","#c9a227"],["Silver grey","neutral","#b9bcc0"],["Burgundy","warm","#5e1224"],["Coral","warm","#ff7f61"],["Mint","cool","#a8e6cf"],["Royal purple","cool","#5a2a82"]]},
 fonts:{label:"Fonts", prompt:"Which typeface would you rather use?", items:[
  ["Playfair Display","serif"],["Inter","sans"],["Space Grotesk","sans"],["Bebas Neue","display"],["Lobster","script"],["Pacifico","script"],["IBM Plex Mono","mono"],["Cormorant Garamond","serif"],["DM Serif Display","serif"],["Archivo Black","display"],["Syne","display"],["Unbounded","display"],["Fraunces","serif"],["Caveat","handwritten"],["Permanent Marker","handwritten"],["Press Start 2P","pixel"],["VT323","pixel"],["Montserrat","sans"],["Abril Fatface","display"],["Righteous","display"],["Orbitron","futuristic"],["Audiowide","futuristic"],["UnifrakturMaguntia","blackletter"],["Monoton","display"],["Anton","display"],["Libre Baskerville","serif"],["Josefin Sans","sans"],["Rubik Mono One","display"]]},
 // grades: [name, tag, CSS filter, overlay blended on top]; both sides show the same photo
 grades:{label:"Colour grades", prompt:"Same shot. Which grade would you rather use?", items:[
  ["Teal & orange","cinematic","saturate(1.25) contrast(1.1)","linear-gradient(180deg,rgba(0,150,150,.45),rgba(255,140,40,.4))"],
  ["Bleach bypass","gritty","saturate(.35) contrast(1.4) brightness(1.05)",""],
  ["Warm film","vintage","sepia(.35) saturate(1.25) contrast(1.05)","rgba(255,170,90,.25)"],
  ["Cold blue","moody","saturate(.75) brightness(.92)","rgba(40,90,220,.45)"],
  ["Black & white","classic","grayscale(1) contrast(1.25)",""],
  ["Faded matte","vintage","contrast(.75) brightness(1.12) saturate(.8)","rgba(255,240,220,.2)"],
  ["Punchy saturated","bold","saturate(1.9) contrast(1.15)",""],
  ["Crushed blacks","moody","contrast(1.55) brightness(.82)",""],
  ["Pastel dream","soft","saturate(.65) brightness(1.18)","rgba(255,170,210,.4)"],
  ["Night green","moody","brightness(.75) saturate(.7)","rgba(40,170,90,.4)"],
  ["Golden hour","warm","saturate(1.3) brightness(1.05)","linear-gradient(180deg,rgba(255,190,80,.5),rgba(255,90,40,.35))"],
  ["Cross-processed","bold","saturate(1.5) hue-rotate(-15deg) contrast(1.2)","rgba(200,255,60,.3)"]]}
};
// Pools whose halves are drawn by the app itself, no cover lookup
const NO_MEDIA = new Set(["powers","colours","fonts","grades"]);

// Shorthand used by the more-*.js / new-categories.js content files:
// rows("tag", ["Name", "Name|lookup query or hex"]) -> [[name, tag, extra?]]
const rows = (tag, names) => names.map((s) => { const [n, x] = s.split("|"); return x ? [n, tag, x] : [n, tag]; });
const addItems = (pool, ...groups) => POOLS[pool].items.push(...groups.flat());
// addQ(axis, ["option A|option B", ...], section for axis-less questions)
const addQ = (axis, pairs, sec) => pairs.forEach((p) => { const [a, b] = p.split("|"); FIXED.push(axis ? [axis, a, b] : [null, a, b, sec || "big"]); });
const newPool = (id, label, prompt, items, textOnly) => { POOLS[id] = { label, prompt, items }; if (textOnly) NO_MEDIA.add(id); };
