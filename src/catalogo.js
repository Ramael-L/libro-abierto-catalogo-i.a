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

function resumirBusquedas(n) {
  const ordenado = ordenarPorIsbn(generarCatalogo(n));
  let suma = 0, mejor = Infinity, peor = 0;
  const estadistica = {};
  for (const libro of ordenado) {
    buscarPorIsbn(ordenado, libro.isbn, estadistica);
    const c = estadistica.comparaciones;
    suma += c;
    mejor = Math.min(mejor, c);
    peor = Math.max(peor, c);
  }
  return { n, linealMejor: 1, linealPeor: n, linealMedia: (n + 1) / 2,
    binariaMejor: mejor, binariaPeor: peor, binariaMedia: Number((suma / n).toFixed(3)) };
}

function demoBusqueda() {
  const ordenado = ordenarPorIsbn(libros);
  console.log('Título:', buscarPorTitulo(libros, '  deLIRIO  '));
  console.log('Autor:', buscarPorAutor(libros, 'Laura Restrepo'));
  console.log('Palabra:', buscarPorPalabra(libros, 'casa'));
  console.log('ISBN:', buscarPorIsbn(ordenado, '9789584295125'));
  console.table(compararBusquedas());
  console.table([100, 1000, 10000].map(resumirBusquedas));
  const repetidos = [{ isbn: '1' }, { isbn: '2' }, { isbn: '2' }, { isbn: '3' }];
  const datos = {};
  console.log('Primera ocurrencia de 2:', primeraPosicionIsbn(repetidos, '2', datos), datos);
  console.log('Una binaria en [3, 2, 1] puede perder el 1:',
    buscarPorIsbn([{ isbn: '3' }, { isbn: '2' }, { isbn: '1' }], '1'));
  if (process.argv.includes('--escalas')) {
    console.table(compararBusquedas([1000, 10000, 1000000]));
  }
}

if (require.main === module) demoBusqueda();

module.exports = { compararBusquedas, resumirBusquedas, demoBusqueda };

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
