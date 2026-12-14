const { libros } = require('./muestra');
const { generarCatalogo } = require('./generador');

function explorar(catalogo) {
  const resumen = new Map();
  for (const libro of catalogo) resumen.set(libro.genero, (resumen.get(libro.genero) ?? 0) + 1);
  return { total: catalogo.length, primero: catalogo[0], ultimo: catalogo.at(-1), porGenero: Object.fromEntries(resumen) };
}

if (require.main === module) {
  console.table(libros);
  console.log(explorar(libros));
  console.log('Catálogo generado:', explorar(generarCatalogo()).total);
}

module.exports = { explorar };
