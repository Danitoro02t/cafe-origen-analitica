## Diccionario de datos

Cada fila es una venta. Estos son los datos que trae cada una:

| Propiedad | Tipo | Significado |
|---|---|---|
| `id` | Número (`number`) | Número para identificar la venta. |
| `fecha` | Texto (`string`) | Día en que se hizo la venta. |
| `cliente` | Texto (`string`) | Código del cliente, por ejemplo `C01`. |
| `producto` | Texto (`string`) | Nombre del producto. |
| `ciudad` | Texto (`string`) | Ciudad que aparece en el registro. |
| `cantidad` | Número (`number`) | Cuántas unidades se vendieron. |
| `precio` | Número (`number`) | Precio de una unidad, en pesos. |

## Casos borde detectados

1. **La ciudad está escrita de dos formas:** vi `Medellín` y `medellín`. Las voy a dejar como están en estos datos. Si después hago un resumen por ciudad, las revisaré para que no parezcan dos ciudades distintas.
2. **Hay una cantidad en cero:** la venta con `id` 8 tiene `cantidad: 0`. No la voy a borrar por ahora; primero habría que confirmar si fue un error o si significa algo especial.
3. **Algunos clientes aparecen varias veces:** por ejemplo, `C01` tiene más de una venta. No voy a borrar esos registros, porque pueden ser compras distintas. Cada venta tiene su propio `id`.
4. **Los clientes solo tienen un código:** no aparecen sus nombres. Dejaré los códigos tal como están y no intentaré adivinar quiénes son.

## Planes en pseudocódigo

### valorVenta

- Recorres: un registro de venta.
- Condición: ninguna.
- Acumulas: no aplica.
- Inicializas: no aplica.
- Devuelves: `venta.cantidad * venta.precio`.

### totalVendido

- Recorres: cada registro del arreglo con `for...of`.
- Condición: ninguna.
- Acumulas: el valor de cada venta en un total.
- Inicializas: `total = 0`.
- Arreglo vacío: devuelves `0`.

### unidadesVendidas

- Recorres: cada registro del arreglo con `for...of`.
- Condición: ninguna.
- Acumulas: `venta.cantidad` en el contador de unidades.
- Inicializas: `unidades = 0`.
- Arreglo vacío: devuelves `0`.

### ventaMayor

- Recorres: cada registro del arreglo con `for...of`.
- Condición: el valor de la venta actual es mayor que el valor del máximo guardado.
- Acumulas: sustituyes la referencia al registro máximo.
- Inicializas: el primer registro como máximo.
- Arreglo vacío: devuelves `null`.

### ticketPromedio

- Recorres: cada registro del arreglo con `for...of`.
- Condición: `venta.cantidad > 0`.
- Acumulas: el valor vendido y la cantidad de ventas válidas.
- Inicializas: `total = 0` y `contador = 0`.
- Arreglo vacío o sin ventas válidas: devuelves `0`.
- Devuelves: `total / contador`.

### ventasPorCiudad

- Recorres: cada registro del arreglo con `for...of`.
- Condición: normalizas la ciudad buscada y la ciudad del registro con `trim().toLowerCase()` y comparas que sean iguales.
- Acumulas: el valor de la venta válida para esa ciudad.
- Inicializas: `total = 0`.
- Arreglo vacío: devuelves `0`.

## Tablas de traza manual

### Traza 1: total vendido y unidades vendidas

| Paso | id | cantidad | precio | valor | total acumulado | unidades acumuladas |
|---|---|---:|---:|---:|---:|---:|
| Inicio | - | - | - | - | 0 | 0 |
| 1 | 1 | 2 | 42.000 | 84.000 | 84.000 | 2 |
| 2 | 2 | 1 | 26.000 | 26.000 | 110.000 | 3 |
| 3 | 3 | 1 | 95.000 | 95.000 | 205.000 | 4 |
| 4 | 4 | 1 | 42.000 | 42.000 | 247.000 | 5 |
| 5 | 5 | 3 | 45.000 | 135.000 | 382.000 | 8 |
| 6 | 6 | 2 | 26.000 | 52.000 | 434.000 | 10 |
| 7 | 7 | 1 | 120.000 | 120.000 | 554.000 | 11 |
| 8 | 8 | 0 | 42.000 | 0 | 554.000 | 11 |
| 9 | 9 | 2 | 45.000 | 90.000 | 644.000 | 13 |
| 10 | 10 | 4 | 42.000 | 168.000 | 812.000 | 17 |
| 11 | 11 | 1 | 95.000 | 95.000 | 907.000 | 18 |
| 12 | 12 | 3 | 26.000 | 78.000 | 985.000 | 21 |

Resultado manual: `totalVendido = 985.000` y `unidadesVendidas = 21`.

### Traza 2: venta mayor y Medellín

| Paso | id | cantidad | precio | valor | mayor actual | ¿ciudad normalizada coincide con Medellín? | acumulado Medellín |
|---|---|---:|---:|---:|---|---|---:|
| Inicio | - | - | - | - | null | - | 0 |
| 1 | 1 | 2 | 42.000 | 84.000 | id 1 | Sí | 84.000 |
| 2 | 2 | 1 | 26.000 | 26.000 | id 1 | No | 84.000 |
| 3 | 3 | 1 | 95.000 | 95.000 | id 1 | No | 84.000 |
| 4 | 4 | 1 | 42.000 | 42.000 | id 1 | Sí | 126.000 |
| 5 | 5 | 3 | 45.000 | 135.000 | id 5 | Sí: `medellín ` -> `medellín` | 261.000 |
| 6 | 6 | 2 | 26.000 | 52.000 | id 5 | No | 261.000 |
| 7 | 7 | 1 | 120.000 | 120.000 | id 5 | No | 261.000 |
| 8 | 8 | 0 | 42.000 | 0 | id 5 | No | 261.000 |
| 9 | 9 | 2 | 45.000 | 90.000 | id 5 | No | 261.000 |
| 10 | 10 | 4 | 42.000 | 168.000 | id 10 | No | 261.000 |
| 11 | 11 | 1 | 95.000 | 95.000 | id 10 | Sí | 356.000 |
| 12 | 12 | 3 | 26.000 | 78.000 | id 10 | No | 356.000 |

Resultado manual: la venta mayor es el registro con `id 10` y Medellín acumula `356.000`.

### Traza 3: ticket promedio

Hay 11 ventas con `cantidad > 0`; la venta con `id 8` se excluye.

`985.000 / 11 = 89.545,454545...`

Resultado manual: el ticket promedio es aproximadamente `89.545,45`.

## Decisiones de casos borde

- `totalVendido([])`: `0`.
- `unidadesVendidas([])`: `0`.
- `ventaMayor([])`: `null`, porque no existe un registro máximo.
- `ticketPromedio([])`: `0`, porque no hay ventas válidas y no se puede dividir entre cero.
- `ventasPorCiudad([], ciudad)`: `0`.
- El arreglo de un solo elemento usa las mismas funciones: el único registro es máximo, su valor se acumula una vez y su cantidad cuenta una vez si es mayor que cero.

## Pruebas con tres formas de entrada

### Arreglo completo

- `valorVenta(ventas[0])`: `84.000`.
- `totalVendido(ventas)`: `985.000`.
- `unidadesVendidas(ventas)`: `21`.
- `ventaMayor(ventas)`: registro con `id 10`.
- `ticketPromedio(ventas)`: `89.545,454545...`.
- `ventasPorCiudad(ventas, " Medellín ")`: `356.000`.

### Arreglo de un solo elemento

- `valorVenta([ventas[0]])`: `84.000`.
- `totalVendido([ventas[0]])`: `84.000`.
- `unidadesVendidas([ventas[0]])`: `2`.
- `ventaMayor([ventas[0]])`: registro con `id 1`.
- `ticketPromedio([ventas[0]])`: `84.000`.
- `ventasPorCiudad([ventas[0]], "Medellín")`: `84.000`.

### Arreglo vacío

- `valorVenta([])` no aplica a un registro.
- `totalVendido([])`: `0`.
- `unidadesVendidas([])`: `0`.
- `ventaMayor([])`: `null`.
- `ticketPromedio([])`: `0`.
- `ventasPorCiudad([], "Medellín")`: `0`.

## Métodos de arreglo, agrupaciones y ranking

### totalVendidoM

- ¿Qué recorro?: cada venta con `reduce`.
- ¿Qué filtro?: nada; todas las ventas cuentan.
- ¿Qué transformo?: cada venta en su valor mediante `valorVenta`.
- ¿Qué acumulo?: los valores de venta.
- ¿Cómo agrupo?: en un único total, inicializado en `0`.

### unidadesVendidasM

- ¿Qué recorro?: cada venta con `reduce`.
- ¿Qué filtro?: nada; se incluyen también las ventas con cero unidades.
- ¿Qué transformo?: cada venta en su cantidad.
- ¿Qué acumulo?: las unidades.
- ¿Cómo agrupo?: en un único total, inicializado en `0`.

### ventasPorCiudadM

- ¿Qué recorro?: cada venta.
- ¿Qué filtro?: las ventas cuya ciudad coincide con la ciudad buscada después de quitar espacios y normalizar mayúsculas.
- ¿Qué transformo?: las ventas coincidentes en su valor con `map` y el texto de las ciudades para compararlo.
- ¿Qué acumulo?: los valores de las ventas filtradas.
- ¿Cómo agrupo?: en el total de una ciudad indicada; `reduce` empieza en `0`.

### totalPorCiudad

- ¿Qué recorro?: cada venta con `reduce`.
- ¿Qué filtro?: nada; todas las ventas cuentan.
- ¿Qué transformo?: el nombre de ciudad se recorta y se normaliza para reconocer variantes del mismo nombre; cada venta se convierte en su valor.
- ¿Qué acumulo?: el valor vendido por ciudad.
- ¿Cómo agrupo?: en diccionarios por nombre normalizado y luego en un objeto con el nombre presentado en los datos.

### unidadesPorProducto

- ¿Qué recorro?: cada venta con `reduce`.
- ¿Qué filtro?: nada; todas las ventas cuentan.
- ¿Qué transformo?: cada registro en el par producto-cantidad.
- ¿Qué acumulo?: las cantidades de cada producto.
- ¿Cómo agrupo?: en un objeto diccionario cuya clave es el producto.

### topProductosPorValor

- ¿Qué recorro?: cada venta para sumar su valor por producto.
- ¿Qué filtro?: no se filtran ventas; después se limita el ranking a los primeros `k`.
- ¿Qué transformo?: los totales del diccionario en entradas producto-valor y luego en objetos con producto y valor generado.
- ¿Qué acumulo?: el dinero generado por las ventas de cada producto.
- ¿Cómo agrupo?: en un objeto diccionario por producto; sus entradas se ordenan de mayor a menor antes de tomar `k`, sin ordenar el arreglo original.

### ventasDelDia

- ¿Qué recorro?: cada venta con `filter`.
- ¿Qué filtro?: registros cuya fecha coincide exactamente con la fecha solicitada.
- ¿Qué acumulo?: nada; devuelve un arreglo nuevo con las ventas coincidentes.
- Fecha sin ventas: devuelve `[]`; los indicadores sobre ese arreglo devuelven cero.

## Registro de depuración

### Error 1: Bogotá aparece como dos ciudades

- **Síntoma:** Bogotá aparece más de una vez en el resumen por ciudad.
- **Entrada que lo produce:** registros con `ciudad: "Bogotá"`, `ciudad: "BOGOTÁ "` y `ciudad: "bogotá"`.
- **Hipótesis:** agrupar por el texto original sin normalizar crea una clave distinta por mayúsculas o espacios.
- **Prueba realizada:** se agregaron esos tres registros a la prueba de `totalPorCiudad`; el resultado esperado es una sola clave, `Bogotá`, con valor `400`.
- **Causa:** considerar el nombre original como clave de agrupación no reconoce variantes equivalentes.
- **Corrección:** `totalPorCiudad` agrupa usando `trim().toLowerCase()` como clave normalizada y conserva un solo nombre de presentación. La prueba de regresión pasa y el total aparece en un solo grupo.

### Error 2: ticket promedio `NaN` en un día sin ventas

- **Síntoma:** el ticket promedio se muestra como `NaN` al filtrar una fecha sin ventas.
- **Entrada que lo produce:** `ventasDelDia(ventas, "2026-09-07")`, que devuelve un arreglo vacío.
- **Hipótesis:** se calcula `total / cantidadDeVentas` con denominador cero.
- **Prueba realizada:** la prueba de regresión verifica para ese día un arreglo vacío, total `0`, unidades `0`, ticket promedio `0` y que el valor no sea `NaN`.
- **Causa:** dividir entre cero produce `NaN` cuando tanto el numerador como el denominador son cero.
- **Corrección:** `ticketPromedio` devuelve `0` cuando no encuentra ventas válidas; el reporte también muestra el mensaje “Sin ventas registradas para esta fecha.” No se divide entre cero.

## Predicción previa: crecimiento de operaciones

Antes de ejecutar `node src/medir.js`, predigo que al multiplicar `n` por 10:

- `totalVendido` hará 10 veces más operaciones: recorre cada venta una sola vez, así que espero crecimiento lineal, O(n).
- `ventaMayor` hará 10 veces más operaciones: recorre las ventas y compara cada una contra el máximo actual, así que espero crecimiento lineal, O(n).
- `totalPorCiudad` hará aproximadamente 10 veces más operaciones: recorre las ventas, verifica si ya existe la ciudad y al final recorre las ciudades agrupadas; espero crecimiento lineal, O(n), porque el número de ciudades está acotado.
- `primeraVenta` conservará el mismo número de operaciones: solo accede a la primera posición, así que espero crecimiento constante, O(1).

El contador se pasa como objeto `{ operaciones: 0 }` y las funciones incrementan su propiedad por referencia. Una operación contada representa una visita a un elemento o una comparación explícita del algoritmo: `totalVendido` suma una por venta; `ventaMayor`, una visita y una comparación por venta; `totalPorCiudad`, una visita y una comprobación de existencia por venta, más una visita por ciudad agregada; `primeraVenta`, una lectura cuando el arreglo no está vacío.

### Resultados medidos

Se generaron datos independientes para cada tamaño con las listas fijas de productos, precios, ciudades y fechas en `src/generador.js`. Una ejecución de `node src/medir.js` produjo:

| n | totalVendido | ventaMayor | totalPorCiudad | primeraVenta |
|---:|---:|---:|---:|---:|
| 100 | 100 | 200 | 204 | 1 |
| 1.000 | 1.000 | 2.000 | 2.004 | 1 |
| 10.000 | 10.000 | 20.000 | 20.004 | 1 |
| 100.000 | 100.000 | 200.000 | 200.004 | 1 |

La predicción coincide con los resultados: `totalVendido` y `ventaMayor` crecen exactamente 10 veces por cada salto de tamaño; `totalPorCiudad` pasa de 204 a 2.004, de 2.004 a 20.004 y de 20.004 a 200.004, cerca de 10 veces debido a las cuatro visitas finales por ciudad; `primeraVenta` permanece en 1. En otras ejecuciones, la selección aleatoria podría no incluir alguna ciudad en los 100 registros y reducir el conteo final hasta en cuatro operaciones; el término dominante sigue siendo 2n. Por tanto, las tres funciones de recorrido y agrupación son O(n), y `primeraVenta` es O(1). El conteo de `totalPorCiudad` no es O(n²): no compara cada venta con todas las demás, sino que consulta las claves de un objeto al recorrer cada venta.

## MiniReto 6: clientes recurrentes y crecimiento cuadrático

Un compañero agregó `clientesRecurrentes` (en `src/analitica.js`) para listar los clientes que compraron más de una vez. Con los datos de prueba funcionó, pero con el historial anual el reporte "se quedó pensando varios minutos".

### 1. Verificación con los 12 datos del Día 1

`node src/verificar.js` incluye la prueba `clientesRecurrentes: C01, C02 y C03 con los datos del Día 1`, que pasa: la función devuelve `["C01", "C02", "C03"]`. C01 compró en los registros 1, 4 y 11; C02, en el 2 y el 7; C03, en el 3 y el 9. Los demás clientes (C04 a C08) compraron una sola vez. También se comprobó que un arreglo vacío, uno de un solo registro y uno sin clientes repetidos devuelven `[]`.

### 2. Traza con 5 ventas

Se usan los cinco primeros registros del Día 1: `C01, C02, C03, C01, C04` (posiciones 0 a 4).

| i | cliente[i] | j recorridos | comparaciones | ¿coincide? | `includes` | recurrentes |
|---:|---|---|---:|---|---|---|
| 0 | C01 | 1, 2, 3, 4 | 4 | Sí con j=3 (C01) | `[].includes("C01")` → `false`, se agrega | `[C01]` |
| 1 | C02 | 2, 3, 4 | 3 | No | no se llama | `[C01]` |
| 2 | C03 | 3, 4 | 2 | No | no se llama | `[C01]` |
| 3 | C01 | 4 | 1 | No (C04) | no se llama | `[C01]` |
| 4 | C04 | ninguno | 0 | - | - | `[C01]` |
| **Total** | | | **10** | | 1 llamada | `[C01]` |

Con 5 ventas hace `4 + 3 + 2 + 1 + 0 = 10` comparaciones de clientes.

**Generalización:** con `n` ventas, la venta `i` se compara con las `n − 1 − i` ventas que vienen después. En total:

`(n − 1) + (n − 2) + … + 1 + 0 = n(n − 1) / 2`

Para n = 5 da `5·4/2 = 10`. Como `n(n − 1)/2 = n²/2 − n/2`, el término dominante es `n²`: la función es **O(n²)**. Este número no depende de los datos: aunque ningún cliente se repita, el doble ciclo hace siempre todas las comparaciones (no hay ningún `break`).

### 3. Tabla de tiempos

`node src/tiempos.js 100000` genera datos nuevos con `generarVentasNo` (MiniReto 5) para cada tamaño y mide con `console.time` / `console.timeEnd`. Antes de medir hace una ejecución de calentamiento para que la compilación JIT de V8 no caiga en la primera medición. Resultados de una ejecución (Node.js v24.19.0, Windows 11):

| n | comparaciones n(n−1)/2 | tiempo | factor vs. fila anterior | clientes recurrentes |
|---:|---:|---:|---:|---:|
| 1.000 | 499.500 | 9,2 ms | - | 270 |
| 2.000 | 1.999.000 | 27,9 ms | 3,03 | 532 |
| 4.000 | 7.998.000 | 123,9 ms | 4,45 | 1.078 |
| 8.000 | 31.996.000 | 567,5 ms | 4,58 | 2.143 |
| 16.000 | 127.992.000 | 2.164,6 ms (2,2 s) | 3,81 | 4.224 |
| 100.000 (ejecutado) | 4.999.950.000 | 131.788 ms (2 min 11,8 s) | - | - |

En una ejecución anterior se obtuvieron 12,9 / 29,6 / 139,9 / 595,4 / 2.217,5 ms (factores 2,30 / 4,72 / 4,26 / 3,72): los valores exactos varían, pero el patrón es el mismo.

### 4. Análisis: ¿qué pasa al duplicar n?

Cada vez que `n` se duplica, el tiempo se multiplica **aproximadamente por 4** (3,03; 4,45; 4,58; 3,81; el promedio de los tres últimos saltos es 4,3). Es justo lo que predice O(n²):

`t(2n) / t(n) ≈ (2n)² / n² = 4`

La columna de comparaciones confirma la causa: al duplicar `n` las comparaciones se multiplican casi exactamente por 4 (499.500 → 1.999.000 → 7.998.000 …). El primer salto (1.000 → 2.000) se aleja más de 4 porque con tiempos de pocos milisegundos pesan el ruido del sistema y la optimización del motor; desde 4.000 ventas el factor ya se estabiliza alrededor de 4. Una función O(n), como `totalVendido`, solo duplicaría su tiempo.

### 5. Estimaciones para 100.000 y 1.000.000 de ventas

Se usa la medición más grande (n = 16.000, 2.164,6 ms) y la regla cuadrática `t(n) ≈ t(16.000) · (n / 16.000)²`:

- **100.000 ventas:** `(100.000 / 16.000)² = 6,25² = 39,06` → `2.164,6 ms × 39,06 ≈ 84.554 ms ≈ 1,4 min`. Como es menor a dos minutos, se ejecutó.
- **1.000.000 de ventas:** `(1.000.000 / 16.000)² = 62,5² = 3.906,25` → `2.164,6 ms × 3.906,25 ≈ 8.455.469 ms ≈ 2 h 21 min`. **No se ejecutó.**

**Resultado real con 100.000:** 131.788 ms (2 min 11,8 s), es decir, un 56 % más que lo estimado. La forma cuadrática se mantiene, pero la constante empeora con datos grandes. La explicación más probable es la memoria: con 16.000 ventas los datos caben en la memoria rápida del procesador (caché) y con 100.000 ya no, así que cada comparación tarda un poco más. A eso se suma que `includes` recorre un arreglo de recurrentes cada vez más largo (punto 6).

**Estimación corregida para 1.000.000**, calculada a partir de la medición real de 100.000: `131.788 ms × (1.000.000 / 100.000)² = 131.788 ms × 100 ≈ 13.178.800 ms ≈ 3 h 40 min`. Con las dos mediciones, el reporte anual de un millón de ventas tardaría **entre 2,3 y 3,7 horas**; la cifra basada en 100.000 es la más confiable porque se mide más cerca del tamaño objetivo.

### 6. Costo oculto: `recurrentes.includes`

`includes` no es gratis: recorre `recurrentes` elemento por elemento hasta encontrar el cliente o llegar al final, así que cuesta O(r), donde `r` es el número de clientes recurrentes ya encontrados. Por el `&&`, solo se llama cuando los dos clientes coinciden, pero se llama **en cada coincidencia**, también cuando el cliente ya estaba en la lista.

`node src/costoOculto.js` usa una copia instrumentada de la función que cuenta por separado las comparaciones del doble ciclo y los elementos que recorre `includes`:

**Datos del generador (~n/3 clientes):**

| n | comparaciones | llamadas a `includes` | elementos recorridos por `includes` |
|---:|---:|---:|---:|
| 500 | 124.750 | 774 | 44.168 |
| 1.000 | 499.500 | 1.457 | 160.404 |
| 2.000 | 1.999.000 | 3.084 | 644.664 |
| 4.000 | 7.998.000 | 5.930 | 2.827.338 |

Con datos típicos, `includes` añade unas 0,35 visitas por cada comparación y también crece ×4: el costo total sigue siendo O(n²), pero alrededor de un 35 % más caro de lo que sugiere el doble ciclo solo.

**Peor caso construido:** la primera mitad son `n/4` clientes que compran dos veces (llenan `recurrentes`) y la segunda mitad es un único cliente que compra `n/2` veces. Ese cliente queda al final de la lista, y cada una de sus ≈ `(n/2)²/2 = n²/8` coincidencias obliga a `includes` a recorrer ≈ `n/4` elementos:

| n | comparaciones | llamadas a `includes` | elementos recorridos por `includes` |
|---:|---:|---:|---:|
| 500 | 124.750 | 31.250 | 3.929.499 |
| 1.000 | 499.500 | 125.000 | 31.343.374 |
| 2.000 | 1.999.000 | 500.000 | 250.374.249 |
| 4.000 | 7.998.000 | 2.000.000 | 2.001.498.499 |

Al duplicar `n`, las visitas de `includes` se multiplican por **8** (≈ `2³`): `n²/8 coincidencias × n/4 elementos ≈ n³/32`. Con 4.000 ventas, `includes` ya hace 250 veces más trabajo que el doble ciclo. Por tanto, **en el peor caso la función es O(n³)**, no O(n²): el doble ciclo pone el piso cuadrático y `includes`, dentro de él, añade un tercer recorrido. Basta con que un cliente muy frecuente (por ejemplo, una cafetería que compra todos los días) aparezca después de muchos clientes recurrentes para acercarse a este caso.

### 7. Conclusión para la gerente

El reporte de clientes recurrentes se vuelve lento porque, para saber si alguien compró más de una vez, revisa cada venta contra todas las demás del historial, una por una. Es como si, para encontrar clientes repetidos en una pila de facturas, alguien tomara la primera factura y la comparara con todas las otras, luego la segunda con todas las otras, y así hasta el final.

Con pocas ventas no se nota, pero el trabajo no crece al mismo ritmo que el historial: **cada vez que el historial se duplica, el reporte tarda unas cuatro veces más**. En nuestras pruebas, 16.000 ventas tomaron 2 segundos; 100.000 ventas, más de 2 minutos; y un año con 1.000.000 de ventas tomaría entre 2 y 4 horas. Además, cuando hay clientes que compran muy seguido, el reporte repasa también su lista de clientes ya encontrados una y otra vez, lo que puede empeorarlo todavía más.

El problema no es el computador ni la cantidad de datos en sí, sino la forma en que el reporte busca los repetidos. Si se cambia por un método que pase por cada venta una sola vez, llevando la cuenta de cada cliente, el tiempo crecería al mismo ritmo que las ventas y el reporte anual tardaría segundos en lugar de horas.

## MiniReto 7: complejidad espacial y cadena de métodos frente a una sola pasada

El líder técnico pregunta cuántas veces se recorre el arreglo y cuántos arreglos nuevos se crean en el reporte por ciudad, porque el marketplace correrá en un servidor con memoria limitada.

### 1. Las dos versiones

`totalCiudadCadena` (en `src/espacio.js`) encadena cuatro métodos:

```js
ventas
  .map((venta) => ({ ...venta, ciudad: normalizarCiudad(venta.ciudad) }))
  .filter((venta) => venta.ciudad === ciudadBuscada)
  .map(valorVenta)
  .reduce((total, valor) => total + valor, 0);
```

`totalCiudadUnaPasada` (en `src/analitica.js`) hace lo mismo con un solo `for...of` y un acumulador:

```js
let total = 0;
for (const venta of ventas) {
  if (normalizarCiudad(venta.ciudad) === ciudadBuscada) {
    total += valorVenta(venta);
  }
}
return total;
```

Las dos usan la misma función `normalizarCiudad` (`trim().toLowerCase()`), así que tratan igual las variantes como `medellín` o ` BOGOTÁ `.

### 2. Comprobación con 10.000 ventas

`node src/verificar.js` incluye la prueba `totalCiudadCadena / totalCiudadUnaPasada: mismo valor con 10.000 ventas`. Genera 10.000 ventas con `generarVentasNo` y compara con `===` el resultado de las dos versiones para `Medellín`, ` BOGOTÁ `, `cali`, `Pereira` y `Tunja` (una ciudad sin ventas, que debe dar 0 en las dos). La prueba pasa. También se comprueba que las dos devuelven 356.000 para Medellín con los datos del Día 1 y 0 con un arreglo vacío.

En una ejecución de `node src/espacio.js`, las dos versiones dieron **494.437.000** para Medellín. Coinciden exactamente porque suman los mismos números enteros en el mismo orden.

### 3. Recorridos y arreglos intermedios

Sea `n` el número de ventas y `k` el número de ventas de la ciudad buscada (`k ≤ n`).

| Paso de la cadena | Recorre | Crea | Tamaño de lo que crea |
|---|---|---|---|
| `map` (normalizar) | las `n` ventas | 1 arreglo y `n` objetos copiados con `...venta` | `n` |
| `filter` | las `n` ventas normalizadas | 1 arreglo | `k` |
| `map` (valor) | las `k` ventas filtradas | 1 arreglo | `k` |
| `reduce` | los `k` valores | nada (un número) | 1 |
| **Total** | **4 recorridos**, `2n + 2k` elementos visitados | **3 arreglos nuevos** y `n` objetos | `n + 2k` elementos |

| Versión | Recorridos | Elementos visitados | Arreglos nuevos | Memoria adicional |
|---|---:|---:|---:|---|
| `totalCiudadCadena` | 4 (2 sobre `n` y 2 sobre `k`) | `2n + 2k` (peor caso, `k = n`: `4n`) | 3 | `n + 2k` elementos y `n` objetos copiados |
| `totalCiudadUnaPasada` | 1 | `n` | 0 | dos variables (`ciudadBuscada`, `total`) |

Medición real con 10.000 ventas (`node src/espacio.js`): la cadena visitó 25.030 elementos y guardó 15.030 elementos en 3 arreglos nuevos (10.000 normalizadas + 2.515 de Medellín + 2.515 valores), además de copiar 10.000 objetos. La versión de una pasada visitó 10.000 elementos y no creó ningún arreglo.

**En notación Big O:**

| Versión | Tiempo | Espacio adicional |
|---|---|---|
| `totalCiudadCadena` | O(4n) → **O(n)** | O(n + 2k) → **O(n)** |
| `totalCiudadUnaPasada` | O(n) → **O(n)** | **O(1)** |

En la versión de una pasada, `normalizarCiudad` crea textos temporales en cada vuelta, pero cada uno es del tamaño de un nombre de ciudad (acotado) y deja de usarse en la vuelta siguiente, así que en cada momento solo hay una cantidad constante viva: O(1).

### 4. ¿Por qué las dos son O(n) en tiempo si una recorre cuatro veces?

Big O describe **cómo crece** el trabajo cuando crece `n`, no cuántas operaciones exactas hace. Por eso se aplican dos reglas de simplificación:

1. **Se eliminan las constantes multiplicativas:** `O(4n) = O(n)`. Si `n` se duplica, `4n` también se duplica (de `4n` a `8n`), igual que `n`. El 4 cambia la escala, no la forma del crecimiento.
2. **Se conserva solo el término dominante:** `2n + 2k` con `k ≤ n` está acotado por `4n`, que de nuevo es `O(n)`. Si hubiera un `n + 5`, el 5 tampoco cuenta.

Las dos versiones son lineales: doblar las ventas dobla su tiempo. Ninguna se vuelve cuadrática como `clientesRecurrentes`. La constante sí importa en la práctica (la cadena fue más lenta en todas las mediciones), pero no cambia la clase de complejidad:

| n | cadena | una pasada |
|---:|---:|---:|
| 10.000 | 5,4 ms | 0,5 ms |
| 100.000 | 14,0 ms | 8,1 ms |
| 1.000.000 | 230,5 ms | 135,0 ms |

Entre 100.000 y 1.000.000 (×10 en `n`), las dos versiones crecieron casi lo mismo: ×16,5 la cadena y ×16,7 la de una pasada. Crecen algo más que ×10 porque con un millón de ventas los datos ya no caben en la memoria rápida del procesador, igual que se vio en el MiniReto 6, y con 10.000 ventas los tiempos de menos de un milisegundo son poco confiables. Lo importante es que las dos crecen al mismo ritmo, así que pertenecen a la misma clase, O(n). La cadena tarda alrededor de 1,7 veces más (230,5 / 135,0), sobre todo por crear y luego liberar un millón de objetos.

**En espacio, en cambio, sí hay una diferencia de clase:** O(n) frente a O(1). Eso se nota con memoria limitada. `node src/espacio.js` ejecuta cada versión con 1.000.000 de ventas en un proceso aparte con límite de memoria (`--max-old-space-size`). Las ventas por sí solas ocupan unos 113 MB:

| Límite de memoria | `totalCiudadCadena` | `totalCiudadUnaPasada` |
|---:|---|---|
| 130 MB | sin memoria | termina |
| 160 MB | sin memoria | termina |
| 200 MB | sin memoria | termina |
| 250 MB | termina | termina |

En pruebas sueltas, la cadena necesitó entre 220 y 230 MB, es decir, unos **110 MB más que los datos**, para guardar a la vez el millón de copias, las ventas filtradas y sus valores. La versión de una pasada terminó con solo 130 MB, prácticamente lo que ocupan los datos.

### 5. Clasificación espacial del motor

Se cuenta la **memoria adicional**, sin incluir el arreglo de entrada `ventas`. Se usan `n` = ventas, `c` = ciudades distintas, `p` = productos distintos, `k` = tamaño del ranking o del filtro y `r` = clientes recurrentes.

| Función | Espacio adicional | Por qué |
|---|---|---|
| `valorVenta` | **O(1)** | Una multiplicación. |
| `totalVendido` | **O(1)** | Un acumulador numérico. |
| `totalVendidoM` | **O(1)** | `reduce` con acumulador numérico; no crea arreglos. |
| `unidadesVendidas` | **O(1)** | Un acumulador. |
| `unidadesVendidasM` | **O(1)** | `reduce` con acumulador numérico. |
| `ventaMayor` | **O(1)** | Guarda una referencia a la venta mayor, no una copia. |
| `ticketPromedio` | **O(1)** | Dos acumuladores. |
| `ventasPorCiudad` | **O(1)** | Un acumulador y textos temporales de tamaño acotado. |
| `ventasPorCiudadM` | **O(n)** | `filter` crea un arreglo de `k` ventas y `map` otro de `k` valores: O(2k), que en el peor caso es O(n). |
| `normalizarCiudad` | **O(1)** | Un texto del tamaño de un nombre de ciudad. |
| `totalCiudadUnaPasada` (`totalCiudad`) | **O(1)** | Un solo ciclo con acumulador. |
| `totalCiudadCadena` | **O(n)** | 3 arreglos intermedios y `n` objetos copiados. |
| `totalPorCiudad` | **O(c)**, peor caso **O(n)** | Crea `totales`, `nombres`, `resultado` y el arreglo de `Object.entries`, cada uno con una entrada por ciudad: O(4c) = O(c). Con el catálogo actual (4 ciudades), `c` no crece con las ventas y en la práctica es O(1). Pero si cada venta trajera una ciudad mal escrita distinta, `c` llegaría a `n`: el peor caso es O(n). |
| `unidadesPorProducto` | **O(p)**, peor caso **O(n)** | Un diccionario con una entrada por producto. Con 5 productos es constante en la práctica; si cada venta fuera un producto distinto, O(n). |
| `topProductosPorValor` | **O(p)**, peor caso **O(n)** | Es la que más memoria intermedia crea: el diccionario (`p`), el arreglo de `Object.entries` (`p`), la copia con `[...]` (`p`), la memoria temporal del `sort` (hasta `p`), `slice` (`k`) y `map` (`k`). Unos `4p + 2k` elementos → O(p + k) = O(p), porque `k ≤ p`. La copia `[...]` es innecesaria: `Object.entries` ya devuelve un arreglo nuevo, así que el `sort` no toca nada original. Quitarla ahorraría `p` elementos, aunque la clase siga siendo O(p). |
| `ventasDelDia` | **O(n)** | `filter` devuelve un arreglo nuevo con las ventas de la fecha; si todas son del mismo día, tiene `n` elementos. Aquí el arreglo es el resultado que se pide, no un intermedio desperdiciado. |
| `clientesRecurrentes` | **O(r)**, peor caso **O(n)** | El arreglo `recurrentes` guarda cada cliente repetido una vez; como mínimo cada uno aparece dos veces, `r ≤ n/2` → O(n). |

**Resumen:** usan memoria adicional constante, **O(1)**, `valorVenta`, `totalVendido`, `totalVendidoM`, `unidadesVendidas`, `unidadesVendidasM`, `ventaMayor`, `ticketPromedio`, `ventasPorCiudad`, `normalizarCiudad` y `totalCiudadUnaPasada`. Usan memoria proporcional a los datos, **O(n)**, `ventasPorCiudadM`, `totalCiudadCadena`, `ventasDelDia` y `clientesRecurrentes`. `totalPorCiudad`, `unidadesPorProducto` y `topProductosPorValor` dependen del número de grupos (O(c) u O(p)): son constantes mientras el catálogo de ciudades y productos esté limpio y acotado, pero en el peor caso, con datos sucios donde cada venta forma su propio grupo, son O(n).

También hay que notar que `reduce` no es O(n) en espacio por sí mismo: `totalVendidoM` y `unidadesVendidasM` son O(1) porque su acumulador es un número. `reduce` crece en memoria solo cuando el acumulador es un objeto que gana una entrada por grupo, como en `unidadesPorProducto`.

### 6. Decisión: qué versión de `totalCiudad` queda en el motor

**Queda `totalCiudadUnaPasada`**, exportada también como `totalCiudad` en `src/analitica.js`. `totalCiudadCadena` se mueve a `src/espacio.js`, solo como referencia para la comparación y las pruebas.

**Recursos:**
- Las dos son O(n) en tiempo, pero la de una pasada hace 1 recorrido en lugar de 4 y fue más rápida en todas las mediciones (135 ms frente a 230 ms con un millón de ventas).
- En espacio, la de una pasada es O(1) y la cadena O(n). Con un millón de ventas, la cadena necesitó unos 110 MB extra y se quedó sin memoria con límites de 130 a 200 MB, mientras que la de una pasada terminó con 130 MB. En un servidor con memoria limitada, donde además varias peticiones pueden correr al mismo tiempo, ese consumo extra es justo lo que se quiere evitar. Y como esta memoria crece con el historial, el problema empeora con el tiempo.

**Legibilidad:**
- La cadena se lee como una frase ("normaliza, filtra, convierte en valor, suma") y cada paso hace una sola cosa. Es su gran ventaja.
- Pero la versión de una pasada también es corta y clara: son 6 líneas con el mismo patrón de acumulador que ya usan `totalVendido`, `unidadesVendidas` y `ventasPorCiudad`, así que es consistente con el resto del motor. Extraer `normalizarCiudad` en una función con nombre le devuelve parte de la claridad de la cadena: la condición del `if` se lee casi como texto.
- La pérdida de legibilidad es pequeña y el ahorro de memoria es grande y crece con los datos, así que en este caso pesan más los recursos.

La cadena de métodos sigue siendo una buena opción cuando los datos son pocos y acotados, o cuando los arreglos intermedios son el resultado que se necesita (como en `ventasDelDia`). Para totales sobre historiales que crecen, en un servidor con memoria limitada, el motor usa el recorrido único. Por la misma razón, `ventasPorCiudadM` (filter + map + reduce, O(n) en espacio) es candidata a reemplazarse por `totalCiudad` en la v0.2.

## MiniReto 8: informe de rendimiento v0.2

El marketplace pide un documento técnico sobre el rendimiento del motor. Se preparó [RENDIMIENTO.md](./RENDIMIENTO.md) con la clasificación de las 17 funciones del motor en tiempo y espacio, la proyección a 1.000.000 de ventas, los riesgos ordenados y el plan de optimización de `clientesRecurrentes`.

### Nuevas mediciones

`src/medir.js` (MR5), `src/tiempos.js` (MR6) y `src/espacio.js` (MR7) solo cubrían algunas funciones. Para tener evidencia de todas, se agregó `src/rendimiento.js`, que mide la mediana del tiempo de cada función con 10.000 y 100.000 ventas. Se ejecutó dos veces:

- Las funciones lineales tardaron entre 0,02 y 2,5 ms con 10.000 ventas, y `clientesRecurrentes`, 1.146 ms y 1.150 ms. Con el mismo tamaño, es unas 460 veces más lenta que la función lineal más lenta (`totalPorCiudad`).
- Los tiempos menores a 1 ms variaron hasta 2 o 3 veces entre las dos ejecuciones (por ejemplo, `unidadesVendidas`: 0,02 y 0,14 ms). Por eso el informe usa las mediciones con 100.000 para proyectar y advierte sobre el ruido.

### Decisiones tomadas al escribir el informe

1. **Proyección con rango.** En el MiniReto 7, pasar de 100.000 a 1.000.000 de ventas multiplicó los tiempos lineales por unos 16,5, no por 10. Por eso cada proyección lineal se da como `×10` (mínimo) y `×16,5` (prudente).
2. **Base de `clientesRecurrentes`.** Se proyecta desde la medición real de 100.000 (3 h 40 min) y no desde la de 16.000 (2 h 21 min), porque esta última quedó un 56 % por debajo cuando se comprobó con 100.000.
3. **`topProductosPorValor` no es solo O(n).** Al justificarla línea por línea apareció el `sort`: el tiempo real es O(n + p log p). Con 5 productos no se nota, pero con datos sucios (`p = n`) es O(n log n). Se agregó al informe y sube en la tabla de riesgos.
4. **Criterio de riesgo.** Se ordenó primero por clase de tiempo, luego por clase de espacio, luego por peor caso con datos sucios y al final por la constante medida. Así `clientesRecurrentes` queda en primer lugar y, en segundo, `totalCiudadCadena` por su consumo de memoria O(n), aunque tarde poco.
5. **Versión.** El encabezado de `src/reporte.js` y el título del README pasan a v0.2.

### Revisión de un compañero

> Pendiente: completar después de que un compañero lea `RENDIMIENTO.md`.

- **Revisor:**
- **Fecha:**
- **Observación:**
- **Respuesta:**
- **Cambio realizado en el informe (si aplica):**

### Conclusiones del Día 2

1. **Contar antes de medir.** Contar operaciones (MR5) da números exactos y estables; medir tiempo (MR6) es ruidoso con entradas pequeñas. Las dos cosas juntas confirman la clase de complejidad: ×10 operaciones al multiplicar `n` por 10 en las lineales, ×4 en tiempo al duplicar `n` en la cuadrática.
2. **Un ciclo dentro de otro cambia la escala del problema.** `clientesRecurrentes` funciona bien con 12 ventas y tarda horas con un millón. Las funciones lineales del motor, juntas, siguen en menos de un segundo.
3. **Los costos ocultos cuentan.** `includes` dentro de un doble ciclo puede llevar la función de O(n²) a O(n³). Un método de arreglo que parece una sola instrucción puede ser un recorrido completo.
4. **Las constantes no cambian la clase, pero sí la cuenta.** O(4n) = O(n), pero la cadena de cuatro métodos tardó unas 1,7 a 2,3 veces más y necesitó unos 110 MB extra.
5. **La memoria también es rendimiento.** Con un servidor limitado, una función O(n) en espacio puede fallar aunque su tiempo sea bueno. La versión de una pasada terminó con 130 MB y la cadena no pudo con 200 MB.
6. **Prioridad para el Día 3:** convertir `clientesRecurrentes` en O(n) guardando cuántas veces compró cada cliente en un diccionario, según el plan de `RENDIMIENTO.md`.
## MiniReto 9: clientes recurrentes en tiempo lineal con Set y Map

El marketplace exige que cualquier reporte responda en menos de un segundo con 100.000 ventas. `clientesRecurrentes` tardaba unos 990 ms con solo 10.000 ventas y se proyectó en unas 3 h 40 min con 100.000 (MR8). Se aplicó el método de resolución de retos en seis fases.

### Fase 1. Entender

- **Entrada:** un arreglo `ventas`; cada venta tiene un campo `cliente` (texto, por ejemplo `"C01"`). El arreglo puede estar vacío.
- **Salida:** un arreglo con cada cliente que aparece en **dos o más** ventas, **una sola vez** cada uno.
- **Restricciones:**
  - Menos de 1 segundo con 100.000 ventas.
  - No modificar `ventas` (lo comprueba `verificar.js`).
  - El orden del resultado no es parte del contrato: se comparan los resultados ordenados.
  - Se cuenta la venta, no la cantidad: una venta con `cantidad: 0` (C06 en los datos del Día 1) cuenta como una compra, igual que en la versión original.
  - Los identificadores se comparan tal cual (`"C01"` ≠ `"c01"`), igual que en la original.

### Fase 2. Ejemplos y casos borde

| Entrada | Salida esperada | Por qué |
|---|---|---|
| Datos del Día 1 (12 ventas) | `["C01", "C02", "C03"]` | C01 compra 3 veces; C02 y C03, 2. |
| `[]` | `[]` | Sin ventas no hay recurrentes. |
| Una sola venta | `[]` | Un cliente necesita al menos 2 compras. |
| Las 3 primeras ventas (C01, C02, C03) | `[]` | Ninguno se repite. |
| Tres ventas de C01 | `["C01"]` | Aparece **una vez**, aunque compre 3 veces. |
| 5.000 ventas generadas | Los mismos clientes que la original | Prueba de volumen con ~1.667 clientes posibles. |

### Fase 3. Fuerza bruta y su complejidad

La versión original compara cada venta con todas las siguientes y, si hay coincidencia, revisa con `includes` si el cliente ya está en `recurrentes`:

- Pares comparados: n(n−1)/2 → **O(n²)** en tiempo.
- `includes` recorre `recurrentes` (hasta r elementos) en cada coincidencia: en el peor caso construido sube a O(n²·r) (MR6, `costoOculto.js`).
- Espacio: **O(r)**.

**Trabajo repetido identificado:** para saber si un cliente "ya apareció", la fuerza bruta vuelve a recorrer las ventas (el ciclo interno) y vuelve a recorrer `recurrentes` (`includes`). Es la misma pregunta —¿ya vi a este cliente?— respondida con un recorrido cada vez.

### Fase 4. Idea de optimización

Recordar lo que ya se vio en una estructura con búsqueda en tiempo constante promedio, O(1):

- **Set:** recorrer las ventas una sola vez. Si el cliente ya está en `vistos` (`has`), es recurrente y se agrega a `recurrentes` (`add`); si no, se agrega a `vistos`. Como `recurrentes` también es un Set, un cliente que compra 3 veces no se duplica, y eso reemplaza al `includes`.
- **Map:** recorrer una vez contando las compras por cliente (`set`/`get`/`has`); luego recorrer el Map (una entrada por cliente) y quedarse con los que tienen 2 o más. Cuesta un segundo recorrido de `c` clientes, pero guarda información útil para otros reportes (cuántas compras hizo cada uno).

Ambas hacen n búsquedas O(1) → **O(n)** en tiempo.

### Fase 5. Implementar

En `src/analitica.js`:

- `clientesRecurrentesSet(ventas)`: Sets `vistos` y `recurrentes`; devuelve `[...recurrentes]`.
- `comprasPorCliente(ventas)`: devuelve un `Map` cliente → número de compras.
- `clientesRecurrentesMap(ventas)`: recorre `comprasPorCliente(ventas)` y devuelve los clientes con `compras >= 2`.

La versión original se conserva para comparar.

### Fase 6. Probar

`node src/verificar.js` agrega cuatro comprobaciones (todas **OK**):

1. Las tres versiones devuelven los mismos clientes, ordenados, con los datos del Día 1 (`["C01", "C02", "C03"]`).
2. Las tres devuelven los mismos clientes, ordenados, con 5.000 ventas generadas.
3. Los casos borde de la fase 2 (vacío, un registro, sin repetidos, el mismo cliente 3 veces) coinciden y no duplican clientes.
4. `comprasPorCliente` con los datos del Día 1: 8 clientes; C01 = 3, C02 = 2, C03 = 2, C04 = 1.

`node src/recurrentes.js` repite la verificación (Día 1: 3 recurrentes; 5.000 generadas: 1.328 recurrentes en esa corrida, iguales en las tres) y mide con `console.time`.

### Mediciones

Dos corridas en la misma máquina, con calentamiento previo. La original no se ejecuta con 100.000: su proyección es de horas.

| n | original (ms) | Set (ms) | Map (ms) |
|---:|---:|---:|---:|
| 1.000 | 6,0 – 6,5 | 0,15 – 0,18 | 0,18 – 0,29 |
| 10.000 | 918 – 989 | 3,3 | 1,1 – 2,2 |
| 100.000 | no se ejecuta (~3 h 40 min proyectadas) | 29,7 – 33,7 | 20,5 – 32,4 |

**Lectura:**

- **Original, cuadrática:** de 1.000 a 10.000 (×10 en n), el tiempo creció unas **150 veces** (6 → ~950 ms), del orden de ×100 que predice O(n²).
- **Set y Map, lineales:** de 10.000 a 100.000 (×10 en n), el tiempo creció unas **10 veces** (≈3 → ≈30 ms). De 1.000 a 10.000 el factor es más irregular (×7 a ×20) porque los tiempos menores a 1 ms son ruidosos, como ya se vio en MR8.
- **Requisito cumplido:** con 100.000 ventas, Set y Map tardan entre 20 y 34 ms, unas 30 veces por debajo del límite de 1 segundo. Con 10.000 ventas, la versión con Set es unas 280 veces más rápida que la original.
- Entre Set y Map no hay un ganador estable: el orden cambia entre corridas. Las dos son O(n) y su diferencia está dentro del ruido.

### Intercambio entre tiempo y memoria

La optimización **compra tiempo con memoria**:

| Versión | Tiempo | Espacio adicional | Qué guarda |
|---|---|---|---|
| Original | O(n²) | O(r) | Solo el arreglo de recurrentes. |
| Set | O(n) | **O(c)**, peor caso **O(n)** | `vistos` con un elemento por cliente distinto (`c`) y `recurrentes` con `r ≤ c`, más el arreglo de salida. |
| Map | O(n) | **O(c)**, peor caso **O(n)** | Una entrada (cliente → número) por cliente distinto, más el arreglo de salida. |

- `c` es el número de clientes distintos. Si todos los clientes son distintos (ninguno repite), `c = n`: el Set `vistos` o el Map llegan a tener **n entradas**, aunque el resultado sea `[]`. Por eso el peor caso es **O(n) en memoria**, frente al O(r) de la original, que en ese mismo caso no guarda nada.
- Con el generador (n/3 clientes posibles), `c` ronda n/3: con 100.000 ventas son unas 33.000 entradas. Cada entrada de un Set o Map ocupa más que un elemento de arreglo (la tabla hash reserva espacio extra para mantener las búsquedas en O(1)), así que la constante también es mayor.
- El Map guarda un número por cliente además de la clave, así que usa algo más de memoria que el Set `vistos`; a cambio, `comprasPorCliente` sirve para otros reportes (frecuencia de compra, mejores clientes) sin volver a recorrer las ventas.

**Por qué vale la pena:** la memoria extra crece de forma lineal y, con 100.000 ventas, son decenas de miles de entradas pequeñas (unos pocos MB). El tiempo pasa de horas a milisegundos. A diferencia de `totalCiudadCadena` (MR7), donde la memoria O(n) eran arreglos intermedios desechables que no compraban nada, aquí la memoria es justo lo que elimina el trabajo repetido.

**Riesgo a vigilar:** con un servidor de memoria limitada y un historial de millones de clientes distintos, el Set o el Map crecen con ellos. Si eso llegara a ser un problema, se podría procesar por lotes o mantener el conteo de forma incremental en lugar de recalcularlo en cada reporte.

## MiniReto 10: combos de regalo y frecuencias

Para la campaña de fin de año se resolvieron tres problemas con estructuras clave–valor (`Map`): el combo para una tarjeta regalo (búsqueda del complemento), el producto estrella de cada ciudad y el primer cliente que compró una sola vez (conteo de frecuencias).

### Catálogo

`src/catalogo.js` exporta un arreglo de 8 objetos `{ producto, precio }`, en el orden de la tabla del equipo comercial. Se usa el campo `producto`, igual que en las ventas.

### 1. `comboRegalo(catalogo, valor)`

**Entender.** Entrada: el catálogo y el valor de la tarjeta. Salida: dos productos **distintos** cuyos precios sumen exactamente `valor`, o `null` si no existe combinación. Si hay varias, se devuelve la primera que se encuentra.

**Fuerza bruta (`comboRegaloFuerzaBruta`, en `src/combos.js`).** Prueba todos los pares `(i, j)` con `i < j`: n(n−1)/2 sumas (28 con 8 productos). **Tiempo O(n²), espacio O(1).**

**Optimización (`comboRegalo`).** Para cada producto, el precio que le falta es `complemento = valor − precio`. Si ese complemento ya apareció, el combo está listo. Un `Map` precio → producto guarda los precios ya vistos, así que preguntar es O(1) (`has`/`get`), y el catálogo se recorre **una sola vez**.

- Se pregunta **antes** de guardar el producto actual: así un producto nunca se combina consigo mismo. Con 52.000 = 26.000 + 26.000 devuelve `null`, porque solo hay un Origen Nariño 250 g.
- Si dos productos distintos tienen el mismo precio, el Map guarda el primero, y el segundo lo encuentra como complemento (por ejemplo, 30.000 + 30.000 = 60.000 con los productos A y B).

**Traza de la versión optimizada para 87.000:**

| Paso | Producto | Precio | Complemento (87.000 − precio) | ¿Está en `vistos`? | Acción | `vistos` después |
|---:|---|---:|---:|:---:|---|---|
| 1 | Origen Nariño 250 g | 26.000 | 61.000 | No | guardar 26.000 | {26.000} |
| 2 | Origen Huila 500 g | 42.000 | 45.000 | No | guardar 42.000 | {26.000, 42.000} |
| 3 | Origen Sierra 500 g | 45.000 | 42.000 | **Sí** | **devolver** | — |

Resultado: `[Origen Huila 500 g, Origen Sierra 500 g]` (42.000 + 45.000 = 87.000). Bastaron 3 de los 8 productos; en el peor caso se recorren los 8, una sola vez.

**Pruebas (todas OK en `verificar.js`):**

| Valor | Resultado | Comentario |
|---:|---|---|
| 87.000 | Origen Huila 500 g + Origen Sierra 500 g | La única combinación. |
| 61.000 | Origen Nariño 250 g + Taza de cerámica | 26.000 + 35.000. Se encuentra en el paso 5. |
| 50.000 | `null` | Ningún par suma 50.000. Se recorre todo el catálogo. |
| 52.000 | `null` | Solo sería 26.000 + 26.000: el mismo producto, no vale. |
| catálogo `[]` | `null` | Caso borde: no hay pares. |

Además se comprobó que la fuerza bruta y la versión con Map coinciden (los dos encuentran combo o los dos devuelven `null`) en los 251 valores de 0 a 250.000, cada 1.000. También se comprobó que el combo siempre son dos productos distintos que suman el valor y que no se modifica el catálogo.

### 2. `productoEstrellaPorCiudad(ventas)`

**Idea (conteo de frecuencias).** Un `Map` externo ciudad → `Map` interno producto → apariciones. Se cuenta **cuántas ventas** (registros) tiene cada producto, no las unidades. Las ciudades se agrupan sin importar mayúsculas ni espacios (`"medellín"` = `"Medellín"`) y se muestran con el nombre de su primera aparición, igual que en `totalPorCiudad`. Después, en cada ciudad se busca el producto con más apariciones.

**Regla de desempate:** si dos o más productos empatan en apariciones dentro de una ciudad, gana **el que apareció primero en las ventas de esa ciudad**. Se logra porque el `Map` conserva el orden de inserción y la comparación es estricta (`>`): un producto empatado que llega después no reemplaza al primero.

**Resultado con los datos del Día 1:**

| Ciudad | Producto estrella | Apariciones | Nota |
|---|---|---:|---|
| Medellín | Origen Huila 500 g | 2 | Incluye la venta 5 con `"medellín"` en minúscula (Sierra, 1). |
| Bogotá | Origen Nariño 250 g | 3 | |
| Cali | Prensa francesa | 1 | **Empate** a 1 con Huila 500 g y Sierra 500 g: gana Prensa por aparecer primero (venta 3). |
| Pereira | Origen Huila 500 g | 1 | |

Caso borde: con `[]` devuelve `{}`. Cada ciudad presente en las ventas recibe exactamente un producto.

### 3. `primerClienteUnico(ventas)`

**Idea.** Dos recorridos y un `Map`:

1. Primer recorrido: contar las compras de cada cliente. Se reutiliza `comprasPorCliente` (MR9), que devuelve el Map cliente → número de ventas.
2. Segundo recorrido, **en el orden de las ventas**: devolver el primer cliente cuyo conteo sea 1.

No basta con un solo recorrido, porque al ver a un cliente por primera vez no se sabe si volverá a comprar más adelante.

**Traza con los datos del Día 1.** Conteos: C01 = 3, C02 = 2, C03 = 2, C04 = 1, C05 = 1, C06 = 1, C07 = 1, C08 = 1. Segundo recorrido: venta 1 C01 (3) → no; venta 2 C02 (2) → no; venta 3 C03 (2) → no; venta 4 C01 (3) → no; **venta 5 C04 (1) → devolver `"C04"`**.

Casos borde: con `[]` devuelve `null`, y también devuelve `null` si todos los clientes compraron más de una vez. Una venta con `cantidad: 0` (C06) cuenta como compra, igual que en `clientesRecurrentes`.

### Complejidad de las tres funciones

`n` = productos del catálogo (en `comboRegalo`) o ventas; `c` = ciudades distintas; `p` = productos distintos; `k` = clientes distintos.

| Función | Tiempo | Espacio adicional | Justificación |
|---|---|---|---|
| `comboRegaloFuerzaBruta` | O(n²) | O(1) | Dos ciclos anidados: n(n−1)/2 pares. |
| `comboRegalo` | **O(n)** | O(n) | Un solo recorrido; cada `has`/`get`/`set` del Map es O(1) promedio. En el peor caso (sin combo) el Map guarda los n precios. |
| `productoEstrellaPorCiudad` | **O(n)** | O(c·p), peor caso O(n) | Un recorrido de las ventas con operaciones O(1) en los Map, y luego otro sobre los pares (ciudad, producto). Hay como mucho n pares, porque cada uno sale de al menos una venta: O(n + c·p) = O(n). Con 4 ciudades y 5 productos, el espacio es constante en la práctica. |
| `primerClienteUnico` | **O(n)** | O(k), peor caso O(n) | Dos recorridos de n con búsquedas O(1): O(2n) = O(n). El Map tiene una entrada por cliente; si todos son distintos, n entradas. |

Las tres son O(n) en tiempo a cambio de memoria proporcional a las claves distintas: es el mismo intercambio que en MR9.

**Medición de apoyo** (una corrida, con calentamiento):

| n | `productoEstrellaPorCiudad` | `primerClienteUnico` |
|---:|---:|---:|
| 10.000 | 8,3 ms | 3,2 ms |
| 100.000 | 30,2 ms | 33,0 ms |
| 1.000.000 | 224,4 ms | 695,8 ms |

Las dos quedan muy lejos del crecimiento cuadrático (×100 al multiplicar n por 10). `productoEstrellaPorCiudad` crece entre ×4 y ×7,5 y `primerClienteUnico`, ×10 hasta 100.000. De 100.000 a 1.000.000, `primerClienteUnico` crece unas 21 veces: con 1.000.000 de ventas el Map llega a ~333.000 clientes y el costo de agrandarlo y de la recolección de memoria pesa más. Es una constante mayor, no un cambio de clase, como el ×16,5 observado en MR7.

## MiniReto 11: ventana deslizante y dos punteros

### 1. Mejor semana de septiembre

**Entender.** Entrada: `dias`, los totales diarios (en miles de pesos; `src/septiembre.js`, índice 0 = 1 de septiembre), y `k`, el tamaño de la ventana (7 para una semana). Salida: `{ total, inicio, dia }` de los k días consecutivos con mayor total, donde `inicio` es el índice y `dia = inicio + 1` es el día del mes. Devuelve `null` si `k` es mayor que el número de días, si `k ≤ 0` o si no hay días. **Empate:** gana la primera ventana (comparación estricta `>`).

**Fuerza bruta: `mejorSemanaBruta(dias, k)`.** Para cada inicio posible suma los k días desde cero: (n − k + 1) ventanas × k sumas. **Tiempo O(n·k)**; si k crece con n (por ejemplo, k = n/2), es O(n²). Espacio O(1). Con septiembre: 24 ventanas × 7 = 168 sumas.

**Ventana deslizante: `mejorSemana(dias, k)`.** Dos ventanas vecinas comparten k − 1 días: es trabajo repetido. Se suma la primera ventana una vez (k sumas) y luego, en cada paso, se agrega el día que entra y se resta el que sale:

`ventana = ventana + dias[entra] − dias[entra − k]`

Son k + 2·(n − k) operaciones, es decir, **O(n) en tiempo** sin importar k, y **O(1) en espacio** (solo `ventana` y `mejor`). Con septiembre: 7 + 23 × 2 = 53 operaciones, frente a 168.

**Las tres primeras posiciones de la ventana (k = 7):**

```
Día:      1    2    3    4    5    6    7    8    9   10
Venta:  320  410  280  390  510  620  700  300  290  450

Ventana 1 (días 1–7):
        [320  410  280  390  510  620  700]                     total = 3.230   (suma inicial de 7 días)

Ventana 2 (días 2–8):  sale 320 (día 1), entra 300 (día 8)
         320 [410  280  390  510  620  700  300]                total = 3.230 − 320 + 300 = 3.210

Ventana 3 (días 3–9):  sale 410 (día 2), entra 290 (día 9)
         320  410 [280  390  510  620  700  300  290]           total = 3.210 − 410 + 290 = 3.090
```

**Resultado:** la mejor semana de septiembre **inicia el día 24 (24 al 30 de septiembre) con 3.670 mil pesos ($3.670.000)**: 440 + 500 + 590 + 650 + 720 + 400 + 370. Es además la última ventana posible: desde la ventana del día 12 (3.390) el total sube en cada paso, porque cada día que entra supera al que sale.

**Pruebas (todas OK en `verificar.js`):**

- Septiembre, k = 7: las dos versiones devuelven `{ total: 3670, inicio: 23, dia: 24 }`.
- 100.000 días al azar (valores de 0 a 999): las dos coinciden con k = 1, 7 y 30.
- Casos borde: k = 31 (mayor que los 30 días), k = 0 y arreglo vacío devuelven `null`; k = 30 devuelve el total del mes.
- Empate: con `[5, 1, 5, 1, 5]` y k = 2 todas las ventanas suman 6 y gana la primera (día 1).

**Comparación de tiempos** (`node src/semanas.js`, 100.000 días, dos corridas):

| k | Fuerza bruta (ms) | Ventana deslizante (ms) | ¿Coinciden? |
|---:|---:|---:|:---:|
| 7 | 3,2 – 22,8 | 4,8 – 6,5 | Sí |
| 30 | 7,4 – 7,5 | 0,4 – 0,5 | Sí |
| 1.000 | 200 – 232 | 0,5 – 0,7 | Sí |
| 10.000 | 1.244 – 1.270 | 0,5 – 0,6 | Sí |

- La ventana deslizante tarda lo mismo con cualquier k (menos de 1 ms después de la primera fila): su costo depende solo de n.
- La fuerza bruta crece con k: con k = 10.000 hace unas 900 millones de sumas y supera el segundo, contra 0,6 ms de la deslizante (unas 2.000 veces más lenta).
- Con k = 7 los tiempos son tan pequeños que domina el ruido: es la primera fila medida y todavía incluye la optimización del JIT. Por eso en una corrida la fuerza bruta fue más rápida. Con 7 días la diferencia es de una constante (7 sumas contra 2 operaciones por paso) y no se distingue.

### 2. Par más cercano al presupuesto

**Entender.** Entrada: los productos del catálogo `{ producto, precio }` y un presupuesto. Salida: dos productos **distintos** cuya suma sea la mayor posible **sin superar** el presupuesto, o `null` si ningún par cabe. No se modifica el catálogo: la función ordena una copia.

**Idea (dos punteros).** Ordenar los precios de menor a mayor con un `sort` numérico (`(a, b) => a.precio − b.precio`; sin la función, `sort` compararía como texto). `izquierda` empieza en el más barato y `derecha` en el más caro:

- Si `suma > presupuesto`: el par se pasa. Como cualquier otro producto a la derecha de `izquierda` es más caro, **ningún par con este `derecha` cabe** → se descarta `derecha` (`derecha--`).
- Si `suma ≤ presupuesto`: el par cabe y se guarda si es la mejor suma vista. Como `derecha` es el más caro que queda, **ninguna otra pareja de este `izquierda` puede sumar más sin pasarse** → se descarta `izquierda` (`izquierda++`).
- Si la suma es exactamente el presupuesto, no se puede mejorar y se termina.

Cada paso descarta un producto, así que hay como mucho n − 1 pasos.

**Precios ordenados (miles):**

| Índice | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| Producto | Filtros | Nariño 250 g | Taza | Huila 500 g | Sierra 500 g | Huila 1 kg | Prensa | Molino |
| Precio | 18 | 26 | 35 | 42 | 45 | 79 | 95 | 120 |

**Traza para 100.000:**

| Paso | izq | der | Par | Suma | ¿≤ 100.000? | Mejor | Movimiento y por qué |
|---:|---:|---:|---|---:|:---:|---:|---|
| 1 | 0 | 7 | Filtros + Molino | 138.000 | No | — | `der--`: Molino no cabe ni con el producto más barato. |
| 2 | 0 | 6 | Filtros + Prensa | 113.000 | No | — | `der--`: lo mismo con Prensa. |
| 3 | 0 | 5 | Filtros + Huila 1 kg | 97.000 | Sí | **97.000** | `izq++`: Huila 1 kg es la pareja más cara que le queda a Filtros, así que Filtros ya dio su mejor par. |
| 4 | 1 | 5 | Nariño + Huila 1 kg | 105.000 | No | 97.000 | `der--`: Huila 1 kg ya no cabe ni con Nariño, el más barato que queda. |
| 5 | 1 | 4 | Nariño + Sierra | 71.000 | Sí | 97.000 | `izq++`: cabe, pero no mejora 97.000. Sierra es la pareja más cara que le queda a Nariño. |
| 6 | 2 | 4 | Taza + Sierra | 80.000 | Sí | 97.000 | `izq++`: misma razón. |
| 7 | 3 | 4 | Huila 500 g + Sierra | 87.000 | Sí | 97.000 | `izq++`: misma razón. |
| — | 4 | 4 | — | — | — | — | Los punteros se cruzan: fin. |

**Resultado:** Filtros de papel x100 + Origen Huila 1 kg = **97.000**, a 3.000 del presupuesto. Fueron 7 pasos en lugar de los 28 pares de la fuerza bruta.

**Pruebas (todas OK en `verificar.js`):**

| Presupuesto | Resultado | Suma |
|---:|---|---:|
| 100.000 | Filtros de papel x100 + Origen Huila 1 kg | 97.000 |
| 140.000 | Origen Sierra 500 g + Prensa francesa | 140.000 (exacto) |
| 40.000 | `null` | El par más barato (18.000 + 26.000) cuesta 44.000: presupuesto insuficiente. |

También se comprobó que devuelve `null` con un catálogo vacío o con un solo producto, que no modifica el catálogo y que, para los 251 presupuestos de 0 a 250.000 (cada 1.000), **nunca supera el presupuesto** y logra la misma suma máxima que una fuerza bruta de todos los pares.

### Complejidad

| Función | Tiempo | Espacio adicional | Justificación |
|---|---|---|---|
| `mejorSemanaBruta` | O(n·k); O(n²) si k ∝ n | O(1) | (n − k + 1) ventanas, cada una sumada desde cero con k sumas. |
| `mejorSemana` | **O(n)** | O(1) | k sumas para la primera ventana y 2 operaciones por cada uno de los n − k desplazamientos: k + 2(n − k) ≤ 2n. Cada día entra una vez y sale una vez. |
| `parMasCercano` | **O(n log n)** | O(n) | La copia es O(n); el `sort` es O(n log n); los dos punteros, O(n), porque cada paso descarta un producto. Total: O(n + n log n + n) = **O(n log n)**: **el ordenamiento domina**. El espacio O(n) es la copia ordenada (más la memoria temporal del `sort`). |

**Sobre el ordenamiento:** los dos punteros por sí solos son lineales, pero solo funcionan sobre datos ordenados, y ordenar cuesta O(n log n). Si el catálogo ya se guardara ordenado por precio, o si se ordenara una vez y se respondieran muchas consultas de presupuesto, cada consulta costaría O(n). Con 8 productos no se nota, pero la clase de la función tal como está escrita es O(n log n). Aun así, mejora a la fuerza bruta, que prueba los n(n−1)/2 pares: O(n²).
