# Respuesta Desafío 3 — Curso Desafío Latam

Breve resumen  
Se entregan las soluciones del Desafío 3: transformaciones de funciones y ejercicios de DOM/teclado. El paquete incluye los archivos con las transformaciones (declaración → expresión; expresión → arrow), la versión modificada de la función pintar que recibe el elemento y un color por defecto, la página con cuatro cuadros que se vuelven negros al hacer click y la página que responde a teclas (a/s/d cambian el color de un cuadro; q/w/e crean nuevos cuadros).

## Estructura de archivos entregados
- `1_funcion.js`  
  Transformación: declaración → expresión. Ejemplo:  
  `const example = function(a, b, c) { return a + b + c; };`

- `2_arrow.js`  
  Transformación a arrow function (una línea). Ejemplo:  
  `const suma = (a, b) => a + b;`

- `pintar.html`  
  Página que ilustra la función `pintar` modificada para recibir el elemento clickeado y un parámetro `color` con valor por defecto `green`. En el HTML se pasa `yellow` al hacer click en el párrafo.

- `assets/js/script.js`  
  Script asociado a `pintar.html` que implementa la función `pintar(element, color = 'green')` y la llamada desde el elemento.

- `4_colores.html`  
  Página con cuatro `div` (cada uno 200×200) con estilos inline que definen los colores azul, rojo, verde y amarillo y IDs únicos: `box-blue`, `box-red`, `box-green`, `box-yellow`.

- `assets/css/styles.css`  
  CSS simple (reset mínimo y reglas necesarias) usado por las páginas.

- `assets/js/script_4colores.js`  
  Script que añade `addEventListener('click', ...)` a cada uno de los cuatro `div` para que al hacer click cambien su fondo a negro.

- `keys.html`  
  Página con el `div` id `key` (200×200, fondo blanco, borde negro) y el contenedor `createdContainer` donde se añaden los nuevos cuadros.

- `assets/js/script_keys.js`  
  Script que mantiene una variable global `currentKeyColor` y responde a `keydown`:  
  - `a` → `pink` (rosado) y aplica al `#key`  
  - `s` → `orange` (naranjo) y aplica al `#key`  
  - `d` → `skyblue` (celeste) y aplica al `#key`  
  - `q` → crea un `div` 200