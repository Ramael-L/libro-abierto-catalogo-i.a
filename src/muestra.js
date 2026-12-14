const libros = [
  ['9789584295125', 'Cien años de soledad', 'Gabriel García Márquez', 1967, 'Novela', 412],
  ['9789588886121', 'La vorágine', 'José Eustasio Rivera', 1924, 'Novela', 158],
  ['9789584270344', 'El olvido que seremos', 'Héctor Abad Faciolince', 2006, 'Biografía', 367],
  ['9789587047462', 'Delirio', 'Laura Restrepo', 2004, 'Novela', 201],
  ['9789584264879', 'Rosario Tijeras', 'Jorge Franco', 1999, 'Novela', 189],
  ['9789588948485', 'Los ejércitos', 'Evelio Rosero', 2007, 'Novela', 96],
  ['9789584276049', 'La casa de las dos palmas', 'Manuel Mejía Vallejo', 1988, 'Novela', 74],
  ['9789587434477', 'Satanás', 'Mario Mendoza', 2002, 'Novela', 233]
].map(([isbn, titulo, autor, anio, genero, prestamos]) => ({ isbn, titulo, autor, anio, genero, prestamos }));

module.exports = { libros };
