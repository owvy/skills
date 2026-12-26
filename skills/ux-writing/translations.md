# Translations

- **Whole sentences with placeholders.** Never build a sentence by gluing text around a variable or splitting it across two translation calls. Word order changes between languages.
- **Plurals through the translation library,** never `count === 1 ? … : …`. Many languages have more than two forms.
- **Dates, times, money, phone numbers and lists** come from formatters (`Intl` or the project's helpers) in the reader's language.
- **A changed source string needs its translations changed** in the same pull request. When the source text is also the key, the old translation is silently lost.
- **One word, one translation.** Two source verbs that become the same target word ("Remove" and "Delete" both as "Eliminar") erase a difference the reader needs. One source word translated two ways breaks the vocabulary.
- **Translate the meaning,** in the form of address the app already uses. Jokes are written fresh for each language or left out.
- **Avoid assuming gender.** Where a language marks it, choose a form that doesn't.
- **Leave room.** Translations often run longer than English, so check buttons, tabs and badges on screen.

## Per language

| Language             | Watch for                                                                                                                                                    |
| -------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Brazilian Portuguese | "você". Welcome with "Boas-vindas", not "Bem-vindo".                                                                                                         |
| Spanish              | Keep to "tú" or "usted", whichever the app uses. Open with `¿` and `¡`. Welcome with "Te damos la bienvenida".                                               |
| Czech                | Polite "vy". Separate plural forms: one, few, many (fractions), other. A non-breaking space after one-letter words (`v`, `k`, `s`, `z`, `o`, `u`, `a`, `i`). |
