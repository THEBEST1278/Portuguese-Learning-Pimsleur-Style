# Contributing

Corrections, new phrases and native speaker recordings are welcome. Open an issue or a pull request,
or write to portugueselearning1278@gmail.com.

## Conventions

- **Audience:** English-speaking beginners. Keep explanations short and concrete.
- **Brazilian Portuguese:** what people say today, in everyday situations (*a gente*, *pra*, *tá*).
- **Lowercase:** write the Portuguese in lowercase except names (Brasil, Deus, Rio), so a tapped word
  always finds its meaning in `app/lexicon.js`.
- **Pronunciation guide:** one guide word for each Portuguese word, syllables split by hyphens, the
  stressed syllable in capitals: *o-bri-GA-du*. Write the Brazilian sounds: final o = u, final e = i,
  ti/te = tchi, di/de = dji, initial r and rr = h, lh = ly, nh = ny, a tilde for a nasal vowel (*nãw*).
- **Gender:** write both forms inline, `{male|female}` for the speaker and `{>to a man|to a woman}` for
  the listener, in the Portuguese and in the guide (see `app/course.js`).
- **Check your work:** `node tools/check_course.js` catches mismatches and missing word meanings.
- **Accuracy:** if you're not a native speaker, say so in your pull request so a native speaker can review.
