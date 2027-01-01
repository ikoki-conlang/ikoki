# 12. The ikoki script

*English · [Português](../pt/docs/12-writing-system.md) · [Español](../es/docs/12-writing-system.md) · [日本語](../ja/docs/12-writing-system.md)*

> **Version 1.5.** This is the official script of ikoki. It may change over time, if use shows that a sign needs adjusting. Ikoki is still written in ordinary letters everywhere else, and you do not need the script to learn the language.

Ikoki has a script of its own. Each sign joins a consonant with the vowel beside it, and a word seen in a mirror reads as the word backwards, which in ikoki is its opposite.

**[Try it online](https://ikoki-conlang.github.io/ikoki/script/)** · Download the font: [ikoki.ttf](../script/ikoki.ttf)

## How a sign works

- **The body is the consonant.** It is the same on both sides, and the same upside down.
- **One small mark is the vowel, on the side where you hear it.** On the right, the consonant comes first: *ka*. On the left, the vowel comes first: *ak*. This is the mirror alphabet.
- **A lying line** is *a* at the top and *u* at the bottom.
- **A standing line** is *e* at the top and *o* at the bottom.
- **A dot in the middle** is *i*.
- **A vowel alone** is the same line, larger, with a dot on its other side: *a* and *e* have the line at the top, *o* and *u* have it at the bottom. *I* alone is a circle.
- **A consonant alone** is only the body.
- **The size:** every letter fits the same box, in the golden ratio, 1 by 1.6, standing or lying. F, V, K, H and the *i* alone fit a square. By hand, you do not need to measure: tall signs tall, wide signs wide.

Many consonants are the same shape turned: B and P, D and T, G and K, F and V, S and Z, X and Y, M and N, L and R. The pairs follow the sound, and a single rule tells which is which: **the one that comes first in the alphabet stands up.** B comes before P, so B stands up and P lies down. In G and K, G is the straight cross and K is the slanted one. B, P, F and V are made with the lips, and all four are a circle with lines: one line cuts the circle in B and P, two lines stand beside it in F and V. M and N come out through the nose, and L and R go together. H is only breath and has no pair: it is the circle with a dot inside.

## The alphabet

![Signs with the consonant first](../script/alphabet.svg)

## The mirror alphabet

![Signs with the vowel first](../script/mirror.svg)

## One drawing, four readings

![The word ami, mirrored, upside down and turned around](../script/four-readings.svg)

| Drawing | Word | Meaning |
|---|---|---|
| as written | *ami* | to try |
| in a mirror | *ima* | to give up |
| upside down | *umi* | to fail |
| turned around | *imu* | to manage, to be able |

The mirror always gives the word backwards. Upside down, *a* trades places with *u* and *e* with *o*, and *i* stays as it is. This is the scale of degree of the language seen from the other end: *ada*, here, gives *udu*, far away, and *alelu*, very cute, gives *ulola*, a little scary. The result is not always a word: *amiru*, happy, gives *urima*, sad, in the mirror, but *umira* upside down, which means nothing yet.

*Ikoki* itself looks the same in the mirror. Upside down it reads *ikeki*, to speak and listen. *Ikiki*, to pay attention, looks the same in all four positions.

## How to split a word

There are two styles, and both are correct.

- **Free:** split the word as you like, as long as the sounds stay in order. *Ame* can be a single sign, a·me, am·e or a·m·e, and it reads the same. This is the easy way to write by hand.
- **Ornate:** follow the rules below. This is the way the dictionary, the translator and the font write, and the mirror of a word looks exactly like its opposite written out.

### The ornate style

- A word like *uno* or *ame*, vowel, consonant and vowel, is **a single sign**: the consonant in the middle, with a small vowel on each side. In the mirror, *uno* becomes *onu* as one drawing.
- In words like *amiru*, the vowel in the middle stands alone: am·i·ru.
- In words like *akri*, each half is a sign: ak·ri.
- In the rest, the consonant joins the vowel after it: *pruna* is p·ru·na.

The font does this for you.

## Numbers

![The ten digits](../script/numbers.svg)

- **0** is the ground, a lying line.
- **From 1 to 4,** each number gains a line: a slanted line, an arrow, a triangle, a triangle with a bar. They point to the right.
- **5** is the middle, a diamond.
- **From 6 to 9,** the same drawings come back pointing to the left, and lose a line each.

In the mirror, each number becomes its opposite, and so does its word: 1 *uno* and 9 *onu*, 2 *uni* and 8 *inu*, 3 *une* and 7 *enu*, 4 *una* and 6 *anu*. Each pair adds up to 10. 5 *ono* and 0 *unu* are their own opposites.

Digits go from left to right, as usual. In 82 and 28, leave a wide space between the signs, so that 82 does not look like a 5.

## Punctuation

![The punctuation marks](../script/punctuation.svg)

Top row: question, exclamation, comma, colon, full stop. Bottom row: ellipsis, quotation marks, parentheses, percent, soft voice.

- **Circles are a pause.** Apart, they are a comma. Joined, a full stop. Resting on a line, a colon. Three in a row, an ellipsis.
- **Points are the tone of voice.** Apart, they ask. Joined, they exclaim. They stand at the start and at the end of the sentence.
- **Quotation marks** are two corners: one at the top to open, one at the bottom to close.
- **For emphasis,** draw one line above the word and one below. Keep them away from the signs, so they do not look like *a* or *u*.
- **The soft voice** is an extra. It is the exclamation with the points turned inwards, for something said quietly or with affection. In ordinary letters, type ~ at the end.

In ordinary letters, type only the sign at the end, as in *Gi iki?* The translator adds the opening sign in the script. With the font in another program, type ¿ or ¡ to open.

The circles, the points and the soft voice are the same in the mirror and upside down.

## The font

Install [ikoki.ttf](../script/ikoki.ttf) and type ikoki words in ordinary letters. The font joins the syllables by itself. It needs a program that supports OpenType features, as browsers do; in a program that does not, the letters stay separate.

To get a picture of a sentence without installing anything, use **Export image** in the [translator](https://ikoki-conlang.github.io/ikoki/tradutor/). It saves a PNG with a white or transparent background.

The font is in the public domain, under [CC0 1.0](../LICENSE).

If you try writing by hand, tell us which signs came out confusing: open an issue, or write to ikoki.conlang@gmail.com.
