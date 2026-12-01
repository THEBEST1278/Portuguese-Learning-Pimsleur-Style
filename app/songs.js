// Songs for the Song tab. Only songs whose words are free to use: traditional Brazilian songs (domínio
// público) and a Bible verse. (A modern song needs its writer's permission; one without it can still be
// "words only", with sections: [], teaching its vocabulary while the lyrics are read at the source.)
//   sections: lines of th (Portuguese; spaces mark the pieces used for reverse building), rom
//             (pronunciation guide, one per word), en (meaning), gloss: [English, Portuguese] pairs in
//             English order, so the meaning lights up word by word
//   words: key vocabulary, taught at the start of the song lesson (also added to Words as a unit)
//   source, sourceLabel: where to hear it sung
// node tools/check_course.js checks these too. Every line should be checked by a native speaker.
const yt = q => 'https://www.youtube.com/results?search_query=' + encodeURIComponent(q);
window.SONGS = [
  {
    id: 'ciranda',
    title: 'ciranda, cirandinha',
    titleEn: 'Ciranda, Cirandinha',
    artist: 'Traditional · a circle dance song',
    source: yt('Ciranda cirandinha'),
    sourceLabel: 'Hear it sung on YouTube',
    video: '',
    about: 'The song children sing holding hands in a circle, all over Brazil. The easiest place to start.',
    sections: [
      { name: 'Song', lines: [
        { th: 'ciranda, cirandinha', rom: 'si-RÃ-da, si-rã-DJI-nha', en: 'Ciranda, little ciranda',
          gloss: [['Ciranda', 'ciranda'], ['little ciranda', 'cirandinha']] },
        { th: 'vamos todos cirandar', rom: 'VA-mus TO-dus si-rã-DAR', en: "let's all dance the ciranda",
          gloss: [["let's", 'vamos'], ['all', 'todos'], ['dance the ciranda', 'cirandar']] },
        { th: 'vamos dar a meia volta', rom: 'VA-mus dar a MEY-a VÓW-ta', en: "let's turn halfway round",
          gloss: [["let's", 'vamos'], ['turn', ['dar', 'volta']], ['halfway', 'meia']] },
        { th: 'volta e meia vamos dar', rom: 'VÓW-ta i MEY-a VA-mus dar', en: "a turn and a half let's take",
          gloss: [['a turn', 'volta'], ['and', 'e'], ['a half', 'meia'], ["let's take", ['vamos', 'dar']]] },
      ] },
      { name: 'Verse', lines: [
        { th: 'o anel que tu me deste', rom: 'u a-NÉW ki tu mi DÉS-tchi', en: 'The ring that you gave me',
          gloss: [['The ring', 'anel'], ['that', 'que'], ['you', 'tu'], ['gave', 'deste'], ['me', 'me']] },
        { th: 'era vidro e se quebrou', rom: 'É-ra VI-dru i si ke-BROW', en: 'was glass, and it broke',
          gloss: [['was', 'era'], ['glass', 'vidro'], ['and', 'e'], ['it broke', ['se', 'quebrou']]] },
      ] },
    ],
    words: [
      { id: 'song-ciranda', en: 'a circle dance', th: 'ciranda', rom: 'si-RÃ-da' },
      { id: 'song-cirandinha', en: 'a little circle dance', th: 'cirandinha', rom: 'si-rã-DJI-nha' },
      { id: 'song-todos', en: 'all, everyone', th: 'todos', rom: 'TO-dus' },
      { id: 'song-volta', en: 'a turn; a return', th: 'volta', rom: 'VÓW-ta' },
      { id: 'song-anel', en: 'a ring', th: 'anel', rom: 'a-NÉW' },
      { id: 'song-tu', en: 'you (in songs, and in some regions)', th: 'tu', rom: 'tu',
        note: [{ en: 'Most Brazilians say você. Tu is used in the south and the north, and in old songs.' }] },
      { id: 'song-vidro', en: 'glass', th: 'vidro', rom: 'VI-dru' },
      { id: 'song-quebrou', en: 'broke', th: 'quebrou', rom: 'ke-BROW' },
    ],
  },
  {
    id: 'se-essa-rua',
    title: 'se essa rua fosse minha',
    titleEn: 'Se Essa Rua Fosse Minha',
    artist: 'Traditional',
    source: yt('Se essa rua fosse minha'),
    sourceLabel: 'Hear it sung on YouTube',
    video: '',
    about: 'If this street were mine, I would pave it with diamonds for my love to walk on: a lullaby and love song.',
    sections: [
      { name: 'Song', lines: [
        { th: 'se essa rua, se essa rua fosse minha', rom: 'si É-sa HU-a, si É-sa HU-a FO-si MI-nha', en: 'If this street, if this street were mine',
          gloss: [['If', 'se'], ['this', 'essa'], ['street', 'rua'], ['were', 'fosse'], ['mine', 'minha']] },
        { th: 'eu mandava, eu mandava ladrilhar', rom: 'ew mã-DA-va, ew mã-DA-va la-dri-LYAR', en: 'I would have it, I would have it paved',
          gloss: [['I', 'eu'], ['would have it', 'mandava'], ['paved', 'ladrilhar']] },
        { th: 'com pedrinhas, com pedrinhas de brilhante', rom: 'kõ pe-DRI-nhas, kõ pe-DRI-nhas dji bri-LYÃ-tchi', en: 'with little stones, with little stones of diamond',
          gloss: [['with', 'com'], ['little stones', 'pedrinhas'], ['of', 'de'], ['diamond', 'brilhante']] },
        { th: 'para o meu, para o meu amor passar', rom: 'PA-ra u mew, PA-ra u mew a-MOR pa-SAR', en: 'for my, for my love to walk on',
          gloss: [['for', 'para'], ['my', 'meu'], ['love', 'amor'], ['to walk on', 'passar']] },
      ] },
    ],
    words: [
      { id: 'song-rua', en: 'street', th: 'rua', rom: 'HU-a' },
      { id: 'song-fosse', en: 'were (if it were)', th: 'fosse', rom: 'FO-si' },
      { id: 'song-mandava', en: 'would have it done (I ordered)', th: 'mandava', rom: 'mã-DA-va' },
      { id: 'song-ladrilhar', en: 'to tile, to pave', th: 'ladrilhar', rom: 'la-dri-LYAR' },
      { id: 'song-pedrinhas', en: 'little stones', th: 'pedrinhas', rom: 'pe-DRI-nhas' },
      { id: 'song-brilhante', en: 'diamond; shining', th: 'brilhante', rom: 'bri-LYÃ-tchi' },
      { id: 'song-amor', en: 'love; my love (a person)', th: 'amor', rom: 'a-MOR' },
      { id: 'song-passar', en: 'to pass, to walk by', th: 'passar', rom: 'pa-SAR' },
    ],
  },
  {
    id: 'o-cravo',
    title: 'o cravo brigou com a rosa',
    titleEn: 'O Cravo Brigou com a Rosa',
    artist: 'Traditional · a circle dance song',
    source: yt('O cravo brigou com a rosa'),
    sourceLabel: 'Hear it sung on YouTube',
    video: '',
    about: 'The carnation fought with the rose under a balcony: a children\'s circle song, sung with a dance.',
    sections: [
      { name: 'Song', lines: [
        { th: 'o cravo brigou com a rosa', rom: 'u KRA-vu bri-GOW kõ a HÓ-za', en: 'The carnation fought with the rose',
          gloss: [['The carnation', 'cravo'], ['fought', 'brigou'], ['with', 'com'], ['the rose', 'rosa']] },
        { th: 'debaixo de uma sacada', rom: 'de-BAY-shu dji U-ma sa-KA-da', en: 'under a balcony',
          gloss: [['under', ['debaixo', 'de']], ['a', 'uma'], ['balcony', 'sacada']] },
        { th: 'o cravo saiu ferido', rom: 'u KRA-vu sa-IW fe-RI-du', en: 'the carnation came out hurt',
          gloss: [['the carnation', 'cravo'], ['came out', 'saiu'], ['hurt', 'ferido']] },
        { th: 'e a rosa despedaçada', rom: 'i a HÓ-za dis-pe-da-SA-da', en: 'and the rose torn to pieces',
          gloss: [['and', 'e'], ['the rose', 'rosa'], ['torn to pieces', 'despedaçada']] },
      ] },
    ],
    words: [
      { id: 'song-cravo', en: 'carnation (a flower)', th: 'cravo', rom: 'KRA-vu' },
      { id: 'song-brigou', en: 'fought, argued', th: 'brigou', rom: 'bri-GOW' },
      { id: 'song-rosa', en: 'rose; pink', th: 'rosa', rom: 'HÓ-za' },
      { id: 'song-debaixo', en: 'under, beneath', th: 'debaixo', rom: 'de-BAY-shu' },
      { id: 'song-sacada', en: 'balcony', th: 'sacada', rom: 'sa-KA-da' },
      { id: 'song-saiu', en: 'went out, came out', th: 'saiu', rom: 'sa-IW' },
      { id: 'song-ferido', en: 'hurt, wounded', th: 'ferido', rom: 'fe-RI-du' },
      { id: 'song-despedacada', en: 'torn to pieces', th: 'despedaçada', rom: 'dis-pe-da-SA-da' },
    ],
  },
  {
    id: 'peixe-vivo',
    title: 'peixe vivo',
    titleEn: 'Peixe Vivo',
    artist: 'Traditional · from Minas Gerais',
    source: yt('Peixe vivo cantiga'),
    sourceLabel: 'Hear it sung on YouTube',
    video: '',
    about: 'How can a living fish live out of cold water? How can I live without your company? A folk song of saudade.',
    sections: [
      { name: 'Song', lines: [
        { th: 'como pode o peixe vivo', rom: 'KO-mu PÓ-dji u PEY-shi VI-vu', en: 'How can the living fish',
          gloss: [['How', 'como'], ['can', 'pode'], ['the living fish', ['peixe', 'vivo']]] },
        { th: 'viver fora da água fria', rom: 'vi-VER FÓ-ra da A-gwa FRI-a', en: 'live out of the cold water',
          gloss: [['live', 'viver'], ['out of', 'fora'], ['the cold', 'fria'], ['water', 'água']] },
        { th: 'como poderei viver', rom: 'KO-mu po-de-REY vi-VER', en: 'how will I be able to live',
          gloss: [['how', 'como'], ['will I be able', 'poderei'], ['to live', 'viver']] },
        { th: 'sem a tua, sem a tua', rom: 'sẽy a TU-a, sẽy a TU-a', en: 'without your, without your',
          gloss: [['without', 'sem'], ['your', 'tua']] },
        { th: 'sem a tua companhia', rom: 'sẽy a TU-a kõ-pa-NHI-a', en: 'without your company',
          gloss: [['without', 'sem'], ['your', 'tua'], ['company', 'companhia']] },
      ] },
    ],
    words: [
      { id: 'song-peixe', en: 'fish', th: 'peixe', rom: 'PEY-shi' },
      { id: 'song-vivo', en: 'alive, living', th: 'vivo', rom: 'VI-vu' },
      { id: 'song-viver', en: 'to live', th: 'viver', rom: 'vi-VER' },
      { id: 'song-fora', en: 'out, outside', th: 'fora', rom: 'FÓ-ra' },
      { id: 'song-fria', en: 'cold (feminine)', th: 'fria', rom: 'FRI-a' },
      { id: 'song-poderei', en: 'I will be able', th: 'poderei', rom: 'po-de-REY' },
      { id: 'song-tua', en: 'your (feminine, with tu)', th: 'tua', rom: 'TU-a' },
      { id: 'song-companhia', en: 'company', th: 'companhia', rom: 'kõ-pa-NHI-a' },
    ],
  },
  {
    id: 'senhor-pastor',
    title: 'o Senhor é o meu pastor',
    titleEn: 'O Senhor É o Meu Pastor',
    artist: 'Psalm 23:1 · many melodies',
    source: yt('O Senhor é o meu pastor nada me faltará louvor'),
    sourceLabel: 'Hear it sung on YouTube',
    video: '',
    about: 'Psalm 23:1: the Lord is my shepherd, I shall not want. Sung in churches all over Brazil.',
    sections: [
      { name: 'Song', lines: [
        { th: 'o Senhor é o meu pastor', rom: 'u se-NHOR é u mew pas-TOR', en: 'The Lord is my shepherd',
          gloss: [['The Lord', 'Senhor'], ['is', 'é'], ['my', 'meu'], ['shepherd', 'pastor']] },
        { th: 'nada me faltará', rom: 'NA-da mi faw-ta-RA', en: 'I shall not want for anything',
          gloss: [['I', 'me'], ['shall want', 'faltará'], ['for anything', 'nada']] },
      ] },
    ],
    words: [
      { id: 'song-senhor', en: 'the Lord; sir, Mr.', th: 'Senhor', rom: 'se-NHOR',
        note: [{ en: 'Also how you say sir, or the polite you to an older man: o senhor.' }] },
      { id: 'song-pastor', en: 'shepherd; pastor', th: 'pastor', rom: 'pas-TOR' },
      { id: 'song-faltara', en: 'will be lacking', th: 'faltará', rom: 'faw-ta-RA' },
    ],
  },
];

// Each song's words become a Words unit (key words first), so they get spaced repetition like everything else.
for (const song of window.SONGS) {
  song.more = song.more || [];
  window.COURSE.units.push({ key: `song-${song.id}`, title: `Song · ${song.titleEn}`, items: [...song.words, ...song.more], song: song.id });
}
