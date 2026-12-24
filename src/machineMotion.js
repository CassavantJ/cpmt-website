// Shared checks for the 3D machine animations.

// Show stills instead of motion: the visitor asked for less motion or is saving data.
export const prefersStill = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches || Boolean(navigator.connection?.saveData);

export const isSmallScreen = () => window.innerWidth <= 800;
