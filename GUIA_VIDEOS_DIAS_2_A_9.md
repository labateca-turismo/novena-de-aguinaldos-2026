# 🎬 Guía Maestra de Videos Bíblicos (Días 2 al 9) — Novena de Aguinaldos 2026

Esta guía contiene los **8 prompts listos para copiar y pegar en Gemini Web (Veo)** con la misma línea visual, musical y narrativa del video publicado en el **Día 1** (`assets/videos/dia1.mp4`):

- **Formato:** 16:9 horizontal (`1280×720`, 24 fps), 35–40 segundos continuos.
- **Estética:** Acuarela cinematográfica cálida, luz dorada de velas y noche estrellada (coherente con las ilustraciones de la app).
- **Audio nativo:** Arpa navideña suave + voz femenina colombiana cálida, serena y pausada en español.

---

## Cómo agregar cada video nuevo a la app (2 opciones)

### Opción A — Alojar en YouTube (recomendado para no superar 100 MB en GitHub Pages)
1. Sube el video a tu canal de YouTube (Público o No listado).
2. Copia el ID de YouTube (las letras después de `v=`) y agrégalo en `DAY_VIDEOS` dentro de `index.html`:
```js
2: {
  youtubeId: "TU_ID_DE_YOUTUBE",
  title: "Reflexión bíblica animada · Día 2 (Lucas 1, 30-31.38)",
  transcript: [ ... ]
}
```

### Opción B — Archivo MP4 local en `assets/videos/`
1. Guarda el MP4 descargado como `assets/videos/dia2.mp4` (opcionalmente comprimido con FFmpeg a ~4–6 MB: `ffmpeg -i dia2.mp4 -vcodec libx264 -crf 26 -acodec aac -b:a 128k dia2_opt.mp4`).
2. Crea su archivo de subtítulos `assets/videos/dia2.vtt` y agrégalo en `DAY_VIDEOS`:
```js
2: {
  src: "assets/videos/dia2.mp4",
  vtt: "assets/videos/dia2.vtt",
  title: "Reflexión bíblica animada · Día 2 (Lucas 1, 30-31.38)",
  transcript: [ ... ]
}
```

---

## Prompt Día 2 (17 dic · Lucas 1, 30-31.38) — *«Con María decimos sí a la paz de Dios»*

> **Copiar en Gemini Web (Veo):**
>
> Crea un video animado continuo de 38 segundos en formato horizontal 16:9, estilo acuarela cinematográfica cálida y luminosa, con música suave de arpa navideña y narración con voz femenina colombiana cálida y serena en español.
>
> **Escena 1 (0–10 s):** En una sencilla casa de Nazaret iluminada por luz dorada de atardecer, la Virgen María joven escucha en oración serena el anuncio del ángel Gabriel rodeado de una suave luz celestial.
> **Escena 2 (10–20 s):** Plano cercano de María colocando su mano sobre el corazón con una sonrisa confiada, mientras una rama verde de olivo y una flor blanca florecen suavemente junto a la ventana.
> **Escena 3 (20–30 s):** Transición cálida hacia la sala de un hogar colombiano multigeneracional: abuelos, padres y niños sentados juntos sin teléfonos, escuchándose con ternura frente a una flor junto a la imagen de María en el pesebre.
> **Escena 4 (30–38 s):** Luz dorada que envuelve el pesebre y el cielo estrellado con un destello de paz.
>
> **Guion narrado (voz femenina colombiana cálida):**
> «Día dos. Lucas uno, treinta y ocho: "He aquí la esclava del Señor; hágase en mí según tu palabra". Así se cumple la promesa de Isaías: Dios con nosotros nace de un corazón disponible. Cuando en familia nos escuchamos con paciencia y humildad, florece la reconciliación. Con María decimos sí a la paz de Dios. ¡Ven a nuestras almas, ven no tardes tanto!»

---

## Prompt Día 3 (18 dic · Lucas 1, 39-42) — *«Quien lleva a Jesús se pone en camino»*

> **Copiar en Gemini Web (Veo):**
>
> Crea un video animado continuo de 38 segundos en formato horizontal 16:9, estilo acuarela cinematográfica cálida y luminosa, con música suave de arpa navideña y narración con voz femenina colombiana cálida y serena en español.
>
> **Escena 1 (0–10 s):** La Virgen María camina con paso alegre y decidido por senderos montañosos de Judá bajo un cielo dorado de mañana.
> **Escena 2 (10–20 s):** Al llegar a la casa de Zacarías, María e Isabel (mujer mayor de rostro luminoso) se abrazan con profunda alegría; una luz cálida resplandece alrededor del encuentro.
> **Escena 3 (20–30 s):** Transición a una familia colombiana preparando un canasto sencillo con alimentos y un dibujo hecho por un niño para llevarlo con una sonrisa a un vecino adulto mayor.
> **Escena 4 (30–38 s):** Cierre sereno frente al pesebre iluminado con el canasto solidario a sus pies.
>
> **Guion narrado (voz femenina colombiana cálida):**
> «Día tres. Lucas uno, treinta y nueve: "María se puso en camino de prisa hacia la montaña y saludó a Isabel". Como nueva Arca de la Alianza, María lleva a Jesús y despierta el gozo en el encuentro. Quien acoge al Salvador en su corazón sale al servicio de los demás. Quien lleva a Jesús se pone en camino. ¡Ven a nuestras almas, ven no tardes tanto!»

---

## Prompt Día 4 (19 dic · Mateo 1, 20-21.24) — *«Dios sostiene con ternura a cada hogar»*

> **Copiar en Gemini Web (Veo):**
>
> Crea un video animado continuo de 38 segundos en formato horizontal 16:9, estilo acuarela cinematográfica cálida y nocturna con tonos ámbar y azul profundo, con música suave de arpa navideña y narración con voz femenina colombiana cálida y serena en español.
>
> **Escena 1 (0–10 s):** En un taller humilde de carpintería en Nazaret, San José descansa pensativo bajo la luz de una lámpara de aceite; un ángel luminoso aparece en sueños trayéndole serenidad.
> **Escena 2 (10–20 s):** Al despertar, San José abraza y protege con ternura firme a María, tomando su farol encendido con fe silenciosa.
> **Escena 3 (20–30 s):** Transición hacia hogares colombianos reales —incluyendo madres y padres cabeza de hogar abrazando a sus hijos con amor y esperanza— colocando unas llaves de la casa frente al pesebre.
> **Escena 4 (30–38 s):** Una luz dorada abraza el hogar y el pesebre bajo las estrellas.
>
> **Guion narrado (voz femenina colombiana cálida):**
> «Día cuatro. Mateo uno, veinte: "José, hijo de David, no temas acoger a María". Con la fe obediente de Abrahán, San José cuida y protege el hogar incluso en la incertidumbre. Hoy rezamos con especial cariño por las madres y padres que sostienen solos a sus hijos. Dios sostiene con ternura a cada hogar. ¡Ven a nuestras almas, ven no tardes tanto!»

---

## Prompt Día 5 (20 dic · Lucas 2, 4-5) — *«Caminamos juntos como peregrinos de esperanza»*

> **Copiar en Gemini Web (Veo):**
>
> Crea un video animado continuo de 38 segundos en formato horizontal 16:9, estilo acuarela cinematográfica cálida, con música suave de arpa navideña y narración con voz femenina colombiana cálida y serena en español.
>
> **Escena 1 (0–10 s):** Al atardecer dorado, San José sostiene un farol encendido guiando suavemente un burrito en el que viaja la Virgen María encinta por un camino sereno hacia las colinas de Belén.
> **Escena 2 (10–20 s):** Plano cercano entre olivos y polvo iluminado por el sol cayendo: se siente el cansancio del camino pero también la confianza y el amor fiel que los une.
> **Escena 3 (20–30 s):** Transición emotiva a familias caminantes y migrantes latinoamericanas recibiendo hospitalidad, abrigo y una sonrisa acogedora; luego una familia colombiana traza con niños un caminito de piedritas hacia el pesebre.
> **Escena 4 (30–38 s):** El camino de piedritas brilla suavemente bajo la estrella de Belén.
>
> **Guion narrado (voz femenina colombiana cálida):**
> «Día cinco. Lucas dos, cuatro: "José subió desde Nazaret a Belén con su esposa María, que estaba encinta". En medio del cansancio y la incertidumbre del viaje, la Sagrada Familia nos enseña a caminar juntos con esperanza y a abrir las puertas del corazón a quienes buscan techo y dignidad. Caminamos juntos como peregrinos de esperanza. ¡Ven a nuestras almas, ven no tardes tanto!»

---

## Prompt Día 6 (21 dic · Isaías 9, 5-6) — *«Abre tu casa al Príncipe de la Paz»*

> **Copiar en Gemini Web (Veo):**
>
> Crea un video animado continuo de 38 segundos en formato horizontal 16:9, estilo acuarela cinematográfica cálida, con música suave de arpa navideña y narración con voz femenina colombiana cálida y serena en español.
>
> **Escena 1 (0–10 s):** Un cielo nocturno con nubes que se abren suavemente dejando pasar una luz dorada sobre paisajes de montañas colombianas y campos en calma.
> **Escena 2 (10–20 s):** Una paloma blanca vuela suavemente llevando una cinta blanca luminosa hacia el portal de Belén.
> **Escena 3 (20–30 s):** En la sala de una casa colombiana, dos familiares que estaban distanciados se reconcilian con un abrazo sincero mientras los niños colocan una palomita de papel en el pesebre.
> **Escena 4 (30–38 s):** Resplandor sereno sobre el pesebre y el hogar en armonía.
>
> **Guion narrado (voz femenina colombiana cálida):**
> «Día seis. Isaías nueve, cinco: "Un niño nos ha nacido, y es su nombre: Príncipe de la Paz". Jesús mismo es nuestra paz, capaz de derribar los muros del rencor. La paz que anhela nuestra patria comienza en nuestra propia mesa con el diálogo y el perdón. Abre tu casa al Príncipe de la Paz. ¡Ven a nuestras almas, ven no tardes tanto!»

---

## Prompt Día 7 (22 dic · Miqueas 5, 1.3-4) — *«En la humildad brilla la grandeza humana»*

> **Copiar en Gemini Web (Veo):**
>
> Crea un video animado continuo de 38 segundos en formato horizontal 16:9, estilo acuarela cinematográfica cálida y íntima, con música suave de arpa navideña y narración con voz femenina colombiana cálida y serena en español.
>
> **Escena 1 (0–10 s):** Vista panorámica en acuarela de la pequeña aldea de Belén de Efratá iluminada por pequeñas lámparas en la noche tranquila, bajo un cielo lleno de estrellas.
> **Escena 2 (10–20 s):** Plano cercano de un pesebre humilde de madera con paja dorada y un buey manso, envuelto en una luz suave y pura.
> **Escena 3 (20–30 s):** En una casa sencilla colombiana, niños colocan briznas de paja en la cuna vacía del pesebre junto a sus padres, celebrando con gratitud lo sencillo y cuidando la creación.
> **Escena 4 (30–38 s):** La cuna humilde brilla como un tesoro de ternura esperando la Nochebuena.
>
> **Guion narrado (voz femenina colombiana cálida):**
> «Día siete. Miqueas cinco, uno: "Tú, Belén de Efratá, pequeña entre los clanes de Judá, de ti saldrá el que será la paz". Dios no busca palacios ni apariencias: mira la sencillez del corazón. Por pequeña que parezca nuestra casa, en ella puede nacer la luz de Dios. En la humildad brilla la grandeza humana. ¡Ven a nuestras almas, ven no tardes tanto!»

---

## Prompt Día 8 (23 dic · Lucas 2, 8-11) — *«Despiertos en la noche para anunciar la alegría»*

> **Copiar en Gemini Web (Veo):**
>
> Crea un video animado continuo de 38 segundos en formato horizontal 16:9, estilo acuarela cinematográfica cálida y vibrante, con música suave de arpa navideña y narración con voz femenina colombiana cálida y serena en español.
>
> **Escena 1 (0–10 s):** En colinas nocturnas alrededor de una fogata tibia, unos pastores humildes cuidan su rebaño de ovejas bajo las estrellas.
> **Escena 2 (10–20 s):** De pronto el cielo se llena de una claridad dorada celestial y un ángel luminoso anuncia con gozo la buena noticia, mientras los pastores miran asombrados y sonrientes.
> **Escena 3 (20–30 s):** Transición a vecinos y familias colombianas reunidos cantando villancicos con maracas y panderetas alrededor del pesebre en la víspera navideña.
> **Escena 4 (30–38 s):** Estrellas doradas resplandeciendo sobre el barrio y el portal de Belén.
>
> **Guion narrado (voz femenina colombiana cálida):**
> «Día ocho. Lucas dos, diez: "No teman, les anuncio una gran alegría para todo el pueblo: hoy les ha nacido un Salvador". Dios habló primero a los pastores humildes que velaban en la noche. Mantengamos despierto el corazón para anunciar su alegría en comunidad. Despiertos en la noche para anunciar la alegría. ¡Ven a nuestras almas, ven no tardes tanto!»

---

## Prompt Día 9 (24 dic · Lucas 2, 6-7.14) — *«Hoy nace en nuestra mesa el Dios con nosotros»*

> **Copiar en Gemini Web (Veo):**
>
> Crea un video animado continuo de 40 segundos en formato horizontal 16:9, estilo acuarela cinematográfica radiante y solemne, con música suave de arpa navideña y narración con voz femenina colombiana cálida y emotiva en español.
>
> **Escena 1 (0–10 s):** En la gruta humilde de Belén, la Virgen María y San José contemplan con inmensa ternura al Niño Jesús recién nacido, envuelto en pañales blancos y recostado en el pesebre iluminado por una luz dorada celestial.
> **Escena 2 (10–20 s):** Un cielo majestuoso lleno de estrellas y destellos dorados evoca el canto de los ángeles sobre Belén: paz en la tierra y gloria en las alturas.
> **Escena 3 (20–32 s):** En un hogar colombiano en Nochebuena, el niño más pequeño de la familia coloca con cuidado la figura del Niño Jesús en el pesebre; luego abuelos, padres e hijos se abrazan y se reúnen de pie bendiciendo la mesa navideña.
> **Escena 4 (32–40 s):** Plano final lleno de paz y luz cálida sobre el pesebre completo con la Estrella de Belén brillando en lo alto.
>
> **Guion narrado (voz femenina colombiana cálida y emotiva):**
> «Día nueve, Nochebuena. Lucas dos, siete y catorce: "Lo envolvió en pañales y lo recostó en un pesebre. ¡Gloria a Dios en el cielo, y en la tierra paz!". Esta noche santa el cielo toca la tierra: Dios se hace pobre para llenarnos con la riqueza de su amor. Hoy nace en nuestra mesa el Dios con nosotros. ¡Feliz Navidad! ¡Ven a nuestras almas, ven no tardes tanto!»
