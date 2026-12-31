# 10. El léxico nominal

*[English](../../docs/10-lexicon-nominal.md) · [Português](../../pt/docs/10-lexicon-nominal.md) · Español · [日本語](../../ja/docs/10-lexicon-nominal.md)*

_Versión 0.057a_

## Visión general

El diccionario tiene 8657 entradas. 3430 son nombres de dos sílabas, 1424 son cualidades en parejas de contrarios, y el resto es gramática, acciones, palabras más largas y compuestos.

- [Por tema](../dicionario/POR-TEMA.md)
- [CSV](../../dicionario/dicionario.csv) y [JSON](../../dicionario/dicionario.json), con significados en inglés, portugués, español y japonés

## Largo de la palabra

| Largo | Tipo de palabra |
|---|---|
| dos sílabas | cosas de todos los días |
| tres sílabas | una raíz y una terminación: algo más específico |
| cuatro o más | compuestas: cosas raras, específicas o técnicas |

## Terminaciones

| Terminación | Significa | Raíz | Palabra |
|---|---|---|---|
| **-si** | objeto | *bito* persona | *bitosi* estatua |
| **-bi** | persona | *diso* casa | *disobi* mayordomo |
| **-di** | lugar | *behi* cantar | *behidi* karaoke |
| **-ti** | momento | *eto* noche | *etoti* madrugada |
| **-hi** | sonido o información | *dako* escuela, colegio | *dakohi* matrícula, inscripción |
| **-vi** | acción | *gori* música | *gorivi* tocar |
| **-ri** | vida | *deru* río | *deruri* carpincho |

La vocal de la terminación mide: *a* grande, *i* normal, *u* pequeño.

| Raíz | *-sa*, grande | *-si*, normal | *-su*, pequeño |
|---|---|---|---|
| *gime* juego | *gimesa* consola de juegos | *gimesi* objeto de juego | *gimesu* control de juego |
| *loze* magia | *lozesa* báculo | *lozesi* poción | *lozesu* varita mágica |

En los seres vivos la terminación con *-t* dice sexo y edad: *-ta* hembra, *-to* macho, *-tu* cría. Después de *-b*, la vocal dice el rango: *duheba*, almirante.

## Del nombre a la acción

Un nombre se vuelve acción con *-vi*: *gori*, música, y *gorivi*, tocarla. En algunas familias el cambio está dentro de la palabra: el nombre tiene A y la acción tiene O.

| Name | | Acción | |
|---|---|---|---|
| *baye* | lágrima | *boye* | llorar |
| *laxu* | apuesta | *loxu* | apostar |

## Repetición

Repetir la última sílaba dice que algo se repite, sin parar.

| Palabra | | Repetida | |
|---|---|---|---|
| *izu* | caer | *izuzu* | caer sin parar |
| *biva* | temblar | *bivava* | sacudir |
| *hiku* | murmullo | *hikuku* | ronronear |

Al final de una escala, la repetición pasa el límite: *gixa* es fortissimo y *gixaxa* es fortississimo.

## Compuestas

Dos o tres [ladrillos](../REGLAS.md#ladrillos-y-compuestas) hacen una palabra nueva. El final dice qué es la cosa, el comienzo dice cuál.

| Piezas | Compuesta |
|---|---|
| *dire* árbol + *vavo* herramienta | *direvavo* hacha |
| *paso* metal + *vido* auto | *pasovido* tren |
| *pilo* agua + *puze* aire | *pilopuze* vapor |

Entre dos vocales entra *pl*: *buso* mano + *iko* escribir da *busopliko*, escribir a mano.

Las series antiguas todavía son dos palabras o más, y poco a poco se vuelven una sola:

- **días**: *tano uno* lunes, *tano uni* martes, *tano une* miércoles
- **meses**: *tune uno* enero, *tune uni* febrero
- **árboles, por la fruta**: *prene dire* manzano, *prina dire* bananero
- **médicos, por el órgano**: *beri pa bosi* oftalmólogo, *beri pa bade* cardiólogo
- **grupos de animales**: *vo prude* cardumen, *vo preta* enjambre

## Crear una palabra

- Busca la familia. La primera consonante es el tema y la segunda es la parte.
- Decide qué mide la fila antes de poner la palabra en ella.
- Si el grado no encaja, no lo fuerces. Usa una raíz y una terminación.
- Comprueba que la palabra nueva no esté a una vocal débil de otra palabra larga.
- Sugiérela en una *issue*. Mira [cómo contribuir](../CONTRIBUTING.md).
