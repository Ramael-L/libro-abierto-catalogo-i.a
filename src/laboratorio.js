const { performance } = require('node:perf_hooks');
const { generarCatalogo, crearAleatorio } = require('./generador');
const { compararAutor, compararTitulo, compararAnio, bubbleSort, bubbleSortBasico,
  selectionSort, insertionSort, estaOrdenado } = require('./ordenamiento');

function medirOrden(nombre, algoritmo, original, comparar, estado) {
  const datos = {};
  const inicio = performance.now();
  const resultado = algoritmo(original, comparar, datos);
  const ms = performance.now() - inicio;
  const ordenado = estaOrdenado(resultado, comparar);
  if (!ordenado) throw new Error(nombre + ' no ordenó la entrada');
  return { n: original.length, estado, algoritmo: nombre, ms: Number(ms.toFixed(3)), ...datos, ordenado };
}

function prepararEstados(n, comparar = compararAnio) {
  const aleatorio = generarCatalogo(n);
  const ordenado = aleatorio.slice().sort(comparar);
  const casiOrdenado = ordenado.slice();
  const azar = crearAleatorio(37);
  // Elegir pares vecinos con claves distintas y sin solapamiento.
  const vecinos = [];
  for (let i = 1; i < n; i++) {
    if (comparar(ordenado[i - 1], ordenado[i]) < 0) {
      vecinos.push(i);
      i++;
    }
  }
  for (let i = 0, k = Math.min(vecinos.length, Math.floor(n * 0.02)); i < k; i++) {
    const j = i + Math.floor(azar() * (vecinos.length - i));
    [vecinos[i], vecinos[j]] = [vecinos[j], vecinos[i]];
    const b = vecinos[i];
    [casiOrdenado[b - 1], casiOrdenado[b]] = [casiOrdenado[b], casiOrdenado[b - 1]];
  }
  return { aleatorio, ordenado, invertido: ordenado.slice().reverse(), casiOrdenado };
}

const clasicos = [
  ['Bubble sin salida', bubbleSortBasico],
  ['Bubble con salida', bubbleSort],
  ['Selection', selectionSort],
  ['Insertion', insertionSort],
  ['Nativo (referencia)', (libros, comparar) => libros.slice().sort(comparar)]
];

function laboratorioClasico(tamanios = [500, 1000, 2000, 4000]) {
  const filas = [];
  for (const n of tamanios) {
    for (const [estado, libros] of Object.entries(prepararEstados(n))) {
      for (const [nombre, algoritmo] of clasicos) {
        filas.push(medirOrden(nombre, algoritmo, libros, compararAnio, estado));
      }
    }
  }
  return filas;
}

function estabilidad() {
  const muestra = [
    { autor: 'Laura Restrepo', titulo: 'Delirio', anio: 2004 },
    { autor: 'Mario Mendoza', titulo: 'Cobro de sangre', anio: 2004 },
    { autor: 'Laura Restrepo', titulo: 'Dulce compañía', anio: 1995 },
    { autor: 'Mario Mendoza', titulo: 'Buda Blues', anio: 2009 },
    { autor: 'Laura Restrepo', titulo: 'La novia oscura', anio: 1999 }
  ];
  return clasicos.slice(0, 4).map(([algoritmo, ordenar]) => {
    const porAutor = ordenar(muestra, compararAutor);
    const autorYTitulo = ordenar(ordenar(muestra, compararTitulo), compararAutor);
    return { algoritmo, soloAutor: porAutor.map(l => l.titulo).join(' | '),
      doblePasada: autorYTitulo.map(l => l.titulo).join(' | ') };
  });
}

if (require.main === module) {
  console.table(estabilidad());
  console.table(laboratorioClasico());
}
module.exports = { medirOrden, prepararEstados, laboratorioClasico, estabilidad, clasicos };

const { mergeSort, quickSort, compararIsbn } = { ...require('./ordenamiento'), ...require('./busqueda') };
const { topKPorMerge, topKPorSeleccion } = require('./funcionalidades');
const porIsbn = (a, b) => compararIsbn(a.isbn, b.isbn);

function compararPivotes(n = 10000) {
  const estados = prepararEstados(n, porIsbn);
  return Object.entries({ aleatorio: estados.aleatorio, ordenado: estados.ordenado }).flatMap(([estado, libros]) =>
    ['ultimo', 'aleatorio', 'mediana'].map(pivote =>
      medirOrden('Quick ' + pivote, (a, cmp, d) => quickSort(a, cmp, d, pivote, crearAleatorio(2026)), libros, porIsbn, estado)));
}

function compararTopK(n = 10000, cantidades = [10, 5000]) {
  const original = generarCatalogo(n);
  return cantidades.flatMap(k => [['Merge', topKPorMerge], ['Selección parcial', topKPorSeleccion]].map(([algoritmo, ordenar]) => {
    const datos = {};
    const inicio = performance.now();
    const resultado = ordenar(original, k, datos);
    const ms = performance.now() - inicio;
    if (resultado.length !== Math.min(k, n)) throw new Error('Tamaño incorrecto en Top-K');
    return { n, k, algoritmo, ms: Number(ms.toFixed(3)), comparaciones: datos.comparaciones };
  }));
}

function laboratorioFinal(tamanios = [1000, 10000, 100000]) {
  return tamanios.flatMap(n => {
    const muestra = generarCatalogo(n);
    const avanzados = [['Merge', mergeSort], ['Quick mediana', quickSort]];
    const cinco = [...clasicos.slice(1, 4), ...avanzados];
    return (n <= 10000 ? cinco : avanzados).map(([nombre, algoritmo]) =>
      medirOrden(nombre, algoritmo, muestra, porIsbn, 'aleatorio'));
  });
}

if (require.main === module) {
  console.log('Pivotes (ISBN únicos):');
  console.table(compararPivotes());
  console.log('Ranking:');
  console.table(compararTopK());
  console.log('Versión final:');
  console.table(laboratorioFinal());
}
Object.assign(module.exports, { compararPivotes, compararTopK, laboratorioFinal });
