# Bitácora · Libro Abierto

## Día 1: preparación y búsqueda

1. Cargué los ocho registros de la muestra y preparé un generador con una semilla fija. Los ISBN simulados son cadenas únicas de 13 dígitos; no representan ISBN reales asignados oficialmente.
2. La búsqueda lineal recorre filas. Por ejemplo, con tres libros, acertar en el primero cuesta 1 comparación y no encontrar ninguno cuesta 3. Las consultas de texto recortan espacios de los extremos e ignoran mayúsculas.
3. En una binaria sobre ISBN ordenados `[1, 3, 5, 7, 9]`, la consulta `7` mira primero `5` (conserva la derecha) y luego `7`; son dos comparaciones. Sobre una entrada no ordenada la respuesta puede ser incorrecta.
4. En `[1,2,2,3]`, el límite inferior de `2` termina en la posición `1` (índice desde cero), no en el segundo duplicado. La binaria iterativa usa O(1) de espacio auxiliar; la recursiva, O(log n) por la pila.

`node src/catalogo.js --escalas` contrasta primera, mitad, última y ausente sobre 100, 1.000, 10.000 y 1.000.000 registros. En un millón, ausente costó 1.000.000 comparaciones lineales frente a 19 binarias; el máximo observado fue 20. La media de la lineal exitosa con igual probabilidad por posición es (n + 1) / 2; la binaria se mide sobre todos los ISBN para los primeros tres tamaños.

## Día 2: ordenamientos clásicos

- **Bubble:** compara vecinos e intercambia si están al revés. En `[3,1,2]` produce `[1,3,2]`, luego `[1,2,3]`. Cuando una pasada no cambia nada, la versión optimizada termina. Es estable.
- **Selection:** busca el menor de lo que falta y lo pone al frente. Hace Θ(n²) comparaciones aunque haya poco que mover. En la muestra de nombres, puso *Buda Blues* antes de *Cobro de sangre* al ordenar solo por autor, aunque ambos son de Mario Mendoza y estaban en el orden opuesto.
- **Insertion:** mantiene ordenado lo que ya recorrió. En `[2,3,1]` corre el 3 y el 2 a la derecha para insertar el 1. Los empates no se desplazan, así que es estable.
- Para ordenar por autor y desempatar por título con un algoritmo estable, primero ordeno por título y luego por autor. Como alternativa, podría comparar primero los autores y solo si empatan comparar los títulos.
- El laboratorio ejecuta ambos Bubble, Selection, Insertion y un `.sort()` nativo de referencia; tamaños 500, 1.000, 2.000 y 4.000 en cuatro estados. Generar datos y comprobar el resultado no se incluyen en el tiempo medido. Las comparaciones cuentan invocaciones al comparador; un intercambio realiza dos escrituras. En Insertion los desplazamientos y escrituras se distinguen.

## Día 3: ordenar a escala

- **Merge:** divide `[4,2,3,1]` en `[4,2]` y `[3,1]`; mezcla cada par y luego combina `[2,4]` con `[1,3]`. Si hay empate, toma primero el elemento de la mitad izquierda. Tiempo Θ(n log n), búfer O(n) y profundidad de recursión O(log n).
- **Quick:** particiona alrededor de un pivote. En `[4,1,3,2]`, con pivote 2, queda `[1,2,3,4]` después de ordenar ambos lados. El núcleo trabaja in situ con pila O(log n) al recursar solo en el lado pequeño; la función pública copia para no modificar el catálogo. La mediana o el pivote aleatorio mejoran particiones típicas, no garantizan evitar O(n²), especialmente con muchas claves idénticas.
- **Top-K:** con 10.000 registros, para k = 10 la selección parcial hizo 99.945 comparaciones y Merge 120.539. Para k = 5.000 la selección creció a 37.497.500; Merge siguió en 120.539. Ambos preservan el orden original del empate.
- **Autocompletar:** se normaliza el texto, se busca la primera clave que no es menor al prefijo y se recopilan solo las coincidencias consecutivas. «la» produce varias, «cie» una, «xyz» ninguna y una consulta vacía devuelve una lista vacía.

## Resultados reproducibles

Las capturas de los comandos están en [resultados](docs/resultados/). Son mediciones locales de una corrida, no promesas de tiempo fijo. Los algoritmos cuadráticos no se ejecutan con 100.000 registros por diseño.

- Quick con último pivote sobre 10.000 ISBN ya ordenados: **49.995.000** comparaciones. Con pivote mediana: **125.439**.
- Con 100.000 registros aleatorios: Merge hizo **1.536.409** comparaciones y Quick mediana **1.903.916**.
- La copia de la lista protege el catálogo original, pero ocupa O(n) adicional. Quick in situ no realiza la copia; se deja como alternativa explícita, no como ruta por defecto.
