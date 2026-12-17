// Fuerza bruta: prueba todos los pares (i, j) con i < j.
// n(n-1)/2 comparaciones -> O(n²) en tiempo, O(1) en espacio.
function comboRegaloFuerzaBruta(catalogo, valor) {
  for (let i = 0; i < catalogo.length; i++) {
    for (let j = i + 1; j < catalogo.length; j++) {
      if (catalogo[i].precio + catalogo[j].precio === valor) {
        return [catalogo[i], catalogo[j]];
      }
    }
  }
  return null;
}

// Búsqueda del complemento: un solo recorrido y un Map precio -> producto ya visto.
// O(n) en tiempo, O(n) en espacio.
function comboRegalo(catalogo, valor) {
  const vistos = new Map();

  for (const item of catalogo) {
    const complemento = valor - item.precio;

    if (vistos.has(complemento)) {
      return [vistos.get(complemento), item];
    }
    // Se guarda después de preguntar: así un producto no se combina consigo mismo.
    if (!vistos.has(item.precio)) {
      vistos.set(item.precio, item);
    }
  }

  return null;
}

// Dos punteros sobre los productos ordenados por precio (copia: no modifica la entrada).
// Devuelve los dos productos cuya suma es la mayor posible sin superar el presupuesto, o null.
// Ordenar: O(n log n); recorrido con dos punteros: O(n). Total O(n log n). Espacio O(n) por la copia.
function parMasCercano(precios, presupuesto) {
  const ordenados = [...precios].sort((a, b) => a.precio - b.precio);
  let izquierda = 0;
  let derecha = ordenados.length - 1;
  let mejor = null;
  let mejorSuma = -Infinity;

  while (izquierda < derecha) {
    const suma = ordenados[izquierda].precio + ordenados[derecha].precio;

    if (suma > presupuesto) {
      // Se pasa: con este "derecha" cualquier otro "izquierda" (más caro) también se pasa.
      derecha--;
    } else {
      if (suma > mejorSuma) {
        mejorSuma = suma;
        mejor = [ordenados[izquierda], ordenados[derecha]];
        if (suma === presupuesto) {
          break;
        }
      }
      // Cabe: con este "izquierda" no hay pareja mejor que "derecha" (el más caro que queda).
      izquierda++;
    }
  }

  return mejor;
}

module.exports = { comboRegaloFuerzaBruta, comboRegalo, parMasCercano };
