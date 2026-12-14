const { compararPrestamos, mergeSort } = require('./ordenamiento');

function validarK(k, n) {
  if (!Number.isSafeInteger(k) || k < 0) throw new RangeError('k debe ser entero no negativo');
  return Math.min(k, n);
}

function topKPorMerge(libros, k, datos = {}) {
  k = validarK(k, libros.length);
  return mergeSort(libros, compararPrestamos, datos).slice(0, k);
}

function topKPorSeleccion(libros, k, datos = {}) {
  k = validarK(k, libros.length);
  datos.comparaciones = 0;
  datos.intercambios = 0;
  const copia = libros.map((libro, i) => ({ libro, i }));
  for (let i = 0; i < k; i++) {
    let mejor = i;
    for (let j = i + 1; j < copia.length; j++) {
      datos.comparaciones++;
      const c = compararPrestamos(copia[j].libro, copia[mejor].libro);
      if (c < 0 || (c === 0 && copia[j].i < copia[mejor].i)) mejor = j;
    }
    if (i !== mejor) {
      [copia[i], copia[mejor]] = [copia[mejor], copia[i]];
      datos.intercambios++;
    }
  }
  return copia.slice(0, k).map(({ libro }) => libro);
}

function claveTitulo(titulo) {
  return String(titulo ?? '').trim().toLocaleLowerCase('es').normalize('NFD').replace(/\p{M}/gu, '');
}

function prepararAutocompletado(libros) {
  const indice = libros.map(libro => ({ clave: claveTitulo(libro.titulo), libro }));
  return mergeSort(indice, (a, b) => a.clave < b.clave ? -1 : a.clave > b.clave ? 1 : 0);
}

function autocompletar(indice, prefijo, limite = Infinity, datos = {}) {
  if (limite !== Infinity && (!Number.isSafeInteger(limite) || limite < 0)) throw new RangeError('límite inválido');
  datos.comparaciones = 0;
  const clave = claveTitulo(prefijo);
  if (!clave || !limite) return [];
  let desde = 0, hasta = indice.length;
  while (desde < hasta) {
    const m = Math.floor((desde + hasta) / 2);
    datos.comparaciones++;
    if (indice[m].clave < clave) desde = m + 1;
    else hasta = m;
  }
  const resultados = [];
  while (desde < indice.length && resultados.length < limite && indice[desde].clave.startsWith(clave)) {
    resultados.push(indice[desde++].libro);
  }
  return resultados;
}

module.exports = { topKPorMerge, topKPorSeleccion, prepararAutocompletado, autocompletar };
