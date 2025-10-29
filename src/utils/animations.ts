export const staggeredAnimationDelay = (index: number, baseDelay: number = 0.1) => {
  return `${baseDelay * index}s`;
};

export const createFloatingAnimation = (duration: number = 6, delay: number = 0) => ({
  animationDuration: `${duration}s`,
  animationDelay: `${delay}s`,
  animationTimingFunction: 'ease-in-out',
  animationIterationCount: 'infinite',
  animationDirection: 'alternate'
});

export const createScaleOnHover = (scale: number = 1.05) => ({
  transition: 'transform 0.2s ease-in-out',
  '&:hover': {
    transform: `scale(${scale})`
  }
});

export const createGlowEffect = (color: string = 'primary') => ({
  transition: 'box-shadow 0.3s ease-in-out',
  '&:hover': {
    boxShadow: `0 0 20px hsl(var(--${color}) / 0.3)`
  }
});

// Optimized animation utilities
export const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.3, ease: 'easeOut' }
};

export const slideInRight = {
  initial: { opacity: 0, x: 50 },
  animate: { opacity: 1, x: 0 },
  transition: { duration: 0.3, ease: 'easeOut' }
};

export const scaleIn = {
  initial: { opacity: 0, scale: 0.95 },
  animate: { opacity: 1, scale: 1 },
  transition: { duration: 0.2, ease: 'easeOut' }
};