# 05. Estrutura: a arquitetura do sistema

*[English](../../docs/05-structure.md) · Português · [Español](../../es/docs/05-structure.md) · [日本語](../../ja/docs/05-structure.md)*

_Versão 0.074a_

## Visão geral

O Ikoki tem um conjunto de 17 assuntos, cinco graus e um espelho. A forma da palavra diz a que camada ela pertence.

## As camadas

| Camada | Forma | O que faz | Palavras |
|---|---|---|---|
| Partículas | CV, CCV, VC, CVC | gramática | 175 |
| Ações e relações | VCV, VCCV | o que acontece, e onde as coisas estão | 532 |
| Verbos abstratos | aiCV, VCia | ações que não se veem | 146 |
| Qualidades com contrário | VCVCV | como as coisas são | 1.534 |
| Tornar e sentir | aCVCa, eCVCe | fazer ficar assim, sentir algo | 760 |
| O que aperta e o que completa | eCVCo, oCVCe | fome e saciedade, dor e alívio | 121 |
| Contrário sem grau | oCiCo | aberto e fechado | 66 |
| Palíndromos | igual de trás para a frente | ideias sem contrário e sem grau | 52 |
| Nomes | CVCV | coisas, pessoas, lugares | 2.339 |
| Palavras maiores | raiz e final, e outras | o que é mais específico | 2.529 |
| Compostos | duas palavras ou mais | séries, como meses e árvores | 409 |

## Como se monta um tijolo

Veja *pudo*, pedra. É um dos 309 tijolos: palavras de quatro letras que também formam outras.

| Parte | Letra | Diz |
|---|---|---|
| primeira consoante | P | o assunto: matéria |
| segunda consoante | D | a parte do assunto: lugar, o chão |
| as duas vogais | U, O | um time em cada sílaba: A, I, U de um lado, E, O do outro |

As vogais do tijolo só separam uma palavra da outra. Nas palavras que não são tijolo, elas medem: *kaka* framework, *konivuso* biblioteca de código, *kaki* software, *konivosu* função de código, *kaku* linha de código, da maior à menor.

## Como se monta uma composta

Dois tijolos juntos fazem uma palavra nova. O fim diz o que a coisa é, o começo diz qual: *direvavo*, árvore + ferramenta, é o machado. As [regras](../../REGRAS.md#tijolos-e-compostas) mostram o resto.

## Como se monta uma qualidade

Veja *amiru*, feliz.

- As duas consoantes, M e R, são o assunto: sentimento e vida.
- As vogais de fora dizem o lado: *a…u* é um lado, *u…a* é o outro.
- A vogal do meio diz o grau.

Dez palavras saem de um par de consoantes:

| | A | E | I | O | U |
|---|---|---|---|---|---|
| **a…u** | *amaru* | *ameru* | *amiru* | *amoru* | *amuru* |
| | extremamente feliz | muito feliz | feliz | um pouco feliz | minimamente feliz |
| **u…a** | *urama* | *urema* | *urima* | *uroma* | *uruma* |
| | extremamente triste | muito triste | triste | um pouco triste | minimamente triste |

Um truque para lembrar os lados: do lado positivo as consoantes seguem o alfabeto (*amiru*, M antes de R), e do outro lado elas vão contra (*urima*).

Os pares sem grau usam só o I: *obiro* vivo, *oribo* morto.

## As outras molduras de cinco letras

As vogais de fora mudam o que a palavra faz. As consoantes continuam dizendo o assunto, e a vogal do meio continua medindo.

| Moldura | O que diz | Exemplo |
|---|---|---|
| **a…a** | tornar assim | *amiru* feliz, *amira* deixar feliz |
| **e…e** | sentir algo por | *egile* gostar, *elige* não gostar |
| **e…o** e **o…e** | o que aperta e o que completa | *epibo* fome, *obipe* saciedade |
| **o…o** | contrário sem grau | *osivo* aberto, *oviso* fechado |
| **igual de trás para a frente** | sem contrário e sem grau | *isusi* respiração |

## Como se monta uma palavra maior

Uma raiz e um final: *gori*, música, mais *-vi*, ação, é *gorivi*, tocar. Veja [o léxico nominal](10-lexicon-nominal.md).

## Princípios de estrutura

- **Uma fileira junta coisas do mesmo tipo.** O que tem contrário vai para o espelho.
- **Uma palavra comum nunca é mais comprida que uma rara** da mesma família.
- **Família cheia não se espreme.** Abre-se um par novo de consoantes.
- **A forma mostra a classe.** Quem ouve distingue uma partícula de uma ação e de uma coisa antes de conhecer a palavra.
