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
