export const TAU = Math.PI * 2;

/**
 * Clamps a value between a minimum and maximum.
 *
 * @param {number} value - The value to clamp.
 * @param {number} min - The minimum allowed value.
 * @param {number} max - The maximum allowed value.
 * @returns {number} The clamped value.
 */
export function clamp(value, min, max) {
  return Math.max(min, Math.min(max, value));
}

/**
 * Clamps a value to the range [0, 1].
 * @param {number} value - The value to clamp.
 * @returns {number} The clamped value.
 */
export function clamp01(value) {
  return clamp(value, 0, 1);
}

/**
 * @param {number} t - The input value.
 * @returns {number}
 */
export function smooth(t) {
  return t * t * (3 - 2 * t);
}

/**
 * Performs linear interpolation between two values.
 *
 * @param {number} t - The interpolation factor, typically between 0 and 1.
 * @param {number} from - The starting value.
 * @param {number} to - The ending value.
 * @returns {number} The interpolated value.
 */
export function lerp(from, to, weight) {
  return from + weight * (to - from);
}

/**
 * Performs clamped linear interpolation over a specified range.
 *
 * @param {number} t - The current value.
 * @param {number} a - The starting point of the input range.
 * @param {number} b - The ending point of the input range.
 * @param {number} from - The starting output value.
 * @param {number} to - The ending output value.
 * @returns {number} The interpolated value, clamped to the output range.
 */
export function ylerp(t, a, b, from, to) {
  return lerp(clamp((t - a) / (b - a), 0, 1), from, to);
}

/**
 * Calculates the Euclidean distance between two points.
 *
 * @param {{ x: number, z: number }} a - The first point.
 * @param {{ x: number, z: number }} b - The second point.
 * @returns {number} The distance between the two points.
 */
export function distance(a, b) {
  return Math.hypot(a.x - b.x, a.z - b.z);
}

/**
 * Calculates the smallest signed angular difference between two angles.
 *
 * The result is normalized to the range [-PI, PI].
 *
 * @param {number} a - The first angle in radians.
 * @param {number} b - The second angle in radians.
 * @returns {number} The signed angular difference in radians.
 */
export function angDiff(a, b) {
  return Math.atan2(Math.sin(a - b), Math.cos(a - b));
}

/**
 * Calculates the inverse tangent using an integer-based
 * approximation of the alternating arctangent series.
 *
 * Uses BigInt arithmetic to preserve integer precision.
 *
 * @param {bigint | number | string} x - The input value.
 * @param {bigint} scale - The fixed-point scaling factor.
 * @returns {bigint} The approximated inverse tangent value.
 */
export function arctanInverse(x, scale) {
  const X = BigInt(x);
  const x2 = X * X;
  let term = scale / X;
  let sum = term;
  for (let k = 1n, sign = -1n; term !== 0n; k++, sign = -sign) {
    term /= x2;
    sum += sign * (term / (2n * k + 1n));
  }
  return sum;
}