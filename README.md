# Simulador Bioacústico de Canto Aviar

Simulador web interactivo de canto de aves basado en **Web Audio API**, **SVG anatómico dinámico** y **espectrograma en tiempo real**.

## Características

- **14 especies agrupadas por región con síntesis y anatomía propia:**
  - *Venezuela y Sudamérica:* Turpial venezolano (*Icterus icterus*), Cardenalito (*Spinus cucullatus*), Cristofué (*Pitangus sulphuratus*), Paraulata llanera (*Mimus gilvus*), Guacamaya azul-amarilla (*Ara ararauna*) y Zorzal patagónico (*Turdus falcklandii*).
  - *Cantoras clásicas:* Ruiseñor común, Mirlo común, Canario doméstico y Chochín / Ratona.
  - *Acuáticas:* Ánade real (Pato) y Ganso común.
  - *Extremos del espectro:* Búho cornudo (`~330 Hz`) y Colibrí esmeralda (`>6 kHz`).
- **Modo educativo y divulgación:** Ficha ornitológica y bioacústica por especie, guía visual para interpretar el espectrograma y **Laboratorio Guiado** con 4 experimentos A/B de 1 clic sobre siringe, pico, tráquea y sacos aéreos/vibrato.
- **Nicho Acústico (Coro de Ecosistema + Ruido Urbano):** Escenas con múltiples especies cantando a la vez en bandas de frecuencia separadas y simulador de ruido de tráfico (`80–600 Hz`) para observar el enmascaramiento acústico.
- **Juego interactivo «Adivina el Ave»:** Identifica la especie oculta por su canto y espectrograma en vivo usando pistas progresivas, puntaje y racha guardada.
- **Selección anatómica múltiple:** Haz clic sobre *Pico*, *Cabeza (Vibrato)*, *Garganta*, *Tráquea*, *Siringe (Dual)* y *Sacos Aéreos* para ajustar sus parámetros en tiempo real.
- **Teclado Vocal (Canto por Nota):** Piano interactivo de 17 teclas con soporte para ratón, glissando táctil en móviles, teclado físico (`A–L / Ñ`, sostenidos `W E T Y U O P`, octava `Z / X`) y grabador de melodías.
- **Motor Bioacústico v2:** Curvas de tono orgánicas multi-punto (`arc`, `hook`, `drop`, `sCurve`), seguimiento en tiempo real de FM y filtro orofaríngeo, saturación suave de membrana siríngea, doble formante vocal (`F1` + `F2`), reverberación de bosque con absorción por follaje, compresor dinámico y posicionamiento estéreo.
- **Espectrograma Logarítmico / Lineal y exportación `.wav`:** Visualiza armónicos y formantes en vivo y descarga grabaciones de tus cantos en formato `.wav`.
- **Optimizado para móvil (PWA):** Diseño responsivo con glissando táctil e instalable en pantalla de inicio.

## Uso local

```bash
python3 -m http.server 8765
```

Abre `http://localhost:8765/` en tu navegador.
