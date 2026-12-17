const { performance } = require("node:perf_hooks");
const { isDeepStrictEqual } = require("node:util");
const ventasDiarias = require("./septiembre");
const { mejorSemanaBruta, mejorSemana } = require("./ventanas");

console.log("1. Septiembre, k = 7");
const bruta = mejorSemanaBruta(ventasDiarias, 7);
const deslizante = mejorSemana(ventasDiarias, 7);
console.log(`  ${isDeepStrictEqual(bruta, deslizante) ? "OK" : "DIFERENTE"}: inicia el día ${deslizante.dia} con ${deslizante.total} mil`);

const dias = Array.from({ length: 100000 }, () => Math.floor(Math.random() * 1000));
mejorSemanaBruta(dias.slice(0, 1000), 7);
mejorSemana(dias.slice(0, 1000), 7);

console.log("\n2. 100.000 días al azar: console.time / console.timeEnd");
const filas = [];
for (const k of [7, 30, 1000, 10000]) {
  const fila = { k };
  let resultados = [];
  for (const [nombre, fn] of [["fuerza bruta", mejorSemanaBruta], ["ventana deslizante", mejorSemana]]) {
    const etiqueta = `${nombre} k=${k}`;
    console.time(etiqueta);
    const inicio = performance.now();
    resultados.push(fn(dias, k));
    const ms = performance.now() - inicio;
    console.timeEnd(etiqueta);
    fila[`${nombre} (ms)`] = Number(ms.toFixed(2));
  }
  fila.coinciden = isDeepStrictEqual(resultados[0], resultados[1]);
  if (!fila.coinciden) {
    process.exitCode = 1;
  }
  filas.push(fila);
}
console.log();
console.table(filas);
