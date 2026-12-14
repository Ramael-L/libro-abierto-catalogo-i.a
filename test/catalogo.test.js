const test = require('node:test');
const assert = require('node:assert/strict');
const { libros } = require('../src/muestra');
const { generarCatalogo } = require('../src/generador');
const { explorar } = require('../src/explorar');
const { buscarPorTitulo, buscarPorAutor, buscarPorPalabra, buscarPorIsbn,
  buscarPorIsbnRecursiva, primeraPosicionIsbn, buscarLinealIsbn, ordenarPorIsbn } = require('../src/busqueda');
const { compararTitulo, compararAutor, compararAnio, bubbleSort, bubbleSortBasico,
  selectionSort, insertionSort, mergeSort, quickSort, quickSortEnSitio, estaOrdenado } = require('../src/ordenamiento');
const { topKPorMerge, topKPorSeleccion, prepararAutocompletado, autocompletar } = require('../src/funcionalidades');

test('catálogo: muestra, generador reproducible y exploración', () => {
  assert.equal(libros[0].isbn, '9789584295125');
  assert.equal(explorar(libros).minimo, 1924);
  assert.equal(explorar(libros).maximo, 2007);
  const datos = generarCatalogo(10000, 1);
  assert.equal(new Set(datos.map(l => l.isbn)).size, 10000);
  assert(datos.every(l => /^\d{13}$/.test(l.isbn) && l.prestamos >= 0 && l.prestamos <= 500 && l.anio >= 1900 && l.anio <= 2026));
  assert.deepEqual(generarCatalogo(4, 1), generarCatalogo(4, 1));
});

test('búsqueda textual normaliza, devuelve resultados precisos y rechaza consulta vacía', () => {
  assert.equal(buscarPorTitulo(libros, '  DELIRIO   ').autor, 'Laura Restrepo');
  assert.equal(buscarPorAutor(libros, '  LAURA RESTREPO ').length, 1);
  assert.equal(buscarPorPalabra(libros, ' casa ').length, 1);
  assert.deepEqual(buscarPorPalabra(libros, ' '), []);
});

test('búsquedas binarias, caso fuera de rango y contador logarítmico', () => {
  const catalogo = ordenarPorIsbn(generarCatalogo(10000));
  for (const i of [0, 123, 4321, 9999]) {
    for (const buscar of [buscarPorIsbn, buscarPorIsbnRecursiva]) {
      const medidas = {};
      assert.equal(buscar(catalogo, catalogo[i].isbn, medidas), catalogo[i]);
      assert(medidas.comparaciones <= Math.floor(Math.log2(catalogo.length)) + 1);
    }
  }
  assert.equal(buscarPorIsbn(catalogo, '9999999999999'), undefined);
  assert.equal(buscarPorIsbnRecursiva([], '1'), undefined);
  const conteo = {};
  assert.equal(buscarLinealIsbn(catalogo, '9999999999999', conteo), undefined);
  assert.equal(conteo.comparaciones, catalogo.length);
  assert.equal(buscarPorIsbn([{ isbn: '3' }, { isbn: '2' }, { isbn: '1' }], '1'), undefined);
});

test('primera ocurrencia en duplicados y listas vacías', () => {
  const n = [{ isbn: '1' }, { isbn: '2' }, { isbn: '2' }, { isbn: '2' }, { isbn: '3' }];
  const datos = {};
  assert.equal(primeraPosicionIsbn(n, '2', datos), 1);
  assert(datos.comparaciones > 0);
  assert.equal(primeraPosicionIsbn(n, '0'), -1);
  assert.equal(primeraPosicionIsbn(n, '4'), -1);
  assert.equal(primeraPosicionIsbn([], '1'), -1);
});

for (const ordenar of [bubbleSort, bubbleSortBasico, selectionSort, insertionSort, mergeSort, quickSort]) {
  test(ordenar.name + ': ordena sin mutar y conserva cada registro', () => {
    const entrada = generarCatalogo(100);
    const isbns = entrada.map(l => l.isbn);
    assert.deepEqual(ordenar([], compararAnio), []);
    const resultado = ordenar(entrada, compararAnio);
    assert(estaOrdenado(resultado, compararAnio));
    assert.deepEqual(entrada.map(l => l.isbn), isbns);
    assert.deepEqual(resultado.map(l => l.isbn).sort(), isbns.slice().sort());
  });
}

test('estabilidad, acentos y salida temprana', () => {
  const datos = [{ autor: 'Zeta', titulo: 'Éxito', id: 1 }, { autor: 'Zeta', titulo: 'exito', id: 2 },
    { autor: 'Alfa', titulo: 'A', id: 3 }];
  for (const ordenar of [bubbleSort, insertionSort, mergeSort]) {
    assert.deepEqual(ordenar(datos, compararAutor).map(l => l.id), [3, 1, 2]);
    assert.deepEqual(ordenar(datos, compararTitulo).map(l => l.id), [3, 1, 2]);
  }
  assert.deepEqual(selectionSort(datos, compararAutor).map(l => l.id), [3, 2, 1]);
  const estadistica = {};
  bubbleSort([1, 2, 3, 4], (a, b) => a - b, estadistica);
  assert.equal(estadistica.comparaciones, 3);
  assert.equal(estadistica.intercambios, 0);
});

test('Quick en sitio: no desborda la pila con pivote final sobre datos ordenados', () => {
  const lista = Array.from({ length: 10000 }, (_, i) => i);
  const peor = {}, mediana = {};
  assert.strictEqual(quickSortEnSitio(lista, (a, b) => a - b, peor, 'ultimo'), lista);
  quickSort(lista, (a, b) => a - b, mediana, 'mediana');
  assert.equal(peor.comparaciones, 10000 * 9999 / 2);
  assert(mediana.comparaciones < peor.comparaciones / 100);
});

test('Top-K conserva el orden de empates y responde con igual ranking', () => {
  const muestra = generarCatalogo(100);
  for (const cantidad of [0, 1, 10, 500]) {
    assert.deepEqual(topKPorSeleccion(muestra, cantidad), topKPorMerge(muestra, cantidad));
  }
  assert.throws(() => topKPorMerge(muestra, -1), RangeError);
  const empates = [{ prestamos: 2, id: 'A' }, { prestamos: 2, id: 'B' }, { prestamos: 5, id: 'C' }];
  assert.deepEqual(topKPorSeleccion(empates, 3).map(l => l.id), ['C', 'A', 'B']);
});

test('autocompletar: varios, único, ausente, vacío y límite', () => {
  const data = [{ titulo: 'El país' }, { titulo: 'Él canta' }, { titulo: 'Éxito' }, { titulo: 'Tierra' }];
  const indice = prepararAutocompletado(data);
  assert.deepEqual(autocompletar(indice, '  ÉL ').map(l => l.titulo), ['Él canta', 'El país']);
  assert.deepEqual(autocompletar(indice, 'EX'), [data[2]]);
  assert.deepEqual(autocompletar(indice, 'no'), []);
  assert.deepEqual(autocompletar(indice, ''), []);
  assert.equal(autocompletar(indice, 'el', 1).length, 1);
});
