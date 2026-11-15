# Simulador Bioacústico de Canto Aviar

Simulador web interactivo de canto de aves basado en **Web Audio API**, **SVG anatómico dinámico** y **espectrograma en tiempo real**.

## Características

- **9 especies con síntesis y anatomía propia:** Ruiseñor común, Mirlo común, Canario doméstico, Zorzal patagónico, Chochín / Ratona, Ánade real (Pato), Ganso común, Cristofué (*Pitangus sulphuratus*) y Paraulata llanera (*Mimus gilvus*, con canto variado e imitaciones).
- **Selección anatómica múltiple:** Haz clic sobre *Pico*, *Cabeza (Vibrato)*, *Garganta*, *Tráquea*, *Siringe (Dual)* y *Sacos Aéreos* para ajustar sus parámetros en tiempo real.
- **Teclado Vocal (Canto por Nota):** Piano interactivo de 17 teclas con soporte para ratón, glissando táctil en móviles, teclado físico (`A–L / Ñ`, sostenidos `W E T Y U O P`, octava `Z / X`) y grabador de melodías.
- **Espectrograma Logarítmico / Lineal y exportación `.wav`:** Visualiza armónicos y formantes en vivo y descarga grabaciones de tus cantos en formato `.wav`.
- **Optimizado para móvil (PWA):** Diseño responsivo con glissando táctil e instalable en pantalla de inicio.

## Uso local

```bash
python3 -m http.server 8765
```

Abre `http://localhost:8765/` en tu navegador.
