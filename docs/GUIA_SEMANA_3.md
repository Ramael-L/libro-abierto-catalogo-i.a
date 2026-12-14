# Guía de estudio · Libro Abierto · Semana 3

La práctica consiste en convertir un arreglo de libros en un catálogo consultable. Primero aprendemos a buscar; después a ordenar; al final combinamos ambas ideas en un ranking y un autocompletado. Esta guía explica la implementación asistida por IA: úsala para reproducir el resultado, no para memorizar frases.

## Antes de empezar

En la carpeta del repositorio, ejecuta `node -v` (18 o superior) y `npm test`. No hay dependencias. Para ubicar una función en VS Code, busca su nombre con Ctrl+F después de abrir el archivo exacto de la tabla. Los índices empiezan en 0.

## Día 1 · Catálogo y búsquedas

### 1. Crear el catálogo y explorar los datos

- **Qué y dónde:** `src/muestra.js` contiene la muestra de ocho libros. Cada objeto guarda `isbn`, `titulo`, `autor`, `anio`, `genero` y `prestamos`. `src/generador.js` crea un lote reproducible; `src/explorar.js` devuelve cantidad, primeros cinco y años mínimo y máximo.
- **Cómo funciona:** el generador suma la posición a un número de 13 dígitos y convierte el resultado a texto. Así se garantiza que no haya duplicados. Se calcula una secuencia pseudoaleatoria con una semilla y se mezcla una copia con Fisher-Yates. Misma semilla y tamaño: mismos resultados.
- **Prueba:** `node src/explorar.js`. La muestra tiene 8 libros, año mínimo 1924 y máximo 2007; el generador entrega 10.000.
- **Sustentación:** ¿por qué ISBN es texto? Es un identificador, no un número para hacer operaciones. ¿Qué ventaja da la semilla? Poder repetir una medición sobre los mismos datos.

### 2. Buscar sin ordenar: recorrido lineal

- **Qué y dónde:** en `src/busqueda.js`, `buscarPorTitulo` devuelve la primera coincidencia exacta o `undefined`; `buscarPorAutor` devuelve un arreglo con coincidencias exactas; `buscarPorPalabra` devuelve las coincidencias parciales que aparezcan en título o autor. `buscarLinealIsbn` cuenta los libros inspeccionados.
- **Cómo funciona:** recorta espacios con `trim()` y convierte a minúsculas. `find` se detiene en el primer acierto; `filter` sigue para reunir todos. Una consulta vacía no se convierte en «todos los libros».
- **Prueba:** `node src/catalogo.js`. «  deLIRIO  » encuentra *Delirio*; «casa» encuentra *La casa de las dos palmas*.
- **Sustentación:** ¿por qué título usa `find` y autor usa `filter`? Un título puede resolverse con la primera coincidencia de esta demo, pero queremos todos los libros del autor. ¿Cuándo cuesta n? Cuando no existe la clave o está en la última posición.

### 3. Buscar ISBN en un catálogo ordenado

- **Qué y dónde:** `ordenarPorIsbn`, `buscarPorIsbn`, `buscarPorIsbnRecursiva` y `primeraPosicionIsbn` están en `src/busqueda.js`.
- **Cómo funciona:** compara el ISBN objetivo con el del centro; descarta la mitad que no puede contenerlo. La iterativa actualiza dos límites en un bucle. La recursiva llama a la misma función con límites más pequeños y para cuando se cruzan. La primera posición usa el límite inferior: ante igualdad sigue a la izquierda.
- **Prueba:** `node src/catalogo.js --escalas`. Prueba manual: en `[1,3,5,7,9]` para buscar 7 miras 5, descartas la mitad de la izquierda y luego encuentras 7. En `[1,2,2,3]`, la primera posición de 2 es 1.
- **Sustentación:** ¿por qué falla a veces si no ordenas? Un número más grande o pequeño ya no indica en qué mitad está la respuesta. ¿Qué memoria usa? O(1) la iterativa, O(log n) la pila recursiva, sin contar el índice preparado.

### 4. Relacionar comparaciones con el tamaño · v0.1

- **Qué y dónde:** `compararBusquedas` y `resumirBusquedas` en `src/catalogo.js`; resultados en `docs/resultados/catalogo.txt`.
- **Cómo funciona:** mide primera, central, última y ausente en la lista original; las mismas claves se prueban en la copia ordenada. La media exitosa lineal uniforme es (n + 1)/2; para la binaria se mide cada clave en los tamaños de 100 a 10.000. Un paso es una inspección de una clave, no una medida de tiempo.
- **Prueba:** con un millón de libros una búsqueda ausente hizo 1.000.000 inspecciones lineales frente a 19 binarias en la corrida guardada.
- **Sustentación:** ¿se debe ordenar toda la base para una sola consulta? No necesariamente: ordenar cuesta más que recorrer una vez; el orden se aprovecha si habrá varias búsquedas. ¿Por qué el primer libro original puede tardar más en la binaria? Comparan posiciones según órdenes distintos.

## Día 2 · Ordenamientos clásicos

### 5. Burbuja: intercambiar vecinos

- **Qué y dónde:** `bubbleSort` y `bubbleSortBasico` en `src/ordenamiento.js`.
- **Cómo funciona:** tras cada pasada el elemento más grande de esa parte queda al final. En `[3,1,2]` los intercambios llevan a `[1,3,2]` y `[1,2,3]`. La variante optimizada termina cuando una pasada no cambió nada.
- **Prueba:** `node src/laboratorio.js`; compara ambas variantes con un arreglo ordenado. Para cuatro valores ya en orden, la versión optimizada hace 3 comparaciones y 0 intercambios.
- **Sustentación:** ¿cuándo mejora de O(n²) a O(n)? Cuando la pasada inicial confirma que los vecinos ya están en orden. ¿Por qué es estable? No intercambia si las claves son iguales.

### 6. Selección e inserción: elegir o desplazar

- **Qué y dónde:** `selectionSort` e `insertionSort`, mismo archivo.
- **Cómo funciona:** selección busca el mínimo de lo pendiente y lo intercambia con el primero de esa parte. Inserción toma el libro actual, desplaza a la derecha los mayores y lo mete en el hueco. Con `[2,3,1]`, insertar 1 desplaza 3 y 2; seleccionar 1 intercambia directamente con 2.
- **Prueba:** en el laboratorio compara `intercambios` de selección con `desplazamientos` de inserción. Un intercambio cambia dos posiciones; no son la misma métrica.
- **Sustentación:** ¿por qué selección casi no gana con datos ordenados? Busca el mínimo hasta el final aunque ya esté en su lugar. ¿Qué usarías para pocas filas casi ordenadas? Inserción, porque desplaza poco.

### 7. Elegir la clave y entender estabilidad

- **Qué y dónde:** `compararAutor`, `compararTitulo` y `compararAnio` en `src/ordenamiento.js`; `estabilidad()` en `src/laboratorio.js`.
- **Cómo funciona:** los comparadores de texto usan español con sensibilidad base: ignoran mayúsculas y acentos. Un comparador devuelve negativo si el primero va antes, cero si empatan y positivo si va después. Si se ordena primero por título y después por autor con un algoritmo estable, se mantiene el orden de títulos dentro de cada autor.
- **Prueba:** ubica *Cobro de sangre* y *Buda Blues*. En el orden por autor, selección puede invertirlos aunque pertenezcan al mismo autor. Burbuja e inserción preservan la posición relativa.
- **Sustentación:** ¿«estable» significa que funciona bien? No: significa que los elementos empatados conservan su orden original. ¿Para quién importa? Para una exhibición que debe mantener un orden previo dentro de cada grupo.

### 8. Laboratorio comparativo · v0.2

- **Qué y dónde:** `prepararEstados`, `medirOrden` y `laboratorioClasico` en `src/laboratorio.js`.
- **Cómo funciona:** prepara entradas aleatorias, ordenadas, invertidas y casi ordenadas; reutiliza cada caso con todos los algoritmos. Cuenta comparaciones, intercambios, desplazamientos, escrituras y mide ms. `estaOrdenado` verifica el resultado fuera del cronómetro. El método nativo es una referencia, no un reemplazo de las implementaciones.
- **Prueba:** ejecuta `node src/laboratorio.js` y ubica los 80 resultados clásicos: 4 tamaños × 4 estados × 5 variantes. Las salidas guardadas corresponden a una corrida real, no a tiempos prometidos.
- **Sustentación:** ¿cómo sabes que cada algoritmo recibió lo mismo? Las funciones de orden trabajan sobre una copia. ¿Para qué medir comparaciones además de ms? Los ms dependen del equipo y de Node; el conteo explica el crecimiento.

## Día 3 · Ordenamiento avanzado y aplicación

### 9. Merge Sort: dividir y mezclar

- **Qué y dónde:** `mergeSort` en `src/ordenamiento.js`; resultados de escalas en `laboratorioFinal`.
- **Cómo funciona:** divide la lista hasta tramos de un elemento; mezcla dos tramos ordenados comparando sus primeros elementos pendientes. Ejemplo: de `[4,2,3,1]` salen `[2,4]` y `[1,3]`, luego `[1,2,3,4]`. En empate elige la mitad izquierda.
- **Prueba:** en el laboratorio observa las filas de Merge para 1.000, 10.000 y 100.000.
- **Sustentación:** ¿por qué O(n log n)? Hay varios niveles de mitades (log n) y en cada nivel se mezclan en total n elementos. ¿Qué cuesta a cambio? Un arreglo auxiliar lineal.

### 10. Quick Sort: particionar alrededor de un pivote

- **Qué y dónde:** `quickSortEnSitio` y `quickSort` en `src/ordenamiento.js`; `compararPivotes` en el laboratorio.
- **Cómo funciona:** los menores al pivote pasan a la izquierda, el resto a la derecha; la función repite el proceso en cada lado. Hay pivote último, aleatorio o mediana de tres. El núcleo recurre solo en la parte más chica y procesa la grande con un bucle; la función pública copia primero para proteger la entrada.
- **Prueba:** con 10.000 ISBN ya ordenados el último pivote produjo 49.995.000 comparaciones; la mediana produjo 125.439 en la corrida guardada.
- **Sustentación:** ¿mediana garantiza que nunca sea O(n²)? No. ¿«En sitio» significa cero memoria? No: no crea el búfer de mezcla de Merge, pero sí usa pila de llamadas; el envoltorio público además copia la entrada.

### 11. Construir Top-K y autocompletado

- **Qué y dónde:** `topKPorMerge`, `topKPorSeleccion`, `prepararAutocompletado` y `autocompletar` en `src/funcionalidades.js`.
- **Cómo funciona:** Merge ordena todo por préstamos descendentes y corta en k; selección parcial coloca solo los k mejores. El prefijo se normaliza; sobre el índice ordenado se busca la primera clave que puede coincidir y se avanza mientras empiece por ese prefijo. Por ejemplo, «la» puede devolver varios títulos; «cie» devuelve uno; «xyz» y una consulta vacía devuelven ninguno.
- **Prueba:** `node src/laboratorio.js` compara k = 10 contra k = 5.000 con 10.000 libros, y `node src/catalogo.js` muestra los prefijos.
- **Sustentación:** ¿por qué la selección parcial puede ganar con k pequeño y perder cuando crece? Su trabajo crece como O(n·k). ¿Se prepara el índice por cada tecla? No; se prepara una vez y se reutiliza.

### 12. Integrar, comprobar y justificar · v1.0

- **Qué y dónde:** `src/catalogo.js` integra búsqueda, ranking, sugerencias y exhibición por año; `src/laboratorio.js` compara los cinco algoritmos. `test/catalogo.test.js` comprueba casos límite, estabilidad y no mutación.
- **Cómo funciona:** elige un algoritmo para cada uso, no uno para todo. La exhibición por año conserva el orden previo de empates con Merge; la búsqueda de ISBN utiliza un índice ordenado; para 100.000 filas el laboratorio final omite los algoritmos cuadráticos.
- **Prueba:** ejecuta los comandos del README. Contrasta el informe de consola con la bitácora y explica por qué cada resultado se usa donde corresponde.
- **Sustentación:** ¿qué falta si las 14 pruebas pasan? Las pruebas propias no son la evaluación oficial y no prueban cualquier entrada posible. ¿Y si alguien cambia el catálogo? Hay que reconstruir sus índices antes de consultar de nuevo.

## Repaso de cinco minutos

1. Dibuja los dos límites de la binaria y marca las mitades descartadas.
2. Explica con tres números a quién mueve Burbuja, Selección e Inserción.
3. Compara dos libros con el mismo autor y di qué preserva un orden estable.
4. Muestra en el laboratorio un caso donde el pivote último empeora.
5. Describe por qué la binaria, el ranking y el autocompletado no modifican los libros originales.
