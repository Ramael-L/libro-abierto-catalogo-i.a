const libros = [
  ['101', 'Cien años de soledad', 'Gabriel García Márquez', 1967, 'Novela', 39],
  ['107', 'Rayuela', 'Julio Cortázar', 1963, 'Novela', 20],
  ['103', 'El túnel', 'Ernesto Sábato', 1948, 'Novela', 25],
  ['112', 'El Aleph', 'Jorge Luis Borges', 1949, 'Cuento', 29],
  ['104', 'Ficciones', 'Jorge Luis Borges', 1944, 'Cuento', 33],
  ['110', 'La tregua', 'Mario Benedetti', 1960, 'Novela', 23],
  ['105', 'Pedro Páramo', 'Juan Rulfo', 1955, 'Novela', 31],
  ['111', 'Bestiario', 'Julio Cortázar', 1951, 'Cuento', 14],
  ['108', 'El coronel no tiene quien le escriba', 'Gabriel García Márquez', 1961, 'Novela', 18],
  ['102', 'La vorágine', 'José Eustasio Rivera', 1924, 'Novela', 21],
  ['106', 'Doña Bárbara', 'Rómulo Gallegos', 1929, 'Novela', 16],
  ['109', 'La casa de los espíritus', 'Isabel Allende', 1982, 'Novela', 37],
].map(([isbn, titulo, autor, anio, genero, prestamos]) => ({ isbn, titulo, autor, anio, genero, prestamos }));

module.exports = { libros };
