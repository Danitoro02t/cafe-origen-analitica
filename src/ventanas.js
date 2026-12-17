// Las dos versiones devuelven { total, inicio, dia } o null si no cabe ninguna ventana.
// inicio es el índice (0 = primer día) y dia es inicio + 1 (día del mes).
// Empate: gana la primera ventana con el total máximo (comparación estricta ">").

// Fuerza bruta: suma cada bloque de k días desde cero.
// (n - k + 1) ventanas × k sumas -> O(n·k) en tiempo; con k cerca de n/2, O(n²). Espacio O(1).
function mejorSemanaBruta(dias, k) {
  if (!Number.isInteger(k) || k <= 0 || k > dias.length) {
    return null;
  }

  let mejor = null;
  for (let inicio = 0; inicio + k <= dias.length; inicio++) {
    let total = 0;
    for (let i = inicio; i < inicio + k; i++) {
      total += dias[i];
    }
    if (mejor === null || total > mejor.total) {
      mejor = { total, inicio, dia: inicio + 1 };
    }
  }
  return mejor;
}

// Ventana deslizante: la primera ventana cuesta k sumas; cada desplazamiento,
// una suma (el día que entra) y una resta (el día que sale). O(n) en tiempo, O(1) en espacio.
function mejorSemana(dias, k) {
  if (!Number.isInteger(k) || k <= 0 || k > dias.length) {
    return null;
  }

  let ventana = 0;
  for (let i = 0; i < k; i++) {
    ventana += dias[i];
  }

  let mejor = { total: ventana, inicio: 0, dia: 1 };
  for (let entra = k; entra < dias.length; entra++) {
    ventana += dias[entra] - dias[entra - k];
    if (ventana > mejor.total) {
      const inicio = entra - k + 1;
      mejor = { total: ventana, inicio, dia: inicio + 1 };
    }
  }
  return mejor;
}

module.exports = { mejorSemanaBruta, mejorSemana };
