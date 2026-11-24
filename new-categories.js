// New categories. newPool(id, label, prompt, items, textOnly)

newPool("albums", "Albums", "Which album would you rather play start to finish?", [
 ...rows("rap", ["To Pimp a Butterfly – Kendrick Lamar","good kid, m.A.A.d city – Kendrick Lamar","DAMN. – Kendrick Lamar","My Beautiful Dark Twisted Fantasy – Kanye West","Graduation – Kanye West","The College Dropout – Kanye West","Yeezus – Kanye West","Astroworld – Travis Scott","Rodeo – Travis Scott","Utopia – Travis Scott","Take Care – Drake","Nothing Was the Same – Drake","Illmatic – Nas","Ready to Die – The Notorious B.I.G.","The Marshall Mathers LP – Eminem","2001 – Dr. Dre","Enter the Wu-Tang (36 Chambers) – Wu-Tang Clan","Aquemini – Outkast","IGOR – Tyler, The Creator","Flower Boy – Tyler, The Creator","Call Me If You Get Lost – Tyler, The Creator","Die Lit – Playboi Carti","Whole Lotta Red – Playboi Carti","Swimming – Mac Miller","Man on the Moon: The End of Day – Kid Cudi","2014 Forest Hills Drive – J. Cole","Psychodrama – Dave"]),
 ...rows("r&b", ["Blonde – Frank Ocean","Channel Orange – Frank Ocean","SOS – SZA","Ctrl – SZA","After Hours – The Weeknd","Starboy – The Weeknd","House of Balloons – The Weeknd","Freudian – Daniel Caesar","Lemonade – Beyoncé","Renaissance – Beyoncé","Voodoo – D'Angelo"]),
 ...rows("pop", ["Thriller – Michael Jackson","Purple Rain – Prince","Back to Black – Amy Winehouse","21 – Adele","1989 – Taylor Swift","folklore – Taylor Swift","Happier Than Ever – Billie Eilish","When We All Fall Asleep, Where Do We Go? – Billie Eilish","Future Nostalgia – Dua Lipa","Short n' Sweet – Sabrina Carpenter","BRAT – Charli XCX","SOUR – Olivia Rodrigo","Melodrama – Lorde","Born to Die – Lana Del Rey","Demon Days – Gorillaz"]),
 ...rows("electronic", ["Random Access Memories – Daft Punk","Discovery – Daft Punk","Homework – Daft Punk","Hurry Up, We're Dreaming – M83","Settle – Disclosure","Immunity – Jon Hopkins","Selected Ambient Works 85–92 – Aphex Twin","Mezzanine – Massive Attack","Cross – Justice","Actual Life – Fred again.."]),
 ...rows("rock", ["AM – Arctic Monkeys","Whatever People Say I Am, That's What I'm Not – Arctic Monkeys","OK Computer – Radiohead","In Rainbows – Radiohead","Kid A – Radiohead","Nevermind – Nirvana","The Dark Side of the Moon – Pink Floyd","Wish You Were Here – Pink Floyd","Abbey Road – The Beatles","Rumours – Fleetwood Mac","Back in Black – AC/DC","Master of Puppets – Metallica","Hybrid Theory – Linkin Park","American Idiot – Green Day","Is This It – The Strokes","Currents – Tame Impala","Lonerism – Tame Impala","Oracular Spectacular – MGMT","Teen Dream – Beach House","Favourite Worst Nightmare – Arctic Monkeys"]),
 ...rows("german", ["Palmen aus Plastik – Bonez MC & RAF Camora","Stadtaffe – Peter Fox","Mutter – Rammstein","Sehnsucht – Rammstein"]),
 ...rows("jazz", ["Kind of Blue – Miles Davis","A Love Supreme – John Coltrane","Blue – Joni Mitchell"]),
 ...rows("latin", ["Un Verano Sin Ti – Bad Bunny","DeBÍ TiRAR MáS FOToS – Bad Bunny","MOTOMAMI – ROSALÍA"]),
 ...rows("score", ["Interstellar Soundtrack – Hans Zimmer","Dune Soundtrack – Hans Zimmer","Spirited Away Soundtrack – Joe Hisaishi"])
]);

newPool("artists", "Artists", "Whose music would you rather only listen to for a month?", [
 ...rows("rap", ["Kendrick Lamar","Kanye West","Drake","Travis Scott","Tyler, The Creator","J. Cole","Eminem","Playboi Carti","Future","21 Savage","Lil Uzi Vert","A$AP Rocky","Mac Miller","Kid Cudi","Childish Gambino","2Pac","The Notorious B.I.G.","Nas","Snoop Dogg","Dr. Dre","Jay-Z","Nicki Minaj","Doja Cat","Megan Thee Stallion","Central Cee","Dave","Stormzy","Skepta","Metro Boomin"]),
 ...rows("german", ["Bonez MC","RAF Camora","Apache 207","Ufo361","Luciano","Capital Bra","Sido","Peter Fox","Ski Aggu","Badmómzjay"]),
 ...rows("r&b", ["Frank Ocean","The Weeknd","SZA","Daniel Caesar","Steve Lacy","Brent Faiyaz","Beyoncé","Rihanna","Bruno Mars","Giveon"]),
 ...rows("pop", ["Billie Eilish","Taylor Swift","Dua Lipa","Ariana Grande","Harry Styles","Olivia Rodrigo","Sabrina Carpenter","Lady Gaga","Charli XCX","Lana Del Rey","Chappell Roan","Ed Sheeran","Justin Bieber","Michael Jackson"]),
 ...rows("electronic", ["Daft Punk","Justice","Fred again..","Skrillex","Avicii","Calvin Harris","Disclosure","Kaytranada","Aphex Twin","Deadmau5","Porter Robinson","Four Tet"]),
 ...rows("rock", ["Tame Impala","Arctic Monkeys","Radiohead","The Strokes","Gorillaz","Nirvana","Queen","The Beatles","Pink Floyd","Linkin Park","Coldplay","Imagine Dragons","Red Hot Chili Peppers","Foo Fighters","Rammstein","Metallica"]),
 ...rows("latin", ["Bad Bunny","Rosalía","Karol G","J Balvin"]),
 ...rows("k-pop", ["BTS","BLACKPINK","NewJeans","Stray Kids"]),
 ...rows("score", ["Hans Zimmer","Ludovico Einaudi","Joe Hisaishi","John Williams","Ennio Morricone"])
]);

newPool("books", "Books", "Which book would you rather read next?", [
 ...rows("dystopia", ["1984 – George Orwell","Animal Farm – George Orwell","Brave New World – Aldous Huxley","Fahrenheit 451 – Ray Bradbury","The Hunger Games – Suzanne Collins","The Handmaid's Tale – Margaret Atwood"]),
 ...rows("sci-fi", ["Dune – Frank Herbert","Foundation – Isaac Asimov","Neuromancer – William Gibson","The Hitchhiker's Guide to the Galaxy – Douglas Adams","Project Hail Mary – Andy Weir","The Martian – Andy Weir","Ender's Game – Orson Scott Card","The Three-Body Problem – Liu Cixin","Do Androids Dream of Electric Sheep? – Philip K. Dick"]),
 ...rows("classic", ["Frankenstein – Mary Shelley","Dracula – Bram Stoker","The Great Gatsby – F. Scott Fitzgerald","To Kill a Mockingbird – Harper Lee","The Catcher in the Rye – J. D. Salinger","Of Mice and Men – John Steinbeck","Pride and Prejudice – Jane Austen","Jane Eyre – Charlotte Brontë","Wuthering Heights – Emily Brontë","Crime and Punishment – Fyodor Dostoevsky","The Brothers Karamazov – Fyodor Dostoevsky","The Metamorphosis – Franz Kafka","The Trial – Franz Kafka","Faust – Johann Wolfgang von Goethe","The Little Prince – Antoine de Saint-Exupéry","The Stranger – Albert Camus","Siddhartha – Hermann Hesse","Steppenwolf – Hermann Hesse","The Reader – Bernhard Schlink","Perfume – Patrick Süskind","All Quiet on the Western Front – Erich Maria Remarque","The Picture of Dorian Gray – Oscar Wilde"]),
 ...rows("fantasy", ["The Hobbit – J. R. R. Tolkien","The Fellowship of the Ring – J. R. R. Tolkien","Harry Potter and the Philosopher's Stone – J. K. Rowling","A Game of Thrones – George R. R. Martin","The Name of the Wind – Patrick Rothfuss","Mistborn – Brandon Sanderson","The Way of Kings – Brandon Sanderson","Percy Jackson and the Lightning Thief – Rick Riordan","The Lion, the Witch and the Wardrobe – C. S. Lewis","Northern Lights – Philip Pullman","The Neverending Story – Michael Ende"]),
 ...rows("thriller", ["Gone Girl – Gillian Flynn","The Girl with the Dragon Tattoo – Stieg Larsson","The Silence of the Lambs – Thomas Harris","The Da Vinci Code – Dan Brown","And Then There Were None – Agatha Christie","The Shining – Stephen King","It – Stephen King","The Road – Cormac McCarthy","Blood Meridian – Cormac McCarthy","Fight Club – Chuck Palahniuk"]),
 ...rows("modern", ["The Alchemist – Paulo Coelho","Norwegian Wood – Haruki Murakami","Kafka on the Shore – Haruki Murakami","The Kite Runner – Khaled Hosseini","Life of Pi – Yann Martel","The Book Thief – Markus Zusak","The Fault in Our Stars – John Green","Normal People – Sally Rooney","It Ends with Us – Colleen Hoover","The Seven Husbands of Evelyn Hugo – Taylor Jenkins Reid","Tomorrow, and Tomorrow, and Tomorrow – Gabrielle Zevin"]),
 ...rows("non-fiction", ["Atomic Habits – James Clear","Sapiens – Yuval Noah Harari","Thinking, Fast and Slow – Daniel Kahneman","The 48 Laws of Power – Robert Greene","Rich Dad Poor Dad – Robert Kiyosaki","Can't Hurt Me – David Goggins","Meditations – Marcus Aurelius","Man's Search for Meaning – Viktor Frankl","The Subtle Art of Not Giving a F*ck – Mark Manson","Steal Like an Artist – Austin Kleon","In the Blink of an Eye – Walter Murch","Save the Cat! – Blake Snyder","Show Your Work! – Austin Kleon"]),
 ...rows("comics", ["Watchmen – Alan Moore","Maus – Art Spiegelman","Berserk – Kentaro Miura","One Piece Vol. 1 – Eiichiro Oda","Death Note Vol. 1 – Tsugumi Ohba","Vagabond – Takehiko Inoue","Akira – Katsuhiro Otomo","Batman: The Dark Knight Returns – Frank Miller"])
]);

newPool("anime", "Anime", "Which anime would you rather start tonight?", [
 ...rows("shonen", ["Demon Slayer|Kimetsu no Yaiba","Jujutsu Kaisen","One Piece","Naruto","Naruto Shippuden","Bleach","Dragon Ball Z","Dragon Ball Super","Hunter x Hunter","My Hero Academia","Black Clover","Fire Force","Dandadan","Kaiju No. 8","Solo Leveling","Blue Exorcist","Fullmetal Alchemist: Brotherhood","Mob Psycho 100","One-Punch Man","JoJo's Bizarre Adventure","Gintama"]),
 ...rows("seinen", ["Attack on Titan","Chainsaw Man","Vinland Saga","Berserk","Tokyo Ghoul","Monster","Parasyte|Parasyte: The Maxim","Devilman Crybaby","Psycho-Pass","Dororo","Made in Abyss","Frieren|Frieren: Beyond Journey's End","Hell's Paradise"]),
 ...rows("sci-fi", ["Steins;Gate","Code Geass","Cowboy Bebop","Neon Genesis Evangelion","Ghost in the Shell: Stand Alone Complex","Cyberpunk: Edgerunners","Dr. Stone","The Promised Neverland","Erased","Death Note"]),
 ...rows("romance", ["Your Lie in April","Toradora!","Clannad","Kaguya-sama: Love Is War","Horimiya","Violet Evergarden","Fruits Basket","My Dress-Up Darling"]),
 ...rows("sports", ["Haikyu!!","Kuroko's Basketball","Blue Lock","Hajime no Ippo","Slam Dunk","Initial D","Ping Pong the Animation"]),
 ...rows("isekai", ["Re:Zero|Re:Zero kara Hajimeru Isekai Seikatsu","That Time I Got Reincarnated as a Slime","Overlord","No Game No Life","KonoSuba","Sword Art Online","Mushoku Tensei"]),
 ...rows("comedy", ["Spy x Family","Bocchi the Rock!","K-On!","Oshi no Ko","Great Teacher Onizuka","Lycoris Recoil","Nichijou"]),
 ...rows("classic", ["Samurai Champloo","Sailor Moon","Pokémon","Yu-Gi-Oh!","Mushishi","Fate/Zero","Akame ga Kill!"])
]);

newPool("drinks", "Drinks", "What would you rather drink right now?", [
 ...rows("coffee", ["Espresso","Cappuccino","Flat white","Latte macchiato","Iced coffee","Cold brew|Cold brew coffee","Vietnamese iced coffee","Turkish coffee"]),
 ...rows("tea", ["Matcha latte|Matcha","Chai latte|Masala chai","Bubble tea","Green tea","Earl Grey tea","Moroccan mint tea|Maghrebi mint tea","Iced tea","Sweet tea","Thai iced tea|Thai tea","Arnold Palmer|Arnold Palmer (drink)"]),
 ...rows("soda", ["Coca-Cola","Pepsi","Dr Pepper","Sprite|Sprite (drink)","Fanta","Club-Mate","Spezi","Root beer","Ginger ale","Ramune","Fritz-Kola"]),
 ...rows("energy", ["Red Bull","Monster Energy","Mountain Dew"]),
 ...rows("juice", ["Fresh orange juice|Orange juice","Lemonade","Apfelschorle","Coconut water","Smoothie","Slushie|Slush (beverage)"]),
 ...rows("milky", ["Hot chocolate","Milkshake","Lassi","Ayran","Horchata","Kefir","Oat milk","Yakult"]),
 ...rows("fizzy", ["Sparkling water|Carbonated water","Kombucha","Tonic water"])
]);

newPool("sweets", "Sweets & snacks", "Which would you rather snack on?", [
 ...rows("cake", ["Cheesecake","Brownie|Chocolate brownie","Black Forest cake|Black Forest gateau","Red velvet cake","Carrot cake","Banana bread","Tres leches cake","Bienenstich","Cupcake","Apple pie"]),
 ...rows("pastry", ["Cinnamon roll","Donut|Doughnut","Macaron","Apfelstrudel|Apple strudel","Berliner|Berliner (doughnut)","Baklava","Pain au chocolat","Éclair","Profiteroles|Profiterole","Pastel de nata","Kaiserschmarrn","Dampfnudel","Loukoumades"]),
 ...rows("asian", ["Mochi","Taiyaki","Dango","Mango sticky rice","Egg waffle"]),
 ...rows("frozen", ["Gelato","Frozen yogurt","Sundae","Banana split","Affogato"]),
 ...rows("dessert", ["Crème brûlée","Panna cotta","Halva","Turkish delight","Brigadeiro","Fudge","Dubai chocolate"]),
 ...rows("candy", ["Gummy bears|Gummy bear","Marzipan","Lebkuchen","Cotton candy","Candy apple","Lollipop","Jelly beans|Jelly bean","M&M's","Reese's Peanut Butter Cups"]),
 ...rows("chocolate", ["Kinder Bueno","Snickers","KitKat","Twix","Oreo","Nutella","Toblerone","Milka","Ritter Sport"]),
 ...rows("savoury", ["Pringles","Doritos","Popcorn","Takis","Salted peanuts|Peanut"])
]);

newPool("sports", "Sports", "Which sport would you rather play?", [
 ...rows("team", ["Football|Association football","Basketball","Volleyball","Handball","Ice hockey","American football","Baseball","Cricket","Rugby|Rugby union","Ultimate frisbee|Ultimate (sport)","Water polo"]),
 ...rows("racket", ["Tennis","Table tennis","Badminton","Padel|Padel (sport)","Squash|Squash (sport)"]),
 ...rows("combat", ["Boxing","MMA|Mixed martial arts","Judo","Karate","Wrestling","Fencing","Muay Thai","Brazilian jiu-jitsu"]),
 ...rows("motor", ["Formula One","MotoGP|Grand Prix motorcycle racing","Rally|Rallying","Motocross","Karting"]),
 ...rows("extreme", ["Skateboarding","Snowboarding","Surfing","Bouldering","Parkour","BMX","Skydiving","Freediving"]),
 ...rows("solo", ["Alpine skiing","Road cycling|Road bicycle racing","Swimming|Swimming (sport)","Diving|Diving (sport)","Gymnastics","Sprinting|Sprint (running)","Marathon","Rowing|Rowing (sport)","Sailing","Figure skating","Equestrian|Equestrianism"]),
 ...rows("precision", ["Golf","Archery","Darts","Snooker","Chess","Esports","Bowling|Ten-pin bowling"])
]);

newPool("instruments", "Instruments", "Which instrument would you rather master?", [
 ...rows("strings", ["Electric guitar","Acoustic guitar","Bass guitar","Violin","Cello","Double bass","Ukulele","Banjo","Harp","Sitar","Koto"]),
 ...rows("keys", ["Piano","Synthesizer","Pipe organ","Accordion"]),
 ...rows("drums", ["Drum kit","Tabla","Cajón","Marimba","Xylophone","Steelpan","Handpan"]),
 ...rows("brass", ["Trumpet","Trombone","French horn","Tuba"]),
 ...rows("wind", ["Saxophone","Flute","Clarinet","Harmonica","Bagpipes","Didgeridoo"]),
 ...rows("electronic", ["Turntables|Phonograph","Drum machine","Akai MPC","Theremin","Modular synth|Modular synthesizer"])
]);

newPool("tech", "Tech & gadgets", "Which would you rather own?", [
 ...rows("retro", ["Game Boy","iPod Classic","Sony Walkman|Walkman","Nokia 3310","BlackBerry","Motorola Razr","iMac G3","Tamagotchi","Boombox","CRT television|Cathode-ray tube","Technics SL-1200","Polaroid camera|Instant camera"]),
 ...rows("console", ["Nintendo Switch","PlayStation 5","PlayStation 2","Xbox 360","Nintendo 64","Sega Mega Drive","Steam Deck","Nintendo DS","PlayStation Portable","Game Boy Advance","Wii","Atari 2600"]),
 ...rows("camera", ["GoPro","DJI drone|DJI Mavic","Sony α7 III","Canon EOS 5D","Fujifilm X100","Leica M6","Blackmagic Pocket Cinema Camera"]),
 ...rows("computer", ["MacBook Pro","ThinkPad","Gaming PC|Gaming computer","Mechanical keyboard|Keyboard technology","Raspberry Pi","Arduino","iPad Pro"]),
 ...rows("wearable", ["Apple Watch","AirPods Pro","Apple Vision Pro","Meta Quest 3","Google Glass"]),
 ...rows("gadget", ["Kindle|Amazon Kindle","Rubik's Cube","Segway","Electric scooter|Electric kick scooter","3D printer|3D printing","Amazon Echo","Original iPhone|iPhone (1st generation)","Flipper Zero"])
]);

newPool("jobs", "Dream jobs", "Which job would you rather have?", [
 ...rows("creative", ["Film director","Video editor","Colourist","Motion designer","VFX artist","Animator","Concept artist","Photographer","Cinematographer","Music producer","DJ","Sound designer","Songwriter","Fashion designer","Tattoo artist","Architect","Interior designer","Graphic designer","Art director","Copywriter","Novelist","Screenwriter","Car designer"]),
 ...rows("performing", ["Actor","Stand-up comedian","YouTuber","Streamer","Professional athlete","Esports pro","Musician on tour"]),
 ...rows("tech", ["Software engineer","AI researcher","Game developer","Game designer","Cybersecurity expert","Data scientist","Robotics engineer","Formula 1 engineer"]),
 ...rows("adventure", ["Astronaut","Pilot","Travel blogger","Tour guide","Park ranger","Marine biologist","Archaeologist","Spy","Wildlife photographer"]),
 ...rows("helping", ["Doctor","Surgeon","Nurse","Paramedic","Psychologist","Vet","Teacher","Social worker","Firefighter","Personal trainer","Football coach"]),
 ...rows("business", ["CEO","Startup founder","Investor","Real estate agent","Marketing manager","Brand strategist","Lawyer","Judge","Politician","Diplomat","Police detective"]),
 ...rows("science", ["Professor","Geologist","Meteorologist","Astronomer","Chemist","Museum curator"]),
 ...rows("hands-on", ["Chef","Barista","Baker","Food critic","Farmer","Carpenter","Electrician","Mechanic","Zookeeper","Librarian","Air traffic controller"])
], true);

newPool("worlds", "Fictional worlds", "Which world would you rather live in?", [
 ...rows("fantasy", ["Middle-earth","Hogwarts","Narnia","Westeros","the Shire","Rivendell","Neverland","Wonderland","Oz","Atlantis","Asgard","Mount Olympus","Willy Wonka's factory","Laputa, the castle in the sky","the Four Nations from Avatar","Totoro's countryside","the Spirited Away bathhouse"]),
 ...rows("sci-fi", ["Pandora","Tatooine","Coruscant","Wakanda","Night City","Rapture","Arrakis","the Matrix","Jurassic Park island","the starship Enterprise","Blade Runner's Los Angeles","Neo-Tokyo","a Mars colony","the Death Star"]),
 ...rows("game", ["Hyrule","the Mushroom Kingdom","the Pokémon world","a Minecraft world","Los Santos","Vice City","Skyrim","Azeroth","Teyvat","Hallownest","an Animal Crossing island","Stardew Valley's Pelican Town","Piltover","Zaun"]),
 ...rows("cartoon", ["Springfield","Bikini Bottom","Zootopia","Monstropolis","Gravity Falls","the Toy Story world","the Inside Out mind world","Ninjago","the One Piece world","Konoha"]),
 ...rows("dystopia", ["Gotham City","Panem's Capitol","the Hunger Games arena","Mad Max's wasteland","the Upside Down","Hawkins in the 80s","Metropolis"])
], true);

newPool("characters", "Characters", "Who would you rather be for a week?", [
 ...rows("hero", ["Batman","Spider-Man","Iron Man","Captain America","Thor","Black Panther","Superman","Wonder Woman","Luke Skywalker","Aragorn","Frodo","Harry Potter","Hermione Granger","Katniss Everdeen","Link","Mario","Master Chief","Eleven","Naruto","Luffy","Goku","Buzz Lightyear","Woody","Ellie from The Last of Us","Arthur Morgan"]),
 ...rows("villain", ["The Joker","Darth Vader","Loki","Voldemort","Light Yagami","Patrick Bateman","Thanos","Hannibal Lecter","Jinx"]),
 ...rows("genius", ["Sherlock Holmes","Tony Stark","Dumbledore","Gandalf","Yoda","L from Death Note","Rick Sanchez","Willy Wonka","Neo"]),
 ...rows("antihero", ["Deadpool","Wolverine","Walter White","Jesse Pinkman","Saul Goodman","Tony Soprano","Thomas Shelby","Tyrion Lannister","Daenerys Targaryen","Jon Snow","Arya Stark","Geralt of Rivia","Kratos","John Wick","Han Solo","Jack Sparrow","Tyler Durden","Vegeta","Levi Ackerman","Eren Yeager","Gojo Satoru","Itachi Uchiha","Spike Spiegel","Vi","Wednesday Addams","Ripley","Lara Croft","Indiana Jones","James Bond","BoJack Horseman"]),
 ...rows("funny", ["Shrek","SpongeBob","Patrick Star","Homer Simpson","Bart Simpson","Morty Smith","Michael Scott","Dwight Schrute","Ted Lasso","Ferris Bueller","Forrest Gump","Saitama","Pikachu","Sonic","Kirby","Steve from Minecraft","CJ from San Andreas"])
], true);

newPool("eras", "Time periods", "When would you rather live?", [
 ...rows("ancient", ["The age of dinosaurs","The Stone Age","Ancient Mesopotamia","Ancient Egypt","Ancient Greece","Ancient Rome","The Viking Age","The Aztec Empire","The Mongol Empire"]),
 ...rows("old", ["Medieval Europe","Feudal Japan","Edo-period Japan","The Ming dynasty","The Ottoman Empire","The Renaissance","The Golden Age of Piracy","The Enlightenment","The Industrial Revolution","The Wild West","The Victorian era","The Belle Époque in Paris"]),
 ...rows("20th century", ["The Roaring Twenties","1920s Berlin","1950s America","The Space Race","Swinging Sixties London","The 1970s","1970s New York","The 1980s","1980s Tokyo","The 1990s","1990s Berlin after the Wall fell"]),
 ...rows("recent", ["The early internet era","The early 2000s","The 2010s","Right now"]),
 ...rows("future", ["2050","2100","The year 3000"])
], true);

newPool("dates", "First dates", "Which first date would you rather go on?", [
 ...rows("chill", ["Coffee and a walk","Picnic in the park","Museum","Aquarium","Bookshop browsing","Record store and coffee","Watching a movie at home","Botanical garden","Board game café","Cat café","Planetarium","Ice cream walk","Farmers market","Sunrise breakfast"]),
 ...rows("fun", ["Bowling","Mini golf","Arcade","Karaoke","Escape room","Comedy show","Theme park","Go-karting","Thrift shopping","Gaming together","Trampoline park","Laser tag","Drive-in movie","Festival"]),
 ...rows("romantic", ["Fancy dinner","Sunset on a rooftop","Beach at night","Stargazing","Night drive with music","Late-night diner","Train day trip","Dancing class"]),
 ...rows("active", ["Ice skating","Hiking to a viewpoint","Kayaking","Climbing gym","Bike ride","Photo walk"]),
 ...rows("creative", ["Cooking together","Pottery class","Painting class","Concert","Street food market","Volunteering together","Cinema"])
], true);

newPool("edits", "Editing techniques", "Which would you rather put in your edit?", [
 ...rows("transition", ["Whip pan transition","Zoom transition","Spin transition","Glitch transition","Light leak transition","Flash transition","Match cut","J-cut","L-cut","Jump cut","Smash cut","Invisible cut","Mask transition"]),
 ...rows("speed", ["Velocity speed ramp","Smooth slow motion","Freeze frame","Reversed clip","Optical flow slow-mo","Twixtor"]),
 ...rows("effect", ["Shake on the beat","Motion blur","Directional blur","Chromatic aberration","RGB split","Datamosh","Pixel sort","3D camera tracking","Parallax 3D photo","Camera shake","Handheld wobble","Fake rack focus","Depth of field blur","Neon glow outlines","Starburst highlights","Overlays and textures","Split screen","Picture in picture"]),
 ...rows("look", ["Film grain","Halation","Light leaks","Lens flare","Vignette","Bloom","Glow on highlights","VHS overlay","Teal & orange grade","Bleach bypass grade","Black & white section","Colour pop (one colour only)","Crushed blacks","Faded matte blacks","4:3 aspect ratio","Letterbox bars","Clean, no effects at all"]),
 ...rows("text", ["Kinetic typography","Subtitles that pop","Minimal lower thirds","Big bold titles","Text masked behind the subject","Lyrics on screen"]),
 ...rows("audio", ["Dialogue before the drop","Bass boost on the drop","Silence before the drop","Whoosh sound design","A riser into the beat","Muffled audio effect","Reverb tail ending"]),
 ...rows("pacing", ["Beat-synced cuts","Cuts on the snare","Long takes","Rapid montage","Slow-build intro","Cold open","Ending on a freeze","Loop ending"])
], true);

newPool("aesthetics", "Aesthetics", "Which aesthetic is more you?", [
 ...rows("fashion", ["Old money","Streetwear","Techwear","Y2K","Grunge","Goth","Emo","Skater","Preppy","Gorpcore","Normcore","Indie sleaze","Blokecore","Quiet luxury","Boho","Punk","Rockstar","Western","Japanese street fashion","Korean minimal"]),
 ...rows("vibe", ["Dark academia","Light academia","Cottagecore","Hippie 70s","Disco","Gamer setup","Anime aesthetic","Mediterranean summer","Liminal spaces","Dreamcore","Lo-fi bedroom","Neon city at night","Rainy café","Vintage Americana"]),
 ...rows("design", ["Minimalist","Maximalist","Vaporwave","Synthwave","Cyberpunk","Solarpunk","Steampunk","Frutiger Aero","Brutalist","Art deco","Bauhaus","Retro futurism","Film noir","Scandinavian"])
], true);

newPool("weather", "Weather", "Which would you rather wake up to?", [
 ...rows("cold", ["Fresh snow","Crisp frost","Blizzard","A snowstorm, cosy inside","Cloudless winter sun","Dry cold wind","Northern lights"]),
 ...rows("warm", ["Sunny and 25°C","Heatwave at 35°C","Desert heat","Beach sunrise","Humid summer night","Cherry blossom spring"]),
 ...rows("wet", ["A thunderstorm","Light rain","Tropical rain","Drizzle","Monsoon","Spring rain smell","A hailstorm"]),
 ...rows("calm", ["A foggy morning","A misty forest","Golden autumn","Autumn leaves falling","A clear starry night","Overcast and cool","A dark grey sky"]),
 ...rows("wild", ["A windy autumn day","A double rainbow","Sunset after rain"])
], true);
