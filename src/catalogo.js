const { libros } = require('./muestra');
const { generarCatalogo } = require('./generador');
const { buscarPorTitulo, buscarPorAutor, buscarPorPalabra, buscarPorIsbn, buscarPorIsbnRecursiva,
  primeraPosicionIsbn, buscarLinealIsbn, ordenarPorIsbn } = require('./busqueda');

function compararBusquedas(nTodas = [100, 1000, 10000]) {
  const filas = [];
  for (const n of nTodas) {
    const original = generarCatalogo(n);
    const ordenado = ordenarPorIsbn(original);
    const casos = [['primero', original[0]], ['mitad', original[Math.floor(n / 2)]],
      ['último', original[n - 1]], ['ausente', { isbn: '0000000000000' }]];
    for (const [caso, libro] of casos) {
      const lineal = {}, binaria = {}, recursiva = {};
      buscarLinealIsbn(original, libro.isbn, lineal);
      buscarPorIsbn(ordenado, libro.isbn, binaria);
      buscarPorIsbnRecursiva(ordenado, libro.isbn, recursiva);
      filas.push({ n, caso, lineal: lineal.comparaciones, binaria: binaria.comparaciones, recursiva: recursiva.comparaciones });
    }
  }
  return filas;
}

function demoBusqueda() {
  const ordenado = ordenarPorIsbn(libros);
  console.log('Título:', buscarPorTitulo(libros, '  deLIRIO  '));
  console.log('Autor:', buscarPorAutor(libros, 'Laura Restrepo'));
  console.log('Palabra:', buscarPorPalabra(libros, 'casa'));
  console.log('ISBN:', buscarPorIsbn(ordenado, '9789584295125'));
  console.table(compararBusquedas());
  if (process.argv.includes('--escalas')) {
    console.table(compararBusquedas([1000, 10000, 1000000]));
  }
}

if (require.main === module) demoBusqueda();

module.exports = { compararBusquedas, demoBusqueda };

function mostrarFuncionesFinales() {
  const { compararAnio, mergeSort } = require('./ordenamiento');
  const { topKPorMerge, prepararAutocompletado, autocompletar } = require('./funcionalidades');
  const muestra = [...libros, ...generarCatalogo(12)];
  console.log('Diez libros más prestados:');
  console.table(topKPorMerge(muestra, 10));
  const indice = prepararAutocompletado(muestra);
  for (const prefijo of ['la', 'cie', 'xyz']) {
    console.log('Prefijo', JSON.stringify(prefijo), '→', autocompletar(indice, prefijo, 8).map(l => l.titulo));
  }
  console.log('Exhibición por año:');
  console.table(mergeSort(libros, compararAnio));
}

if (require.main === module) mostrarFuncionesFinales();
