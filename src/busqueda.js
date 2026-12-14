function normalizar(texto) {
  return String(texto ?? '').trim().toLocaleLowerCase('es');
}

function compararIsbn(a, b) {
  const x = String(a), y = String(b);
  return x < y ? -1 : x > y ? 1 : 0;
}

function ordenarPorIsbn(libros) {
  return libros.slice().sort((a, b) => compararIsbn(a.isbn, b.isbn));
}

function buscarPorTitulo(libros, titulo) {
  const clave = normalizar(titulo);
  return clave ? libros.find(libro => normalizar(libro.titulo) === clave) : undefined;
}

function buscarPorAutor(libros, autor) {
  const clave = normalizar(autor);
  return clave ? libros.filter(libro => normalizar(libro.autor) === clave) : [];
}

function buscarPorPalabra(libros, palabra) {
  const clave = normalizar(palabra);
  return clave ? libros.filter(libro => normalizar(libro.titulo).includes(clave) || normalizar(libro.autor).includes(clave)) : [];
}

function buscarLinealIsbn(libros, isbn, estadistica = {}) {
  estadistica.comparaciones = 0;
  for (const libro of libros) {
    estadistica.comparaciones++;
    if (compararIsbn(libro.isbn, isbn) === 0) return libro;
  }
  return undefined;
}

// Devuelve el libro, o undefined. La entrada debe estar ordenada por ISBN.
function buscarPorIsbn(ordenado, isbn, estadistica = {}) {
  estadistica.comparaciones = 0;
  let desde = 0, hasta = ordenado.length - 1;
  while (desde <= hasta) {
    const mitad = Math.floor((desde + hasta) / 2);
    estadistica.comparaciones++;
    const comparacion = compararIsbn(ordenado[mitad].isbn, isbn);
    if (comparacion === 0) return ordenado[mitad];
    if (comparacion < 0) desde = mitad + 1;
    else hasta = mitad - 1;
  }
  return undefined;
}

function buscarPorIsbnRecursiva(ordenado, isbn, estadistica = {}) {
  estadistica.comparaciones = 0;
  function buscar(desde, hasta) {
    if (desde > hasta) return undefined;
    const mitad = Math.floor((desde + hasta) / 2);
    estadistica.comparaciones++;
    const comparacion = compararIsbn(ordenado[mitad].isbn, isbn);
    if (comparacion === 0) return ordenado[mitad];
    if (comparacion < 0) return buscar(mitad + 1, hasta);
    return buscar(desde, mitad - 1);
  }
  return buscar(0, ordenado.length - 1);
}

// Lower bound: ante un empate, sigue explorando a la izquierda.
function primeraPosicionIsbn(ordenado, isbn, estadistica = {}) {
  estadistica.comparaciones = 0;
  let desde = 0, hasta = ordenado.length;
  while (desde < hasta) {
    const mitad = Math.floor((desde + hasta) / 2);
    estadistica.comparaciones++;
    if (compararIsbn(ordenado[mitad].isbn, isbn) < 0) desde = mitad + 1;
    else hasta = mitad;
  }
  if (desde === ordenado.length) return -1;
  estadistica.comparaciones++;
  return compararIsbn(ordenado[desde].isbn, isbn) === 0 ? desde : -1;
}

module.exports = { normalizar, compararIsbn, ordenarPorIsbn, buscarPorTitulo, buscarPorAutor, buscarPorPalabra,
  buscarLinealIsbn, buscarPorIsbn, buscarPorIsbnRecursiva, buscarPorIsbnIterativa: buscarPorIsbn, primeraPosicionIsbn };
