// High-craft 60fps Framer Motion presets & scroll choreography
export const EASE_LUXURY = [0.22, 1, 0.36, 1];

export const VIEWPORT_CONFIG = {
  once: true,
  amount: 'some',
};

export const CARD_HOVER = {
  y: -8,
  scale: 1.02,
  transition: {
    duration: 0.32,
    ease: EASE_LUXURY,
  },
};

export const fadeUpVariant = {
  hidden: { opacity: 0, y: 44, scale: 0.96 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.7,
      delay,
      ease: EASE_LUXURY,
    },
  }),
};

export const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.09,
      delayChildren: 0.05,
    },
  },
};

export const staggerItem = {
  hidden: { opacity: 0, y: 44, scale: 0.96 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.7,
      ease: EASE_LUXURY,
    },
  },
};
