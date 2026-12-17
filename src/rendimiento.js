const { performance } = require("node:perf_hooks");
const analitica = require("./analitica");
const { totalCiudadCadena } = require("./espacio");
const { generarVentasNo } = require("./generador");

const funciones = [
  ["valorVenta", (v) => analitica.valorVenta(v[0])],
  ["totalVendido", (v) => analitica.totalVendido(v)],
  ["totalVendidoM", (v) => analitica.totalVendidoM(v)],
  ["unidadesVendidas", (v) => analitica.unidadesVendidas(v)],
  ["unidadesVendidasM", (v) => analitica.unidadesVendidasM(v)],
  ["ventaMayor", (v) => analitica.ventaMayor(v)],
  ["ticketPromedio", (v) => analitica.ticketPromedio(v)],
  ["ventasPorCiudad", (v) => analitica.ventasPorCiudad(v, "Medellín")],
  ["ventasPorCiudadM", (v) => analitica.ventasPorCiudadM(v, "Medellín")],
  ["normalizarCiudad", (v) => analitica.normalizarCiudad(v[0].ciudad)],
  ["totalCiudadUnaPasada", (v) => analitica.totalCiudadUnaPasada(v, "Medellín")],
  ["totalCiudadCadena", (v) => totalCiudadCadena(v, "Medellín")],
  ["totalPorCiudad", (v) => analitica.totalPorCiudad(v)],
  ["unidadesPorProducto", (v) => analitica.unidadesPorProducto(v)],
  ["topProductosPorValor", (v) => analitica.topProductosPorValor(v, 3)],
  ["ventasDelDia", (v) => analitica.ventasDelDia(v, "2026-09-01")],
  ["clientesRecurrentes", (v) => analitica.clientesRecurrentes(v)]
];

function mediana(valores) {
  const ordenados = [...valores].sort((a, b) => a - b);
  return ordenados[Math.floor(ordenados.length / 2)];
}

function medir(funcion, ventas, repeticiones) {
  funcion(ventas);
  const tiempos = [];
  for (let i = 0; i < repeticiones; i++) {
    const inicio = performance.now();
    funcion(ventas);
    tiempos.push(performance.now() - inicio);
  }
  return mediana(tiempos);
}

function contar(funcion, ventas) {
  const contador = { operaciones: 0 };
  funcion(ventas, contador);
  return contador.operaciones;
}

const ventas10k = generarVentasNo(10000);
const ventas100k = generarVentasNo(100000);

const filas = funciones.map(([nombre, funcion]) => {
  const esCuadratica = nombre === "clientesRecurrentes";
  return {
    funcion: nombre,
    "ms con 10.000": Number(medir(funcion, ventas10k, esCuadratica ? 3 : 51).toFixed(4)),
    "ms con 100.000": esCuadratica ? "ver MiniReto 6" : Number(medir(funcion, ventas100k, 21).toFixed(4))
  };
});

console.log("Mediana de tiempos (ms):");
console.table(filas);

console.log("Operaciones contadas con 10.000 ventas:");
console.table([
  { funcion: "totalVendido", operaciones: contar(analitica.totalVendido, ventas10k) },
  { funcion: "ventaMayor", operaciones: contar(analitica.ventaMayor, ventas10k) },
  { funcion: "totalPorCiudad", operaciones: contar(analitica.totalPorCiudad, ventas10k) },
  { funcion: "clientesRecurrentes (comparaciones)", operaciones: (10000 * 9999) / 2 }
]);
