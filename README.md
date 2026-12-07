# Learnish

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
| **Hoy** | Tarjetas con repetición espaciada (variante de SM-2): 1.115 palabras por orden de utilidad y 205 frases de supervivencia en 15 situaciones. Al principio la tarjeta va de español a traducción; cuando una palabra se ha acertado dos veces, se invierte y hay que decirla en español. Se puede contestar en voz alta: la app transcribe y marca en verde o rojo cada palabra. |
| **Pronunciación** | Carrusel con todas las palabras (o solo las ya vistas, las frases, las de sonidos difíciles o en orden aleatorio). Cada tarjeta muestra la palabra separada en sílabas con la tónica resaltada, la fonética en cirílico, avisos sobre sus letras difíciles (j, ll, ñ, rr, z…), audio normal y lento, y micrófono con puntuación. El modo automático dice la palabra, deja tiempo para repetirla y pasa a la siguiente. |
| **Práctica** | Rondas de 10 preguntas en 7 modos: significado, palabra española, comprensión auditiva, escritura, **ordenar una frase** con fichas, **pronunciación** (escuchar y repetir con puntuación por palabra) y conjugación de 43 verbos en 6 tiempos (presente, indefinido, imperfecto, perfecto, futuro y condicional). |
| **Diálogos** | 16 situaciones reales (centro de salud, padrón, entrevista de trabajo, supermercado, farmacia, alquiler, banco, oficina de empleo, tutoría del colegio, avería, restaurante, Renfe, vecina, denuncia, tienda de móviles, resultados médicos) en formato chat. El alumno elige o **dice en voz alta** la respuesta que encaja; si falla, ve la traducción de lo que dijo y por qué no encaja. |
| **Conversación con IA** | En las mismas situaciones, más una charla libre: la IA (Claude) hace de recepcionista, farmacéutica, jefe o vecino, habla a nivel A1, A2 o B1, **corrige cada frase con una explicación en el idioma del alumno** y propone dos respuestas posibles. Si el alumno escribe en ucraniano o ruso, le enseña cómo se dice en español. |
| **Lecturas** | 12 textos graduados (A1 y A2) sobre una familia ucraniana en Valencia: audio por frase o completo, traducción al tocar cada frase y dos preguntas de comprensión. |
| **Gramática** | 23 lecciones cortas escritas por contraste con el ucraniano, el ruso y el inglés, con tablas de conjugación, ejemplos con audio y una pregunta de comprobación. |
| **Frases** | 15 situaciones (incluidas las emergencias, con el 112) y buscador en los cuatro idiomas. |
| **Cómo aprender** | Plan de 12 semanas y reglas de estudio; marca en qué tramo va el alumno según las tarjetas vistas. |

Además: interfaz en ucraniano, ruso o inglés; pronunciación en cirílico (ucraniano o ruso) con la sílaba tónica marcada; audio con voz española; progreso, racha y calendario de 4 semanas; progreso sincronizado con la cuenta cuando la página se abre en Claude, y copia de seguridad con un código.

### Qué funciona dónde

| Función | Abierta en Claude (artifact) | Alojada como web estática |
|---|---|---|
| Tarjetas, práctica escrita, diálogos con opciones, gramática, frases | Sí | Sí |
| Voz española | Voz del sistema o de Claude | Voz del sistema (Chrome, Edge, Safari) |
| Hablar con el micrófono | Dictado de Claude (Chrome y app de escritorio; solo usuarios de la organización) | Web Speech API (Chrome, Edge, Safari) |
| Conversación con IA | Sí, con el permiso del usuario | No (la pestaña muestra solo los diálogos con opciones) |
| Progreso sincronizado entre dispositivos | Sí, para usuarios con permiso de escritura | No (`localStorage` + código de copia) |

## Revisión de los contenidos

Todo el texto en ucraniano, ruso, inglés y español se ha revisado con tres revisiones independientes (una por idioma de destino y otra de español y gramática), con verificación en diccionarios (RAE/DPD, Fundéu, WordReference, slovnyk.ua, gramota.ru) en los casos dudosos. Se aplicaron unas cuarenta correcciones: calcos del ruso en ucraniano, casos gramaticales (*називати себе Альоною*), falsos equivalentes (*tarjeta sanitaria* no es «медична картка»), la regla de la *r* vibrante, el matiz de *indefinido* con duración cerrada (*Ayer trabajé ocho horas*) y opciones de diálogo que podían encajar más de una.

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
  lib/speech.js     voz y micrófono (Claude o Web Speech API)
  lib/match.js      comparación palabra a palabra de lo que se dijo
  lib/tutor.js      instrucciones y validación de la conversación con IA
  lib/sync.js       fusión del progreso entre dispositivos
  data/             palabras, frases, lecciones, diálogos, textos de interfaz
tests/              pruebas unitarias
```

## Instalación

Requisitos: Node 20 o superior (solo para servir los archivos y pasar las pruebas).

```bash
git clone https://github.com/DavidSW123/Learnish.git
cd Learnish
npm test
npm start          # sirve src/ en http://localhost:3000
```

Sin Node vale cualquier servidor estático, por ejemplo `python3 -m http.server -d src 8000`. Abrir `index.html` directamente con `file://` no funciona porque los navegadores bloquean los módulos ES en ese modo.

### Publicarla en GitHub Pages e instalarla en el móvil

El workflow `.github/workflows/pages.yml` pasa las pruebas y publica la carpeta `src/` en GitHub Pages en cada push a `main`. Solo hay que activarlo una vez: en el repositorio, **Settings → Pages → Build and deployment → Source: GitHub Actions**. La app queda en `https://davidsw123.github.io/Learnish/`.

Es una PWA (`manifest.webmanifest` + `sw.js`):
- **Android (Chrome):** menú ⋮ → *Instalar app*.
- **iPhone (Safari):** Compartir → *Añadir a pantalla de inicio*.

Una vez instalada se abre a pantalla completa con su icono y funciona sin conexión. Al cambiar archivos, sube `VERSION` en `src/sw.js` para que los móviles descarguen la versión nueva.

En esta versión el micrófono usa el reconocimiento de voz del navegador. En Chrome, el audio se envía a Google para transcribirlo. La conversación con IA solo está en la versión de Claude, cuyo enlace se configura en `src/config.js`.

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
2. **Todo en el navegador, y las funciones de Claude como extra.** La app es una página estática que funciona en cualquier hosting. Cuando se abre como artifact de Claude, detecta las capacidades disponibles (`sample` para la IA, `dictation` y `tts` para la voz, `db` y `user` para sincronizar) y las activa; si no están, oculta esos controles sin romper nada.
3. **La IA devuelve JSON validado.** Cada turno envía la conversación completa y pide un objeto con respuesta, traducción, corrección y sugerencias. `tutor.js` lo valida y descarta lo que no encaja, así que una respuesta rara no rompe la interfaz.

## Limitaciones

- Fuera de Claude, el audio usa la voz española del sistema. Si el móvil no la tiene instalada, la app lo detecta y explica cómo instalarla (Ajustes → botón «Probar el sonido»). Dentro de Claude usa la voz de Claude y, si falla, la del sistema.
- La transcripción usa la pronunciación de España, pero *z* y *c* (ante e/i) se escriben como «с», porque el cirílico no tiene el sonido de la *th* inglesa; la lección de pronunciación lo explica.
- Fuera de Claude, el progreso vive en un solo navegador salvo que se use la copia de seguridad.
- La conversación con IA y el dictado de Claude necesitan que quien abre la página tenga cuenta de Claude; el dictado, además, que pertenezca a la organización del propietario.

## Licencia

MIT. Ver [LICENSE](LICENSE).
