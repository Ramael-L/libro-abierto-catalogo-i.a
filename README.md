# Libro Abierto · Catálogo v1.0

Catálogo de libros en JavaScript para Algoritmia 2, Semana 3 de RIWI. Permite buscar por título, autor, palabra o ISBN; comparar ordenamientos; consultar los más prestados y sugerir títulos por prefijo.

## Ejecutar

Se necesita Node.js 18 o superior. No hay dependencias externas ni se requiere `npm install`.

```sh
node src/explorar.js           # Muestra, primeros cinco, año mínimo y máximo
node src/catalogo.js           # Búsquedas, ranking, sugerencias y exhibición
node src/catalogo.js --escalas # Incluye prueba de búsqueda con un millón
node src/laboratorio.js        # Laboratorios de ordenamiento y Top-K
npm test                      # Pruebas automáticas
```

El encabezado general del material menciona PSeInt. Esta entrega usa JavaScript porque los MiniRetos detallan archivos `.js` y validaciones con Node.js.

## Estudiar y sustentar

- [Guía paso a paso de los 12 MiniRetos](docs/GUIA_SEMANA_3.md)
- [Auditoría de requisitos y evidencias](docs/AUDITORIA.md)

## Archivos

| Archivo | Responsabilidad |
| --- | --- |
| `src/muestra.js`, `src/generador.js`, `src/explorar.js` | Inventario, datos de prueba reproducibles y exploración |
| `src/busqueda.js` | Lineal, binaria iterativa y recursiva, y primera aparición |
| `src/ordenamiento.js` | Bubble, Selection, Insertion, Merge y Quick |
| `src/funcionalidades.js` | Ranking Top-K y autocompletado |
| `src/catalogo.js`, `src/laboratorio.js` | Demos y mediciones |
| `test/catalogo.test.js`, [bitácora](bitacora.md) | Pruebas, trazas y decisiones |

## Qué algoritmo usar

| Situación | Elegir | Por qué |
| --- | --- | --- |
| Buscar texto en datos no ordenados | Lineal | No requiere preparar un índice; recorre hasta n registros. |
| Consultar repetidamente ISBN | Binaria, después de ordenar | Cada comparación reduce el rango aproximadamente a la mitad. |
| Pedir la primera aparición de un ISBN repetido | Límite inferior | Ante empate sigue buscando a la izquierda. |
| Pocos registros casi ordenados | Insertion | Desplaza solo los elementos que están fuera de lugar; es estable. |
| Exhibición por año que conserva el orden de los empates | Merge | Estable, O(n log n) también en el peor caso; usa un arreglo auxiliar. |
| Orden grande sin necesidad de estabilidad | Quick con un pivote robusto | Promedio O(n log n), pero una mala partición puede costar O(n²). |
| Ranking chico sobre lista mediana | Selección parcial o Merge, según medición | Selección parcial cuesta O(n·k); si k crece, Merge escala mejor. |
| Consultas por prefijo repetidas | Índice de títulos y límite inferior | Preparar una vez; consulta O(log n + resultados). |

## Flujo de Git

Las ramas de búsqueda, ordenamientos clásicos y versión avanzada se integraron mediante merges locales, sin aplastar sus commits. Cada cambio usa `tipo(alcance): descripción`. El historial permite inspeccionar qué añadió cada MiniReto. Material de práctica preparado con asistencia de IA.
