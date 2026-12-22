/** Lo que el motor escribe por su cuenta, en el idioma de la página. */
export interface TextosMotor {
  pausar: string;
  reanudar: string;
  /** Lo que dice la rueda al cambiar de nombre: «Reseñas de Google. 3 de 12.» */
  voz: (nombre: string, i: number, n: number) => string;
  /** La bitácora de Astro: «Astro: 2 de 4». */
  cuenta: (n: number, total: number) => string;
  todas: string;
}

/**
 * Arranca la coreografía sobre las láminas que ya están en la página.
 * Devuelve la función que lo deshace todo (para el desmontaje de React).
 */
export function iniciar(textos: TextosMotor): () => void;
