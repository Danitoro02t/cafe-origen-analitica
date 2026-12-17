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

module.exports = { comboRegaloFuerzaBruta, comboRegalo };
