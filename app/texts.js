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
];
