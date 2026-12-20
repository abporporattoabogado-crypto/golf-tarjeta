# Justiz Golf

App web para el celular que lleva la tarjeta de una ronda de golf: se cargan los golpes hoyo por hoyo y calcula el hándicap de juego, el neto y los puntos Stableford.

- **Uso:** https://abporporattoabogado-crypto.github.io/golf-tarjeta/
- **Sin señal:** después de abrirla una vez con conexión, funciona sin internet.
- **Datos:** las rondas se guardan solo en el teléfono donde se cargan. No se envían a ningún lado.

## Canchas precargadas

Córdoba Golf Club (Villa Allende), Valle del Golf, Ascochinga (C. F. Aérea), La Cumbre Golf Club, Alta Gracia Golf Club, El Potrerillo de Larreta y Las Delicias.

Par, hándicap de cada hoyo, yardas, slope y calificación corresponden al tee Blanco según la app Matriculados de la Asociación Argentina de Golf al 17/12/2026. Si un club cambia su tarjeta, se corrige desde la sección Canchas de la app.

## Guía y notas por hoyo

- **Guía de La Cumbre:** una línea por hoyo, resumida con palabras propias a partir de la descripción que el club publica en lacumbregolf.com. Cada hoyo enlaza a la página y al video del club. Los textos y videos originales pertenecen a La Cumbre Golf Club.
- **Imágenes propias:** cada jugador puede cargar desde su galería una imagen por hoyo y una del trazado de cada cancha. Se guardan solo en su teléfono; este repositorio no contiene ninguna.
- **Notas propias:** cada jugador puede escribir sus notas por hoyo en cualquier cancha. Quedan solo en su teléfono.

## Caddie

Consejos generales de golf ordenados por situación (antes de jugar, estrategia, golpes, putt, corregir errores y manejo mental), redactados para esta app y pensados para un jugador diestro. Cada jugador puede editar cualquier consejo, cargar la distancia que pega con cada palo y escribir sus apuntes; eso queda solo en su teléfono.

## Más

Manual de uso por temas, escrito en lenguaje simple y con los nombres de los botones tal como se ven en la app. También están ahí la copia de seguridad (copiar y restaurar el respaldo de texto) y la versión de la app.

## Cálculo

- Hándicap de cancha = índice × slope ÷ 113 + (calificación − par).
- Hándicap de juego = hándicap de cancha × porcentaje de la modalidad, redondeado.
- Los golpes se reparten por el hándicap de cada hoyo (1 = el más difícil).
- Stableford: 2 puntos por el par neto, uno más por cada golpe menos, nunca menos de cero.
- Putts: se anotan aparte en cada hoyo y ya están incluidos en los golpes; no se suman. Con ellos se calculan el total, el promedio por hoyo, los hoyos con tres putts o más y los greens en regulación (llegar al green con dos golpes menos que el par, o menos).

## La Cumbre: hándicap de los hoyos

En La Cumbre, el hándicap de cada hoyo es el de la tarjeta impresa del club del 19/12/2026, que coincide con el sitio web del club: 1, 9, 3, 17, 15, 5, 7, 13, 11 en la ida y 14, 8, 18, 2, 16, 4, 10, 6, 12 en la vuelta. La app Matriculados de la AAG da otro orden en los hoyos 2, 4, 7, 10 y 14. El slope, la calificación y las yardas siguen siendo los de la AAG. Las rondas ya guardadas no cambian.

## Tees

Cada cancha tiene un tee principal y puede tener otros (azul, negro, etc.). El hándicap de cada hoyo es de la cancha y vale para todos los tees. El par también, salvo que un tee tenga par propio. Cada tee tiene su slope, su calificación y sus yardas. Si la cancha tiene más de un tee, al empezar la ronda se elige el «Tee de salida» y la app calcula el hándicap de juego con los datos de ese tee. Los tees se agregan, corrigen o quitan en «Canchas».

Tees cargados además del Blanco, tomados de la app Matriculados de la AAG el 18/12/2026:

- Córdoba Golf Club (Villa Allende): Negro, Azul, Amarillo y Rojo Caballeros.
- Valle del Golf: Dorado, Negro, Azul y Rojo Caballeros.
- Ascochinga: Azul.
- La Cumbre: Azul y Rojo Caballeros.
- Alta Gracia: Negro, Amarillo y Rojo Caballeros. Desde el Rojo Caballeros el hoyo 9 es par 4 y la cancha es par 71.
- El Potrerillo de Larreta: Negro, Azul, Amarillo y Rojo Caballeros.
- Las Delicias (Circuito 01): Azul, Amarillo y Rojo Caballeros. Cargada el 20/12/2026.

## Info de la cancha

Cada cancha tiene una ficha de texto libre para las reglas locales, las marcas de distancia, la posición de bandera y el contacto del club. Durante la ronda se abre con el botón «Info de la cancha» y se edita en «Canchas». Vienen cargadas las de Ascochinga y Valle del Golf, resumidas de las tarjetas impresas de cada club (10/01/2026 y 05/09/2026), y la de La Cumbre, resumida de las reglas locales que el club publica con el código QR de su tarjeta (19/12/2026). Las reglas locales pueden cambiar: vale la tarjeta del día.

El porcentaje del hándicap se elige al empezar la ronda: 100 %, 95 %, 85 %, 3/4 o 3/8.

## Editar una ronda guardada

En «Historial», dentro de una ronda, «Editar» la reabre en la pantalla de ronda. Se pueden corregir los golpes, los putts, los golpes del rival, la fecha, el índice y el porcentaje; la app recalcula el hándicap de juego, el neto, el Stableford y el match. Si la cancha tiene hoy otros datos que los que guardó la ronda (hándicap de los hoyos, par, slope, calificación o yardas), se ofrece «Usar los datos actuales de la cancha». «Guardar cambios» reemplaza la ronda guardada; «Cancelar edición» la deja como estaba.

## GPS: distancia al green y yardas de un golpe

Durante una ronda, «Activar GPS» usa la ubicación del teléfono. No necesita señal de datos ni servicios externos.

- **Distancia al green:** el jugador marca cada green una sola vez, parado en su centro («Marcar green»). Desde entonces la app muestra las yardas al centro del green de ese hoyo. Las marcas se guardan con la cancha, solo en el teléfono, y entran en la copia de seguridad.
- **Yardas de un golpe:** «Medir un golpe» donde se pega y «Guardar golpe» donde quedó la pelota, eligiendo el palo. Los golpes medidos y el promedio por palo se ven en «Caddie», «Mis yardas».
- La distancia es en línea recta (fórmula del haversine) y tiene el error propio del GPS del teléfono. Con precisión peor que 20 metros la app avisa que la señal es débil.
- El GPS se apaga solo al salir de la ronda o al ocultar la app. Las posiciones no salen del teléfono.

## Modalidades

Al empezar la ronda se elige la modalidad. En las tres se siguen contando los golpes, el neto, el Stableford y los putts.

- **Medal y Stableford:** la tarjeta de siempre, para un jugador.
- **Match play contra un rival:** se carga el nombre del rival y su hándicap de juego (o su índice, y la app lo calcula con la misma cancha, tee y porcentaje). La ventaja es la diferencia entre los dos hándicaps de juego: el más bajo juega sin golpes y el otro recibe la diferencia, en los hoyos de hándicap más bajo. En cada hoyo se anotan los golpes de los dos, o quién lo ganó si se concedió. Levantar la pelota es perder el hoyo. El partido termina cuando la diferencia es mayor que los hoyos que faltan («3 y 2»); los hoyos que se jueguen después no cuentan para el match. La app recuerda el orden en que se cargaron los hoyos, por si se sale por el 10.
- **Contra el par:** sin rival. En cada hoyo se compara el neto con el par: menos gana el hoyo, igual lo empata, más (o levantar) lo pierde. El resultado es ganados menos perdidos.

Las Reglas de Hándicap (Apéndice C) recomiendan 100 % del hándicap de cancha para match play individual; el porcentaje se elige al empezar: https://www.usga.org/handicapping/roh/Content/rules/Appendix%20C%20Handicap%20Allowances.htm

El nombre del rival y sus golpes se guardan solo en el teléfono, con la ronda.

## Varios jugadores

Una ronda puede llevar hasta 4 jugadores: quien usa la app y hasta 3 compañeros. En «Nueva ronda», «Agregar jugador» suma un compañero con su nombre y, si se quiere, su hándicap de juego o su índice.

- **Con hándicap:** la app le calcula neto y Stableford, igual que al dueño de la tarjeta. Con el índice, usa la misma cancha, el mismo tee y el mismo porcentaje.
- **Sin hándicap:** lleva solo sus golpes.
- **Carga:** en la pantalla del hoyo hay una fila por jugador y un solo teclado. El número tocado se carga al jugador marcado y la selección pasa al siguiente que no tiene golpes en ese hoyo.
- **Tarjeta:** debajo de la tarjeta propia hay una tabla con los golpes de todos y las posiciones del grupo por puntos Stableford. Quien no tiene hándicap va al final, sin puesto.
- **Match play:** el primer compañero es el rival. Los demás (hasta 2) no juegan el match.
- **Compañeros frecuentes:** los compañeros con nombre quedan en una lista para agregarlos con un toque. Cada ronda nueva empieza sin compañeros.
- **Con la ronda empezada:** el botón «⋯» permite agregar o quitar un jugador.

Los putts, los greens en regulación y los golpes medidos con GPS son solo de quien usa la app. Los nombres y los golpes de los compañeros se guardan solo en el teléfono, con la ronda, y entran en la copia de seguridad.

## Pantalla de ronda

De arriba hacia abajo: «Hoyo» / «Tarjeta» y el botón «⋯» (jugadores, «Terminar ronda» y «Descartar»); la fila de los 18 hoyos; el hoyo con flechas para pasar al anterior y al siguiente; una línea de GPS que se abre al tocarla; las filas de los jugadores; el teclado de golpes; los putts. Debajo, el bloque «Del hoyo» con la guía, las notas, las imágenes, el video y la info de la cancha, y al pie los totales. «Terminar ronda» también aparece en el hoyo 18 y al pie de «Tarjeta».

## Archivos

- `index.html`: toda la app.
- `sw.js`: la deja guardada en el teléfono. Al cambiar la app hay que subir el número de `VERSION`.
- `manifest.webmanifest` e íconos: para instalarla en la pantalla de inicio.
- `pruebas/logica.cjs`: comprobación de los cálculos (`node pruebas/logica.cjs`).
