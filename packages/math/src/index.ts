export * from "./vector.js";
export * from "./matrix.js";
export * from "./random.js";
// Export interpolation members explicitly to avoid re-exporting Point2D,
// which is already (and canonically) exported from geometry.js.
export {
  lerp,
  bilinearLerp,
  cubicInterp,
  quadraticBezier,
  cubicBezier,
  sampleCubicBezier,
  catmullRom,
  Easing,
  easedLerp,
  smoothstep,
  smootherstep,
} from "./interpolation.js";
export * from "./geometry.js";
export * from "./number-theory.js";
export * from "./statistics-extended.js";
