// The language this app teaches. Everything the engine (app.js) needs to know about Brazilian Portuguese is here.
(function () {
  const api = {
    code: 'pt',
    bcp47: 'pt-BR',           // browser speech and speech recognition
    name: 'Portuguese',
    dir: 'ltr',
    // The two people in every conversation (the voices are Microsoft's Antonio and Francisca).
    speakers: { male: 'Pedro', female: 'Ana' },
    testPhrase: 'oi, tudo bem?',
    // Anything that is not part of a word: letters with their accents, and the hyphen of bem-vindo, stay.
    notLetters: /[^A-Za-zÀ-ÖØ-öø-ÿ-]/g,
    // A word, for counting words and spotting text in the language.
    wordRe: /[A-Za-zÀ-ÖØ-öø-ÿ]/,
    // The romanization is a pronunciation guide, one per word, stressed syllable in capitals: o-bri-GA-du.
    // The hyphens split syllables inside a word, so a whole word is one unit when lighting it up.
    romUnit: /[^\s]+/g,
    // Portuguese has no vowel points: what you read is what is printed.
    plainReading: false,
    stripPoints: s => s,
    // Speech recognition: compare loosely, without accents, capitals or punctuation.
    speechNorm: s => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[\s.,!?…'"-]/g, ''),
    // Where synced progress is stored. Empty: sync is off.
    syncUrl: 'https://learn-portuguese-sync.businessempire767.workers.dev',
    // The Letters tab: spelling and sounds (the Latin alphabet is already known).
    letters: {
      tab: 'Sounds of the letters',
      kinds: { vowel: 'vowel', nasal: 'nasal sound', consonant: 'spelling', ending: 'word ending' },
      intro: k => `This ${k} sounds like this:`,
      ask: k => `How do you say this ${k}?`,
      which: k => `Which spelling makes this sound? Picture it, or write it in the air.`,
      soundAsk: it => 'How is this said?',
      spoken: false,            // a card's name is a key word, not the letter's name: "same as" shows the spelling
      today: 'Five minutes on spelling and sounds.',
    },

    // Gendered words, written inline in the course text:
    //   {obrigado|obrigada}   the speaker's form: male | female
    //   {>cansado|cansada}    the listener's form: to a man | to a woman
    // speakerFemale / listenerFemale pick the side. The pronunciation guide uses the same marks.
    fillForms(s, speakerFemale, listenerFemale) {
      return s
        .replace(/\{>([^|{}]*)\|([^|{}]*)\}/g, (m, man, woman) => (listenerFemale ? woman : man))
        .replace(/\{([^|{}>]*)\|([^|{}]*)\}/g, (m, man, woman) => (speakerFemale ? woman : man));
    },
  };
  if (typeof window !== 'undefined') window.LANG = api;
  if (typeof module !== 'undefined') module.exports = api;
})();
