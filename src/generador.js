function crearAleatorio(semilla = 42) {
  let estado = semilla >>> 0;
  return () => {
    estado = (Math.imul(1664525, estado) + 1013904223) >>> 0;
    return estado / 4294967296;
  };
}

function mezclar(libros, aleatorio) {
  const copia = libros.slice();
  for (let i = copia.length - 1; i > 0; i--) {
    const j = Math.floor(aleatorio() * (i + 1));
    [copia[i], copia[j]] = [copia[j], copia[i]];
  }
  return copia;
}

function generarCatalogo(n = 10000, semilla = 42) {
  if (!Number.isSafeInteger(n) || n < 0) throw new RangeError('n debe ser un entero no negativo');
  const aleatorio = crearAleatorio(semilla);
  const temas = ['Aventura', 'Bosque', 'Café', 'Historia', 'Luna', 'Mar'];
  const autores = ['Ana Vélez', 'David Ríos', 'José Garzón', 'Marta Cruz', 'Zoe Pérez'];
  const generos = ['Novela', 'Historia', 'Cuento'];
  const libros = Array.from({ length: n }, (_, i) => ({
    isbn: String(9780000000000 + i),
    titulo: temas[i % temas.length] + ' ' + String(i + 1).padStart(6, '0'),
    autor: autores[Math.floor(aleatorio() * autores.length)],
    anio: 1900 + Math.floor(aleatorio() * 127),
    genero: generos[i % generos.length],
    prestamos: Math.floor(aleatorio() * 500)
  }));
  return mezclar(libros, aleatorio);
}

module.exports = { crearAleatorio, mezclar, generarCatalogo };
