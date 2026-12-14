const colacion = new Intl.Collator('es', { sensitivity: 'base' });
const compararTitulo = (a, b) => colacion.compare(a.titulo.trim(), b.titulo.trim());
const compararAutor = (a, b) => colacion.compare(a.autor.trim(), b.autor.trim());
const compararAnio = (a, b) => a.anio - b.anio;
const compararPrestamos = (a, b) => b.prestamos - a.prestamos;

function medidor(comparar, datos) {
  Object.assign(datos, { comparaciones: 0, intercambios: 0, desplazamientos: 0, escrituras: 0 });
  return (a, b) => {
    datos.comparaciones++;
    return comparar(a, b);
  };
}

function intercambiar(lista, i, j, datos) {
  if (i === j) return;
  [lista[i], lista[j]] = [lista[j], lista[i]];
  datos.intercambios++;
  datos.escrituras += 2;
}

function bubbleSort(libros, comparar = compararTitulo, datos = {}, anticipar = true) {
  const ordenado = libros.slice();
  const medir = medidor(comparar, datos);
  for (let fin = ordenado.length - 1; fin > 0; fin--) {
    let huboCambio = false;
    for (let i = 0; i < fin; i++) {
      if (medir(ordenado[i], ordenado[i + 1]) > 0) {
        intercambiar(ordenado, i, i + 1, datos);
        huboCambio = true;
      }
    }
    if (anticipar && !huboCambio) break;
  }
  return ordenado;
}

function bubbleSortBasico(libros, comparar = compararTitulo, datos = {}) {
  return bubbleSort(libros, comparar, datos, false);
}

function selectionSort(libros, comparar = compararTitulo, datos = {}) {
  const ordenado = libros.slice();
  const medir = medidor(comparar, datos);
  for (let i = 0; i < ordenado.length - 1; i++) {
    let menor = i;
    for (let j = i + 1; j < ordenado.length; j++) {
      if (medir(ordenado[j], ordenado[menor]) < 0) menor = j;
    }
    intercambiar(ordenado, i, menor, datos);
  }
  return ordenado;
}

function insertionSort(libros, comparar = compararTitulo, datos = {}) {
  const ordenado = libros.slice();
  const medir = medidor(comparar, datos);
  for (let i = 1; i < ordenado.length; i++) {
    const libro = ordenado[i];
    let j = i - 1;
    while (j >= 0 && medir(ordenado[j], libro) > 0) {
      ordenado[j + 1] = ordenado[j];
      datos.desplazamientos++;
      datos.escrituras++;
      j--;
    }
    if (j + 1 !== i) {
      ordenado[j + 1] = libro;
      datos.escrituras++;
    }
  }
  return ordenado;
}

function estaOrdenado(libros, comparar) {
  for (let i = 1; i < libros.length; i++) if (comparar(libros[i - 1], libros[i]) > 0) return false;
  return true;
}

module.exports = { compararTitulo, compararAutor, compararAnio, compararPrestamos, bubbleSort, bubbleSortBasico,
  selectionSort, insertionSort, estaOrdenado };

function mergeSort(libros, comparar = compararTitulo, datos = {}) {
  const ordenado = libros.slice();
  const auxiliar = Array(libros.length);
  const medir = medidor(comparar, datos);
  function dividir(desde, hasta) {
    if (hasta - desde < 2) return;
    const mitad = Math.floor((desde + hasta) / 2);
    dividir(desde, mitad);
    dividir(mitad, hasta);
    let i = desde, j = mitad;
    for (let k = desde; k < hasta; k++) {
      // Ante empates, el elemento de la izquierda conserva su turno.
      if (j === hasta || (i < mitad && medir(ordenado[i], ordenado[j]) <= 0)) auxiliar[k] = ordenado[i++];
      else auxiliar[k] = ordenado[j++];
      datos.escrituras++;
    }
    for (let k = desde; k < hasta; k++) {
      ordenado[k] = auxiliar[k];
      datos.escrituras++;
    }
  }
  dividir(0, ordenado.length);
  return ordenado;
}

module.exports.mergeSort = mergeSort;
