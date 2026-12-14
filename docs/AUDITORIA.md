# Auditoría · Libro Abierto

Fuente de requisitos: [RIWI · Semana 3 · Libro Abierto](https://moodle.riwi.io/mod/page/view.php?id=7614). Aunque la introducción menciona PSeInt, los MiniRetos detallados especifican archivos JavaScript y comandos Node.js. La entrega sigue estos pasos técnicos.

| MiniReto | Evidencia en el repositorio |
|---|---|
| 1. Catálogo | Muestra de ocho libros, generador reproducible (ISBN único de 13 dígitos), exploración de 10.000 registros |
| 2. Lineal | Búsquedas por título, autor y palabra normalizadas y búsqueda ISBN instrumentada |
| 3. Binaria | Versiones iterativa y recursiva, primera coincidencia en duplicados y verificación de escalas |
| 4. v0.1 | Conteos para primera, media, última y ausente; resumen de mejor, peor y media |
| 5. Burbuja | Variantes básica y con salida anticipada; comparaciones e intercambios |
| 6. Selección e inserción | Ambos algoritmos con métricas separadas |
| 7. Comparadores | Autor/título con colación española; ejemplo de estabilidad con Laura y Mario |
| 8. v0.2 | Cuatro tamaños × cuatro estados, control de orden y referencia nativa |
| 9. Merge | Algoritmo estable con búfer; 1.000, 10.000 y 100.000 |
| 10. Quick | Núcleo en sitio y pivotes último, aleatorio y mediana; casos ordenado y aleatorio de 10.000 |
| 11. Top-K y prefijos | Comparación de ranking para k = 10 y 5.000; índice de títulos y límite inferior |
| 12. v1.0 | Demo de búsqueda, ranking de diez, tres prefijos, orden por año, README y bitácora |

## Qué verifiqué

- Las pruebas de Node verifican funcionalidad, casos borde y no mutación. Las salidas reales de los laboratorios se conservan en `docs/resultados/`.
- Cada MiniReto tiene al menos un commit local descriptivo. Las integraciones locales conservan las ramas y no son prueba de Pull Requests en GitHub.
- El catálogo es de terminal: no requiere despliegue web para funcionar.
- La evaluación y calificación de RIWI no se han ejecutado; los tiempos varían por equipo. El proyecto conserva la atribución de asistencia de IA.
