import { Variants, Transition } from "framer-motion"

// ========================================
// TRANSITION PRESETS
// ========================================

export const springTransition: Transition = {
  type: "spring",
  stiffness: 400,
  damping: 30,
}

export const smoothTransition: Transition = {
  type: "tween",
  ease: [0.25, 0.1, 0.25, 1],
  duration: 0.3,
}

export const fastTransition: Transition = {
  type: "tween",
  ease: "easeOut",
  duration: 0.15,
}

// ========================================
// ENTRANCE ANIMATIONS
// ========================================

export const fadeIn: Variants = {
  initial: { opacity: 0 },
  animate: { opacity: 1 },
  exit: { opacity: 0 },
}

export const slideUp: Variants = {
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -8 },
}

export const slideDown: Variants = {
  initial: { opacity: 0, y: -16 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: 16 },
}

export const slideLeft: Variants = {
  initial: { opacity: 0, x: 16 },
  animate: { opacity: 1, x: 0 },
  exit: { opacity: 0, x: -16 },
}

export const slideRight: Variants = {
  initial: { opacity: 0, x: -16 },
  animate: { opacity: 1, x: 0 },
  exit: { opacity: 0, x: 16 },
}

export const scaleIn: Variants = {
  initial: { opacity: 0, scale: 0.96 },
  animate: { opacity: 1, scale: 1 },
  exit: { opacity: 0, scale: 0.96 },
}

export const scaleUp: Variants = {
  initial: { opacity: 0, scale: 0.9 },
  animate: { opacity: 1, scale: 1 },
  exit: { opacity: 0, scale: 0.9 },
}

// ========================================
// STAGGER ANIMATIONS
// ========================================

export const staggerContainer: Variants = {
  initial: {},
  animate: {
    transition: {
      staggerChildren: 0.05,
      delayChildren: 0.1,
    },
  },
}

export const staggerContainerFast: Variants = {
  initial: {},
  animate: {
    transition: {
      staggerChildren: 0.03,
      delayChildren: 0.05,
    },
  },
}

export const staggerItem: Variants = {
  initial: { opacity: 0, y: 12 },
  animate: { opacity: 1, y: 0 },
}

// ========================================
// INTERACTIVE ANIMATIONS
// ========================================

export const tapScale = {
  scale: 0.98,
  transition: fastTransition,
}

export const hoverScale = {
  scale: 1.02,
  transition: fastTransition,
}

export const hoverGlow = {
  boxShadow: "0 0 20px rgba(193, 7, 10, 0.3)",
  transition: smoothTransition,
}

// ========================================
// CARD ANIMATIONS
// ========================================

export const cardHover: Variants = {
  initial: {},
  hover: {
    y: -2,
    transition: smoothTransition,
  },
  tap: {
    scale: 0.98,
    transition: fastTransition,
  },
}

export const cardPress: Variants = {
  initial: { scale: 1 },
  tap: { 
    scale: 0.98,
    transition: { duration: 0.1 }
  },
}

// ========================================
// PAGE TRANSITIONS
// ========================================

export const pageTransition: Variants = {
  initial: { opacity: 0, y: 8 },
  animate: { 
    opacity: 1, 
    y: 0,
    transition: {
      duration: 0.3,
      ease: [0.25, 0.1, 0.25, 1],
    }
  },
  exit: { 
    opacity: 0,
    transition: { duration: 0.15 }
  },
}

// ========================================
// SKELETON LOADING
// ========================================

export const shimmer: Variants = {
  initial: { x: "-100%" },
  animate: {
    x: "100%",
    transition: {
      repeat: Infinity,
      duration: 1.5,
      ease: "linear",
    },
  },
}

// ========================================
// LIVE INDICATOR
// ========================================

export const pulseLive: Variants = {
  initial: { scale: 1, opacity: 1 },
  animate: {
    scale: [1, 1.15, 1],
    opacity: [1, 0.6, 1],
    transition: {
      duration: 1.5,
      repeat: Infinity,
      ease: "easeInOut",
    },
  },
}

// ========================================
// DRAWER / SHEET ANIMATIONS
// ========================================

export const drawerSlide: Variants = {
  initial: { x: "100%" },
  animate: { 
    x: 0,
    transition: {
      type: "spring",
      stiffness: 300,
      damping: 30,
    }
  },
  exit: { 
    x: "100%",
    transition: { duration: 0.2 }
  },
}

export const overlayFade: Variants = {
  initial: { opacity: 0 },
  animate: { opacity: 1 },
  exit: { opacity: 0 },
}

// ========================================
// UTILITY FUNCTIONS
// ========================================

export function createStaggerDelay(index: number, baseDelay = 0.05): number {
  return index * baseDelay
}

export function createDelayedAnimation(delay: number): Transition {
  return {
    ...smoothTransition,
    delay,
  }
}

