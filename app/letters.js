// Spelling and sounds for the Letters tab. The Latin alphabet is already known: this is how Brazilians
// say it, grouped in the order the sounds are learned.
//
// Each item is one spelling and the sound it makes.
//   th      – the spelling, shown big on screen
//   name    – a key word with that sound, said by the voice (stands in for a letter's name)
//   rom     – the key word's pronunciation guide
//   kind    – 'vowel', 'nasal', 'ending' (how a word's last letters sound) or 'consonant' (a spelling)
//   sound   – the sound, short: shown big on the Sounds card
//   say     – what the English narrator says about the sound
//   example – another word with it {th, rom, en}
//   same    – a spelling that sounds the same; note – optional, shown and said
// Every key word and example should be checked by a native speaker (docs/REVIEW.md).

(() => {
  const S = (kind, th, name, rom, sound, say, example, more = {}) => ({ id: 'L:' + th, th, name, rom, kind, sound, say, example, ...more });
  const ex = (th, rom, en) => ({ th, rom, en });

  window.LETTERS = {
    groups: [
      {
        key: 'vowels', title: 'Sounds 1 · The vowels',
        items: [
          S('vowel', 'a', 'casa', 'KA-za', 'a', 'a, as in father. Always clear and open', ex('água', 'A-gwa', 'water')),
          S('vowel', 'é', 'café', 'ka-FÉ', 'eh', 'e, open, as in bed. The sharp accent opens the vowel', ex('pé', 'pé', 'foot')),
          S('vowel', 'ê', 'você', 'vo-SE', 'e', 'e, closed, as in they, but short. The hat accent closes the vowel', ex('três', 'treys', 'three')),
          S('vowel', 'i', 'dia', 'DJI-a', 'i', 'i, as in ski', ex('aqui', 'a-KI', 'here')),
          S('vowel', 'ó', 'avó', 'a-VÓ', 'aw', 'o, open, as in law', ex('nossa', 'NÓ-sa', 'wow'), { note: 'without an accent, an o can be open or closed: listen and copy' }),
          S('vowel', 'ô', 'avô', 'a-VO', 'o', 'o, closed, as in go, but short and without the w', ex('ônibus', 'Ô-ni-bus', 'bus')),
          S('vowel', 'u', 'tudo', 'TU-du', 'u', 'u, as in rule', ex('suco', 'SU-ku', 'juice')),
        ],
      },
      {
        key: 'endings', title: 'Sounds 2 · The ends of words',
        items: [
          S('ending', '-o', 'obrigado', 'o-bri-GA-du', 'u', 'An o at the end of a word, without an accent, sounds like u', ex('tudo', 'TU-du', 'everything')),
          S('ending', '-e', 'noite', 'NOY-tchi', 'i', 'An e at the end of a word, without an accent, sounds like i', ex('leite', 'LEY-tchi', 'milk')),
          S('ending', '-l', 'Brasil', 'bra-ZIW', 'w', 'An l at the end of a syllable sounds like w', ex('legal', 'le-GAW', 'cool')),
          S('ending', '-r', 'falar', 'fa-LAR', 'r, soft', 'An r at the end of a word is soft. In Rio and much of Brazil it sounds like a light h, and many people drop it', ex('comer', 'ko-MER', 'to eat')),
        ],
      },
      {
        key: 'nasal', title: 'Sounds 3 · Through the nose',
        items: [
          S('nasal', 'ão', 'pão', 'pãw', 'ãw', 'ow, as in now, said through the nose. The tilde means nasal', ex('não', 'nãw', 'no')),
          S('nasal', 'ã', 'irmã', 'ir-MÃ', 'ã', 'a, said through the nose', ex('amanhã', 'a-ma-NHÃ', 'tomorrow')),
          S('nasal', 'õe', 'põe', 'põy', 'õy', 'oy, as in boy, said through the nose', ex('limões', 'li-MÕYS', 'lemons')),
          S('nasal', 'em', 'bem', 'bẽy', 'ẽy', 'em at the end of a word: ay, through the nose. The m itself is not said', ex('também', 'tã-BẼY', 'also')),
          S('nasal', 'im', 'sim', 'sĩ', 'ĩ', 'i, said through the nose', ex('fim', 'fĩ', 'end')),
          S('nasal', 'om', 'bom', 'bõ', 'õ', 'o, said through the nose', ex('com', 'kõ', 'with')),
          S('nasal', 'um', 'um', 'ũ', 'ũ', 'u, said through the nose', ex('algum', 'aw-GŨ', 'some')),
          S('nasal', 'an', 'cantar', 'kã-TAR', 'ã', 'a vowel before m or n in the same syllable becomes nasal', ex('quando', 'KWÃ-du', 'when')),
        ],
      },
      {
        key: 'consonants-1', title: 'Sounds 4 · r, lh, nh, ch, ç',
        items: [
          S('consonant', 'rr', 'carro', 'KA-hu', 'h', 'rr, and r at the start of a word, sound like an English h', ex('Rio', 'HI-u', 'Rio')),
          S('consonant', 'r', 'caro', 'KA-ru', 'r, tap', 'a single r between vowels is a quick tap of the tongue, like the tt in American better', ex('obrigado', 'o-bri-GA-du', 'thank you')),
          S('consonant', 'lh', 'trabalho', 'tra-BA-lyu', 'ly', 'ly, like the lli in million', ex('filho', 'FI-lyu', 'son')),
          S('consonant', 'nh', 'banheiro', 'ba-NHEY-ru', 'ny', 'ny, like the ny in canyon', ex('minha', 'MI-nha', 'my')),
          S('consonant', 'ch', 'chave', 'SHA-vi', 'sh', 'sh, as in shop', ex('chá', 'sha', 'tea')),
          S('consonant', 'ç', 'açúcar', 'a-SU-kar', 's', 's, as in sun. The little tail makes the c soft', ex('licença', 'li-SẼ-sa', 'permission'), { same: 'ss' }),
        ],
      },
      {
        key: 'consonants-2', title: 'Sounds 5 · ti, di, j, s, x, h, qu',
        items: [
          S('consonant', 'ti', 'tia', 'TCHI-a', 'tch', 't before an i sound, including a final e, sounds like the ch in cheese', ex('noite', 'NOY-tchi', 'night')),
          S('consonant', 'di', 'dia', 'DJI-a', 'dj', 'd before an i sound, including a final e, sounds like the j in jeans', ex('tarde', 'TAR-dji', 'afternoon')),
          S('consonant', 'j', 'hoje', 'O-zhi', 'zh', 'j, and g before e or i, sound like the s in measure', ex('gente', 'ZHẼ-tchi', 'people')),
          S('consonant', 's', 'casa', 'KA-za', 'z', 'a single s between two vowels sounds like z', ex('mesa', 'ME-za', 'table')),
          S('consonant', 'x', 'caixa', 'KAY-sha', 'sh', 'x usually sounds like sh', ex('peixe', 'PEY-shi', 'fish'), { note: 'in some words it is ks, as in táxi' }),
          S('consonant', 'h', 'hotel', 'o-TÉW', 'silent', 'h at the start of a word is silent', ex('hora', 'Ó-ra', 'hour')),
          S('consonant', 'qu', 'queijo', 'KEY-zhu', 'k', 'qu before e or i sounds like k', ex('quem', 'kẽy', 'who'), { note: 'before a it is kw: quanto' }),
        ],
      },
    ],
  };
})();
