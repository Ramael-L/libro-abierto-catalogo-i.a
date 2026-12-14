const { libros } = require('./muestra');
const { generarCatalogo } = require('./generador');

function explorar(catalogo) {
  let minimo, maximo;
  for (const libro of catalogo) {
    if (minimo === undefined || libro.anio < minimo) minimo = libro.anio;
    if (maximo === undefined || libro.anio > maximo) maximo = libro.anio;
  }
  return { total: catalogo.length, primerosCinco: catalogo.slice(0, 5), minimo, maximo };
}

if (require.main === module) {
  for (const lote of [libros, generarCatalogo(10000)]) {
    const informe = explorar(lote);
    console.table(informe.primerosCinco);
    console.log('Total:', informe.total, '| Año mínimo:', informe.minimo, '| Año máximo:', informe.maximo);
  }
}

module.exports = { explorar };
