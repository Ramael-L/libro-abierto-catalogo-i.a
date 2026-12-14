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
  for (let i = 0; i < Math.floor(n * 0.02); i++) {
    const j = Math.floor(azar() * n);
    const k = Math.min(j + 1, n - 1);
    [casiOrdenado[j], casiOrdenado[k]] = [casiOrdenado[k], casiOrdenado[j]];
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
