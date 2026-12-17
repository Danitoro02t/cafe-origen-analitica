const { isDeepStrictEqual } = require("node:util");
const ventas = require("./datos");
const { generarVentasNo } = require("./generador");
const {
  totalVendido,
  totalVendidoM,
  unidadesVendidas,
  unidadesVendidasM,
  ventaMayor,
  ventasPorCiudad,
  ventasPorCiudadM,
  totalPorCiudad,
  unidadesPorProducto,
  topProductosPorValor,
  ticketPromedio,
  ventasDelDia,
  clientesRecurrentes,
  clientesRecurrentesSet,
  comprasPorCliente,
  clientesRecurrentesMap,
  productoEstrellaPorCiudad,
  primerClienteUnico,
  totalCiudadUnaPasada
} = require("./analitica");
const catalogo = require("./catalogo");
const { comboRegaloFuerzaBruta, comboRegalo, parMasCercano } = require("./combos");
const ventasDiarias = require("./septiembre");
const { mejorSemanaBruta, mejorSemana } = require("./ventanas");
const { totalCiudadCadena } = require("./espacio");

const ventasOriginales = [...ventas];
let huboDiferencias = false;

function mostrarResultado(nombre, resultado) {
  const estado = resultado ? "OK" : "DIFERENTE";
  console.log(`${estado}: ${nombre}`);
  if (!resultado) {
    huboDiferencias = true;
  }
}

mostrarResultado(
  "totalVendido / totalVendidoM",
  isDeepStrictEqual(totalVendido(ventas), totalVendidoM(ventas))
);

const ventasGeneradas = generarVentasNo(300);
const productosYPrecios = new Map([
  ["Origen Huila 500 g", 42000],
  ["Origen Nariño 250 g", 26000],
  ["Prensa francesa", 95000],
  ["Origen Sierra 500 g", 45000],
  ["Molino manual", 120000]
]);
const ciudadesValidas = new Set(["Medellín", "Bogotá", "Cali", "Pereira"]);
mostrarResultado(
  "generarVentasNo: cantidad, estructura y valores válidos",
  ventasGeneradas.length === 300 &&
    ventasGeneradas.every((venta, indice) =>
      venta.id === indice + 1 &&
      venta.fecha.startsWith("2026-09-") &&
      /^C\d{2,}$/.test(venta.cliente) &&
      Number(venta.cliente.slice(1)) <= 100 &&
      productosYPrecios.get(venta.producto) === venta.precio &&
      ciudadesValidas.has(venta.ciudad) &&
      Number.isInteger(venta.cantidad) &&
      venta.cantidad >= 1 &&
      venta.cantidad <= 5
    )
);

const contadorTotal = { operaciones: 0 };
totalVendido(ventas, contadorTotal);
const contadorMayor = { operaciones: 0 };
ventaMayor(ventas, contadorMayor);
const contadorCiudades = { operaciones: 0 };
totalPorCiudad(ventas, contadorCiudades);
mostrarResultado(
  "contadores: visitas, comparaciones y agrupaciones",
  contadorTotal.operaciones === ventas.length &&
    contadorMayor.operaciones === 2 * ventas.length &&
    contadorCiudades.operaciones === 2 * ventas.length + 4
);
mostrarResultado(
  "unidadesVendidas / unidadesVendidasM",
  isDeepStrictEqual(unidadesVendidas(ventas), unidadesVendidasM(ventas))
);
mostrarResultado(
  "ventasPorCiudad / ventasPorCiudadM",
  isDeepStrictEqual(
    ventasPorCiudad(ventas, " Medellín "),
    ventasPorCiudadM(ventas, " Medellín ")
  )
);

const ciudadesEsperadas = {
  Medellín: 356000,
  Bogotá: 276000,
  Cali: 185000,
  Pereira: 168000
};
mostrarResultado(
  "totalPorCiudad: cuatro ciudades y nombres normalizados",
  isDeepStrictEqual(
    totalPorCiudad(ventas.map((venta) => (
      venta.id === 2 ? { ...venta, ciudad: "Bogotá " } : venta
    ))),
    ciudadesEsperadas
  )
);

const ciudadesConVariantes = totalPorCiudad([
  { ciudad: "Bogotá", cantidad: 1, precio: 100 },
  { ciudad: "BOGOTÁ ", cantidad: 2, precio: 100 },
  { ciudad: "bogotá", cantidad: 1, precio: 100 }
]);
mostrarResultado(
  "regresión: variantes de Bogotá forman un solo grupo",
  isDeepStrictEqual(ciudadesConVariantes, { Bogotá: 400 })
);

const ventasDelDiaConVentas = ventasDelDia(ventas, "2026-09-01");
mostrarResultado(
  "ventasDelDia: fecha con ventas",
  ventasDelDiaConVentas.length === 2 &&
    totalVendido(ventasDelDiaConVentas) === 110000 &&
    unidadesVendidas(ventasDelDiaConVentas) === 3 &&
    ticketPromedio(ventasDelDiaConVentas) === 55000
);

const ventasDelDiaVacio = ventasDelDia(ventas, "2026-09-07");
mostrarResultado(
  "regresión: día sin ventas retorna resumen cero sin NaN",
  ventasDelDiaVacio.length === 0 &&
    totalVendido(ventasDelDiaVacio) === 0 &&
    unidadesVendidas(ventasDelDiaVacio) === 0 &&
    ticketPromedio(ventasDelDiaVacio) === 0 &&
    !Number.isNaN(ticketPromedio(ventasDelDiaVacio))
);

const unidadesEsperadas = {
  "Origen Huila 500 g": 7,
  "Origen Nariño 250 g": 6,
  "Prensa francesa": 2,
  "Origen Sierra 500 g": 5,
  "Molino manual": 1
};
mostrarResultado(
  "unidadesPorProducto",
  isDeepStrictEqual(unidadesPorProducto(ventas), unidadesEsperadas)
);

const topEsperado = [
  { producto: "Origen Huila 500 g", valorGenerado: 294000 },
  { producto: "Origen Sierra 500 g", valorGenerado: 225000 },
  { producto: "Prensa francesa", valorGenerado: 190000 }
];
mostrarResultado(
  "topProductosPorValor: tres primeros",
  isDeepStrictEqual(topProductosPorValor(ventas, 3), topEsperado)
);

mostrarResultado(
  "clientesRecurrentes: C01, C02 y C03 con los datos del Día 1",
  isDeepStrictEqual(clientesRecurrentes(ventas), ["C01", "C02", "C03"])
);

mostrarResultado(
  "clientesRecurrentes: vacío, un registro y sin repetidos devuelven []",
  isDeepStrictEqual(clientesRecurrentes([]), []) &&
    isDeepStrictEqual(clientesRecurrentes([ventas[0]]), []) &&
    isDeepStrictEqual(clientesRecurrentes(ventas.slice(0, 3)), [])
);

const ordenados = (clientes) => [...clientes].sort();
const mismasTresVersiones = (lista) => {
  const original = ordenados(clientesRecurrentes(lista));
  return isDeepStrictEqual(ordenados(clientesRecurrentesSet(lista)), original) &&
    isDeepStrictEqual(ordenados(clientesRecurrentesMap(lista)), original);
};

mostrarResultado(
  "clientesRecurrentes / Set / Map: mismos clientes con los datos del Día 1",
  mismasTresVersiones(ventas) &&
    isDeepStrictEqual(ordenados(clientesRecurrentesSet(ventas)), ["C01", "C02", "C03"])
);

mostrarResultado(
  "clientesRecurrentes / Set / Map: mismos clientes con 5.000 ventas generadas",
  mismasTresVersiones(generarVentasNo(5000))
);

mostrarResultado(
  "Set / Map: casos borde (vacío, un registro, sin repetidos, todos iguales)",
  [[], [ventas[0]], ventas.slice(0, 3), [ventas[0], ventas[3], ventas[10]]]
    .every(mismasTresVersiones) &&
    isDeepStrictEqual(clientesRecurrentesMap([ventas[0], ventas[3], ventas[10]]), ["C01"])
);

const compras = comprasPorCliente(ventas);
mostrarResultado(
  "comprasPorCliente: C01 compró 3 veces, C02 y C03 2, C04 1",
  compras.size === 8 &&
    compras.get("C01") === 3 &&
    compras.get("C02") === 2 &&
    compras.get("C03") === 2 &&
    compras.get("C04") === 1
);

const nombresCombo = (combo) => (combo === null ? null : combo.map((item) => item.producto));
const catalogoOriginal = catalogo.map((item) => ({ ...item }));

mostrarResultado(
  "comboRegalo 87.000: Origen Huila 500 g + Origen Sierra 500 g",
  isDeepStrictEqual(nombresCombo(comboRegalo(catalogo, 87000)), ["Origen Huila 500 g", "Origen Sierra 500 g"]) &&
    isDeepStrictEqual(nombresCombo(comboRegaloFuerzaBruta(catalogo, 87000)), ["Origen Huila 500 g", "Origen Sierra 500 g"])
);

mostrarResultado(
  "comboRegalo 61.000: Origen Nariño 250 g + Taza de cerámica",
  isDeepStrictEqual(nombresCombo(comboRegalo(catalogo, 61000)), ["Origen Nariño 250 g", "Taza de cerámica"]) &&
    isDeepStrictEqual(nombresCombo(comboRegaloFuerzaBruta(catalogo, 61000)), ["Origen Nariño 250 g", "Taza de cerámica"])
);

mostrarResultado(
  "comboRegalo: null sin combinación (50.000), sin repetir producto (52.000) y con catálogo vacío",
  [50000, 52000].every((valor) =>
    comboRegalo(catalogo, valor) === null && comboRegaloFuerzaBruta(catalogo, valor) === null
  ) &&
    comboRegalo([], 87000) === null &&
    comboRegaloFuerzaBruta([], 87000) === null &&
    isDeepStrictEqual(catalogo, catalogoOriginal)
);

mostrarResultado(
  "comboRegalo: dos productos distintos con el mismo precio sí forman combo",
  isDeepStrictEqual(
    nombresCombo(comboRegalo([{ producto: "A", precio: 30000 }, { producto: "B", precio: 30000 }], 60000)),
    ["A", "B"]
  )
);

mostrarResultado(
  "comboRegalo: Map y fuerza bruta coinciden para todos los valores de 0 a 250.000 (paso 1.000)",
  Array.from({ length: 251 }, (_, i) => i * 1000).every((valor) => {
    const optimizado = comboRegalo(catalogo, valor);
    const bruto = comboRegaloFuerzaBruta(catalogo, valor);
    return (optimizado === null) === (bruto === null) &&
      (optimizado === null ||
        (optimizado[0] !== optimizado[1] && optimizado[0].precio + optimizado[1].precio === valor));
  })
);

mostrarResultado(
  "productoEstrellaPorCiudad: un producto por ciudad y desempate por primera aparición (Cali)",
  isDeepStrictEqual(productoEstrellaPorCiudad(ventas), {
    Medellín: { producto: "Origen Huila 500 g", apariciones: 2 },
    Bogotá: { producto: "Origen Nariño 250 g", apariciones: 3 },
    Cali: { producto: "Prensa francesa", apariciones: 1 },
    Pereira: { producto: "Origen Huila 500 g", apariciones: 1 }
  })
);

mostrarResultado(
  "productoEstrellaPorCiudad: arreglo vacío devuelve {}",
  isDeepStrictEqual(productoEstrellaPorCiudad([]), {})
);

mostrarResultado(
  "primerClienteUnico: C04 con los datos del Día 1",
  primerClienteUnico(ventas) === "C04"
);

mostrarResultado(
  "primerClienteUnico: null con arreglo vacío y cuando todos repiten",
  primerClienteUnico([]) === null &&
    primerClienteUnico([ventas[0], ventas[3], ventas[1], ventas[6]]) === null
);

mostrarResultado(
  "mejorSemana: septiembre, k = 7 -> inicia el día 24 con 3.670 (igual a fuerza bruta)",
  isDeepStrictEqual(mejorSemana(ventasDiarias, 7), { total: 3670, inicio: 23, dia: 24 }) &&
    isDeepStrictEqual(mejorSemanaBruta(ventasDiarias, 7), mejorSemana(ventasDiarias, 7))
);

const diasAlAzar = Array.from({ length: 100000 }, () => Math.floor(Math.random() * 1000));
mostrarResultado(
  "mejorSemana / mejorSemanaBruta: coinciden con 100.000 días al azar (k = 1, 7, 30)",
  [1, 7, 30].every((k) => isDeepStrictEqual(mejorSemana(diasAlAzar, k), mejorSemanaBruta(diasAlAzar, k)))
);

mostrarResultado(
  "mejorSemana: k mayor que los días, k = 0 y arreglo vacío devuelven null; k = n es todo el mes",
  [[ventasDiarias, 31], [ventasDiarias, 0], [[], 7]].every(([dias, k]) =>
    mejorSemana(dias, k) === null && mejorSemanaBruta(dias, k) === null
  ) &&
    mejorSemana(ventasDiarias, 30).total === ventasDiarias.reduce((a, b) => a + b, 0)
);

mostrarResultado(
  "mejorSemana: en un empate gana la primera ventana",
  isDeepStrictEqual(mejorSemana([5, 1, 5, 1, 5], 2), { total: 6, inicio: 0, dia: 1 }) &&
    isDeepStrictEqual(mejorSemanaBruta([5, 1, 5, 1, 5], 2), { total: 6, inicio: 0, dia: 1 })
);

const sumaPar = (par) => par[0].precio + par[1].precio;
mostrarResultado(
  "parMasCercano: 100.000 -> Filtros de papel x100 + Origen Huila 1 kg (97.000)",
  isDeepStrictEqual(nombresCombo(parMasCercano(catalogo, 100000)), ["Filtros de papel x100", "Origen Huila 1 kg"])
);

mostrarResultado(
  "parMasCercano: 140.000 -> Origen Sierra 500 g + Prensa francesa (exacto)",
  isDeepStrictEqual(nombresCombo(parMasCercano(catalogo, 140000)), ["Origen Sierra 500 g", "Prensa francesa"])
);

mostrarResultado(
  "parMasCercano: null con 40.000 (el par más barato cuesta 44.000) y con menos de dos productos",
  parMasCercano(catalogo, 40000) === null &&
    parMasCercano([], 100000) === null &&
    parMasCercano([catalogo[0]], 100000) === null &&
    isDeepStrictEqual(catalogo, catalogoOriginal)
);

function mejorSumaBruta(lista, presupuesto) {
  let mejor = null;
  for (let i = 0; i < lista.length; i++) {
    for (let j = i + 1; j < lista.length; j++) {
      const suma = lista[i].precio + lista[j].precio;
      if (suma <= presupuesto && (mejor === null || suma > mejor)) {
        mejor = suma;
      }
    }
  }
  return mejor;
}
mostrarResultado(
  "parMasCercano: nunca supera el presupuesto y logra la mejor suma (0 a 250.000, paso 1.000)",
  Array.from({ length: 251 }, (_, i) => i * 1000).every((presupuesto) => {
    const par = parMasCercano(catalogo, presupuesto);
    const esperada = mejorSumaBruta(catalogo, presupuesto);
    return par === null
      ? esperada === null
      : par[0] !== par[1] && sumaPar(par) <= presupuesto && sumaPar(par) === esperada;
  })
);

const ventasDiezMil = generarVentasNo(10000);
mostrarResultado(
  "totalCiudadCadena / totalCiudadUnaPasada: mismo valor con 10.000 ventas",
  ["Medellín", " BOGOTÁ ", "cali", "Pereira", "Tunja"].every((ciudad) =>
    totalCiudadCadena(ventasDiezMil, ciudad) === totalCiudadUnaPasada(ventasDiezMil, ciudad)
  )
);

mostrarResultado(
  "totalCiudadUnaPasada: Medellín 356.000 con datos del Día 1 y 0 con arreglo vacío",
  totalCiudadUnaPasada(ventas, " Medellín ") === 356000 &&
    totalCiudadCadena(ventas, " Medellín ") === 356000 &&
    totalCiudadUnaPasada([], "Medellín") === 0 &&
    totalCiudadCadena([], "Medellín") === 0
);

mostrarResultado(
  "las funciones conservan el orden original de ventas",
  isDeepStrictEqual(ventas, ventasOriginales)
);

if (huboDiferencias) {
  process.exitCode = 1;
}
