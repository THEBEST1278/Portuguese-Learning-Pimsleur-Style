// New sentences for the listening drill (Listen › New sentences): things the learner has never heard,
// built only from words they already know. Not taught anywhere else, not on a review schedule.
// One set per unit, unlocked when that unit's words have been learned. The sentences in a set are close
// to each other on purpose: the wrong answers offered for one are the meanings of the others.
//   [Portuguese, pronunciation, meaning]   gender marks {m|f} and {>m|f} as in course.js
// node tools/check_course.js checks these too.
window.SENTENCES = [
  { unit: 'greetings', items: [
    ['bom dia, tudo bem?', 'bõ DJI-a, TU-du bẽy?', 'Good morning, how are you?'],
    ['boa noite, tudo bem?', 'BO-a NOY-tchi, TU-du bẽy?', 'Good evening, how are you?'],
    ['tudo bem, e você?', 'TU-du bẽy, i vo-SE?', 'Fine, and you?'],
    ['não, {obrigado|obrigada}', 'nãw, {o-bri-GA-du|o-bri-GA-da}', 'No, thank you.'],
    ['sim, por favor', 'sĩ, pur fa-VOR', 'Yes, please.'],
  ] },
  { unit: 'getting-by', items: [
    ['eu não falo inglês', 'ew nãw FA-lu ĩ-GLEYS', "I don't speak English."],
    ['você fala português?', 'vo-SE FA-la por-tu-GEYS?', 'Do you speak Portuguese?'],
    ['eu entendi um pouco', 'ew ẽ-tẽ-DJI ũ POW-ku', 'I understood a little.'],
    ['não sei português', 'nãw sey por-tu-GEYS', "I don't know Portuguese."],
  ] },
  { unit: 'numbers', items: [
    ['um, dois, três', 'ũ, doys, treys', 'one, two, three'],
    ['quatro, cinco, seis', 'KWA-tru, SĨ-ku, seys', 'four, five, six'],
    ['sete, oito, nove', 'SÉ-tchi, OY-tu, NÓ-vi', 'seven, eight, nine'],
    ['dez, nove, oito', 'déys, NÓ-vi, OY-tu', 'ten, nine, eight'],
  ] },
  { unit: 'money', items: [
    ['custa vinte reais', 'KUS-ta VĨ-tchi he-AYS', 'It costs twenty reais.'],
    ['custa cinquenta reais', 'KUS-ta sĩ-KWẼ-ta he-AYS', 'It costs fifty reais.'],
    ['não é caro', 'nãw é KA-ru', "It's not expensive."],
    ['é barato demais', 'é ba-RA-tu dji-MAYS', "It's too cheap."],
    ['posso pagar em dinheiro?', 'PÓ-su pa-GAR ẽy dji-NHEY-ru?', 'Can I pay in cash?'],
  ] },
  { unit: 'want-have-can', items: [
    ['não quero café', 'nãw KÉ-ru ka-FÉ', "I don't want coffee."],
    ['não tenho dinheiro', 'nãw TE-nhu dji-NHEY-ru', "I don't have money."],
    ['eu tenho água', 'ew TE-nhu A-gwa', 'I have water.'],
    ['você precisa de ajuda?', 'vo-SE pre-SI-za dji a-ZHU-da?', 'Do you need help?'],
    ['não tem wi-fi aqui', 'nãw tẽy uay-FAY a-KI', "There's no wifi here."],
  ] },
  { unit: 'cafe', items: [
    ['café sem leite, por favor', 'ka-FÉ sẽy LEY-tchi, pur fa-VOR', 'Coffee without milk, please.'],
    ['um suco sem açúcar', 'ũ SU-ku sẽy a-SU-kar', 'A juice without sugar.'],
    ['dois cafés, por favor', 'doys ka-FÉS, pur fa-VOR', 'Two coffees, please.'],
    ['um pão de queijo pra levar', 'ũ pãw dji KEY-zhu pra le-VAR', 'A cheese bread to go.'],
  ] },
  { unit: 'food', items: [
    ['não estou com fome', 'nãw is-TOW kõ FÓ-mi', "I'm not hungry."],
    ['estou com muita sede', 'is-TOW kõ MŨY-ta SE-dji', "I'm very thirsty."],
    ['arroz e feijão sem carne', 'a-HOZ i fey-ZHÃW sẽy KAR-ni', 'Rice and beans without meat.'],
    ['a carne está uma delícia', 'a KAR-ni is-TA U-ma de-LI-sya', 'The meat is delicious.'],
  ] },
  { unit: 'directions', items: [
    ['não é longe', 'nãw é LÕ-zhi', "It's not far."],
    ['é ali, à direita', 'é a-LI, a dji-REY-ta', "It's there, on the right."],
    ['é aqui, à esquerda', 'é a-KI, a is-KER-da', "It's here, on the left."],
    ['vira à esquerda', 'VI-ra a is-KER-da', 'Turn left.'],
    ['é perto da praia', 'é PÉR-tu da PRAY-a', "It's close to the beach."],
  ] },
  { unit: 'days', items: [
    ['hoje é segunda-feira', 'O-zhi é se-GŨ-da-FEY-ra', 'Today is Monday.'],
    ['amanhã é sábado', 'a-ma-NHÃ é SA-ba-du', 'Tomorrow is Saturday.'],
    ['até domingo', 'a-TÉ du-MĨ-gu', 'See you on Sunday.'],
    ['até sexta-feira', 'a-TÉ SES-ta-FEY-ra', 'See you on Friday.'],
  ] },
  { unit: 'telling-time', items: [
    ['são duas horas', 'sãw DU-as Ó-ras', "It's two o'clock."],
    ['são cinco e meia', 'sãw SĨ-ku i MEY-a', "It's half past five."],
    ['em dez minutos', 'ẽy déys mi-NU-tus', 'In ten minutes.'],
    ['às nove da manhã', 'as NÓ-vi da ma-NHÃ', 'At nine in the morning.'],
  ] },
  { unit: 'weather', items: [
    ['está muito frio hoje', 'is-TA MŨY-tu FRI-u O-zhi', "It's very cold today."],
    ['amanhã vai estar quente', 'a-ma-NHÃ vay is-TAR KẼ-tchi', "Tomorrow it'll be hot."],
    ['não estou com frio', 'nãw is-TOW kõ FRI-u', "I'm not cold."],
    ['está chovendo hoje', 'is-TA sho-VẼ-du O-zhi', "It's raining today."],
  ] },
  { unit: 'feelings', items: [
    ['não estou {cansado|cansada}', 'nãw is-TOW {kã-SA-du|kã-SA-da}', "I'm not tired."],
    ['estou muito {cansado|cansada}', 'is-TOW MŨY-tu {kã-SA-du|kã-SA-da}', "I'm very tired."],
    ['você está triste?', 'vo-SE is-TA TRIS-tchi?', 'Are you sad?'],
    ['estou muito feliz', 'is-TOW MŨY-tu fe-LIS', "I'm very happy."],
  ] },
  { unit: 'opinions', items: [
    ['não é lindo', 'nãw é LĨ-du', "It's not beautiful."],
    ['não é interessante', 'nãw é ĩ-te-re-SÃ-tchi', "It's not interesting."],
    ['é muito importante', 'é MŨY-tu ĩ-por-TÃ-tchi', "It's very important."],
    ['prefiro chá', 'pre-FI-ru sha', 'I prefer tea.'],
  ] },
  { unit: 'past-1', items: [
    ['comi pão', 'ko-MI pãw', 'I ate bread.'],
    ['comprei café', 'kõ-PREY ka-FÉ', 'I bought coffee.'],
    ['fui pra feira', 'fuy pra FEY-ra', 'I went to the street market.'],
    ['não dormi bem', 'nãw dor-MI bẽy', "I didn't sleep well."],
  ] },
  { unit: 'past-2', items: [
    ['ele foi pra praia', 'E-li foy pra PRAY-a', 'He went to the beach.'],
    ['ela comeu pão de queijo', 'É-la ko-MEW pãw dji KEY-zhu', 'She ate cheese bread.'],
    ['ele chegou ontem', 'E-li she-GOW Õ-tẽy', 'He arrived yesterday.'],
    ['o que ela fez?', 'u ki É-la feys?', 'What did she do?'],
  ] },
  { unit: 'future-1', items: [
    ['amanhã vou pra praia', 'a-ma-NHÃ vow pra PRAY-a', "Tomorrow I'm going to the beach."],
    ['vou comprar pão', 'vow kõ-PRAR pãw', "I'm going to buy bread."],
    ['vamos comer arroz e feijão', 'VA-mus ko-MER a-HOZ i fey-ZHÃW', "We're going to eat rice and beans."],
    ['vou estar no Rio semana que vem', 'vow is-TAR nu HI-u se-MA-na ki vẽy', "I'll be in Rio next week."],
  ] },
  { unit: 'already-never', items: [
    ['já estive na Bahia', 'zha is-TCHI-vi na ba-I-a', "I've already been to Bahia."],
    ['nunca comi pão de queijo', 'NŨ-ka ko-MI pãw dji KEY-zhu', "I've never eaten cheese bread."],
    ['ainda não comi', 'a-Ĩ-da nãw ko-MI', "I haven't eaten yet."],
    ['estou sempre feliz', 'is-TOW SẼ-pri fe-LIS', "I'm always happy."],
  ] },
];
