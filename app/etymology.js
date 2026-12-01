// Where words come from, shown when a word is tapped in the follow-along text (dotted underline).
//   en:    what the whole word means (the meaning to learn)
//   parts: the pieces it is built from: [Portuguese, pronunciation, meaning of the piece on its own]
//   note:  optional; the story behind it, or other words built the same way
window.ETYMOLOGY = {
  'obrigado': { en: 'thank you (said by a man)', parts: [['obrigado', 'o-bri-GA-du', 'obliged']], note: 'Thank you is literally: I am obliged (to you). That is why a woman says obrigada.' },
  'obrigada': { en: 'thank you (said by a woman)', parts: [['obrigada', 'o-bri-GA-da', 'obliged (a woman)']], note: 'Literally: I am obliged (to you).' },
  'cafezinho': { en: 'a small black coffee', parts: [['café', 'ka-FÉ', 'coffee'], ['-zinho', 'ZI-nhu', 'little']], note: 'The ending -inho or -zinho makes a word small and friendly: minutinho, a little minute.' },
  'minutinho': { en: 'a moment', parts: [['minuto', 'mi-NU-tu', 'minute'], ['-inho', 'I-nhu', 'little']], note: 'A little minute. Brazilians use -inho all the time.' },
  'meio-dia': { en: 'noon', parts: [['meio', 'MEY-u', 'half, middle'], ['dia', 'DJI-a', 'day']], note: 'The middle of the day.' },
  'segunda-feira': { en: 'Monday', parts: [['segunda', 'se-GŨ-da', 'second'], ['feira', 'FEY-ra', 'market day']], note: 'Monday is the second day of the week, counting from Sunday. Terça is third, quarta fourth, and so on.' },
  'parabéns': { en: 'congratulations', parts: [['para', 'PA-ra', 'for'], ['bens', 'bẽys', 'good things']], note: 'Wishing someone good things.' },
  'tchau': { en: 'bye', parts: [['tchau', 'tchaw', 'from Italian ciao']], note: 'Brazilians borrowed it from Italian immigrants, and spell it the way it sounds.' },
  'valeu': { en: 'thanks (casual)', parts: [['valeu', 'va-LEW', 'it was worth it']], note: 'From valer, to be worth: like vale a pena, it is worth it.' },
  'nossa': { en: 'wow!', parts: [['nossa', 'NÓ-sa', 'our (lady)']], note: 'Short for Nossa Senhora, Our Lady. It means our, too: nossa casa, our house.' },
  'saudade': { en: 'missing someone or something you love', parts: [['saudade', 'saw-DA-dji', 'longing, from Latin solitas, loneliness']], note: 'Brazilians say it has no exact translation: a sweet sadness for what is far away.' },
  'ar-condicionado': { en: 'air conditioning', parts: [['ar', 'ar', 'air'], ['condicionado', 'kõ-dji-syo-NA-du', 'conditioned']] },
  'cadê': { en: 'where is', parts: [['que é de', 'ki é dji', 'what is of (became cadê)']], note: 'Everyday Brazilian, worn down from que é de: what has become of.' },
};

// Word patterns: Portuguese and English share thousands of words from Latin, and their endings change in
// regular ways. The word card shows a tapped word's pattern and other words that follow it, and
// Words › Patterns lists them all. (The engine calls them roots, from the Hebrew course.)
//   { root: the Portuguese ending, en: the English ending, note (optional), words: [[Portuguese, pronunciation, meaning], ...] }
// Every pattern and word should be checked by a native speaker (docs/REVIEW.md).
window.ROOTS = [
  { root: '-ção', en: 'English -tion', words: [['estação', 'is-ta-SÃW', 'station'], ['informação', 'ĩ-for-ma-SÃW', 'information'], ['situação', 'si-twa-SÃW', 'situation'], ['educação', 'e-du-ka-SÃW', 'education; good manners'], ['nação', 'na-SÃW', 'nation']] },
  { root: '-dade', en: 'English -ty', words: [['cidade', 'si-DA-dji', 'city'], ['universidade', 'u-ni-ver-si-DA-dji', 'university'], ['possibilidade', 'po-si-bi-li-DA-dji', 'possibility'], ['qualidade', 'kwa-li-DA-dji', 'quality']] },
  { root: '-mente', en: 'English -ly', words: [['exatamente', 'e-za-ta-MẼ-tchi', 'exactly'], ['geralmente', 'zhe-raw-MẼ-tchi', 'usually, generally'], ['finalmente', 'fi-naw-MẼ-tchi', 'finally'], ['rapidamente', 'ha-pi-da-MẼ-tchi', 'rapidly']] },
  { root: '-ível, -ável', en: 'English -ible, -able', words: [['incrível', 'ĩ-KRI-vew', 'incredible, amazing'], ['possível', 'po-SI-vew', 'possible'], ['terrível', 'te-HI-vew', 'terrible'], ['confortável', 'kõ-for-TA-vew', 'comfortable']] },
  { root: '-ante, -ente', en: 'English -ant, -ent', words: [['importante', 'ĩ-por-TÃ-tchi', 'important'], ['interessante', 'ĩ-te-re-SÃ-tchi', 'interesting'], ['restaurante', 'hes-taw-RÃ-tchi', 'restaurant'], ['diferente', 'dji-fe-RẼ-tchi', 'different'], ['inteligente', 'ĩ-te-li-ZHẼ-tchi', 'intelligent']] },
  { root: '-ia, -ía', en: 'English -y', words: [['tecnologia', 'tek-no-lo-ZHI-a', 'technology'], ['família', 'fa-MI-lya', 'family'], ['farmácia', 'far-MA-sya', 'pharmacy'], ['história', 'is-TÓ-rya', 'history; story'], ['energia', 'e-ner-ZHI-a', 'energy']] },
  { root: '-ário', en: 'English -ary', words: [['aniversário', 'a-ni-ver-SA-ryu', 'birthday, anniversary'], ['dicionário', 'dji-syo-NA-ryu', 'dictionary'], ['vocabulário', 'vo-ka-bu-LA-ryu', 'vocabulary'], ['salário', 'sa-LA-ryu', 'salary']] },
  { root: '-oso', en: 'English -ous', words: [['famoso', 'fa-MO-zu', 'famous'], ['delicioso', 'de-li-SYO-zu', 'delicious'], ['nervoso', 'ner-VO-zu', 'nervous'], ['generoso', 'zhe-ne-RO-zu', 'generous']] },
  { root: '-ista', en: 'English -ist', words: [['turista', 'tu-RIS-ta', 'tourist'], ['artista', 'ar-TCHIS-ta', 'artist'], ['dentista', 'dẽ-TCHIS-ta', 'dentist']] },
  { root: '-ema, -ama', en: 'English -em, -am', words: [['problema', 'pro-BLE-ma', 'problem'], ['sistema', 'sis-TE-ma', 'system'], ['programa', 'pro-GRA-ma', 'program']] },
  { root: '-ico', en: 'English -ic, -ical', words: [['eletrônico', 'e-le-TRO-ni-ku', 'electronic'], ['médico', 'MÉ-dji-ku', 'doctor (medical)'], ['fantástico', 'fã-TAS-tchi-ku', 'fantastic'], ['público', 'PU-bli-ku', 'public']] },
  { root: '-al', en: 'English -al (the same)', note: 'Many words are simply the same, said the Brazilian way: a final l sounds like w.', words: [['hospital', 'os-pi-TAW', 'hospital'], ['final', 'fi-NAW', 'final, end'], ['normal', 'nor-MAW', 'normal'], ['legal', 'le-GAW', 'legal; cool']] },
];
