export const DLS_EASE = [0.22, 1, 0.36, 1] as const;

export const DLS_SPRING = {
  type: "spring" as const,
  stiffness: 320,
  damping: 28,
  mass: 0.8,
};

export const DLS_STAGGER = 0.075;

export const DLS_DURATION = {
  micro: 0.24,
  reveal: 0.6,
  hero: 0.8,
} as const;

export const DLS_VIEWPORT = {
  once: true,
  amount: 0.2,
} as const;
