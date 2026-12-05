# spanish-for-ukrainians

**Español rápido** — una app web para que una persona que habla ucraniano, ruso o inglés aprenda español en el menor tiempo posible.

## El problema

Las apps genéricas enseñan español desde el inglés y tratan a todos los alumnos igual. Una persona ucraniana ya trae ventajas que esas apps no aprovechan:

- El ucraniano y el ruso tienen **género gramatical**, **conjugación por personas**, **doble negación**, verbos reflexivos (**-ся = se**), una construcción idéntica a *gustar* (**подобатися**) y **aspecto verbal**, que es la mejor pista para entender indefinido frente a imperfecto.
- El inglés aporta miles de cognados (*nation → nación*, *city → ciudad*).
- El alfabeto cirílico permite escribir la pronunciación española casi exacta las primeras semanas.

La app explota esas ventajas y se centra en lo que esa persona necesita primero: médico, papeles (padrón, cita previa, protección temporal), trabajo, transporte y el colegio de los hijos.

## Qué hace

| Sección | Contenido |
|---|---|
| **Hoy** | Tarjetas con repetición espaciada (variante de SM-2): 236 palabras por orden de utilidad y 60 frases de supervivencia. Al principio la tarjeta va de español a traducción; cuando la palabra se ha acertado dos veces, se invierte (de traducción a español) para obligar a producir. |
| **Práctica** | Rondas de 10 preguntas: significado, palabra española, comprensión auditiva, escritura y conjugación del presente (43 verbos, 21 irregulares). |
| **Gramática** | 13 lecciones cortas escritas por contraste con el ucraniano/ruso/inglés, con tablas de conjugación, ejemplos con audio y una pregunta de comprobación. |
| **Frases** | 8 situaciones (incluida emergencias, con el 112) y buscador en los cuatro idiomas. |
| **Cómo aprender** | Plan de 12 semanas y reglas de estudio; marca en qué tramo va el alumno según las tarjetas vistas. |

Además: interfaz en ucraniano, ruso o inglés; pronunciación en cirílico (ucraniano o ruso) con la sílaba tónica marcada; audio con la voz española del navegador (Web Speech API); progreso, racha y calendario de 4 semanas; copia de seguridad del progreso con un código para pasarlo a otro dispositivo.

## Stack

- HTML, CSS y JavaScript con módulos ES nativos. Sin frameworks, sin compilación y sin dependencias en tiempo de ejecución.
- Datos (vocabulario, frases, lecciones, textos de interfaz) en `src/data/*.js`.
- Lógica pura en `src/lib/`: transcripción a cirílico, repetición espaciada y conjugación.
- Pruebas con el runner nativo de Node (`node --test`), sin dependencias.
- Fuentes: Unbounded (diseñada en Ucrania) y Golos Text, desde Google Fonts.

```
src/
  index.html        estructura
  styles.css        estilos (tema claro y oscuro)
  app.js            vistas, estado y eventos
  lib/translit.js   español → cirílico con acento tónico
  lib/srs.js        repetición espaciada y fechas locales
  lib/conjugate.js  presente de indicativo
  data/             palabras, frases, lecciones, textos de interfaz
tests/              pruebas unitarias
```

## Instalación

Requisitos: Node 20 o superior (solo para servir los archivos y pasar las pruebas).

```bash
git clone https://github.com/<usuario>/spanish-for-ukrainians.git
cd spanish-for-ukrainians
npm test
npm start          # sirve src/ en http://localhost:3000
```

Sin Node vale cualquier servidor estático, por ejemplo `python3 -m http.server -d src 8000`. Abrir `index.html` directamente con `file://` no funciona porque los navegadores bloquean los módulos ES en ese modo.

## Ejemplo de uso

Transcripción (`src/lib/translit.js`):

```js
import { translit } from './src/lib/translit.js';

translit('gracias', 'uk');        // 'ґра́сьяс'
translit('mañana', 'ru');         // 'манья́на'
translit('¿Cómo estás?', 'uk');   // 'ко́мо еста́с?'
```

Repetición espaciada (`src/lib/srs.js`):

```js
import { review, GOOD } from './src/lib/srs.js';

let card = review(undefined, GOOD, '2026-03-01');  // { iv: 1, due: '2026-03-02', ... }
card = review(card, GOOD, card.due);               // { iv: 3, due: '2026-03-05', ... }
```

En la app: la tarjeta muestra **la casa** con el artículo en rojo (femenino), la vocal tónica subrayada y `[ка́са]` debajo. Se dice en voz alta, se pulsa *Показати відповідь* y se puntúa de 1 a 4; la tarjeta vuelve justo cuando se empieza a olvidar.

## Decisiones técnicas

1. **Transcripción por reglas, no por diccionario.** La ortografía española es casi fonética, así que `translit.js` deduce núcleos vocálicos (diptongos, hiatos, la *u* muda de *que/gui*, la *y* final), aplica la regla de acentuación y genera cirílico ucraniano o ruso con sus diferencias (ґ/г, і/и, є/е, э inicial). Con eso cualquier palabra o frase nueva tiene transcripción sin escribirla a mano.
2. **Todo en el navegador.** El progreso se guarda en `localStorage` y se puede exportar e importar con un código. No hay servidor, cuentas ni datos personales que proteger, y la app funciona como página estática en cualquier hosting.

## Limitaciones

- El audio depende de que el sistema tenga una voz española; Chrome, Edge y Safari la traen.
- La transcripción usa la pronunciación de España, pero *z* y *c* (ante e/i) se escriben como «с», porque el cirílico no tiene el sonido de la *th* inglesa; la lección de pronunciación lo explica.
- El progreso vive en un solo navegador salvo que se use la copia de seguridad.

## Licencia

MIT. Ver [LICENSE](LICENSE).
