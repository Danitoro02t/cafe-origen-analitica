function valorVenta(venta) {
  return venta.cantidad * venta.precio;
}

function totalVendido(ventas, contador) {
  let total = 0;

  for (const venta of ventas) {
    if (contador) {
      contador.operaciones += 1;
    }
    total += valorVenta(venta);
  }

  return total;
}

function totalVendidoM(ventas) {
  return ventas.reduce((total, venta) => total + valorVenta(venta), 0);
}

function unidadesVendidas(ventas) {
  let unidades = 0;

  for (const venta of ventas) {
    unidades += venta.cantidad;
  }

  return unidades;
}

function unidadesVendidasM(ventas) {
  return ventas.reduce((unidades, venta) => unidades + venta.cantidad, 0);
}

function ventaMayor(ventas, contador) {
  if (ventas.length === 0) {
    return null;
  }

  let mayor = ventas[0];

  for (const venta of ventas) {
    if (contador) {
      contador.operaciones += 2;
    }
    if (valorVenta(venta) > valorVenta(mayor)) {
      mayor = venta;
    }
  }

  return mayor;
}

function ticketPromedio(ventas) {
  let total = 0;
  let contador = 0;

  for (const venta of ventas) {
    if (venta.cantidad > 0) {
      total += valorVenta(venta);
      contador += 1;
    }
  }

  if (contador === 0) {
    return 0;
  }

  return total / contador;
}

function ventasPorCiudad(ventas, ciudad) {
  let total = 0;
  const ciudadBuscada = ciudad.trim().toLowerCase();

  for (const venta of ventas) {
    const ciudadVenta = venta.ciudad.trim().toLowerCase();

    if (ciudadVenta === ciudadBuscada) {
      total += valorVenta(venta);
    }
  }

  return total;
}

function ventasPorCiudadM(ventas, ciudad) {
  const ciudadBuscada = ciudad.trim().toLowerCase();

  return ventas
    .filter((venta) => venta.ciudad.trim().toLowerCase() === ciudadBuscada)
    .map(valorVenta)
    .reduce((total, valor) => total + valor, 0);
}

function normalizarCiudad(ciudad) {
  return ciudad.trim().toLowerCase();
}

function totalCiudadUnaPasada(ventas, ciudad) {
  const ciudadBuscada = normalizarCiudad(ciudad);
  let total = 0;

  for (const venta of ventas) {
    if (normalizarCiudad(venta.ciudad) === ciudadBuscada) {
      total += valorVenta(venta);
    }
  }

  return total;
}

function totalPorCiudad(ventas, contador) {
  const totales = {};
  const nombres = {};

  for (const venta of ventas) {
    if (contador) {
      contador.operaciones += 1;
    }

    const ciudad = venta.ciudad.trim();
    const clave = ciudad.toLowerCase();
    if (contador) {
      contador.operaciones += 1;
    }
    if (!Object.hasOwn(totales, clave)) {
      totales[clave] = 0;
      nombres[clave] = ciudad;
    }

    totales[clave] += valorVenta(venta);
  }

  const resultado = {};
  for (const [clave, total] of Object.entries(totales)) {
    if (contador) {
      contador.operaciones += 1;
    }
    resultado[nombres[clave]] = total;
  }

  return resultado;
}

function unidadesPorProducto(ventas) {
  return ventas.reduce((unidades, venta) => {
    unidades[venta.producto] = (unidades[venta.producto] ?? 0) + venta.cantidad;
    return unidades;
  }, {});
}

function topProductosPorValor(ventas, k) {
  const valoresPorProducto = ventas.reduce((valores, venta) => {
    valores[venta.producto] = (valores[venta.producto] ?? 0) + valorVenta(venta);
    return valores;
  }, {});

  return [...Object.entries(valoresPorProducto)]
    .sort((a, b) => b[1] - a[1])
    .slice(0, k)
    .map(([producto, valorGenerado]) => ({ producto, valorGenerado }));
}

function ventasDelDia(ventas, fecha) {
  return ventas.filter((venta) => venta.fecha === fecha);
}

function clientesRecurrentes(ventas) {
  const recurrentes = [];
  for (let i = 0; i < ventas.length; i++) {
    for (let j = i + 1; j < ventas.length; j++) {
      if (ventas[i].cliente === ventas[j].cliente &&
        !recurrentes.includes(ventas[i].cliente)) {
        recurrentes.push(ventas[i].cliente);
      }
    }
  }
  return recurrentes;
}

function clientesRecurrentesSet(ventas) {
  const vistos = new Set();
  const recurrentes = new Set();

  for (const venta of ventas) {
    if (vistos.has(venta.cliente)) {
      recurrentes.add(venta.cliente);
    } else {
      vistos.add(venta.cliente);
    }
  }

  return [...recurrentes];
}

function comprasPorCliente(ventas) {
  const compras = new Map();

  for (const venta of ventas) {
    if (compras.has(venta.cliente)) {
      compras.set(venta.cliente, compras.get(venta.cliente) + 1);
    } else {
      compras.set(venta.cliente, 1);
    }
  }

  return compras;
}

function clientesRecurrentesMap(ventas) {
  const recurrentes = [];

  for (const [cliente, compras] of comprasPorCliente(ventas)) {
    if (compras >= 2) {
      recurrentes.push(cliente);
    }
  }

  return recurrentes;
}

function productoEstrellaPorCiudad(ventas) {
  const conteos = new Map();
  const nombres = new Map();

  for (const venta of ventas) {
    const ciudad = venta.ciudad.trim();
    const clave = ciudad.toLowerCase();

    if (!conteos.has(clave)) {
      conteos.set(clave, new Map());
      nombres.set(clave, ciudad);
    }

    const productos = conteos.get(clave);
    productos.set(venta.producto, (productos.get(venta.producto) || 0) + 1);
  }

  // Desempate: con ">" estricto gana el producto que apareció primero en esa ciudad,
  // porque el Map conserva el orden de inserción.
  const resultado = {};
  for (const [clave, productos] of conteos) {
    let estrella = null;
    let maximo = 0;

    for (const [producto, apariciones] of productos) {
      if (apariciones > maximo) {
        estrella = producto;
        maximo = apariciones;
      }
    }

    resultado[nombres.get(clave)] = { producto: estrella, apariciones: maximo };
  }

  return resultado;
}

function primerClienteUnico(ventas) {
  const compras = comprasPorCliente(ventas);

  for (const venta of ventas) {
    if (compras.get(venta.cliente) === 1) {
      return venta.cliente;
    }
  }

  return null;
}

module.exports = {
  valorVenta,
  totalVendido,
  totalVendidoM,
  unidadesVendidas,
  unidadesVendidasM,
  ventaMayor,
  ticketPromedio,
  ventasPorCiudad,
  ventasPorCiudadM,
  normalizarCiudad,
  totalCiudadUnaPasada,
  totalCiudad: totalCiudadUnaPasada,
  totalPorCiudad,
  unidadesPorProducto,
  topProductosPorValor,
  ventasDelDia,
  clientesRecurrentes,
  clientesRecurrentesSet,
  comprasPorCliente,
  clientesRecurrentesMap,
  productoEstrellaPorCiudad,
  primerClienteUnico
};