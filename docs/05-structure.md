# 05. Structure: system architecture

*English · [Português](../pt/docs/05-structure.md) · [Español](../es/docs/05-structure.md) · [日本語](../ja/docs/05-structure.md)*

_Version 0.072a_

## Overview

Ikoki has one set of 17 subjects, five degrees and one mirror. The shape of a word says which layer it belongs to.

## The layers

| Layer | Shape | What it does | Words |
|---|---|---|---|
| Particles | CV, CCV, VC, CVC | grammar | 175 |
| Actions and relations | VCV, VCCV | what happens, and where things stand | 532 |
| Abstract verbs | aiCV, VCia | actions you cannot see | 146 |
| Qualities with an opposite | VCVCV | what things are like | 1,534 |
| Making and feeling | aCVCa, eCVCe | to make it so, to feel something | 760 |
| What tightens, what completes | eCVCo, oCVCe | hunger and fullness, pain and relief | 121 |
| Opposite without degree | oCiCo | open and closed | 66 |
| Palindromes | the same backwards | ideas with no opposite and no degree | 52 |
| Names | CVCV | things, people, places | 2,339 |
| Longer words | root and ending, and others | what is more specific | 2,529 |
| Compounds | two or more words | series such as months and trees | 409 |

## How a brick is built

Take *pudo*, stone. It is one of the 309 bricks: four-letter words that also build other words.

| Part | Letter | Says |
|---|---|---|
| first consonant | P | the subject: matter |
| second consonant | D | the part of the subject: place, the ground |
| the two vowels | U, O | one team in each syllable: A, I, U on one side, E, O on the other |

The vowels of a brick only keep one word apart from another. In words that are not bricks, they measure: *kaka* framework, *konivuso* code library, *kaki* software, *konivosu* function (code), *kaku* line of code, from the largest to the smallest.

## How a compound is built

Two bricks together make a new word. The end says what the thing is, the beginning says which one: *direvavo*, tree + tool, is the ax. The [rules](../RULES.md#bricks-and-compounds) show the rest.

## How a quality is built

Take *amiru*, happy.

- The two consonants, M and R, are the subject: feeling and life.
- The outer vowels tell the side: *a…u* is one side, *u…a* is the other.
- The middle vowel tells the degree.

Ten words come from one pair of consonants:

| | A | E | I | O | U |
|---|---|---|---|---|---|
| **a…u** | *amaru* | *ameru* | *amiru* | *amoru* | *amuru* |
| | extremely happy | very happy | happy | a little happy | barely happy |
| **u…a** | *urama* | *urema* | *urima* | *uroma* | *uruma* |
| | extremely sad | very sad | sad | a little sad | barely sad |

A trick to remember the sides: on the positive side the consonants follow the alphabet (*amiru*, M before R), and on the other side they run against it (*urima*).

Pairs without degrees use only the I: *obiro* alive, *oribo* dead.

## The other five-letter frames

The outer vowels change what the word does. The consonants still tell the subject, and the vowel in the middle still measures.

| Frame | What it says | Example |
|---|---|---|
| **a…a** | to make it so | *amiru* happy, *amira* to make happy |
| **e…e** | to feel something for | *egile* to like, *elige* to dislike |
| **e…o** and **o…e** | what tightens, and what completes it | *epibo* hunger, *obipe* satiety |
| **o…o** | an opposite with no degree | *osivo* open, *oviso* closed |
| **the same backwards** | no opposite and no degree | *isusi* breathing |

## How a longer word is built

A root and an ending: *gori*, music, plus *-vi*, action, is *gorivi*, to play. See [the nominal lexicon](10-lexicon-nominal.md).

## Structural principles

- **A row gathers things of one kind.** What has an opposite goes to the mirror.
- **A common word is never longer than a rare one** of the same family.
- **A full family is not squeezed.** A new pair of consonants opens instead.
- **The form shows the class.** Listeners can tell a particle from an action from a thing before they know the word.
