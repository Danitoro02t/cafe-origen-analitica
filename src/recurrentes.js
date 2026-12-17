const { performance } = require("node:perf_hooks");
const { isDeepStrictEqual } = require("node:util");
const ventasDia1 = require("./datos");
const { generarVentasNo } = require("./generador");
const {
  clientesRecurrentes,
  clientesRecurrentesSet,
  clientesRecurrentesMap
} = require("./analitica");

// La original es O(n²): con 100.000 ventas se proyectó en unas 3 h 40 min (MR8),
// así que solo se ejecuta hasta este tamaño.
const LIMITE_ORIGINAL = 10000;
const tamanos = [1000, 10000, 100000];

const versiones = [
  { nombre: "original", fn: clientesRecurrentes },
  { nombre: "Set", fn: clientesRecurrentesSet },
  { nombre: "Map", fn: clientesRecurrentesMap }
];

const ordenados = (clientes) => [...clientes].sort();

console.log("1. Verificación (resultados ordenados)");
for (const [etiqueta, ventas] of [["datos del Día 1", ventasDia1], ["5.000 generadas", generarVentasNo(5000)]]) {
  const [original, conSet, conMap] = versiones.map(({ fn }) => ordenados(fn(ventas)));
  const iguales = isDeepStrictEqual(original, conSet) && isDeepStrictEqual(original, conMap);
  console.log(`  ${iguales ? "OK" : "DIFERENTE"}: ${etiqueta} -> ${original.length} recurrentes`);
  if (!iguales) {
    process.exitCode = 1;
  }
}

// Calentamiento para que el JIT no castigue la primera medición.
const calentamiento = generarVentasNo(1000);
versiones.forEach(({ fn }) => fn(calentamiento));

console.log("\n2. Mediciones con console.time / console.timeEnd");
const filas = [];
for (const n of tamanos) {
  const ventas = generarVentasNo(n);
  const fila = { n };

  for (const { nombre, fn } of versiones) {
    if (nombre === "original" && n > LIMITE_ORIGINAL) {
      fila[`${nombre} (ms)`] = "no se ejecuta";
      continue;
    }
    const etiqueta = `${nombre} n=${n}`;
    console.time(etiqueta);
    const inicio = performance.now();
    fn(ventas);
    const ms = performance.now() - inicio;
    console.timeEnd(etiqueta);
    fila[`${nombre} (ms)`] = Number(ms.toFixed(2));
  }
  filas.push(fila);
}

console.log();
console.table(filas);
