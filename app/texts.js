// Short texts to read (Letters › Read › Short texts): signs, messages and a story, from words of the course.
// after: the unit that has most of its words. voice: who reads it ('male', 'female'; null: the learner's own voice).
//   lines: [Portuguese, pronunciation guide, meaning]
//   questions: [question, right answer, wrong, wrong]; a number stands for that line of the text (0: the first)
window.TEXTS = [
  { key: "signs", level: "A1", after: "directions", voice: null, title: "Signs in town", kind: "Signs", lines: [
    ["aberto", "a-BÉR-tu", "Open"],
    ["fechado hoje", "fe-SHA-du O-zhi", "Closed today"],
    ["saída", "sa-I-da", "Exit"],
    ["banheiro", "ba-NHEY-ru", "Toilet"],
    ["farmácia", "far-MA-sya", "Pharmacy"],
  ], questions: [
    ["Which sign shows the way out?", 2, 0, 4],
    ["You have a headache. Which sign do you look for?", 4, 3, 2],
    ["Which one tells you to come back tomorrow?", 1, 0, 3],
  ] },
  { key: "hello-note", level: "A1", after: "about-you", voice: "female", title: "Ana introduces herself", kind: "An introduction", lines: [
    ["oi! meu nome é Ana.", "oy! mew NO-mi é A-na.", "Hello! My name is Ana."],
    ["eu moro em São Paulo.", "ew MÓ-ru ẽy sãw PAW-lu.", "I live in São Paulo."],
    ["tenho trinta anos e sou professora.", "TE-nhu TRĨ-ta A-nus i sow pru-fe-SO-ra.", "I'm thirty, and I'm a teacher."],
    ["sou casada e tenho dois filhos.", "sow ka-ZA-da i TE-nhu doys FI-lyus.", "I'm married and I have two children."],
    ["eu gosto de música.", "ew GÓS-tu dji MU-zi-ka.", "I like music."],
  ], questions: [
    ["How old is Ana?", "Thirty", "Twenty", "Fifty"],
    ["What is her job?", "She's a teacher", "She's a doctor", "She's a student"],
    ["How many children does she have?", "Two", "One", "Three"],
  ] },
  { key: "late-friend", level: "A1", after: "telling-time", voice: "male", title: "A friend who's late", kind: "A message", lines: [
    ["oi! desculpa, estou atrasado.", "oy! djis-KUW-pa, is-TOW a-tra-ZA-du.", "Hi! Sorry, I'm late."],
    ["está chovendo muito.", "is-TA sho-VẼ-du MŨY-tu.", "It's raining a lot."],
    ["estou no ônibus.", "is-TOW nu Ô-ni-bus.", "I'm on the bus."],
    ["chego no café em dez minutos.", "SHE-gu nu ka-FÉ ẽy déys mi-NU-tus.", "I'll be at the café in ten minutes."],
    ["estou com muita fome! até logo!", "is-TOW kõ MŨY-ta FÓ-mi! a-TÉ LO-gu!", "I'm very hungry! See you soon!"],
  ], questions: [
    ["What's the weather like?", "It's raining", "It's sunny", "It's snowing"],
    ["How is your friend coming?", "By bus", "By train", "On foot"],
    ["Where are you meeting?", "At the café", "At the station", "At the hotel"],
  ] },
  { key: "shopping-list", level: "A1", after: "shopping", voice: "female", title: "A shopping list", kind: "A note", lines: [
    ["por favor, vai no mercado.", "pur fa-VOR, vay nu mer-KA-du.", "Please go to the market."],
    ["a gente precisa de pão, leite e ovos.", "a ZHẼ-tchi pre-SI-za dji pãw, LEY-tchi i Ó-vus.", "We need bread, milk and eggs."],
    ["e um quilo de tomate.", "i ũ KI-lu dji to-MA-tchi.", "And a kilo of tomatoes."],
    ["não compra peixe: é caro demais.", "nãw KÕ-pra PEY-shi: é KA-ru dji-MAYS.", "Don't buy fish: it's too expensive."],
    ["obrigada! até hoje à noite.", "o-bri-GA-da! a-TÉ O-zhi a NOY-tchi.", "Thank you! See you this evening."],
  ], questions: [
    ["How many tomatoes should you buy?", "One kilo", "Half a kilo", "Two kilos"],
    ["What should you not buy?", "Fish", "Eggs", "Bread"],
    ["When will you see each other?", "This evening", "Tomorrow", "On Sunday"],
  ] },
  { key: "trip-message", level: "A2", after: "past-1", voice: "female", title: "A message from Salvador", kind: "A message", lines: [
    ["oi! agora estou em Salvador.", "oy! a-GÓ-ra is-TOW ẽy saw-va-DOR.", "Hi! I'm in Salvador now."],
    ["é a minha primeira vez aqui, e é muito lindo.", "é a MI-nha pri-MEY-ra vez a-KI, i é MŨY-tu LĨ-du.", "This is my first time here, and it's very beautiful."],
    ["ontem fui no museu.", "Õ-tẽy fuy nu mu-ZEW.", "Yesterday I went to the museum."],
    ["a comida é muito boa, e é barata.", "a ku-MI-da é MŨY-tu BO-a, i é ba-RA-ta.", "The food is very good, and it's cheap."],
    ["amanhã vai chover, então vou ficar no hotel.", "a-ma-NHÃ vay sho-VER, ẽ-TÃW vow fi-KAR nu o-TÉW.", "Tomorrow it will rain, so I'm staying at the hotel."],
    ["estou com saudade de você!", "is-TOW kõ saw-DA-dji dji vo-SE!", "I miss you!"],
  ], questions: [
    ["What did your friend do yesterday?", "Went to the museum", "Went to the market", "Went to the beach"],
    ["How is the food?", "Good and cheap", "Good but expensive", "Not very good"],
    ["Why stay at the hotel tomorrow?", "It will rain", "It will be too hot", "The museum is closed"],
  ] },
  { key: "get-well", level: "A2", after: "health", voice: "female", title: "A message from Grandma", kind: "A message", lines: [
    ["oi, meu amor! como você está hoje?", "oy, mew a-MOR! KO-mu vo-SE is-TA O-zhi?", "Hello, my dear! How are you today?"],
    ["sua mãe disse que você está com febre.", "SU-a mãy DJI-si ki vo-SE is-TA kõ FÉ-bri.", "Your mum says you have a fever."],
    ["bebe chá e dorme muito.", "BÉ-bi sha i DÓR-mi MŨY-tu.", "Drink tea and sleep a lot."],
    ["não vai pro trabalho amanhã.", "nãw vay pru tra-BA-lyu a-ma-NHÃ.", "Don't go to work tomorrow."],
    ["eu oro por você todo dia.", "ew Ó-ru pur vo-SE TO-du DJI-a.", "I pray for you every day."],
    ["melhoras! Deus te abençoe!", "me-LYÓ-ras! dews tchi a-bẽ-SO-i!", "Get well soon. God bless you!"],
  ], questions: [
    ["What does Mum say?", "You have a fever", "You have a headache", "You're late"],
    ["What should you drink?", "Tea", "Coffee", "Milk"],
    ["What shouldn't you do tomorrow?", "Go to work", "Sleep a lot", "Drink tea"],
  ] },
  { key: "lost-wallet", level: "A2", after: "story", voice: null, title: "The lost wallet", kind: "A story", lines: [
    ["um dia, a Júlia foi no mercado.", "ũ DJI-a, a ZHU-lya foy nu mer-KA-du.", "One day Júlia went to the market."],
    ["de repente ela disse: \"onde está a minha carteira?\"", "dji he-PẼ-tchi É-la DJI-si: \"Õ-dji is-TA a MI-nha kar-TEY-ra?\"", "Suddenly she said: “Where is my wallet?”"],
    ["ela estava muito preocupada.", "É-la is-TA-va MŨY-tu pre-o-ku-PA-da.", "She was very worried."],
    ["um homem disse: \"essa é a sua carteira?\"", "ũ O-mẽy DJI-si: \"É-sa é a SU-a kar-TEY-ra?\"", "A man said: “Is this your wallet?”"],
    ["\"sim! obrigada!\", disse a Júlia.", "\"sĩ! o-bri-GA-da!\", DJI-si a ZHU-lya.", "“Yes! Thank you!” said Júlia."],
    ["no final ela estava feliz. \"graças a Deus!\"", "nu fi-NAW É-la is-TA-va fe-LIS. \"GRA-sas a dews!\"", "In the end she was happy. “Thank God!”"],
  ], questions: [
    ["Where did Júlia go?", "To the market", "To the bank", "To the hotel"],
    ["What was missing?", "Her wallet", "Her phone", "Her key"],
    ["Who had it?", "A man", "A friend", "Her husband"],
  ] },
  // ----- B1 -----
  { key: "grandma-story", level: "B1", after: "used-to", voice: "female", title: "When I was a girl", kind: "A memory", lines: [
    ["quando eu era menina, eu morava numa cidade muito pequena.", "KWÃ-du ew É-ra me-NI-na, ew mo-RA-va NU-ma si-DA-dji MŨY-tu pe-KE-na.", "When I was a girl, I lived in a very small town."],
    ["não tinha luz, e à noite meu pai contava histórias pra gente.", "nãw TCHI-nha lus, i a NOY-tchi mew pay kõ-TA-va is-TÓ-ryas pra ZHẼ-tchi.", "There was no electricity, and at night my father told us stories."],
    ["meus irmãos e eu andávamos uma hora pra chegar na escola.", "mews ir-MÃWS i ew ã-DA-va-mus U-ma Ó-ra pra she-GAR na is-KÓ-la.", "My brothers and I walked for an hour to get to school."],
    ["um dia começou a chover, e o rio subiu muito rápido.", "ũ DJI-a ko-me-SOW a sho-VER, i u HI-u su-BIW MŨY-tu HA-pi-du.", "One day it started to rain, and the river rose very fast."],
    ["a gente não podia voltar pra casa, e um homem nos levou no cavalo dele.", "a ZHẼ-tchi nãw po-DJI-a vow-TAR pra KA-za, i ũ O-mẽy nus le-VOW nu ka-VA-lu DE-li.", "We couldn't go back home, and a man took us on his horse."],
    ["hoje tem uma ponte, mas eu ainda me lembro daquele cavalo.", "O-zhi tẽy U-ma PÕ-tchi, mas ew a-Ĩ-da mi LẼ-bru da-KE-li ka-VA-lu.", "Today there's a bridge, but I still remember that horse."],
  ], questions: [
    ["How did the children get to school?", "On foot", "By bus", "On horseback"],
    ["Why couldn't they go home?", "The river had risen", "It was dark", "The bridge had broken"],
    ["What is there today that wasn't there before?", "A bridge", "A school", "A river"],
  ] },
  { key: "apartment-ad", level: "B1", after: "renting", voice: "male", title: "Apartment for rent", kind: "An ad", lines: [
    ["aluga-se apartamento no centro, perto do metrô.", "a-LU-ga-si a-par-ta-MẼ-tu nu SẼ-tru, PÉR-tu du me-TRO.", "Apartment for rent in the center, near the metro."],
    ["dois quartos, um banheiro, cozinha com fogão e geladeira.", "doys KWAR-tus, ũ ba-NHEY-ru, ko-ZI-nha kõ fo-GÃW i zhe-la-DEY-ra.", "Two bedrooms, one bathroom, kitchen with stove and fridge."],
    ["aluguel: dois mil reais por mês, mais um mês de depósito.", "a-lu-GÉW: doys miw he-AYS pur meys, mays ũ meys dji de-PÓ-zi-tu.", "Rent: two thousand reais a month, plus one month's deposit."],
    ["a água está incluída. a luz e a internet não estão incluídas.", "a A-gwa is-TA ĩ-klu-I-da. a lus i a ĩ-ter-NÉ-tchi nãw is-TÃW ĩ-klu-I-das.", "Water is included. Electricity and internet are not included."],
    ["não aceita animais.", "nãw a-SEY-ta a-ni-MAYS.", "No pets."],
    ["pra visitar, ligue depois das seis da tarde.", "pra vi-zi-TAR, LI-gi de-POYS das seys da TAR-dji.", "To visit, call after six in the evening."],
  ], questions: [
    ["You have a dog. Can you rent it?", "No, pets aren't allowed", "Yes", "Only with a bigger deposit"],
    ["What do you pay on top of the rent?", "Electricity and internet", "Water", "Nothing"],
    ["When should you call?", "After six in the evening", "Before six", "In the morning"],
  ] },
  { key: "shop-email", level: "B1", after: "complaints", voice: "female", title: "An email to a shop", kind: "An email", lines: [
    ["bom dia. há duas semanas, eu comprei uma luminária na sua loja.", "bõ DJI-a. a DU-as se-MA-nas, ew kõ-PREY U-ma lu-mi-NA-rya na SU-a LÓ-zha.", "Good morning. Two weeks ago, I bought a lamp in your shop."],
    ["me disseram que ela chegava em três dias, mas chegou ontem.", "mi dji-SÉ-rãw ki É-la she-GA-va ẽy treys DJI-as, mas she-GOW Õ-tẽy.", "They told me it would arrive in three days, but it arrived yesterday."],
    ["além disso, ela está quebrada, e não é da cor que eu pedi.", "a-LẼY DJI-su, É-la is-TA ke-BRA-da, i nãw é da kor ki ew pe-DJI.", "Besides, it's broken, and it's not the color I ordered."],
    ["eu liguei duas vezes, mas ninguém me ajudou.", "ew li-GEY DU-as VE-zis, mas nĩ-GẼY mi a-zhu-DOW.", "I called twice, but nobody helped me."],
    ["eu gostaria que vocês trocassem, ou que devolvessem o meu dinheiro.", "ew gos-ta-RI-a ki vo-SEYS tro-KA-sẽy, ow ki de-vow-VE-sẽy u mew dji-NHEY-ru.", "I'd like you to exchange it, or give me my money back."],
    ["obrigada pela ajuda. Ana Torres", "o-bri-GA-da PE-la a-ZHU-da. A-na TO-his", "Thank you for your help. Ana Torres"],
  ], questions: [
    ["What did Ana buy?", "A lamp", "A table", "A phone"],
    ["How many things are wrong with the lamp itself?", "Two: it's broken and the wrong color", "One: it's broken", "None: it was only late"],
    ["What does she want?", "A new one or her money back", "A discount", "A phone call"],
  ] },
  { key: "the-wallet", level: "B1", after: "work", voice: null, title: "The wallet", kind: "A story", lines: [
    ["o Mateus estava no ônibus quando viu uma carteira no chão.", "u ma-TEWS is-TA-va nu Ô-ni-bus KWÃ-du viw U-ma kar-TEY-ra nu shãw.", "Mateus was on the bus when he saw a wallet on the floor."],
    ["dentro tinha muito dinheiro, e a foto de uma família.", "DẼ-tru TCHI-nha MŨY-tu dji-NHEY-ru, i a FÓ-tu dji U-ma fa-MI-lya.", "Inside there was a lot of money, and a photo of a family."],
    ["um amigo disse pra ele: se eu fosse você, eu não diria nada.", "ũ a-MI-gu DJI-si pra E-li: si ew FO-si vo-SE, ew nãw dji-RI-a NA-da.", "A friend told him: if I were you, I wouldn't say anything."],
    ["mas o Mateus procurou o endereço, e foi na casa naquela mesma noite.", "mas u ma-TEWS pro-ku-ROW u ẽ-de-RE-su, i foy na KA-za na-KÉ-la MEZ-ma NOY-tchi.", "But Mateus looked for the address, and went to the house that same night."],
    ["uma senhora abriu a porta. quando ela viu a carteira, começou a chorar.", "U-ma se-NHO-ra a-BRIW a PÓR-ta. KWÃ-du É-la viw a kar-TEY-ra, ko-me-SOW a sho-RAR.", "A lady opened the door. When she saw the wallet, she started to cry."],
    ["era o dinheiro pra operação do filho dela.", "É-ra u dji-NHEY-ru pra o-pe-ra-SÃW du FI-lyu DÉ-la.", "It was the money for her son's operation."],
    ["ela perguntou como podia agradecer. ele disse: com um café.", "É-la per-gũ-TOW KO-mu po-DJI-a a-gra-de-SER. E-li DJI-si: kõ ũ ka-FÉ.", "She asked how she could thank him. He said: with a coffee."],
  ], questions: [
    ["Where did Mateus find the wallet?", "On a bus", "In a café", "At the lady's house"],
    ["What should he do, according to his friend?", "Say nothing", "Go to the police", "Look for the address"],
    ["What was the money for?", "A son's operation", "A trip", "The rent"],
    ["What did Mateus ask for?", "A coffee", "Money", "Nothing"],
  ] },
  { key: "friend-letter", level: "B1", after: "sharing-faith", voice: "female", title: "News from a friend", kind: "A letter", lines: [
    ["querida Sara, espero que você e a sua família estejam bem.", "ke-RI-da SA-ra, is-PÉ-ru ki vo-SE i a SU-a fa-MI-lya is-TE-zhãw bẽy.", "Dear Sara, I hope you and your family are well."],
    ["minha mãe já saiu do hospital, graças a Deus.", "MI-nha mãy zha sa-IW du os-pi-TAW, GRA-sas a dews.", "My mom is out of the hospital now, thank God."],
    ["quando ela estava doente, eu tinha muito medo, e não conseguia dormir.", "KWÃ-du É-la is-TA-va do-Ẽ-tchi, ew TCHI-nha MŨY-tu ME-du, i nãw kõ-se-GI-a dor-MIR.", "When she was sick, I was very afraid, and I couldn't sleep."],
    ["uma noite, eu li um versículo: não tenha medo, porque eu estou com você.", "U-ma NOY-tchi, ew li ũ ver-SI-ku-lu: nãw TE-nha ME-du, pur-KE ew is-TOW kõ vo-SE.", "One night, I read a verse: do not be afraid, for I am with you."],
    ["desde aquele dia, eu sinto paz. eu sei que você orou por nós.", "DEZ-dji a-KE-li DJI-a, ew SĨ-tu pays. ew sey ki vo-SE o-ROW pur nós.", "Since that day, I feel peace. I know you prayed for us."],
    ["eu queria que você viesse no Natal. a gente está com saudade!", "ew ke-RI-a ki vo-SE vi-É-si nu na-TAW. a ZHẼ-tchi is-TA kõ saw-DA-dji!", "I wish you would come at Christmas. We miss you!"],
  ], questions: [
    ["How is the mother now?", "Out of the hospital", "Still in the hospital", "Visiting Sara"],
    ["What helped the friend have peace?", "A verse she read", "A medicine", "A phone call"],
    ["What does she wish?", "That Sara would come at Christmas", "That Sara would write more", "That she could travel"],
  ] },
];
