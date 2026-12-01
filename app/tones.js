// Portuguese has no tones, so the engine's tone tools (from the Thai course) stay switched off: check()
// never finds a tone. What is used here is SOUNDS, the pairs for Listen › Tricky sounds: words that
// differ in one sound an English speaker easily mixes up, and KINDS, their labels on the Listen page.
//   { key, kind, title, words: [[Portuguese, pronunciation, meaning], ...] }
// Every pair should be checked by a native speaker (docs/REVIEW.md).
(function () {
  const SOUNDS = [
    { key: 'r-rr-1', kind: 'r', title: 'r or rr', words: [['caro', 'KA-ru', 'expensive'], ['carro', 'KA-hu', 'car']] },
    { key: 'r-rr-2', kind: 'r', title: 'r or rr', words: [['coro', 'KO-ru', 'choir'], ['corro', 'KO-hu', 'I run']] },
    { key: 'o-open', kind: 'vowel', title: 'open or closed o', words: [['avó', 'a-VÓ', 'grandmother'], ['avô', 'a-VO', 'grandfather']] },
    { key: 'e-open', kind: 'vowel', title: 'open e or i', words: [['é', 'é', 'is'], ['e', 'i', 'and']] },
    { key: 'nasal-1', kind: 'nasal', title: 'nasal or not', words: [['pão', 'pãw', 'bread'], ['pau', 'paw', 'stick']] },
    { key: 'nasal-2', kind: 'nasal', title: 'nasal or not', words: [['lã', 'lã', 'wool'], ['lá', 'la', 'there']] },
    { key: 'nasal-3', kind: 'nasal', title: 'nasal or not', words: [['mão', 'mãw', 'hand'], ['mau', 'maw', 'bad']] },
    { key: 'l-lh', kind: 'lhnh', title: 'l or lh', words: [['fala', 'FA-la', 'speaks'], ['falha', 'FA-lya', 'fault, failure']] },
    { key: 'l-lh-2', kind: 'lhnh', title: 'l or lh', words: [['mola', 'MÓ-la', 'spring (coil)'], ['molha', 'MÓ-lya', 'wets']] },
    { key: 'n-nh', kind: 'lhnh', title: 'n or nh', words: [['sono', 'SO-nu', 'sleepiness'], ['sonho', 'SO-nhu', 'dream']] },
    { key: 'stress-1', kind: 'stress', title: 'which syllable is stressed', words: [['pais', 'pays', 'parents'], ['país', 'pa-IS', 'country']] },
    { key: 'stress-2', kind: 'stress', title: 'which syllable is stressed', words: [['sabia', 'sa-BI-a', 'knew'], ['sábia', 'SA-bya', 'wise (a woman)'], ['sabiá', 'sa-bi-A', 'a thrush (a bird)']] },
  ];
  const KINDS = { r: 'r or rr', vowel: 'Open or closed', nasal: 'Nasal or not', lhnh: 'l, lh, n, nh', stress: 'Stress' };
  const api = {
    check: () => null,
    CONTRASTS: [], SOUNDS, KINDS,
    CHART: { rows: {}, cols: [] },
    SIGN_NAMES: {}, CLASS_NAMES: {}, MARK_NAMES: {},
  };
  if (typeof window !== 'undefined') window.TONES = api;
  if (typeof module !== 'undefined') module.exports = api;
})();
