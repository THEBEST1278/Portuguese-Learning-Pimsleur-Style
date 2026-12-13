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
    // Letters › Sounds: which characters of `text` make the sound of the card `it` (one true / false per
    // character), so they can stand out and light up: the lh in trabalho, the ão in pão.
    //   an ending (-o, -r): only at the end of the word
    //   a vowel: its first place in the word, where it is stressed in the key words (casa, água: an
    //            unaccented a, i or u also matches its accented form á, í, ú)
    //   a spelling: everywhere it is, except a single r or s that is half of rr or ss
    part(it, text) {
      const chars = [...text], low = chars.map(c => c.toLowerCase()), on = chars.map(() => false);
      const sp = [...it.th.replace(/^-/, '').toLowerCase()];
      const at = i => sp.every((c, k) => low[i + k] === c);
      if (it.kind === 'ending') {
        const i = chars.length - sp.length;
        if (i >= 0 && at(i)) sp.forEach((c, k) => { on[i + k] = true; });
      } else if (it.kind === 'vowel') {
        const fold = c => (sp.length === 1 && 'aiu'.includes(sp[0]) ? c.normalize('NFD').replace(/\u0301/g, '').normalize('NFC') : c);
        const i = low.findIndex(c => fold(c) === sp[0]);
        if (i >= 0) on[i] = true;
      } else {
        for (let i = 0; i + sp.length <= chars.length; i++) {
          if (!at(i)) continue;
          if (sp.length === 1 && 'rs'.includes(sp[0]) && (low[i - 1] === sp[0] || low[i + 1] === sp[0])) continue;
          sp.forEach((c, k) => { on[i + k] = true; });
        }
      }
      if (on.some(Boolean)) return on;
      // Not spelled that way here, but the same sound: an accent left off or added (nossa, também),
      // a first r said like rr (Rio), te and de at the end said chi and dji (noite, tarde), g before e or i
      // said like j (gente).
      const bare = c => c.normalize('NFD').replace(/[\u0300-\u036f]/g, '');
      const bl = low.map(bare), bs = sp.map(bare);
      const other = {
        rr: () => (bl[0] === 'r' ? [0] : []),
        ti: () => (/te$/.test(bl.join('')) ? [chars.length - 2, chars.length - 1] : []),
        di: () => (/de$/.test(bl.join('')) ? [chars.length - 2, chars.length - 1] : []),
        j: () => bl.flatMap((c, i) => (c === 'g' && 'ei'.includes(bl[i + 1] || '-') ? [i] : [])),
      }[it.th];
      if (other) other().forEach(i => { on[i] = true; });
      else for (let i = 0; i + bs.length <= chars.length; i++) {
        if (!bs.every((c, k) => bl[i + k] === c)) continue;
        bs.forEach((c, k) => { on[i + k] = true; });
        if (it.kind === 'vowel') break;
      }
      return on;
    },

    letters: {
      tab: 'Sounds of the letters',
      kinds: { vowel: 'vowel', nasal: 'nasal sound', consonant: 'spelling', ending: 'word ending' },
      intro: k => `This ${k} sounds like this:`,
      ask: k => `How do you say this ${k}?`,
      which: k => `Which spelling makes this sound? Picture it, or write it in the air.`,
      soundAsk: it => 'How is this said?',
      soundIntro: n => `${n} cards: the vowels, the nasal sounds, word endings and spellings, a few new ones each round`,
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
