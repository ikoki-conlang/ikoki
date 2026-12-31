# 05. Estructura: la arquitectura del sistema

*[English](../../docs/05-structure.md) · [Português](../../pt/docs/05-structure.md) · Español · [日本語](../../ja/docs/05-structure.md)*

_Versión 0.074a_

## Visión general

Ikoki tiene un conjunto de 17 temas, cinco grados y un espejo. La forma de la palabra dice a qué capa pertenece.

## Las capas

| Capa | Forma | Qué hace | Palabras |
|---|---|---|---|
| Partículas | CV, CCV, VC, CVC | gramática | 175 |
| Acciones y relaciones | VCV, VCCV | lo que pasa, y dónde están las cosas | 532 |
| Verbos abstractos | aiCV, VCia | acciones que no se ven | 146 |
| Cualidades con contrario | VCVCV | cómo son las cosas | 1534 |
| Volver y sentir | aCVCa, eCVCe | hacer que sea así, sentir algo | 760 |
| Lo que aprieta y lo que completa | eCVCo, oCVCe | hambre y saciedad, dolor y alivio | 121 |
| Contrario sin grado | oCiCo | abierto y cerrado | 66 |
| Palíndromos | igual al revés | ideas sin contrario y sin grado | 52 |
| Nombres | CVCV | cosas, personas, lugares | 2339 |
| Palabras más largas | raíz y terminación, y otras | lo que es más específico | 2529 |
| Compuestos | dos palabras o más | series, como meses y árboles | 409 |

## Cómo se arma un ladrillo

Toma *pudo*, piedra. Es uno de los 309 ladrillos: palabras de cuatro letras que también forman otras.

| Parte | Letra | Dice |
|---|---|---|
| primera consonante | P | el tema: materia |
| segunda consonante | D | la parte del tema: lugar, el suelo |
| las dos vocales | U, O | un equipo en cada sílaba: A, I, U de un lado, E, O del otro |

Las vocales del ladrillo solo separan una palabra de otra. En las palabras que no son ladrillos, miden: *kaka* framework, *konivuso* biblioteca de código, *kaki* software, *konivosu* función de código, *kaku* línea de código, de la mayor a la menor.

## Cómo se arma una compuesta

Dos ladrillos juntos hacen una palabra nueva. El final dice qué es la cosa, el comienzo dice cuál: *direvavo*, árbol + herramienta, es el hacha. Las [reglas](../REGLAS.md#ladrillos-y-compuestas) muestran el resto.

## Cómo se arma una cualidad

Toma *amiru*, feliz.

- Las dos consonantes, M y R, son el tema: sentimiento y vida.
- Las vocales de afuera dicen el lado: *a…u* es un lado, *u…a* es el otro.
- La vocal del medio dice el grado.

Diez palabras salen de una pareja de consonantes:

| | A | E | I | O | U |
|---|---|---|---|---|---|
| **a…u** | *amaru* | *ameru* | *amiru* | *amoru* | *amuru* |
| | extremadamente feliz | muy feliz | feliz | un poco feliz | mínimamente feliz |
| **u…a** | *urama* | *urema* | *urima* | *uroma* | *uruma* |
| | extremadamente triste | muy triste | triste | un poco triste | mínimamente triste |

Un truco para recordar los lados: del lado positivo las consonantes siguen el alfabeto (*amiru*, M antes de R), y del otro lado van en contra (*urima*).

Las parejas sin grado usan solo la I: *obiro* vivo, *oribo* muerto.

## Los otros marcos de cinco letras

Las vocales de afuera cambian lo que hace la palabra. Las consonantes siguen diciendo el tema, y la vocal del medio sigue midiendo.

| Marco | Qué dice | Ejemplo |
|---|---|---|
| **a…a** | volver así | *amiru* feliz, *amira* hacer feliz |
| **e…e** | sentir algo por | *egile* gustar, *elige* no gustar |
| **e…o** y **o…e** | lo que aprieta y lo que completa | *epibo* hambre, *obipe* saciedad |
| **o…o** | contrario sin grado | *osivo* abierto, *oviso* cerrado |
| **igual al revés** | sin contrario y sin grado | *isusi* respiración |

## Cómo se arma una palabra más larga

Una raíz y una terminación: *gori*, música, más *-vi*, acción, es *gorivi*, tocar. Mira [el léxico nominal](10-lexicon-nominal.md).

## Principios de estructura

- **Una fila junta cosas del mismo tipo.** Lo que tiene contrario va al espejo.
- **Una palabra común nunca es más larga que una rara** de la misma familia.
- **Una familia llena no se aprieta.** Se abre una pareja nueva de consonantes.
- **La forma muestra la clase.** Quien escucha distingue una partícula de una acción y de una cosa antes de conocer la palabra.
