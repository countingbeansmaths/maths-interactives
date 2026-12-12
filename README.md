# Maths Interactives

By Mr Christopher Chia.

Manipulatives, games and short notes for secondary school mathematics (Sec 1–4, G1–G3).

Live site: https://countingbeansmaths.github.io/maths-interactives/

## Adding material
1. Put the new page in `<level>/<course>/<chapter folder>/`, e.g. `sec2/g1/ch01-triangles-quadrilaterals/`.
2. Add one entry to `assets/js/catalog.js`.

It then appears under its chapter in the Manipulatives, Games & Activities or Short Notes tab.

## Releasing a change
Every page loads `assets/...?v=N`. When you change anything in `assets/`, raise N in
all pages (index.html and every activity page) so browsers fetch the new files together.
