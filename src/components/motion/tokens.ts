export const DLS_EASE = [0.22, 1, 0.36, 1] as const;

export const DLS_SPRING = {
  type: "spring" as const,
  stiffness: 320,
  damping: 28,
  mass: 0.8,
};

export const DLS_STAGGER = 0.065;
export const DLS_STAGGER_MOBILE = 0.03;

export const DLS_DURATION = {
  micro: 0.22,
  reveal: 0.52,
  revealMobile: 0.28,
  hero: 0.72,
  heroMobile: 0.36,
} as const;

export const DLS_VIEWPORT = {
  once: true,
  amount: "some" as const,
  margin: "0px 0px 80px 0px" as const,
};
