# Café Origen: informe de rendimiento del motor de analítica v0.2

Este documento describe el rendimiento de cada función del motor de analítica (`src/analitica.js` y `src/espacio.js`): cómo crecen su tiempo y su memoria cuando crecen los datos, qué se midió y qué conviene optimizar primero. Todas las cifras salen de mediciones reproducibles con los scripts del repositorio.

## Cómo se midió

| Script | Qué mide | MiniReto |
|---|---|---|
| `node src/medir.js` | Operaciones contadas (visitas y comparaciones) de `totalVendido`, `ventaMayor` y `totalPorCiudad` con 100 a 100.000 ventas. | 5 |
| `node src/tiempos.js 100000` | Tiempo de `clientesRecurrentes` con `console.time` para n = 1.000 a 16.000 y 100.000. | 6 |
| `node src/costoOculto.js` | Comparaciones y elementos recorridos por `includes` en `clientesRecurrentes`, con datos típicos y con un peor caso. | 6 |
| `node src/espacio.js` | Recorridos, arreglos intermedios, tiempo y comportamiento con memoria limitada de las dos versiones de `totalCiudad`. | 7 |
| `node src/rendimiento.js` | Mediana del tiempo de **todas** las funciones del motor con 10.000 y 100.000 ventas. | 8 |

- **Datos:** generados con `generarVentasNo(n)` (`src/generador.js`): 5 productos, 4 ciudades, 7 fechas y unos `n/3` clientes.
- **Entorno:** Node.js v24.19.0, Windows 11, un solo hilo.
- **Método:** `src/rendimiento.js` ejecuta cada función una vez para calentar el motor y luego toma la mediana de 51 repeticiones con 10.000 ventas y de 21 con 100.000. `clientesRecurrentes` usa 3 repeticiones porque cada una tarda más de un segundo.
- **Ruido:** los tiempos menores a 1 ms varían hasta 2 o 3 veces entre ejecuciones. Para comparar funciones rápidas son más confiables las operaciones contadas y los tiempos con 100.000 ventas.
- **Notación:** `n` = ventas, `k` = ventas que pasan un filtro (`k ≤ n`), `c` = ciudades distintas, `p` = productos distintos, `r` = clientes recurrentes. La complejidad espacial es la **memoria adicional**: no se cuenta el arreglo `ventas` que recibe la función.

## Clasificación de las funciones

| Función | Qué hace | Tiempo | Espacio adicional | Justificación (código) | Medido con 10.000 ventas |
|---|---|---|---|---|---|
| `valorVenta` | Valor de una venta: cantidad × precio. | O(1) | O(1) | Una multiplicación sobre un registro; no recorre nada. | 0,0008 ms |
| `totalVendido` | Suma el valor de todas las ventas. | O(n) | O(1) | Un `for...of` que visita cada venta una vez y suma en `total`. | 10.000 operaciones (1 por venta); 0,36 ms |
| `totalVendidoM` | Igual que `totalVendido`, con `reduce`. | O(n) | O(1) | Un `reduce` con un acumulador numérico; no crea arreglos. | 0,15 ms |
| `unidadesVendidas` | Suma las unidades vendidas. | O(n) | O(1) | Un `for...of` con el acumulador `unidades`. | 0,02 ms |
| `unidadesVendidasM` | Igual, con `reduce`. | O(n) | O(1) | Un `reduce` con un acumulador numérico. | 0,13 ms |
| `ventaMayor` | Venta de mayor valor. | O(n) | O(1) | Un `for...of` que compara cada venta con `mayor`; guarda una referencia, no una copia. | 20.000 operaciones (visita + comparación); 0,06 ms |
| `ticketPromedio` | Valor promedio de las ventas con cantidad > 0. | O(n) | O(1) | Un `for...of` con dos acumuladores (`total`, `contador`) y una división final. | 0,04 ms |
| `ventasPorCiudad` | Total de una ciudad, normalizando el nombre. | O(n) | O(1) | Un `for...of`; `trim().toLowerCase()` crea un texto temporal de tamaño acotado en cada vuelta. | 0,74 ms |
| `ventasPorCiudadM` | Igual, con `filter`, `map` y `reduce`. | O(n) | O(n) | `filter` recorre `n` y crea un arreglo de `k`; `map` crea otro de `k`; `reduce` recorre `k`. Tiempo O(n + 2k) = O(n); espacio O(2k), que en el peor caso es O(n). | 0,76 ms |
| `normalizarCiudad` | Quita espacios y pasa a minúsculas un nombre de ciudad. | O(1) | O(1) | `trim().toLowerCase()` sobre un texto de longitud acotada (nombre de ciudad). | 0,0003 ms |
| `totalCiudadUnaPasada` (`totalCiudad`) | Total de una ciudad en un solo recorrido. **Versión del motor.** | O(n) | O(1) | Un `for...of` con el acumulador `total`; 1 recorrido y 0 arreglos nuevos. | 1 recorrido, 10.000 visitas; 0,72 ms |
| `totalCiudadCadena` | Total de una ciudad con `map` → `filter` → `map` → `reduce`. Solo como referencia, en `src/espacio.js`. | O(n) | O(n) | 4 recorridos (`2n + 2k` visitas, como mucho `4n` → O(n)); 3 arreglos nuevos con `n + 2k` elementos y `n` objetos copiados con `...venta`. | 4 recorridos, 25.030 visitas, 3 arreglos, 15.030 elementos; 1,69 ms |
| `totalPorCiudad` | Total vendido por cada ciudad, agrupando variantes de escritura. | O(n) | O(c); peor caso O(n) | Un `for...of` sobre las ventas con `Object.hasOwn` (O(1)) y un segundo ciclo sobre las `c` ciudades: O(n + c). Crea `totales`, `nombres`, `resultado` y `Object.entries`, de tamaño `c` cada uno. Con 4 ciudades `c` es constante; si cada venta trajera una ciudad distinta, `c = n`. | 20.004 operaciones (2 por venta + 4 ciudades); 2,47 ms |
| `unidadesPorProducto` | Unidades vendidas por producto. | O(n) | O(p); peor caso O(n) | Un `reduce` cuyo acumulador es un objeto con una clave por producto. | 0,60 ms |
| `topProductosPorValor` | Los `k` productos que más dinero generaron. | O(n + p log p); peor caso O(n log n) | O(p); peor caso O(n) | Un `reduce` agrupa por producto (O(n)); luego `Object.entries`, una copia con `[...]`, `sort` (O(p log p)), `slice` y `map` crean unos `4p + 2k` elementos. Con 5 productos el `sort` es despreciable; si cada venta fuera un producto distinto, `p = n`. | 0,78 ms |
| `ventasDelDia` | Ventas de una fecha. | O(n) | O(n) | `filter` recorre las `n` ventas y devuelve un arreglo nuevo con las de esa fecha; si todas son del mismo día, tiene `n` elementos. Ese arreglo es el resultado pedido, no un intermedio. | 0,30 ms |
| `clientesRecurrentes` | Clientes que compraron más de una vez. | O(n²); peor caso O(n³) | O(r); peor caso O(n) | Dos `for` anidados comparan cada venta con todas las siguientes: `n(n − 1)/2` comparaciones. En cada coincidencia, `recurrentes.includes` recorre la lista de recurrentes (O(r)); con un cliente muy frecuente al final de la lista eso suma ≈ `n³/32` visitas. `recurrentes` guarda como mucho `n/2` clientes. | 49.995.000 comparaciones; **1.146 ms** |

**Notas sobre la tabla**

- **Constantes:** O(4n) y O(n + 2k) se simplifican a O(n) porque Big O conserva el término dominante y elimina las constantes: si `n` se duplica, `4n` también se duplica. La diferencia de constante sí aparece en los tiempos (`totalCiudadCadena` tarda unas 2,3 veces más que `totalCiudadUnaPasada`), pero no cambia la forma del crecimiento.
- **`reduce` no siempre usa memoria O(n):** en `totalVendidoM` y `unidadesVendidasM` el acumulador es un número (O(1)); en `unidadesPorProducto` y `topProductosPorValor` es un objeto que crece con cada grupo nuevo.
- **Linealidad comprobada:** en `src/medir.js`, al multiplicar `n` por 10, las operaciones de `totalVendido`, `ventaMayor` y `totalPorCiudad` se multiplican exactamente por 10 (por ejemplo, 10.000 → 100.000 en `totalVendido`).
- **Cuadrático comprobado:** en `src/tiempos.js`, al duplicar `n` el tiempo de `clientesRecurrentes` se multiplicó por 3,03 / 4,45 / 4,58 / 3,81, cerca de 4, como predice O(n²).

## Proyección

¿Cuánto tardaría cada función con **1.000.000 de ventas**? Para las funciones lineales se parte de la mediana medida con 100.000 ventas y se multiplica por `1.000.000 / 100.000 = 10`. Para `clientesRecurrentes` se multiplica por `(1.000.000 / n)² `, porque es cuadrática.

En el MiniReto 7 se midió directamente un millón de ventas, y las funciones lineales crecieron unas **×16,5** al pasar de 100.000 a 1.000.000, no ×10: los datos ya no caben en la memoria caché del procesador. Por eso se da un rango: la proyección lineal ×10 como mínimo y ×16,5 como valor prudente.

| Función | Medido con 100.000 | Proyección ×10 | Proyección prudente ×16,5 |
|---|---:|---:|---:|
| `valorVenta` | 0,0009 ms | 0,001 ms (constante) | 0,001 ms |
| `normalizarCiudad` | 0,0007 ms | 0,001 ms (constante) | 0,001 ms |
| `unidadesVendidas` | 0,45 ms | 5 ms | 7 ms |
| `ventaMayor` | 0,82 ms | 8 ms | 14 ms |
| `ticketPromedio` | 0,95 ms | 10 ms | 16 ms |
| `unidadesVendidasM` | 1,51 ms | 15 ms | 25 ms |
| `totalVendidoM` | 1,84 ms | 18 ms | 30 ms |
| `totalVendido` | 2,41 ms | 24 ms | 40 ms |
| `ventasDelDia` | 2,57 ms | 26 ms | 42 ms |
| `totalCiudadUnaPasada` | 5,25 ms | 53 ms | 87 ms (medido en MR7: 135 ms) |
| `ventasPorCiudad` | 6,59 ms | 66 ms | 109 ms |
| `unidadesPorProducto` | 6,61 ms | 66 ms | 109 ms |
| `topProductosPorValor` | 8,08 ms | 81 ms | 133 ms |
| `ventasPorCiudadM` | 8,86 ms | 89 ms | 146 ms |
| `totalPorCiudad` | 20,78 ms | 208 ms | 343 ms |
| `totalCiudadCadena` | 22,65 ms | 227 ms | 374 ms (medido en MR7: 230 ms) |
| **`clientesRecurrentes`** | **131.788 ms** (2 min 12 s, MR6) | ×100 por ser cuadrática: **≈ 3 h 40 min** | **≈ 3 h 10 min a 3 h 40 min** (rango de las dos bases) |

**Cálculo de `clientesRecurrentes`:**

- Desde 100.000 (medido en MR6): `131.788 ms × (1.000.000 / 100.000)² = 131.788 ms × 100 = 13.178.800 ms ≈ 3 h 40 min`.
- Desde 10.000 (medido en MR8): `1.146 ms × (1.000.000 / 10.000)² = 1.146 ms × 10.000 = 11.460.000 ms ≈ 3 h 11 min`.
- Desde 16.000 (medido en MR6): `2.164,6 ms × 62,5² ≈ 8.455.469 ms ≈ 2 h 21 min`. Esta estimación quedó 56 % por debajo de lo real cuando se verificó con 100.000, así que no se usa.

La proyección más confiable es la que parte del tamaño medido más cercano al objetivo: **unas 3 h 40 min**. Si en los datos hay un cliente muy frecuente (peor caso de `includes`, O(n³)), el tiempo sería todavía mayor.

**Proyección del reporte de consola completo (`src/reporte.js`).** Con un millón de ventas ejecuta `unidadesVendidas`, `totalVendido`, `ticketPromedio`, `totalPorCiudad`, `unidadesPorProducto`, `topProductosPorValor` y dos veces `ventasDelDia` (más los indicadores de esos días, que son subconjuntos pequeños): `5 + 24 + 10 + 208 + 66 + 81 + 2 × 26 ≈ 446 ms` en la proyección lineal, y unos 735 ms en la prudente. **El reporte completo tarda menos de un segundo; `clientesRecurrentes` sola tardaría unas 3,5 horas, es decir, más de 15.000 veces más que todo el resto del motor junto.**

**Memoria con 1.000.000 de ventas (MR7):** los datos ocupan unos 113 MB. `totalCiudadCadena` necesita unos 110 MB adicionales y se quedó sin memoria con límites de 130, 160 y 200 MB; `totalCiudadUnaPasada` terminó con 130 MB.

## Riesgos

**Criterio.** El riesgo es qué tan rápido empeora una función cuando crecen los datos, no cuánto tarda hoy. Las funciones se ordenan por:

1. **Clase de tiempo con datos reales:** O(n²) es mucho más grave que O(n), porque duplicar los datos cuadruplica el tiempo.
2. **Clase de espacio con datos reales:** O(n) puede agotar la memoria del servidor del marketplace y O(1) no.
3. **Peor caso con datos sucios:** funciones cuya complejidad empeora si llegan ciudades o productos mal escritos.
4. **Constante medida:** a igual clase, la que más tarda en la proyección.

| Riesgo | Función | Tiempo | Espacio | Por qué está en este lugar |
|---|---|---|---|---|
| 1 · **Crítico** | `clientesRecurrentes` | O(n²), peor caso O(n³) | O(n) | Es la única función no lineal. Con 1.000.000 de ventas tardaría unas 3 h 40 min frente a menos de 1 s del resto. Su peor caso, un cliente muy frecuente, es habitual en un negocio real (por ejemplo, una cafetería que compra a diario). |
| 2 · Alto | `totalCiudadCadena` | O(n) | O(n) | Es lineal, pero copia los `n` objetos y crea 3 arreglos: unos 110 MB extra con un millón de ventas, y se quedó sin memoria con límites de hasta 200 MB. Ya **no** está en el motor; queda solo como referencia. |
| 3 · Alto | `ventasPorCiudadM` | O(n) | O(n) | Tiene el mismo patrón de arreglos intermedios (`filter` + `map`), aunque sin copiar objetos: guarda `2k` elementos. Sigue exportada en el motor. |
| 4 · Medio | `topProductosPorValor` | O(n + p log p), peor caso O(n log n) | O(p), peor caso O(n) | Con datos limpios es lineal y de memoria constante. Con productos mal escritos `p` crece con `n`: el `sort` pasa a O(n log n) y crea unos `4p` elementos intermedios (incluye una copia `[...]` innecesaria). |
| 5 · Medio | `totalPorCiudad` | O(n) | O(c), peor caso O(n) | Es la función lineal más lenta del reporte (208 a 343 ms proyectados). Con ciudades mal escritas, sus 4 estructuras crecen con `n`. |
| 6 · Medio | `ventasDelDia` | O(n) | O(n) | Su memoria crece con los datos, pero es el resultado que se pide. Es un riesgo solo si un día concentra muchas ventas. |
| 7 · Bajo | `unidadesPorProducto` | O(n) | O(p), peor caso O(n) | Un solo diccionario. Solo crece con datos sucios. |
| 8 · Bajo | `ventasPorCiudad`, `totalCiudadUnaPasada` | O(n) | O(1) | Lineales y sin memoria extra. Son las más lentas de este grupo por normalizar el texto en cada venta (53 a 135 ms proyectados). |
| 9 · Bajo | `totalVendido`, `totalVendidoM`, `unidadesVendidas`, `unidadesVendidasM`, `ticketPromedio`, `ventaMayor` | O(n) | O(1) | Un recorrido con acumuladores; menos de 40 ms proyectados con un millón de ventas. |
| 10 · Nulo | `valorVenta`, `normalizarCiudad` | O(1) | O(1) | No dependen del tamaño del historial. |

## Plan de optimización: `clientesRecurrentes`

> Este plan describe la mejora; todavía no está implementada (se hará en el MiniReto 9).

### ¿Qué trabajo se repite?

1. **Comparar cada venta con todas las demás.** La venta `i` se compara con las `n − 1 − i` siguientes. Un cliente con 50 compras participa en `50 × 49 / 2 = 1.225` comparaciones que responden siempre la misma pregunta ("¿este cliente ya apareció?"). Con 10.000 ventas son 49.995.000 comparaciones para encontrar unos 2.700 clientes recurrentes.
2. **Seguir buscando después de tener la respuesta.** Cuando la función descubre que C01 es recurrente, no para: cada nueva coincidencia de C01 vuelve a entrar al `if`.
3. **Volver a recorrer la lista de recurrentes.** En cada coincidencia, `recurrentes.includes` recorre la lista desde el principio para confirmar algo que ya se sabía. En el peor caso medido (n = 4.000), `includes` hizo 2.001.498.499 visitas, 250 veces más que el doble ciclo.

En resumen, la función **no recuerda nada de lo que ya vio**: cada pregunta se responde buscando otra vez en los datos.

### ¿Qué información se podría guardar para no buscarla de nuevo?

**Cuántas veces ha comprado cada cliente**, en un diccionario (`Map` u objeto) cuya clave es el código del cliente: `{ C01: 3, C02: 2, C03: 2, C04: 1, … }`. Es el mismo patrón que ya usan `totalPorCiudad` y `unidadesPorProducto`.

**Idea de la mejora:**

1. Recorrer las ventas **una sola vez**. Para cada venta, sumar 1 al contador de su cliente. Consultar y actualizar una clave de un diccionario es O(1), y no hay que buscar en una lista.
2. Recorrer el diccionario (como mucho un elemento por cliente) y quedarse con los clientes cuyo contador es ≥ 2.
3. Para conservar el orden actual del resultado (`C01, C02, C03`: orden de primera aparición), usar un `Map`, que mantiene el orden de inserción.

Una alternativa equivalente usa dos conjuntos (`Set`): `vistos` y `recurrentes`. Si el cliente ya estaba en `vistos`, se agrega a `recurrentes`. `Set.has` es O(1) y reemplaza a `includes`, que es O(r).

**Resultado esperado:**

| | Actual | Propuesta |
|---|---|---|
| Recorridos | `n(n − 1)/2` comparaciones | 1 recorrido de `n` ventas + 1 de los clientes distintos |
| Búsqueda de "¿ya lo vi?" | `includes`, O(r) | clave de diccionario, O(1) |
| Tiempo | O(n²), peor caso O(n³) | **O(n)** |
| Espacio | O(r) | O(clientes distintos), como mucho O(n) |
| 1.000.000 de ventas | ≈ 3 h 40 min | Comparable a `totalPorCiudad` (0,2 a 0,35 s proyectados): **menos de un segundo** |

El costo es memoria: el diccionario guarda una entrada por cliente distinto (unos `n/3` en los datos generados), en lugar de solo los recurrentes. Es memoria proporcional a los clientes, no a las comparaciones, así que es un intercambio razonable: algo más de memoria a cambio de pasar de horas a menos de un segundo.

**Cómo se validará en el MiniReto 9:** la prueba existente `clientesRecurrentes: C01, C02 y C03 con los datos del Día 1` debe seguir pasando; se compararán la versión nueva y la actual con datos del generador, y se repetirá la tabla de `src/tiempos.js` para comprobar que al duplicar `n` el tiempo se duplica en lugar de cuadruplicarse.
