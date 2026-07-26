# 🚀 Rescata a Pi — Desafío Lineal

Proyecto trimestral de Matemática — Unidad Educativa Particular Nobel — 10mo B
Juego educativo sobre resolución de ecuaciones lineales con una incógnita.

## 🎮 Cómo ejecutarlo

### Opción 1 (recomendada): con Python
1. Abre esta carpeta en **VS Code**.
2. Abre una terminal (`Ctrl + ñ` o `Ctrl + \``).
3. Ejecuta:
   ```bash
   python server.py
   ```
4. El juego se abrirá automáticamente en tu navegador
   (si no, entra manualmente a `http://localhost:8000`).
5. Para detener el servidor, presiona `CTRL + C` en la terminal.

### Opción 2: abrir directamente
También puedes hacer doble clic en `index.html` para abrirlo
directamente en el navegador (sin servidor). El juego funciona igual,
ya que no depende de ningún backend.

## 📂 Estructura del proyecto

```
rescata_a_pi/
├── index.html      → Estructura y pantallas del juego
├── style.css        → Diseño visual y animaciones
├── script.js         → Lógica del juego (niveles, vidas, puntaje, sonido)
├── server.py          → Servidor local en Python para ejecutarlo
└── README.md           → Este archivo
```

## ✅ Requisitos cumplidos de la guía

- 🎮 Pantalla de inicio animada (título con brillo, robot flotante, fondo de estrellas).
- 🏰 Historia de "Rescata a Pi" en la pantalla de instrucciones.
- 🚪 5 puertas con dificultad progresiva, usando las ecuaciones del banco de la guía:
  1. `x + 8 = 15` (Fácil)
  2. `2x − 5 = 11` (Medio)
  3. `5x − 4 = 2x + 11` (Avanzado)
  4. `7 − 3x = 2x − 13` (Avanzado)
  5. `2(x + 4) = 18` (Jefe Final)
- ❤️ Sistema de 3 vidas (se pierde una por respuesta incorrecta o tiempo agotado).
- ⭐ Sistema de puntaje acumulado (100 a 300 pts por puerta, 1000 pts en total).
- ⏱ Temporizador individual por puerta (barra visual que cambia de color).
- 🔊 Efectos de sonido generados con Web Audio API (correcto, incorrecto, puerta,
  victoria, derrota) — no requiere archivos de audio externos.
- 🖼 Personajes y fondos: robot "Pi" encadenado, puerta con candado, fondo espacial
  animado, todo mediante CSS/emoji (sin dependencias de imágenes externas).
- 🏆 Pantallas de victoria (con calificación de 1 a 3 estrellas según vidas restantes)
  y de derrota (con resumen del progreso alcanzado).
- 🔄 Botón "Jugar de nuevo" en ambas pantallas finales, que reinicia el estado completo.

## 🛠 Tecnologías usadas
- **HTML5** — estructura semántica por pantallas.
- **CSS3** — animaciones (keyframes), gradientes, diseño responsive.
- **JavaScript (vanilla)** — lógica del juego, temporizador, Web Audio API.
- **Python 3** (`http.server`) — servidor local para ejecutar el proyecto.

## ✏️ Personalización rápida
- Para cambiar las ecuaciones o el puntaje, edita el arreglo `LEVELS` en `script.js`.
- Para cambiar colores, edita las variables `:root` al inicio de `style.css`.
- Para cambiar el tiempo por puerta, ajusta el campo `time` (en segundos) de cada nivel.
