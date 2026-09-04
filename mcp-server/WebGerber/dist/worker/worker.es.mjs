/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */
const Wn = "175";
const Hn = "", Et = "srgb", cn = "srgb-linear", ln = "linear", si = "srgb";
class Ws {
  /**
   * Adds the given event listener to the given event type.
   *
   * @param {string} type - The type of event to listen to.
   * @param {Function} listener - The function that gets called when the event is fired.
   */
  addEventListener(t, e) {
    this._listeners === void 0 && (this._listeners = {});
    const s = this._listeners;
    s[t] === void 0 && (s[t] = []), s[t].indexOf(e) === -1 && s[t].push(e);
  }
  /**
   * Returns `true` if the given event listener has been added to the given event type.
   *
   * @param {string} type - The type of event.
   * @param {Function} listener - The listener to check.
   * @return {boolean} Whether the given event listener has been added to the given event type.
   */
  hasEventListener(t, e) {
    const s = this._listeners;
    return s === void 0 ? !1 : s[t] !== void 0 && s[t].indexOf(e) !== -1;
  }
  /**
   * Removes the given event listener from the given event type.
   *
   * @param {string} type - The type of event.
   * @param {Function} listener - The listener to remove.
   */
  removeEventListener(t, e) {
    const s = this._listeners;
    if (s === void 0) return;
    const i = s[t];
    if (i !== void 0) {
      const n = i.indexOf(e);
      n !== -1 && i.splice(n, 1);
    }
  }
  /**
   * Dispatches an event object.
   *
   * @param {Object} event - The event that gets fired.
   */
  dispatchEvent(t) {
    const e = this._listeners;
    if (e === void 0) return;
    const s = e[t.type];
    if (s !== void 0) {
      t.target = this;
      const i = s.slice(0);
      for (let n = 0, o = i.length; n < o; n++)
        i[n].call(this, t);
      t.target = null;
    }
  }
}
const ut = ["00", "01", "02", "03", "04", "05", "06", "07", "08", "09", "0a", "0b", "0c", "0d", "0e", "0f", "10", "11", "12", "13", "14", "15", "16", "17", "18", "19", "1a", "1b", "1c", "1d", "1e", "1f", "20", "21", "22", "23", "24", "25", "26", "27", "28", "29", "2a", "2b", "2c", "2d", "2e", "2f", "30", "31", "32", "33", "34", "35", "36", "37", "38", "39", "3a", "3b", "3c", "3d", "3e", "3f", "40", "41", "42", "43", "44", "45", "46", "47", "48", "49", "4a", "4b", "4c", "4d", "4e", "4f", "50", "51", "52", "53", "54", "55", "56", "57", "58", "59", "5a", "5b", "5c", "5d", "5e", "5f", "60", "61", "62", "63", "64", "65", "66", "67", "68", "69", "6a", "6b", "6c", "6d", "6e", "6f", "70", "71", "72", "73", "74", "75", "76", "77", "78", "79", "7a", "7b", "7c", "7d", "7e", "7f", "80", "81", "82", "83", "84", "85", "86", "87", "88", "89", "8a", "8b", "8c", "8d", "8e", "8f", "90", "91", "92", "93", "94", "95", "96", "97", "98", "99", "9a", "9b", "9c", "9d", "9e", "9f", "a0", "a1", "a2", "a3", "a4", "a5", "a6", "a7", "a8", "a9", "aa", "ab", "ac", "ad", "ae", "af", "b0", "b1", "b2", "b3", "b4", "b5", "b6", "b7", "b8", "b9", "ba", "bb", "bc", "bd", "be", "bf", "c0", "c1", "c2", "c3", "c4", "c5", "c6", "c7", "c8", "c9", "ca", "cb", "cc", "cd", "ce", "cf", "d0", "d1", "d2", "d3", "d4", "d5", "d6", "d7", "d8", "d9", "da", "db", "dc", "dd", "de", "df", "e0", "e1", "e2", "e3", "e4", "e5", "e6", "e7", "e8", "e9", "ea", "eb", "ec", "ed", "ee", "ef", "f0", "f1", "f2", "f3", "f4", "f5", "f6", "f7", "f8", "f9", "fa", "fb", "fc", "fd", "fe", "ff"];
function qe() {
  const r = Math.random() * 4294967295 | 0, t = Math.random() * 4294967295 | 0, e = Math.random() * 4294967295 | 0, s = Math.random() * 4294967295 | 0;
  return (ut[r & 255] + ut[r >> 8 & 255] + ut[r >> 16 & 255] + ut[r >> 24 & 255] + "-" + ut[t & 255] + ut[t >> 8 & 255] + "-" + ut[t >> 16 & 15 | 64] + ut[t >> 24 & 255] + "-" + ut[e & 63 | 128] + ut[e >> 8 & 255] + "-" + ut[e >> 16 & 255] + ut[e >> 24 & 255] + ut[s & 255] + ut[s >> 8 & 255] + ut[s >> 16 & 255] + ut[s >> 24 & 255]).toLowerCase();
}
function H(r, t, e) {
  return Math.max(t, Math.min(e, r));
}
function Jr(r, t) {
  return (r % t + t) % t;
}
function ii(r, t, e) {
  return (1 - e) * r + e * t;
}
function Je(r, t) {
  switch (t.constructor) {
    case Float32Array:
      return r;
    case Uint32Array:
      return r / 4294967295;
    case Uint16Array:
      return r / 65535;
    case Uint8Array:
      return r / 255;
    case Int32Array:
      return Math.max(r / 2147483647, -1);
    case Int16Array:
      return Math.max(r / 32767, -1);
    case Int8Array:
      return Math.max(r / 127, -1);
    default:
      throw new Error("Invalid component type.");
  }
}
function mt(r, t) {
  switch (t.constructor) {
    case Float32Array:
      return r;
    case Uint32Array:
      return Math.round(r * 4294967295);
    case Uint16Array:
      return Math.round(r * 65535);
    case Uint8Array:
      return Math.round(r * 255);
    case Int32Array:
      return Math.round(r * 2147483647);
    case Int16Array:
      return Math.round(r * 32767);
    case Int8Array:
      return Math.round(r * 127);
    default:
      throw new Error("Invalid component type.");
  }
}
class L {
  /**
   * Constructs a new 2D vector.
   *
   * @param {number} [x=0] - The x value of this vector.
   * @param {number} [y=0] - The y value of this vector.
   */
  constructor(t = 0, e = 0) {
    L.prototype.isVector2 = !0, this.x = t, this.y = e;
  }
  /**
   * Alias for {@link Vector2#x}.
   *
   * @type {number}
   */
  get width() {
    return this.x;
  }
  set width(t) {
    this.x = t;
  }
  /**
   * Alias for {@link Vector2#y}.
   *
   * @type {number}
   */
  get height() {
    return this.y;
  }
  set height(t) {
    this.y = t;
  }
  /**
   * Sets the vector components.
   *
   * @param {number} x - The value of the x component.
   * @param {number} y - The value of the y component.
   * @return {Vector2} A reference to this vector.
   */
  set(t, e) {
    return this.x = t, this.y = e, this;
  }
  /**
   * Sets the vector components to the same value.
   *
   * @param {number} scalar - The value to set for all vector components.
   * @return {Vector2} A reference to this vector.
   */
  setScalar(t) {
    return this.x = t, this.y = t, this;
  }
  /**
   * Sets the vector's x component to the given value
   *
   * @param {number} x - The value to set.
   * @return {Vector2} A reference to this vector.
   */
  setX(t) {
    return this.x = t, this;
  }
  /**
   * Sets the vector's y component to the given value
   *
   * @param {number} y - The value to set.
   * @return {Vector2} A reference to this vector.
   */
  setY(t) {
    return this.y = t, this;
  }
  /**
   * Allows to set a vector component with an index.
   *
   * @param {number} index - The component index. `0` equals to x, `1` equals to y.
   * @param {number} value - The value to set.
   * @return {Vector2} A reference to this vector.
   */
  setComponent(t, e) {
    switch (t) {
      case 0:
        this.x = e;
        break;
      case 1:
        this.y = e;
        break;
      default:
        throw new Error("index is out of range: " + t);
    }
    return this;
  }
  /**
   * Returns the value of the vector component which matches the given index.
   *
   * @param {number} index - The component index. `0` equals to x, `1` equals to y.
   * @return {number} A vector component value.
   */
  getComponent(t) {
    switch (t) {
      case 0:
        return this.x;
      case 1:
        return this.y;
      default:
        throw new Error("index is out of range: " + t);
    }
  }
  /**
   * Returns a new vector with copied values from this instance.
   *
   * @return {Vector2} A clone of this instance.
   */
  clone() {
    return new this.constructor(this.x, this.y);
  }
  /**
   * Copies the values of the given vector to this instance.
   *
   * @param {Vector2} v - The vector to copy.
   * @return {Vector2} A reference to this vector.
   */
  copy(t) {
    return this.x = t.x, this.y = t.y, this;
  }
  /**
   * Adds the given vector to this instance.
   *
   * @param {Vector2} v - The vector to add.
   * @return {Vector2} A reference to this vector.
   */
  add(t) {
    return this.x += t.x, this.y += t.y, this;
  }
  /**
   * Adds the given scalar value to all components of this instance.
   *
   * @param {number} s - The scalar to add.
   * @return {Vector2} A reference to this vector.
   */
  addScalar(t) {
    return this.x += t, this.y += t, this;
  }
  /**
   * Adds the given vectors and stores the result in this instance.
   *
   * @param {Vector2} a - The first vector.
   * @param {Vector2} b - The second vector.
   * @return {Vector2} A reference to this vector.
   */
  addVectors(t, e) {
    return this.x = t.x + e.x, this.y = t.y + e.y, this;
  }
  /**
   * Adds the given vector scaled by the given factor to this instance.
   *
   * @param {Vector2} v - The vector.
   * @param {number} s - The factor that scales `v`.
   * @return {Vector2} A reference to this vector.
   */
  addScaledVector(t, e) {
    return this.x += t.x * e, this.y += t.y * e, this;
  }
  /**
   * Subtracts the given vector from this instance.
   *
   * @param {Vector2} v - The vector to subtract.
   * @return {Vector2} A reference to this vector.
   */
  sub(t) {
    return this.x -= t.x, this.y -= t.y, this;
  }
  /**
   * Subtracts the given scalar value from all components of this instance.
   *
   * @param {number} s - The scalar to subtract.
   * @return {Vector2} A reference to this vector.
   */
  subScalar(t) {
    return this.x -= t, this.y -= t, this;
  }
  /**
   * Subtracts the given vectors and stores the result in this instance.
   *
   * @param {Vector2} a - The first vector.
   * @param {Vector2} b - The second vector.
   * @return {Vector2} A reference to this vector.
   */
  subVectors(t, e) {
    return this.x = t.x - e.x, this.y = t.y - e.y, this;
  }
  /**
   * Multiplies the given vector with this instance.
   *
   * @param {Vector2} v - The vector to multiply.
   * @return {Vector2} A reference to this vector.
   */
  multiply(t) {
    return this.x *= t.x, this.y *= t.y, this;
  }
  /**
   * Multiplies the given scalar value with all components of this instance.
   *
   * @param {number} scalar - The scalar to multiply.
   * @return {Vector2} A reference to this vector.
   */
  multiplyScalar(t) {
    return this.x *= t, this.y *= t, this;
  }
  /**
   * Divides this instance by the given vector.
   *
   * @param {Vector2} v - The vector to divide.
   * @return {Vector2} A reference to this vector.
   */
  divide(t) {
    return this.x /= t.x, this.y /= t.y, this;
  }
  /**
   * Divides this vector by the given scalar.
   *
   * @param {number} scalar - The scalar to divide.
   * @return {Vector2} A reference to this vector.
   */
  divideScalar(t) {
    return this.multiplyScalar(1 / t);
  }
  /**
   * Multiplies this vector (with an implicit 1 as the 3rd component) by
   * the given 3x3 matrix.
   *
   * @param {Matrix3} m - The matrix to apply.
   * @return {Vector2} A reference to this vector.
   */
  applyMatrix3(t) {
    const e = this.x, s = this.y, i = t.elements;
    return this.x = i[0] * e + i[3] * s + i[6], this.y = i[1] * e + i[4] * s + i[7], this;
  }
  /**
   * If this vector's x or y value is greater than the given vector's x or y
   * value, replace that value with the corresponding min value.
   *
   * @param {Vector2} v - The vector.
   * @return {Vector2} A reference to this vector.
   */
  min(t) {
    return this.x = Math.min(this.x, t.x), this.y = Math.min(this.y, t.y), this;
  }
  /**
   * If this vector's x or y value is less than the given vector's x or y
   * value, replace that value with the corresponding max value.
   *
   * @param {Vector2} v - The vector.
   * @return {Vector2} A reference to this vector.
   */
  max(t) {
    return this.x = Math.max(this.x, t.x), this.y = Math.max(this.y, t.y), this;
  }
  /**
   * If this vector's x or y value is greater than the max vector's x or y
   * value, it is replaced by the corresponding value.
   * If this vector's x or y value is less than the min vector's x or y value,
   * it is replaced by the corresponding value.
   *
   * @param {Vector2} min - The minimum x and y values.
   * @param {Vector2} max - The maximum x and y values in the desired range.
   * @return {Vector2} A reference to this vector.
   */
  clamp(t, e) {
    return this.x = H(this.x, t.x, e.x), this.y = H(this.y, t.y, e.y), this;
  }
  /**
   * If this vector's x or y values are greater than the max value, they are
   * replaced by the max value.
   * If this vector's x or y values are less than the min value, they are
   * replaced by the min value.
   *
   * @param {number} minVal - The minimum value the components will be clamped to.
   * @param {number} maxVal - The maximum value the components will be clamped to.
   * @return {Vector2} A reference to this vector.
   */
  clampScalar(t, e) {
    return this.x = H(this.x, t, e), this.y = H(this.y, t, e), this;
  }
  /**
   * If this vector's length is greater than the max value, it is replaced by
   * the max value.
   * If this vector's length is less than the min value, it is replaced by the
   * min value.
   *
   * @param {number} min - The minimum value the vector length will be clamped to.
   * @param {number} max - The maximum value the vector length will be clamped to.
   * @return {Vector2} A reference to this vector.
   */
  clampLength(t, e) {
    const s = this.length();
    return this.divideScalar(s || 1).multiplyScalar(H(s, t, e));
  }
  /**
   * The components of this vector are rounded down to the nearest integer value.
   *
   * @return {Vector2} A reference to this vector.
   */
  floor() {
    return this.x = Math.floor(this.x), this.y = Math.floor(this.y), this;
  }
  /**
   * The components of this vector are rounded up to the nearest integer value.
   *
   * @return {Vector2} A reference to this vector.
   */
  ceil() {
    return this.x = Math.ceil(this.x), this.y = Math.ceil(this.y), this;
  }
  /**
   * The components of this vector are rounded to the nearest integer value
   *
   * @return {Vector2} A reference to this vector.
   */
  round() {
    return this.x = Math.round(this.x), this.y = Math.round(this.y), this;
  }
  /**
   * The components of this vector are rounded towards zero (up if negative,
   * down if positive) to an integer value.
   *
   * @return {Vector2} A reference to this vector.
   */
  roundToZero() {
    return this.x = Math.trunc(this.x), this.y = Math.trunc(this.y), this;
  }
  /**
   * Inverts this vector - i.e. sets x = -x and y = -y.
   *
   * @return {Vector2} A reference to this vector.
   */
  negate() {
    return this.x = -this.x, this.y = -this.y, this;
  }
  /**
   * Calculates the dot product of the given vector with this instance.
   *
   * @param {Vector2} v - The vector to compute the dot product with.
   * @return {number} The result of the dot product.
   */
  dot(t) {
    return this.x * t.x + this.y * t.y;
  }
  /**
   * Calculates the cross product of the given vector with this instance.
   *
   * @param {Vector2} v - The vector to compute the cross product with.
   * @return {number} The result of the cross product.
   */
  cross(t) {
    return this.x * t.y - this.y * t.x;
  }
  /**
   * Computes the square of the Euclidean length (straight-line length) from
   * (0, 0) to (x, y). If you are comparing the lengths of vectors, you should
   * compare the length squared instead as it is slightly more efficient to calculate.
   *
   * @return {number} The square length of this vector.
   */
  lengthSq() {
    return this.x * this.x + this.y * this.y;
  }
  /**
   * Computes the  Euclidean length (straight-line length) from (0, 0) to (x, y).
   *
   * @return {number} The length of this vector.
   */
  length() {
    return Math.sqrt(this.x * this.x + this.y * this.y);
  }
  /**
   * Computes the Manhattan length of this vector.
   *
   * @return {number} The length of this vector.
   */
  manhattanLength() {
    return Math.abs(this.x) + Math.abs(this.y);
  }
  /**
   * Converts this vector to a unit vector - that is, sets it equal to a vector
   * with the same direction as this one, but with a vector length of `1`.
   *
   * @return {Vector2} A reference to this vector.
   */
  normalize() {
    return this.divideScalar(this.length() || 1);
  }
  /**
   * Computes the angle in radians of this vector with respect to the positive x-axis.
   *
   * @return {number} The angle in radians.
   */
  angle() {
    return Math.atan2(-this.y, -this.x) + Math.PI;
  }
  /**
   * Returns the angle between the given vector and this instance in radians.
   *
   * @param {Vector2} v - The vector to compute the angle with.
   * @return {number} The angle in radians.
   */
  angleTo(t) {
    const e = Math.sqrt(this.lengthSq() * t.lengthSq());
    if (e === 0) return Math.PI / 2;
    const s = this.dot(t) / e;
    return Math.acos(H(s, -1, 1));
  }
  /**
   * Computes the distance from the given vector to this instance.
   *
   * @param {Vector2} v - The vector to compute the distance to.
   * @return {number} The distance.
   */
  distanceTo(t) {
    return Math.sqrt(this.distanceToSquared(t));
  }
  /**
   * Computes the squared distance from the given vector to this instance.
   * If you are just comparing the distance with another distance, you should compare
   * the distance squared instead as it is slightly more efficient to calculate.
   *
   * @param {Vector2} v - The vector to compute the squared distance to.
   * @return {number} The squared distance.
   */
  distanceToSquared(t) {
    const e = this.x - t.x, s = this.y - t.y;
    return e * e + s * s;
  }
  /**
   * Computes the Manhattan distance from the given vector to this instance.
   *
   * @param {Vector2} v - The vector to compute the Manhattan distance to.
   * @return {number} The Manhattan distance.
   */
  manhattanDistanceTo(t) {
    return Math.abs(this.x - t.x) + Math.abs(this.y - t.y);
  }
  /**
   * Sets this vector to a vector with the same direction as this one, but
   * with the specified length.
   *
   * @param {number} length - The new length of this vector.
   * @return {Vector2} A reference to this vector.
   */
  setLength(t) {
    return this.normalize().multiplyScalar(t);
  }
  /**
   * Linearly interpolates between the given vector and this instance, where
   * alpha is the percent distance along the line - alpha = 0 will be this
   * vector, and alpha = 1 will be the given one.
   *
   * @param {Vector2} v - The vector to interpolate towards.
   * @param {number} alpha - The interpolation factor, typically in the closed interval `[0, 1]`.
   * @return {Vector2} A reference to this vector.
   */
  lerp(t, e) {
    return this.x += (t.x - this.x) * e, this.y += (t.y - this.y) * e, this;
  }
  /**
   * Linearly interpolates between the given vectors, where alpha is the percent
   * distance along the line - alpha = 0 will be first vector, and alpha = 1 will
   * be the second one. The result is stored in this instance.
   *
   * @param {Vector2} v1 - The first vector.
   * @param {Vector2} v2 - The second vector.
   * @param {number} alpha - The interpolation factor, typically in the closed interval `[0, 1]`.
   * @return {Vector2} A reference to this vector.
   */
  lerpVectors(t, e, s) {
    return this.x = t.x + (e.x - t.x) * s, this.y = t.y + (e.y - t.y) * s, this;
  }
  /**
   * Returns `true` if this vector is equal with the given one.
   *
   * @param {Vector2} v - The vector to test for equality.
   * @return {boolean} Whether this vector is equal with the given one.
   */
  equals(t) {
    return t.x === this.x && t.y === this.y;
  }
  /**
   * Sets this vector's x value to be `array[ offset ]` and y
   * value to be `array[ offset + 1 ]`.
   *
   * @param {Array<number>} array - An array holding the vector component values.
   * @param {number} [offset=0] - The offset into the array.
   * @return {Vector2} A reference to this vector.
   */
  fromArray(t, e = 0) {
    return this.x = t[e], this.y = t[e + 1], this;
  }
  /**
   * Writes the components of this vector to the given array. If no array is provided,
   * the method returns a new instance.
   *
   * @param {Array<number>} [array=[]] - The target array holding the vector components.
   * @param {number} [offset=0] - Index of the first element in the array.
   * @return {Array<number>} The vector components.
   */
  toArray(t = [], e = 0) {
    return t[e] = this.x, t[e + 1] = this.y, t;
  }
  /**
   * Sets the components of this vector from the given buffer attribute.
   *
   * @param {BufferAttribute} attribute - The buffer attribute holding vector data.
   * @param {number} index - The index into the attribute.
   * @return {Vector2} A reference to this vector.
   */
  fromBufferAttribute(t, e) {
    return this.x = t.getX(e), this.y = t.getY(e), this;
  }
  /**
   * Rotates this vector around the given center by the given angle.
   *
   * @param {Vector2} center - The point around which to rotate.
   * @param {number} angle - The angle to rotate, in radians.
   * @return {Vector2} A reference to this vector.
   */
  rotateAround(t, e) {
    const s = Math.cos(e), i = Math.sin(e), n = this.x - t.x, o = this.y - t.y;
    return this.x = n * s - o * i + t.x, this.y = n * i + o * s + t.y, this;
  }
  /**
   * Sets each component of this vector to a pseudo-random value between `0` and
   * `1`, excluding `1`.
   *
   * @return {Vector2} A reference to this vector.
   */
  random() {
    return this.x = Math.random(), this.y = Math.random(), this;
  }
  *[Symbol.iterator]() {
    yield this.x, yield this.y;
  }
}
class ae {
  /**
   * Constructs a new 3x3 matrix. The arguments are supposed to be
   * in row-major order. If no arguments are provided, the constructor
   * initializes the matrix as an identity matrix.
   *
   * @param {number} [n11] - 1-1 matrix element.
   * @param {number} [n12] - 1-2 matrix element.
   * @param {number} [n13] - 1-3 matrix element.
   * @param {number} [n21] - 2-1 matrix element.
   * @param {number} [n22] - 2-2 matrix element.
   * @param {number} [n23] - 2-3 matrix element.
   * @param {number} [n31] - 3-1 matrix element.
   * @param {number} [n32] - 3-2 matrix element.
   * @param {number} [n33] - 3-3 matrix element.
   */
  constructor(t, e, s, i, n, o, a, h, l) {
    ae.prototype.isMatrix3 = !0, this.elements = [
      1,
      0,
      0,
      0,
      1,
      0,
      0,
      0,
      1
    ], t !== void 0 && this.set(t, e, s, i, n, o, a, h, l);
  }
  /**
   * Sets the elements of the matrix.The arguments are supposed to be
   * in row-major order.
   *
   * @param {number} [n11] - 1-1 matrix element.
   * @param {number} [n12] - 1-2 matrix element.
   * @param {number} [n13] - 1-3 matrix element.
   * @param {number} [n21] - 2-1 matrix element.
   * @param {number} [n22] - 2-2 matrix element.
   * @param {number} [n23] - 2-3 matrix element.
   * @param {number} [n31] - 3-1 matrix element.
   * @param {number} [n32] - 3-2 matrix element.
   * @param {number} [n33] - 3-3 matrix element.
   * @return {Matrix3} A reference to this matrix.
   */
  set(t, e, s, i, n, o, a, h, l) {
    const c = this.elements;
    return c[0] = t, c[1] = i, c[2] = a, c[3] = e, c[4] = n, c[5] = h, c[6] = s, c[7] = o, c[8] = l, this;
  }
  /**
   * Sets this matrix to the 3x3 identity matrix.
   *
   * @return {Matrix3} A reference to this matrix.
   */
  identity() {
    return this.set(
      1,
      0,
      0,
      0,
      1,
      0,
      0,
      0,
      1
    ), this;
  }
  /**
   * Copies the values of the given matrix to this instance.
   *
   * @param {Matrix3} m - The matrix to copy.
   * @return {Matrix3} A reference to this matrix.
   */
  copy(t) {
    const e = this.elements, s = t.elements;
    return e[0] = s[0], e[1] = s[1], e[2] = s[2], e[3] = s[3], e[4] = s[4], e[5] = s[5], e[6] = s[6], e[7] = s[7], e[8] = s[8], this;
  }
  /**
   * Extracts the basis of this matrix into the three axis vectors provided.
   *
   * @param {Vector3} xAxis - The basis's x axis.
   * @param {Vector3} yAxis - The basis's y axis.
   * @param {Vector3} zAxis - The basis's z axis.
   * @return {Matrix3} A reference to this matrix.
   */
  extractBasis(t, e, s) {
    return t.setFromMatrix3Column(this, 0), e.setFromMatrix3Column(this, 1), s.setFromMatrix3Column(this, 2), this;
  }
  /**
   * Set this matrix to the upper 3x3 matrix of the given 4x4 matrix.
   *
   * @param {Matrix4} m - The 4x4 matrix.
   * @return {Matrix3} A reference to this matrix.
   */
  setFromMatrix4(t) {
    const e = t.elements;
    return this.set(
      e[0],
      e[4],
      e[8],
      e[1],
      e[5],
      e[9],
      e[2],
      e[6],
      e[10]
    ), this;
  }
  /**
   * Post-multiplies this matrix by the given 3x3 matrix.
   *
   * @param {Matrix3} m - The matrix to multiply with.
   * @return {Matrix3} A reference to this matrix.
   */
  multiply(t) {
    return this.multiplyMatrices(this, t);
  }
  /**
   * Pre-multiplies this matrix by the given 3x3 matrix.
   *
   * @param {Matrix3} m - The matrix to multiply with.
   * @return {Matrix3} A reference to this matrix.
   */
  premultiply(t) {
    return this.multiplyMatrices(t, this);
  }
  /**
   * Multiples the given 3x3 matrices and stores the result
   * in this matrix.
   *
   * @param {Matrix3} a - The first matrix.
   * @param {Matrix3} b - The second matrix.
   * @return {Matrix3} A reference to this matrix.
   */
  multiplyMatrices(t, e) {
    const s = t.elements, i = e.elements, n = this.elements, o = s[0], a = s[3], h = s[6], l = s[1], c = s[4], u = s[7], d = s[2], p = s[5], f = s[8], y = i[0], x = i[3], b = i[6], z = i[1], w = i[4], A = i[7], I = i[2], G = i[5], S = i[8];
    return n[0] = o * y + a * z + h * I, n[3] = o * x + a * w + h * G, n[6] = o * b + a * A + h * S, n[1] = l * y + c * z + u * I, n[4] = l * x + c * w + u * G, n[7] = l * b + c * A + u * S, n[2] = d * y + p * z + f * I, n[5] = d * x + p * w + f * G, n[8] = d * b + p * A + f * S, this;
  }
  /**
   * Multiplies every component of the matrix by the given scalar.
   *
   * @param {number} s - The scalar.
   * @return {Matrix3} A reference to this matrix.
   */
  multiplyScalar(t) {
    const e = this.elements;
    return e[0] *= t, e[3] *= t, e[6] *= t, e[1] *= t, e[4] *= t, e[7] *= t, e[2] *= t, e[5] *= t, e[8] *= t, this;
  }
  /**
   * Computes and returns the determinant of this matrix.
   *
   * @return {number} The determinant.
   */
  determinant() {
    const t = this.elements, e = t[0], s = t[1], i = t[2], n = t[3], o = t[4], a = t[5], h = t[6], l = t[7], c = t[8];
    return e * o * c - e * a * l - s * n * c + s * a * h + i * n * l - i * o * h;
  }
  /**
   * Inverts this matrix, using the [analytic method]{@link https://en.wikipedia.org/wiki/Invertible_matrix#Analytic_solution}.
   * You can not invert with a determinant of zero. If you attempt this, the method produces
   * a zero matrix instead.
   *
   * @return {Matrix3} A reference to this matrix.
   */
  invert() {
    const t = this.elements, e = t[0], s = t[1], i = t[2], n = t[3], o = t[4], a = t[5], h = t[6], l = t[7], c = t[8], u = c * o - a * l, d = a * h - c * n, p = l * n - o * h, f = e * u + s * d + i * p;
    if (f === 0) return this.set(0, 0, 0, 0, 0, 0, 0, 0, 0);
    const y = 1 / f;
    return t[0] = u * y, t[1] = (i * l - c * s) * y, t[2] = (a * s - i * o) * y, t[3] = d * y, t[4] = (c * e - i * h) * y, t[5] = (i * n - a * e) * y, t[6] = p * y, t[7] = (s * h - l * e) * y, t[8] = (o * e - s * n) * y, this;
  }
  /**
   * Transposes this matrix in place.
   *
   * @return {Matrix3} A reference to this matrix.
   */
  transpose() {
    let t;
    const e = this.elements;
    return t = e[1], e[1] = e[3], e[3] = t, t = e[2], e[2] = e[6], e[6] = t, t = e[5], e[5] = e[7], e[7] = t, this;
  }
  /**
   * Computes the normal matrix which is the inverse transpose of the upper
   * left 3x3 portion of the given 4x4 matrix.
   *
   * @param {Matrix4} matrix4 - The 4x4 matrix.
   * @return {Matrix3} A reference to this matrix.
   */
  getNormalMatrix(t) {
    return this.setFromMatrix4(t).invert().transpose();
  }
  /**
   * Transposes this matrix into the supplied array, and returns itself unchanged.
   *
   * @param {Array<number>} r - An array to store the transposed matrix elements.
   * @return {Matrix3} A reference to this matrix.
   */
  transposeIntoArray(t) {
    const e = this.elements;
    return t[0] = e[0], t[1] = e[3], t[2] = e[6], t[3] = e[1], t[4] = e[4], t[5] = e[7], t[6] = e[2], t[7] = e[5], t[8] = e[8], this;
  }
  /**
   * Sets the UV transform matrix from offset, repeat, rotation, and center.
   *
   * @param {number} tx - Offset x.
   * @param {number} ty - Offset y.
   * @param {number} sx - Repeat x.
   * @param {number} sy - Repeat y.
   * @param {number} rotation - Rotation, in radians. Positive values rotate counterclockwise.
   * @param {number} cx - Center x of rotation.
   * @param {number} cy - Center y of rotation
   * @return {Matrix3} A reference to this matrix.
   */
  setUvTransform(t, e, s, i, n, o, a) {
    const h = Math.cos(n), l = Math.sin(n);
    return this.set(
      s * h,
      s * l,
      -s * (h * o + l * a) + o + t,
      -i * l,
      i * h,
      -i * (-l * o + h * a) + a + e,
      0,
      0,
      1
    ), this;
  }
  /**
   * Scales this matrix with the given scalar values.
   *
   * @param {number} sx - The amount to scale in the X axis.
   * @param {number} sy - The amount to scale in the Y axis.
   * @return {Matrix3} A reference to this matrix.
   */
  scale(t, e) {
    return this.premultiply(ni.makeScale(t, e)), this;
  }
  /**
   * Rotates this matrix by the given angle.
   *
   * @param {number} theta - The rotation in radians.
   * @return {Matrix3} A reference to this matrix.
   */
  rotate(t) {
    return this.premultiply(ni.makeRotation(-t)), this;
  }
  /**
   * Translates this matrix by the given scalar values.
   *
   * @param {number} tx - The amount to translate in the X axis.
   * @param {number} ty - The amount to translate in the Y axis.
   * @return {Matrix3} A reference to this matrix.
   */
  translate(t, e) {
    return this.premultiply(ni.makeTranslation(t, e)), this;
  }
  // for 2D Transforms
  /**
   * Sets this matrix as a 2D translation transform.
   *
   * @param {number|Vector2} x - The amount to translate in the X axis or alternatively a translation vector.
   * @param {number} y - The amount to translate in the Y axis.
   * @return {Matrix3} A reference to this matrix.
   */
  makeTranslation(t, e) {
    return t.isVector2 ? this.set(
      1,
      0,
      t.x,
      0,
      1,
      t.y,
      0,
      0,
      1
    ) : this.set(
      1,
      0,
      t,
      0,
      1,
      e,
      0,
      0,
      1
    ), this;
  }
  /**
   * Sets this matrix as a 2D rotational transformation.
   *
   * @param {number} theta - The rotation in radians.
   * @return {Matrix3} A reference to this matrix.
   */
  makeRotation(t) {
    const e = Math.cos(t), s = Math.sin(t);
    return this.set(
      e,
      -s,
      0,
      s,
      e,
      0,
      0,
      0,
      1
    ), this;
  }
  /**
   * Sets this matrix as a 2D scale transform.
   *
   * @param {number} x - The amount to scale in the X axis.
   * @param {number} y - The amount to scale in the Y axis.
   * @return {Matrix3} A reference to this matrix.
   */
  makeScale(t, e) {
    return this.set(
      t,
      0,
      0,
      0,
      e,
      0,
      0,
      0,
      1
    ), this;
  }
  /**
   * Returns `true` if this matrix is equal with the given one.
   *
   * @param {Matrix3} matrix - The matrix to test for equality.
   * @return {boolean} Whether this matrix is equal with the given one.
   */
  equals(t) {
    const e = this.elements, s = t.elements;
    for (let i = 0; i < 9; i++)
      if (e[i] !== s[i]) return !1;
    return !0;
  }
  /**
   * Sets the elements of the matrix from the given array.
   *
   * @param {Array<number>} array - The matrix elements in column-major order.
   * @param {number} [offset=0] - Index of the first element in the array.
   * @return {Matrix3} A reference to this matrix.
   */
  fromArray(t, e = 0) {
    for (let s = 0; s < 9; s++)
      this.elements[s] = t[s + e];
    return this;
  }
  /**
   * Writes the elements of this matrix to the given array. If no array is provided,
   * the method returns a new instance.
   *
   * @param {Array<number>} [array=[]] - The target array holding the matrix elements in column-major order.
   * @param {number} [offset=0] - Index of the first element in the array.
   * @return {Array<number>} The matrix elements in column-major order.
   */
  toArray(t = [], e = 0) {
    const s = this.elements;
    return t[e] = s[0], t[e + 1] = s[1], t[e + 2] = s[2], t[e + 3] = s[3], t[e + 4] = s[4], t[e + 5] = s[5], t[e + 6] = s[6], t[e + 7] = s[7], t[e + 8] = s[8], t;
  }
  /**
   * Returns a matrix with copied values from this instance.
   *
   * @return {Matrix3} A clone of this instance.
   */
  clone() {
    return new this.constructor().fromArray(this.elements);
  }
}
const ni = /* @__PURE__ */ new ae();
function Zr(r) {
  for (let t = r.length - 1; t >= 0; --t)
    if (r[t] >= 65535) return !0;
  return !1;
}
function un(r) {
  return document.createElementNS("http://www.w3.org/1999/xhtml", r);
}
const dn = /* @__PURE__ */ new ae().set(
  0.4123908,
  0.3575843,
  0.1804808,
  0.212639,
  0.7151687,
  0.0721923,
  0.0193308,
  0.1191948,
  0.9505322
), pn = /* @__PURE__ */ new ae().set(
  3.2409699,
  -1.5373832,
  -0.4986108,
  -0.9692436,
  1.8759675,
  0.0415551,
  0.0556301,
  -0.203977,
  1.0569715
);
function Xr() {
  const r = {
    enabled: !0,
    workingColorSpace: cn,
    /**
     * Implementations of supported color spaces.
     *
     * Required:
     *	- primaries: chromaticity coordinates [ rx ry gx gy bx by ]
     *	- whitePoint: reference white [ x y ]
     *	- transfer: transfer function (pre-defined)
     *	- toXYZ: Matrix3 RGB to XYZ transform
     *	- fromXYZ: Matrix3 XYZ to RGB transform
     *	- luminanceCoefficients: RGB luminance coefficients
     *
     * Optional:
     *  - outputColorSpaceConfig: { drawingBufferColorSpace: ColorSpace }
     *  - workingColorSpaceConfig: { unpackColorSpace: ColorSpace }
     *
     * Reference:
     * - https://www.russellcottrell.com/photo/matrixCalculator.htm
     */
    spaces: {},
    convert: function(i, n, o) {
      return this.enabled === !1 || n === o || !n || !o || (this.spaces[n].transfer === si && (i.r = Ht(i.r), i.g = Ht(i.g), i.b = Ht(i.b)), this.spaces[n].primaries !== this.spaces[o].primaries && (i.applyMatrix3(this.spaces[n].toXYZ), i.applyMatrix3(this.spaces[o].fromXYZ)), this.spaces[o].transfer === si && (i.r = ke(i.r), i.g = ke(i.g), i.b = ke(i.b))), i;
    },
    fromWorkingColorSpace: function(i, n) {
      return this.convert(i, this.workingColorSpace, n);
    },
    toWorkingColorSpace: function(i, n) {
      return this.convert(i, n, this.workingColorSpace);
    },
    getPrimaries: function(i) {
      return this.spaces[i].primaries;
    },
    getTransfer: function(i) {
      return i === Hn ? ln : this.spaces[i].transfer;
    },
    getLuminanceCoefficients: function(i, n = this.workingColorSpace) {
      return i.fromArray(this.spaces[n].luminanceCoefficients);
    },
    define: function(i) {
      Object.assign(this.spaces, i);
    },
    // Internal APIs
    _getMatrix: function(i, n, o) {
      return i.copy(this.spaces[n].toXYZ).multiply(this.spaces[o].fromXYZ);
    },
    _getDrawingBufferColorSpace: function(i) {
      return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace;
    },
    _getUnpackColorSpace: function(i = this.workingColorSpace) {
      return this.spaces[i].workingColorSpaceConfig.unpackColorSpace;
    }
  }, t = [0.64, 0.33, 0.3, 0.6, 0.15, 0.06], e = [0.2126, 0.7152, 0.0722], s = [0.3127, 0.329];
  return r.define({
    [cn]: {
      primaries: t,
      whitePoint: s,
      transfer: ln,
      toXYZ: dn,
      fromXYZ: pn,
      luminanceCoefficients: e,
      workingColorSpaceConfig: { unpackColorSpace: Et },
      outputColorSpaceConfig: { drawingBufferColorSpace: Et }
    },
    [Et]: {
      primaries: t,
      whitePoint: s,
      transfer: si,
      toXYZ: dn,
      fromXYZ: pn,
      luminanceCoefficients: e,
      outputColorSpaceConfig: { drawingBufferColorSpace: Et }
    }
  }), r;
}
const _t = /* @__PURE__ */ Xr();
function Ht(r) {
  return r < 0.04045 ? r * 0.0773993808 : Math.pow(r * 0.9478672986 + 0.0521327014, 2.4);
}
function ke(r) {
  return r < 31308e-7 ? r * 12.92 : 1.055 * Math.pow(r, 0.41666) - 0.055;
}
let ze;
class Yr {
  /**
   * Returns a data URI containing a representation of the given image.
   *
   * @param {(HTMLImageElement|HTMLCanvasElement)} image - The image object.
   * @param {string} [type='image/png'] - Indicates the image format.
   * @return {string} The data URI.
   */
  static getDataURL(t, e = "image/png") {
    if (/^data:/i.test(t.src) || typeof HTMLCanvasElement > "u")
      return t.src;
    let s;
    if (t instanceof HTMLCanvasElement)
      s = t;
    else {
      ze === void 0 && (ze = un("canvas")), ze.width = t.width, ze.height = t.height;
      const i = ze.getContext("2d");
      t instanceof ImageData ? i.putImageData(t, 0, 0) : i.drawImage(t, 0, 0, t.width, t.height), s = ze;
    }
    return s.toDataURL(e);
  }
  /**
   * Converts the given sRGB image data to linear color space.
   *
   * @param {(HTMLImageElement|HTMLCanvasElement|ImageBitmap|Object)} image - The image object.
   * @return {HTMLCanvasElement|Object} The converted image.
   */
  static sRGBToLinear(t) {
    if (typeof HTMLImageElement < "u" && t instanceof HTMLImageElement || typeof HTMLCanvasElement < "u" && t instanceof HTMLCanvasElement || typeof ImageBitmap < "u" && t instanceof ImageBitmap) {
      const e = un("canvas");
      e.width = t.width, e.height = t.height;
      const s = e.getContext("2d");
      s.drawImage(t, 0, 0, t.width, t.height);
      const i = s.getImageData(0, 0, t.width, t.height), n = i.data;
      for (let o = 0; o < n.length; o++)
        n[o] = Ht(n[o] / 255) * 255;
      return s.putImageData(i, 0, 0), e;
    } else if (t.data) {
      const e = t.data.slice(0);
      for (let s = 0; s < e.length; s++)
        e instanceof Uint8Array || e instanceof Uint8ClampedArray ? e[s] = Math.floor(Ht(e[s] / 255) * 255) : e[s] = Ht(e[s]);
      return {
        data: e,
        width: t.width,
        height: t.height
      };
    } else
      return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."), t;
  }
}
let $r = 0;
class Qr {
  /**
   * Constructs a new video texture.
   *
   * @param {any} [data=null] - The data definition of a texture.
   */
  constructor(t = null) {
    this.isSource = !0, Object.defineProperty(this, "id", { value: $r++ }), this.uuid = qe(), this.data = t, this.dataReady = !0, this.version = 0;
  }
  /**
   * When the property is set to `true`, the engine allocates the memory
   * for the texture (if necessary) and triggers the actual texture upload
   * to the GPU next time the source is used.
   *
   * @type {boolean}
   * @default false
   * @param {boolean} value
   */
  set needsUpdate(t) {
    t === !0 && this.version++;
  }
  /**
   * Serializes the source into JSON.
   *
   * @param {?(Object|string)} meta - An optional value holding meta information about the serialization.
   * @return {Object} A JSON object representing the serialized source.
   * @see {@link ObjectLoader#parse}
   */
  toJSON(t) {
    const e = t === void 0 || typeof t == "string";
    if (!e && t.images[this.uuid] !== void 0)
      return t.images[this.uuid];
    const s = {
      uuid: this.uuid,
      url: ""
    }, i = this.data;
    if (i !== null) {
      let n;
      if (Array.isArray(i)) {
        n = [];
        for (let o = 0, a = i.length; o < a; o++)
          i[o].isDataTexture ? n.push(ri(i[o].image)) : n.push(ri(i[o]));
      } else
        n = ri(i);
      s.url = n;
    }
    return e || (t.images[this.uuid] = s), s;
  }
}
function ri(r) {
  return typeof HTMLImageElement < "u" && r instanceof HTMLImageElement || typeof HTMLCanvasElement < "u" && r instanceof HTMLCanvasElement || typeof ImageBitmap < "u" && r instanceof ImageBitmap ? Yr.getDataURL(r) : r.data ? {
    data: Array.from(r.data),
    width: r.width,
    height: r.height,
    type: r.data.constructor.name
  } : (console.warn("THREE.Texture: Unable to serialize Texture."), {});
}
let jr = 0;
class xe extends Ws {
  /**
   * Constructs a new texture.
   *
   * @param {?Object} [image=Texture.DEFAULT_IMAGE] - The image holding the texture data.
   * @param {number} [mapping=Texture.DEFAULT_MAPPING] - The texture mapping.
   * @param {number} [wrapS=ClampToEdgeWrapping] - The wrapS value.
   * @param {number} [wrapT=ClampToEdgeWrapping] - The wrapT value.
   * @param {number} [magFilter=LinearFilter] - The mag filter value.
   * @param {number} [minFilter=LinearMipmapLinearFilter] - The min filter value.
   * @param {number} [format=RGBAFormat] - The texture format.
   * @param {number} [type=UnsignedByteType] - The texture type.
   * @param {number} [anisotropy=Texture.DEFAULT_ANISOTROPY] - The anisotropy value.
   * @param {string} [colorSpace=NoColorSpace] - The color space.
   */
  constructor(t = xe.DEFAULT_IMAGE, e = xe.DEFAULT_MAPPING, s = 1001, i = 1001, n = 1006, o = 1008, a = 1023, h = 1009, l = xe.DEFAULT_ANISOTROPY, c = Hn) {
    super(), this.isTexture = !0, Object.defineProperty(this, "id", { value: jr++ }), this.uuid = qe(), this.name = "", this.source = new Qr(t), this.mipmaps = [], this.mapping = e, this.channel = 0, this.wrapS = s, this.wrapT = i, this.magFilter = n, this.minFilter = o, this.anisotropy = l, this.format = a, this.internalFormat = null, this.type = h, this.offset = new L(0, 0), this.repeat = new L(1, 1), this.center = new L(0, 0), this.rotation = 0, this.matrixAutoUpdate = !0, this.matrix = new ae(), this.generateMipmaps = !0, this.premultiplyAlpha = !1, this.flipY = !0, this.unpackAlignment = 4, this.colorSpace = c, this.userData = {}, this.version = 0, this.onUpdate = null, this.renderTarget = null, this.isRenderTargetTexture = !1, this.pmremVersion = 0;
  }
  /**
   * The image object holding the texture data.
   *
   * @type {?Object}
   */
  get image() {
    return this.source.data;
  }
  set image(t = null) {
    this.source.data = t;
  }
  /**
   * Updates the texture transformation matrix from the from the properties {@link Texture#offset},
   * {@link Texture#repeat}, {@link Texture#rotation}, and {@link Texture#center}.
   */
  updateMatrix() {
    this.matrix.setUvTransform(this.offset.x, this.offset.y, this.repeat.x, this.repeat.y, this.rotation, this.center.x, this.center.y);
  }
  /**
   * Returns a new texture with copied values from this instance.
   *
   * @return {Texture} A clone of this instance.
   */
  clone() {
    return new this.constructor().copy(this);
  }
  /**
   * Copies the values of the given texture to this instance.
   *
   * @param {Texture} source - The texture to copy.
   * @return {Texture} A reference to this instance.
   */
  copy(t) {
    return this.name = t.name, this.source = t.source, this.mipmaps = t.mipmaps.slice(0), this.mapping = t.mapping, this.channel = t.channel, this.wrapS = t.wrapS, this.wrapT = t.wrapT, this.magFilter = t.magFilter, this.minFilter = t.minFilter, this.anisotropy = t.anisotropy, this.format = t.format, this.internalFormat = t.internalFormat, this.type = t.type, this.offset.copy(t.offset), this.repeat.copy(t.repeat), this.center.copy(t.center), this.rotation = t.rotation, this.matrixAutoUpdate = t.matrixAutoUpdate, this.matrix.copy(t.matrix), this.generateMipmaps = t.generateMipmaps, this.premultiplyAlpha = t.premultiplyAlpha, this.flipY = t.flipY, this.unpackAlignment = t.unpackAlignment, this.colorSpace = t.colorSpace, this.renderTarget = t.renderTarget, this.isRenderTargetTexture = t.isRenderTargetTexture, this.userData = JSON.parse(JSON.stringify(t.userData)), this.needsUpdate = !0, this;
  }
  /**
   * Serializes the texture into JSON.
   *
   * @param {?(Object|string)} meta - An optional value holding meta information about the serialization.
   * @return {Object} A JSON object representing the serialized texture.
   * @see {@link ObjectLoader#parse}
   */
  toJSON(t) {
    const e = t === void 0 || typeof t == "string";
    if (!e && t.textures[this.uuid] !== void 0)
      return t.textures[this.uuid];
    const s = {
      metadata: {
        version: 4.6,
        type: "Texture",
        generator: "Texture.toJSON"
      },
      uuid: this.uuid,
      name: this.name,
      image: this.source.toJSON(t).uuid,
      mapping: this.mapping,
      channel: this.channel,
      repeat: [this.repeat.x, this.repeat.y],
      offset: [this.offset.x, this.offset.y],
      center: [this.center.x, this.center.y],
      rotation: this.rotation,
      wrap: [this.wrapS, this.wrapT],
      format: this.format,
      internalFormat: this.internalFormat,
      type: this.type,
      colorSpace: this.colorSpace,
      minFilter: this.minFilter,
      magFilter: this.magFilter,
      anisotropy: this.anisotropy,
      flipY: this.flipY,
      generateMipmaps: this.generateMipmaps,
      premultiplyAlpha: this.premultiplyAlpha,
      unpackAlignment: this.unpackAlignment
    };
    return Object.keys(this.userData).length > 0 && (s.userData = this.userData), e || (t.textures[this.uuid] = s), s;
  }
  /**
   * Frees the GPU-related resources allocated by this instance. Call this
   * method whenever this instance is no longer used in your app.
   *
   * @fires Texture#dispose
   */
  dispose() {
    this.dispatchEvent({ type: "dispose" });
  }
  /**
   * Transforms the given uv vector with the textures uv transformation matrix.
   *
   * @param {Vector2} uv - The uv vector.
   * @return {Vector2} The transformed uv vector.
   */
  transformUv(t) {
    if (this.mapping !== 300) return t;
    if (t.applyMatrix3(this.matrix), t.x < 0 || t.x > 1)
      switch (this.wrapS) {
        case 1e3:
          t.x = t.x - Math.floor(t.x);
          break;
        case 1001:
          t.x = t.x < 0 ? 0 : 1;
          break;
        case 1002:
          Math.abs(Math.floor(t.x) % 2) === 1 ? t.x = Math.ceil(t.x) - t.x : t.x = t.x - Math.floor(t.x);
          break;
      }
    if (t.y < 0 || t.y > 1)
      switch (this.wrapT) {
        case 1e3:
          t.y = t.y - Math.floor(t.y);
          break;
        case 1001:
          t.y = t.y < 0 ? 0 : 1;
          break;
        case 1002:
          Math.abs(Math.floor(t.y) % 2) === 1 ? t.y = Math.ceil(t.y) - t.y : t.y = t.y - Math.floor(t.y);
          break;
      }
    return this.flipY && (t.y = 1 - t.y), t;
  }
  /**
   * Setting this property to `true` indicates the engine the texture
   * must be updated in the next render. This triggers a texture upload
   * to the GPU and ensures correct texture parameter configuration.
   *
   * @type {boolean}
   * @default false
   * @param {boolean} value
   */
  set needsUpdate(t) {
    t === !0 && (this.version++, this.source.needsUpdate = !0);
  }
  /**
   * Setting this property to `true` indicates the engine the PMREM
   * must be regenerated.
   *
   * @type {boolean}
   * @default false
   * @param {boolean} value
   */
  set needsPMREMUpdate(t) {
    t === !0 && this.pmremVersion++;
  }
}
xe.DEFAULT_IMAGE = null;
xe.DEFAULT_MAPPING = 300;
xe.DEFAULT_ANISOTROPY = 1;
class cs {
  /**
   * Constructs a new 4D vector.
   *
   * @param {number} [x=0] - The x value of this vector.
   * @param {number} [y=0] - The y value of this vector.
   * @param {number} [z=0] - The z value of this vector.
   * @param {number} [w=1] - The w value of this vector.
   */
  constructor(t = 0, e = 0, s = 0, i = 1) {
    cs.prototype.isVector4 = !0, this.x = t, this.y = e, this.z = s, this.w = i;
  }
  /**
   * Alias for {@link Vector4#z}.
   *
   * @type {number}
   */
  get width() {
    return this.z;
  }
  set width(t) {
    this.z = t;
  }
  /**
   * Alias for {@link Vector4#w}.
   *
   * @type {number}
   */
  get height() {
    return this.w;
  }
  set height(t) {
    this.w = t;
  }
  /**
   * Sets the vector components.
   *
   * @param {number} x - The value of the x component.
   * @param {number} y - The value of the y component.
   * @param {number} z - The value of the z component.
   * @param {number} w - The value of the w component.
   * @return {Vector4} A reference to this vector.
   */
  set(t, e, s, i) {
    return this.x = t, this.y = e, this.z = s, this.w = i, this;
  }
  /**
   * Sets the vector components to the same value.
   *
   * @param {number} scalar - The value to set for all vector components.
   * @return {Vector4} A reference to this vector.
   */
  setScalar(t) {
    return this.x = t, this.y = t, this.z = t, this.w = t, this;
  }
  /**
   * Sets the vector's x component to the given value
   *
   * @param {number} x - The value to set.
   * @return {Vector4} A reference to this vector.
   */
  setX(t) {
    return this.x = t, this;
  }
  /**
   * Sets the vector's y component to the given value
   *
   * @param {number} y - The value to set.
   * @return {Vector4} A reference to this vector.
   */
  setY(t) {
    return this.y = t, this;
  }
  /**
   * Sets the vector's z component to the given value
   *
   * @param {number} z - The value to set.
   * @return {Vector4} A reference to this vector.
   */
  setZ(t) {
    return this.z = t, this;
  }
  /**
   * Sets the vector's w component to the given value
   *
   * @param {number} w - The value to set.
   * @return {Vector4} A reference to this vector.
   */
  setW(t) {
    return this.w = t, this;
  }
  /**
   * Allows to set a vector component with an index.
   *
   * @param {number} index - The component index. `0` equals to x, `1` equals to y,
   * `2` equals to z, `3` equals to w.
   * @param {number} value - The value to set.
   * @return {Vector4} A reference to this vector.
   */
  setComponent(t, e) {
    switch (t) {
      case 0:
        this.x = e;
        break;
      case 1:
        this.y = e;
        break;
      case 2:
        this.z = e;
        break;
      case 3:
        this.w = e;
        break;
      default:
        throw new Error("index is out of range: " + t);
    }
    return this;
  }
  /**
   * Returns the value of the vector component which matches the given index.
   *
   * @param {number} index - The component index. `0` equals to x, `1` equals to y,
   * `2` equals to z, `3` equals to w.
   * @return {number} A vector component value.
   */
  getComponent(t) {
    switch (t) {
      case 0:
        return this.x;
      case 1:
        return this.y;
      case 2:
        return this.z;
      case 3:
        return this.w;
      default:
        throw new Error("index is out of range: " + t);
    }
  }
  /**
   * Returns a new vector with copied values from this instance.
   *
   * @return {Vector4} A clone of this instance.
   */
  clone() {
    return new this.constructor(this.x, this.y, this.z, this.w);
  }
  /**
   * Copies the values of the given vector to this instance.
   *
   * @param {Vector3|Vector4} v - The vector to copy.
   * @return {Vector4} A reference to this vector.
   */
  copy(t) {
    return this.x = t.x, this.y = t.y, this.z = t.z, this.w = t.w !== void 0 ? t.w : 1, this;
  }
  /**
   * Adds the given vector to this instance.
   *
   * @param {Vector4} v - The vector to add.
   * @return {Vector4} A reference to this vector.
   */
  add(t) {
    return this.x += t.x, this.y += t.y, this.z += t.z, this.w += t.w, this;
  }
  /**
   * Adds the given scalar value to all components of this instance.
   *
   * @param {number} s - The scalar to add.
   * @return {Vector4} A reference to this vector.
   */
  addScalar(t) {
    return this.x += t, this.y += t, this.z += t, this.w += t, this;
  }
  /**
   * Adds the given vectors and stores the result in this instance.
   *
   * @param {Vector4} a - The first vector.
   * @param {Vector4} b - The second vector.
   * @return {Vector4} A reference to this vector.
   */
  addVectors(t, e) {
    return this.x = t.x + e.x, this.y = t.y + e.y, this.z = t.z + e.z, this.w = t.w + e.w, this;
  }
  /**
   * Adds the given vector scaled by the given factor to this instance.
   *
   * @param {Vector4} v - The vector.
   * @param {number} s - The factor that scales `v`.
   * @return {Vector4} A reference to this vector.
   */
  addScaledVector(t, e) {
    return this.x += t.x * e, this.y += t.y * e, this.z += t.z * e, this.w += t.w * e, this;
  }
  /**
   * Subtracts the given vector from this instance.
   *
   * @param {Vector4} v - The vector to subtract.
   * @return {Vector4} A reference to this vector.
   */
  sub(t) {
    return this.x -= t.x, this.y -= t.y, this.z -= t.z, this.w -= t.w, this;
  }
  /**
   * Subtracts the given scalar value from all components of this instance.
   *
   * @param {number} s - The scalar to subtract.
   * @return {Vector4} A reference to this vector.
   */
  subScalar(t) {
    return this.x -= t, this.y -= t, this.z -= t, this.w -= t, this;
  }
  /**
   * Subtracts the given vectors and stores the result in this instance.
   *
   * @param {Vector4} a - The first vector.
   * @param {Vector4} b - The second vector.
   * @return {Vector4} A reference to this vector.
   */
  subVectors(t, e) {
    return this.x = t.x - e.x, this.y = t.y - e.y, this.z = t.z - e.z, this.w = t.w - e.w, this;
  }
  /**
   * Multiplies the given vector with this instance.
   *
   * @param {Vector4} v - The vector to multiply.
   * @return {Vector4} A reference to this vector.
   */
  multiply(t) {
    return this.x *= t.x, this.y *= t.y, this.z *= t.z, this.w *= t.w, this;
  }
  /**
   * Multiplies the given scalar value with all components of this instance.
   *
   * @param {number} scalar - The scalar to multiply.
   * @return {Vector4} A reference to this vector.
   */
  multiplyScalar(t) {
    return this.x *= t, this.y *= t, this.z *= t, this.w *= t, this;
  }
  /**
   * Multiplies this vector with the given 4x4 matrix.
   *
   * @param {Matrix4} m - The 4x4 matrix.
   * @return {Vector4} A reference to this vector.
   */
  applyMatrix4(t) {
    const e = this.x, s = this.y, i = this.z, n = this.w, o = t.elements;
    return this.x = o[0] * e + o[4] * s + o[8] * i + o[12] * n, this.y = o[1] * e + o[5] * s + o[9] * i + o[13] * n, this.z = o[2] * e + o[6] * s + o[10] * i + o[14] * n, this.w = o[3] * e + o[7] * s + o[11] * i + o[15] * n, this;
  }
  /**
   * Divides this instance by the given vector.
   *
   * @param {Vector4} v - The vector to divide.
   * @return {Vector4} A reference to this vector.
   */
  divide(t) {
    return this.x /= t.x, this.y /= t.y, this.z /= t.z, this.w /= t.w, this;
  }
  /**
   * Divides this vector by the given scalar.
   *
   * @param {number} scalar - The scalar to divide.
   * @return {Vector4} A reference to this vector.
   */
  divideScalar(t) {
    return this.multiplyScalar(1 / t);
  }
  /**
   * Sets the x, y and z components of this
   * vector to the quaternion's axis and w to the angle.
   *
   * @param {Quaternion} q - The Quaternion to set.
   * @return {Vector4} A reference to this vector.
   */
  setAxisAngleFromQuaternion(t) {
    this.w = 2 * Math.acos(t.w);
    const e = Math.sqrt(1 - t.w * t.w);
    return e < 1e-4 ? (this.x = 1, this.y = 0, this.z = 0) : (this.x = t.x / e, this.y = t.y / e, this.z = t.z / e), this;
  }
  /**
   * Sets the x, y and z components of this
   * vector to the axis of rotation and w to the angle.
   *
   * @param {Matrix4} m - A 4x4 matrix of which the upper left 3x3 matrix is a pure rotation matrix.
   * @return {Vector4} A reference to this vector.
   */
  setAxisAngleFromRotationMatrix(t) {
    let e, s, i, n;
    const h = t.elements, l = h[0], c = h[4], u = h[8], d = h[1], p = h[5], f = h[9], y = h[2], x = h[6], b = h[10];
    if (Math.abs(c - d) < 0.01 && Math.abs(u - y) < 0.01 && Math.abs(f - x) < 0.01) {
      if (Math.abs(c + d) < 0.1 && Math.abs(u + y) < 0.1 && Math.abs(f + x) < 0.1 && Math.abs(l + p + b - 3) < 0.1)
        return this.set(1, 0, 0, 0), this;
      e = Math.PI;
      const w = (l + 1) / 2, A = (p + 1) / 2, I = (b + 1) / 2, G = (c + d) / 4, S = (u + y) / 4, T = (f + x) / 4;
      return w > A && w > I ? w < 0.01 ? (s = 0, i = 0.707106781, n = 0.707106781) : (s = Math.sqrt(w), i = G / s, n = S / s) : A > I ? A < 0.01 ? (s = 0.707106781, i = 0, n = 0.707106781) : (i = Math.sqrt(A), s = G / i, n = T / i) : I < 0.01 ? (s = 0.707106781, i = 0.707106781, n = 0) : (n = Math.sqrt(I), s = S / n, i = T / n), this.set(s, i, n, e), this;
    }
    let z = Math.sqrt((x - f) * (x - f) + (u - y) * (u - y) + (d - c) * (d - c));
    return Math.abs(z) < 1e-3 && (z = 1), this.x = (x - f) / z, this.y = (u - y) / z, this.z = (d - c) / z, this.w = Math.acos((l + p + b - 1) / 2), this;
  }
  /**
   * Sets the vector components to the position elements of the
   * given transformation matrix.
   *
   * @param {Matrix4} m - The 4x4 matrix.
   * @return {Vector4} A reference to this vector.
   */
  setFromMatrixPosition(t) {
    const e = t.elements;
    return this.x = e[12], this.y = e[13], this.z = e[14], this.w = e[15], this;
  }
  /**
   * If this vector's x, y, z or w value is greater than the given vector's x, y, z or w
   * value, replace that value with the corresponding min value.
   *
   * @param {Vector4} v - The vector.
   * @return {Vector4} A reference to this vector.
   */
  min(t) {
    return this.x = Math.min(this.x, t.x), this.y = Math.min(this.y, t.y), this.z = Math.min(this.z, t.z), this.w = Math.min(this.w, t.w), this;
  }
  /**
   * If this vector's x, y, z or w value is less than the given vector's x, y, z or w
   * value, replace that value with the corresponding max value.
   *
   * @param {Vector4} v - The vector.
   * @return {Vector4} A reference to this vector.
   */
  max(t) {
    return this.x = Math.max(this.x, t.x), this.y = Math.max(this.y, t.y), this.z = Math.max(this.z, t.z), this.w = Math.max(this.w, t.w), this;
  }
  /**
   * If this vector's x, y, z or w value is greater than the max vector's x, y, z or w
   * value, it is replaced by the corresponding value.
   * If this vector's x, y, z or w value is less than the min vector's x, y, z or w value,
   * it is replaced by the corresponding value.
   *
   * @param {Vector4} min - The minimum x, y and z values.
   * @param {Vector4} max - The maximum x, y and z values in the desired range.
   * @return {Vector4} A reference to this vector.
   */
  clamp(t, e) {
    return this.x = H(this.x, t.x, e.x), this.y = H(this.y, t.y, e.y), this.z = H(this.z, t.z, e.z), this.w = H(this.w, t.w, e.w), this;
  }
  /**
   * If this vector's x, y, z or w values are greater than the max value, they are
   * replaced by the max value.
   * If this vector's x, y, z or w values are less than the min value, they are
   * replaced by the min value.
   *
   * @param {number} minVal - The minimum value the components will be clamped to.
   * @param {number} maxVal - The maximum value the components will be clamped to.
   * @return {Vector4} A reference to this vector.
   */
  clampScalar(t, e) {
    return this.x = H(this.x, t, e), this.y = H(this.y, t, e), this.z = H(this.z, t, e), this.w = H(this.w, t, e), this;
  }
  /**
   * If this vector's length is greater than the max value, it is replaced by
   * the max value.
   * If this vector's length is less than the min value, it is replaced by the
   * min value.
   *
   * @param {number} min - The minimum value the vector length will be clamped to.
   * @param {number} max - The maximum value the vector length will be clamped to.
   * @return {Vector4} A reference to this vector.
   */
  clampLength(t, e) {
    const s = this.length();
    return this.divideScalar(s || 1).multiplyScalar(H(s, t, e));
  }
  /**
   * The components of this vector are rounded down to the nearest integer value.
   *
   * @return {Vector4} A reference to this vector.
   */
  floor() {
    return this.x = Math.floor(this.x), this.y = Math.floor(this.y), this.z = Math.floor(this.z), this.w = Math.floor(this.w), this;
  }
  /**
   * The components of this vector are rounded up to the nearest integer value.
   *
   * @return {Vector4} A reference to this vector.
   */
  ceil() {
    return this.x = Math.ceil(this.x), this.y = Math.ceil(this.y), this.z = Math.ceil(this.z), this.w = Math.ceil(this.w), this;
  }
  /**
   * The components of this vector are rounded to the nearest integer value
   *
   * @return {Vector4} A reference to this vector.
   */
  round() {
    return this.x = Math.round(this.x), this.y = Math.round(this.y), this.z = Math.round(this.z), this.w = Math.round(this.w), this;
  }
  /**
   * The components of this vector are rounded towards zero (up if negative,
   * down if positive) to an integer value.
   *
   * @return {Vector4} A reference to this vector.
   */
  roundToZero() {
    return this.x = Math.trunc(this.x), this.y = Math.trunc(this.y), this.z = Math.trunc(this.z), this.w = Math.trunc(this.w), this;
  }
  /**
   * Inverts this vector - i.e. sets x = -x, y = -y, z = -z, w = -w.
   *
   * @return {Vector4} A reference to this vector.
   */
  negate() {
    return this.x = -this.x, this.y = -this.y, this.z = -this.z, this.w = -this.w, this;
  }
  /**
   * Calculates the dot product of the given vector with this instance.
   *
   * @param {Vector4} v - The vector to compute the dot product with.
   * @return {number} The result of the dot product.
   */
  dot(t) {
    return this.x * t.x + this.y * t.y + this.z * t.z + this.w * t.w;
  }
  /**
   * Computes the square of the Euclidean length (straight-line length) from
   * (0, 0, 0, 0) to (x, y, z, w). If you are comparing the lengths of vectors, you should
   * compare the length squared instead as it is slightly more efficient to calculate.
   *
   * @return {number} The square length of this vector.
   */
  lengthSq() {
    return this.x * this.x + this.y * this.y + this.z * this.z + this.w * this.w;
  }
  /**
   * Computes the  Euclidean length (straight-line length) from (0, 0, 0, 0) to (x, y, z, w).
   *
   * @return {number} The length of this vector.
   */
  length() {
    return Math.sqrt(this.x * this.x + this.y * this.y + this.z * this.z + this.w * this.w);
  }
  /**
   * Computes the Manhattan length of this vector.
   *
   * @return {number} The length of this vector.
   */
  manhattanLength() {
    return Math.abs(this.x) + Math.abs(this.y) + Math.abs(this.z) + Math.abs(this.w);
  }
  /**
   * Converts this vector to a unit vector - that is, sets it equal to a vector
   * with the same direction as this one, but with a vector length of `1`.
   *
   * @return {Vector4} A reference to this vector.
   */
  normalize() {
    return this.divideScalar(this.length() || 1);
  }
  /**
   * Sets this vector to a vector with the same direction as this one, but
   * with the specified length.
   *
   * @param {number} length - The new length of this vector.
   * @return {Vector4} A reference to this vector.
   */
  setLength(t) {
    return this.normalize().multiplyScalar(t);
  }
  /**
   * Linearly interpolates between the given vector and this instance, where
   * alpha is the percent distance along the line - alpha = 0 will be this
   * vector, and alpha = 1 will be the given one.
   *
   * @param {Vector4} v - The vector to interpolate towards.
   * @param {number} alpha - The interpolation factor, typically in the closed interval `[0, 1]`.
   * @return {Vector4} A reference to this vector.
   */
  lerp(t, e) {
    return this.x += (t.x - this.x) * e, this.y += (t.y - this.y) * e, this.z += (t.z - this.z) * e, this.w += (t.w - this.w) * e, this;
  }
  /**
   * Linearly interpolates between the given vectors, where alpha is the percent
   * distance along the line - alpha = 0 will be first vector, and alpha = 1 will
   * be the second one. The result is stored in this instance.
   *
   * @param {Vector4} v1 - The first vector.
   * @param {Vector4} v2 - The second vector.
   * @param {number} alpha - The interpolation factor, typically in the closed interval `[0, 1]`.
   * @return {Vector4} A reference to this vector.
   */
  lerpVectors(t, e, s) {
    return this.x = t.x + (e.x - t.x) * s, this.y = t.y + (e.y - t.y) * s, this.z = t.z + (e.z - t.z) * s, this.w = t.w + (e.w - t.w) * s, this;
  }
  /**
   * Returns `true` if this vector is equal with the given one.
   *
   * @param {Vector4} v - The vector to test for equality.
   * @return {boolean} Whether this vector is equal with the given one.
   */
  equals(t) {
    return t.x === this.x && t.y === this.y && t.z === this.z && t.w === this.w;
  }
  /**
   * Sets this vector's x value to be `array[ offset ]`, y value to be `array[ offset + 1 ]`,
   * z value to be `array[ offset + 2 ]`, w value to be `array[ offset + 3 ]`.
   *
   * @param {Array<number>} array - An array holding the vector component values.
   * @param {number} [offset=0] - The offset into the array.
   * @return {Vector4} A reference to this vector.
   */
  fromArray(t, e = 0) {
    return this.x = t[e], this.y = t[e + 1], this.z = t[e + 2], this.w = t[e + 3], this;
  }
  /**
   * Writes the components of this vector to the given array. If no array is provided,
   * the method returns a new instance.
   *
   * @param {Array<number>} [array=[]] - The target array holding the vector components.
   * @param {number} [offset=0] - Index of the first element in the array.
   * @return {Array<number>} The vector components.
   */
  toArray(t = [], e = 0) {
    return t[e] = this.x, t[e + 1] = this.y, t[e + 2] = this.z, t[e + 3] = this.w, t;
  }
  /**
   * Sets the components of this vector from the given buffer attribute.
   *
   * @param {BufferAttribute} attribute - The buffer attribute holding vector data.
   * @param {number} index - The index into the attribute.
   * @return {Vector4} A reference to this vector.
   */
  fromBufferAttribute(t, e) {
    return this.x = t.getX(e), this.y = t.getY(e), this.z = t.getZ(e), this.w = t.getW(e), this;
  }
  /**
   * Sets each component of this vector to a pseudo-random value between `0` and
   * `1`, excluding `1`.
   *
   * @return {Vector4} A reference to this vector.
   */
  random() {
    return this.x = Math.random(), this.y = Math.random(), this.z = Math.random(), this.w = Math.random(), this;
  }
  *[Symbol.iterator]() {
    yield this.x, yield this.y, yield this.z, yield this.w;
  }
}
class ls {
  /**
   * Constructs a new quaternion.
   *
   * @param {number} [x=0] - The x value of this quaternion.
   * @param {number} [y=0] - The y value of this quaternion.
   * @param {number} [z=0] - The z value of this quaternion.
   * @param {number} [w=1] - The w value of this quaternion.
   */
  constructor(t = 0, e = 0, s = 0, i = 1) {
    this.isQuaternion = !0, this._x = t, this._y = e, this._z = s, this._w = i;
  }
  /**
   * Interpolates between two quaternions via SLERP. This implementation assumes the
   * quaternion data are managed  in flat arrays.
   *
   * @param {Array<number>} dst - The destination array.
   * @param {number} dstOffset - An offset into the destination array.
   * @param {Array<number>} src0 - The source array of the first quaternion.
   * @param {number} srcOffset0 - An offset into the first source array.
   * @param {Array<number>} src1 -  The source array of the second quaternion.
   * @param {number} srcOffset1 - An offset into the second source array.
   * @param {number} t - The interpolation factor in the range `[0,1]`.
   * @see {@link Quaternion#slerp}
   */
  static slerpFlat(t, e, s, i, n, o, a) {
    let h = s[i + 0], l = s[i + 1], c = s[i + 2], u = s[i + 3];
    const d = n[o + 0], p = n[o + 1], f = n[o + 2], y = n[o + 3];
    if (a === 0) {
      t[e + 0] = h, t[e + 1] = l, t[e + 2] = c, t[e + 3] = u;
      return;
    }
    if (a === 1) {
      t[e + 0] = d, t[e + 1] = p, t[e + 2] = f, t[e + 3] = y;
      return;
    }
    if (u !== y || h !== d || l !== p || c !== f) {
      let x = 1 - a;
      const b = h * d + l * p + c * f + u * y, z = b >= 0 ? 1 : -1, w = 1 - b * b;
      if (w > Number.EPSILON) {
        const I = Math.sqrt(w), G = Math.atan2(I, b * z);
        x = Math.sin(x * G) / I, a = Math.sin(a * G) / I;
      }
      const A = a * z;
      if (h = h * x + d * A, l = l * x + p * A, c = c * x + f * A, u = u * x + y * A, x === 1 - a) {
        const I = 1 / Math.sqrt(h * h + l * l + c * c + u * u);
        h *= I, l *= I, c *= I, u *= I;
      }
    }
    t[e] = h, t[e + 1] = l, t[e + 2] = c, t[e + 3] = u;
  }
  /**
   * Multiplies two quaternions. This implementation assumes the quaternion data are managed
   * in flat arrays.
   *
   * @param {Array<number>} dst - The destination array.
   * @param {number} dstOffset - An offset into the destination array.
   * @param {Array<number>} src0 - The source array of the first quaternion.
   * @param {number} srcOffset0 - An offset into the first source array.
   * @param {Array<number>} src1 -  The source array of the second quaternion.
   * @param {number} srcOffset1 - An offset into the second source array.
   * @return {Array<number>} The destination array.
   * @see {@link Quaternion#multiplyQuaternions}.
   */
  static multiplyQuaternionsFlat(t, e, s, i, n, o) {
    const a = s[i], h = s[i + 1], l = s[i + 2], c = s[i + 3], u = n[o], d = n[o + 1], p = n[o + 2], f = n[o + 3];
    return t[e] = a * f + c * u + h * p - l * d, t[e + 1] = h * f + c * d + l * u - a * p, t[e + 2] = l * f + c * p + a * d - h * u, t[e + 3] = c * f - a * u - h * d - l * p, t;
  }
  /**
   * The x value of this quaternion.
   *
   * @type {number}
   * @default 0
   */
  get x() {
    return this._x;
  }
  set x(t) {
    this._x = t, this._onChangeCallback();
  }
  /**
   * The y value of this quaternion.
   *
   * @type {number}
   * @default 0
   */
  get y() {
    return this._y;
  }
  set y(t) {
    this._y = t, this._onChangeCallback();
  }
  /**
   * The z value of this quaternion.
   *
   * @type {number}
   * @default 0
   */
  get z() {
    return this._z;
  }
  set z(t) {
    this._z = t, this._onChangeCallback();
  }
  /**
   * The w value of this quaternion.
   *
   * @type {number}
   * @default 1
   */
  get w() {
    return this._w;
  }
  set w(t) {
    this._w = t, this._onChangeCallback();
  }
  /**
   * Sets the quaternion components.
   *
   * @param {number} x - The x value of this quaternion.
   * @param {number} y - The y value of this quaternion.
   * @param {number} z - The z value of this quaternion.
   * @param {number} w - The w value of this quaternion.
   * @return {Quaternion} A reference to this quaternion.
   */
  set(t, e, s, i) {
    return this._x = t, this._y = e, this._z = s, this._w = i, this._onChangeCallback(), this;
  }
  /**
   * Returns a new quaternion with copied values from this instance.
   *
   * @return {Quaternion} A clone of this instance.
   */
  clone() {
    return new this.constructor(this._x, this._y, this._z, this._w);
  }
  /**
   * Copies the values of the given quaternion to this instance.
   *
   * @param {Quaternion} quaternion - The quaternion to copy.
   * @return {Quaternion} A reference to this quaternion.
   */
  copy(t) {
    return this._x = t.x, this._y = t.y, this._z = t.z, this._w = t.w, this._onChangeCallback(), this;
  }
  /**
   * Sets this quaternion from the rotation specified by the given
   * Euler angles.
   *
   * @param {Euler} euler - The Euler angles.
   * @param {boolean} [update=true] - Whether the internal `onChange` callback should be executed or not.
   * @return {Quaternion} A reference to this quaternion.
   */
  setFromEuler(t, e = !0) {
    const s = t._x, i = t._y, n = t._z, o = t._order, a = Math.cos, h = Math.sin, l = a(s / 2), c = a(i / 2), u = a(n / 2), d = h(s / 2), p = h(i / 2), f = h(n / 2);
    switch (o) {
      case "XYZ":
        this._x = d * c * u + l * p * f, this._y = l * p * u - d * c * f, this._z = l * c * f + d * p * u, this._w = l * c * u - d * p * f;
        break;
      case "YXZ":
        this._x = d * c * u + l * p * f, this._y = l * p * u - d * c * f, this._z = l * c * f - d * p * u, this._w = l * c * u + d * p * f;
        break;
      case "ZXY":
        this._x = d * c * u - l * p * f, this._y = l * p * u + d * c * f, this._z = l * c * f + d * p * u, this._w = l * c * u - d * p * f;
        break;
      case "ZYX":
        this._x = d * c * u - l * p * f, this._y = l * p * u + d * c * f, this._z = l * c * f - d * p * u, this._w = l * c * u + d * p * f;
        break;
      case "YZX":
        this._x = d * c * u + l * p * f, this._y = l * p * u + d * c * f, this._z = l * c * f - d * p * u, this._w = l * c * u - d * p * f;
        break;
      case "XZY":
        this._x = d * c * u - l * p * f, this._y = l * p * u - d * c * f, this._z = l * c * f + d * p * u, this._w = l * c * u + d * p * f;
        break;
      default:
        console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: " + o);
    }
    return e === !0 && this._onChangeCallback(), this;
  }
  /**
   * Sets this quaternion from the given axis and angle.
   *
   * @param {Vector3} axis - The normalized axis.
   * @param {number} angle - The angle in radians.
   * @return {Quaternion} A reference to this quaternion.
   */
  setFromAxisAngle(t, e) {
    const s = e / 2, i = Math.sin(s);
    return this._x = t.x * i, this._y = t.y * i, this._z = t.z * i, this._w = Math.cos(s), this._onChangeCallback(), this;
  }
  /**
   * Sets this quaternion from the given rotation matrix.
   *
   * @param {Matrix4} m - A 4x4 matrix of which the upper 3x3 of matrix is a pure rotation matrix (i.e. unscaled).
   * @return {Quaternion} A reference to this quaternion.
   */
  setFromRotationMatrix(t) {
    const e = t.elements, s = e[0], i = e[4], n = e[8], o = e[1], a = e[5], h = e[9], l = e[2], c = e[6], u = e[10], d = s + a + u;
    if (d > 0) {
      const p = 0.5 / Math.sqrt(d + 1);
      this._w = 0.25 / p, this._x = (c - h) * p, this._y = (n - l) * p, this._z = (o - i) * p;
    } else if (s > a && s > u) {
      const p = 2 * Math.sqrt(1 + s - a - u);
      this._w = (c - h) / p, this._x = 0.25 * p, this._y = (i + o) / p, this._z = (n + l) / p;
    } else if (a > u) {
      const p = 2 * Math.sqrt(1 + a - s - u);
      this._w = (n - l) / p, this._x = (i + o) / p, this._y = 0.25 * p, this._z = (h + c) / p;
    } else {
      const p = 2 * Math.sqrt(1 + u - s - a);
      this._w = (o - i) / p, this._x = (n + l) / p, this._y = (h + c) / p, this._z = 0.25 * p;
    }
    return this._onChangeCallback(), this;
  }
  /**
   * Sets this quaternion to the rotation required to rotate the direction vector
   * `vFrom` to the direction vector `vTo`.
   *
   * @param {Vector3} vFrom - The first (normalized) direction vector.
   * @param {Vector3} vTo - The second (normalized) direction vector.
   * @return {Quaternion} A reference to this quaternion.
   */
  setFromUnitVectors(t, e) {
    let s = t.dot(e) + 1;
    return s < Number.EPSILON ? (s = 0, Math.abs(t.x) > Math.abs(t.z) ? (this._x = -t.y, this._y = t.x, this._z = 0, this._w = s) : (this._x = 0, this._y = -t.z, this._z = t.y, this._w = s)) : (this._x = t.y * e.z - t.z * e.y, this._y = t.z * e.x - t.x * e.z, this._z = t.x * e.y - t.y * e.x, this._w = s), this.normalize();
  }
  /**
   * Returns the angle between this quaternion and the given one in radians.
   *
   * @param {Quaternion} q - The quaternion to compute the angle with.
   * @return {number} The angle in radians.
   */
  angleTo(t) {
    return 2 * Math.acos(Math.abs(H(this.dot(t), -1, 1)));
  }
  /**
   * Rotates this quaternion by a given angular step to the given quaternion.
   * The method ensures that the final quaternion will not overshoot `q`.
   *
   * @param {Quaternion} q - The target quaternion.
   * @param {number} step - The angular step in radians.
   * @return {Quaternion} A reference to this quaternion.
   */
  rotateTowards(t, e) {
    const s = this.angleTo(t);
    if (s === 0) return this;
    const i = Math.min(1, e / s);
    return this.slerp(t, i), this;
  }
  /**
   * Sets this quaternion to the identity quaternion; that is, to the
   * quaternion that represents "no rotation".
   *
   * @return {Quaternion} A reference to this quaternion.
   */
  identity() {
    return this.set(0, 0, 0, 1);
  }
  /**
   * Inverts this quaternion via {@link Quaternion#conjugate}. The
   * quaternion is assumed to have unit length.
   *
   * @return {Quaternion} A reference to this quaternion.
   */
  invert() {
    return this.conjugate();
  }
  /**
   * Returns the rotational conjugate of this quaternion. The conjugate of a
   * quaternion represents the same rotation in the opposite direction about
   * the rotational axis.
   *
   * @return {Quaternion} A reference to this quaternion.
   */
  conjugate() {
    return this._x *= -1, this._y *= -1, this._z *= -1, this._onChangeCallback(), this;
  }
  /**
   * Calculates the dot product of this quaternion and the given one.
   *
   * @param {Quaternion} v - The quaternion to compute the dot product with.
   * @return {number} The result of the dot product.
   */
  dot(t) {
    return this._x * t._x + this._y * t._y + this._z * t._z + this._w * t._w;
  }
  /**
   * Computes the squared Euclidean length (straight-line length) of this quaternion,
   * considered as a 4 dimensional vector. This can be useful if you are comparing the
   * lengths of two quaternions, as this is a slightly more efficient calculation than
   * {@link Quaternion#length}.
   *
   * @return {number} The squared Euclidean length.
   */
  lengthSq() {
    return this._x * this._x + this._y * this._y + this._z * this._z + this._w * this._w;
  }
  /**
   * Computes the Euclidean length (straight-line length) of this quaternion,
   * considered as a 4 dimensional vector.
   *
   * @return {number} The Euclidean length.
   */
  length() {
    return Math.sqrt(this._x * this._x + this._y * this._y + this._z * this._z + this._w * this._w);
  }
  /**
   * Normalizes this quaternion - that is, calculated the quaternion that performs
   * the same rotation as this one, but has a length equal to `1`.
   *
   * @return {Quaternion} A reference to this quaternion.
   */
  normalize() {
    let t = this.length();
    return t === 0 ? (this._x = 0, this._y = 0, this._z = 0, this._w = 1) : (t = 1 / t, this._x = this._x * t, this._y = this._y * t, this._z = this._z * t, this._w = this._w * t), this._onChangeCallback(), this;
  }
  /**
   * Multiplies this quaternion by the given one.
   *
   * @param {Quaternion} q - The quaternion.
   * @return {Quaternion} A reference to this quaternion.
   */
  multiply(t) {
    return this.multiplyQuaternions(this, t);
  }
  /**
   * Pre-multiplies this quaternion by the given one.
   *
   * @param {Quaternion} q - The quaternion.
   * @return {Quaternion} A reference to this quaternion.
   */
  premultiply(t) {
    return this.multiplyQuaternions(t, this);
  }
  /**
   * Multiplies the given quaternions and stores the result in this instance.
   *
   * @param {Quaternion} a - The first quaternion.
   * @param {Quaternion} b - The second quaternion.
   * @return {Quaternion} A reference to this quaternion.
   */
  multiplyQuaternions(t, e) {
    const s = t._x, i = t._y, n = t._z, o = t._w, a = e._x, h = e._y, l = e._z, c = e._w;
    return this._x = s * c + o * a + i * l - n * h, this._y = i * c + o * h + n * a - s * l, this._z = n * c + o * l + s * h - i * a, this._w = o * c - s * a - i * h - n * l, this._onChangeCallback(), this;
  }
  /**
   * Performs a spherical linear interpolation between quaternions.
   *
   * @param {Quaternion} qb - The target quaternion.
   * @param {number} t - The interpolation factor in the closed interval `[0, 1]`.
   * @return {Quaternion} A reference to this quaternion.
   */
  slerp(t, e) {
    if (e === 0) return this;
    if (e === 1) return this.copy(t);
    const s = this._x, i = this._y, n = this._z, o = this._w;
    let a = o * t._w + s * t._x + i * t._y + n * t._z;
    if (a < 0 ? (this._w = -t._w, this._x = -t._x, this._y = -t._y, this._z = -t._z, a = -a) : this.copy(t), a >= 1)
      return this._w = o, this._x = s, this._y = i, this._z = n, this;
    const h = 1 - a * a;
    if (h <= Number.EPSILON) {
      const p = 1 - e;
      return this._w = p * o + e * this._w, this._x = p * s + e * this._x, this._y = p * i + e * this._y, this._z = p * n + e * this._z, this.normalize(), this;
    }
    const l = Math.sqrt(h), c = Math.atan2(l, a), u = Math.sin((1 - e) * c) / l, d = Math.sin(e * c) / l;
    return this._w = o * u + this._w * d, this._x = s * u + this._x * d, this._y = i * u + this._y * d, this._z = n * u + this._z * d, this._onChangeCallback(), this;
  }
  /**
   * Performs a spherical linear interpolation between the given quaternions
   * and stores the result in this quaternion.
   *
   * @param {Quaternion} qa - The source quaternion.
   * @param {Quaternion} qb - The target quaternion.
   * @param {number} t - The interpolation factor in the closed interval `[0, 1]`.
   * @return {Quaternion} A reference to this quaternion.
   */
  slerpQuaternions(t, e, s) {
    return this.copy(t).slerp(e, s);
  }
  /**
   * Sets this quaternion to a uniformly random, normalized quaternion.
   *
   * @return {Quaternion} A reference to this quaternion.
   */
  random() {
    const t = 2 * Math.PI * Math.random(), e = 2 * Math.PI * Math.random(), s = Math.random(), i = Math.sqrt(1 - s), n = Math.sqrt(s);
    return this.set(
      i * Math.sin(t),
      i * Math.cos(t),
      n * Math.sin(e),
      n * Math.cos(e)
    );
  }
  /**
   * Returns `true` if this quaternion is equal with the given one.
   *
   * @param {Quaternion} quaternion - The quaternion to test for equality.
   * @return {boolean} Whether this quaternion is equal with the given one.
   */
  equals(t) {
    return t._x === this._x && t._y === this._y && t._z === this._z && t._w === this._w;
  }
  /**
   * Sets this quaternion's components from the given array.
   *
   * @param {Array<number>} array - An array holding the quaternion component values.
   * @param {number} [offset=0] - The offset into the array.
   * @return {Quaternion} A reference to this quaternion.
   */
  fromArray(t, e = 0) {
    return this._x = t[e], this._y = t[e + 1], this._z = t[e + 2], this._w = t[e + 3], this._onChangeCallback(), this;
  }
  /**
   * Writes the components of this quaternion to the given array. If no array is provided,
   * the method returns a new instance.
   *
   * @param {Array<number>} [array=[]] - The target array holding the quaternion components.
   * @param {number} [offset=0] - Index of the first element in the array.
   * @return {Array<number>} The quaternion components.
   */
  toArray(t = [], e = 0) {
    return t[e] = this._x, t[e + 1] = this._y, t[e + 2] = this._z, t[e + 3] = this._w, t;
  }
  /**
   * Sets the components of this quaternion from the given buffer attribute.
   *
   * @param {BufferAttribute} attribute - The buffer attribute holding quaternion data.
   * @param {number} index - The index into the attribute.
   * @return {Quaternion} A reference to this quaternion.
   */
  fromBufferAttribute(t, e) {
    return this._x = t.getX(e), this._y = t.getY(e), this._z = t.getZ(e), this._w = t.getW(e), this._onChangeCallback(), this;
  }
  /**
   * This methods defines the serialization result of this class. Returns the
   * numerical elements of this quaternion in an array of format `[x, y, z, w]`.
   *
   * @return {Array<number>} The serialized quaternion.
   */
  toJSON() {
    return this.toArray();
  }
  _onChange(t) {
    return this._onChangeCallback = t, this;
  }
  _onChangeCallback() {
  }
  *[Symbol.iterator]() {
    yield this._x, yield this._y, yield this._z, yield this._w;
  }
}
class M {
  /**
   * Constructs a new 3D vector.
   *
   * @param {number} [x=0] - The x value of this vector.
   * @param {number} [y=0] - The y value of this vector.
   * @param {number} [z=0] - The z value of this vector.
   */
  constructor(t = 0, e = 0, s = 0) {
    M.prototype.isVector3 = !0, this.x = t, this.y = e, this.z = s;
  }
  /**
   * Sets the vector components.
   *
   * @param {number} x - The value of the x component.
   * @param {number} y - The value of the y component.
   * @param {number} z - The value of the z component.
   * @return {Vector3} A reference to this vector.
   */
  set(t, e, s) {
    return s === void 0 && (s = this.z), this.x = t, this.y = e, this.z = s, this;
  }
  /**
   * Sets the vector components to the same value.
   *
   * @param {number} scalar - The value to set for all vector components.
   * @return {Vector3} A reference to this vector.
   */
  setScalar(t) {
    return this.x = t, this.y = t, this.z = t, this;
  }
  /**
   * Sets the vector's x component to the given value
   *
   * @param {number} x - The value to set.
   * @return {Vector3} A reference to this vector.
   */
  setX(t) {
    return this.x = t, this;
  }
  /**
   * Sets the vector's y component to the given value
   *
   * @param {number} y - The value to set.
   * @return {Vector3} A reference to this vector.
   */
  setY(t) {
    return this.y = t, this;
  }
  /**
   * Sets the vector's z component to the given value
   *
   * @param {number} z - The value to set.
   * @return {Vector3} A reference to this vector.
   */
  setZ(t) {
    return this.z = t, this;
  }
  /**
   * Allows to set a vector component with an index.
   *
   * @param {number} index - The component index. `0` equals to x, `1` equals to y, `2` equals to z.
   * @param {number} value - The value to set.
   * @return {Vector3} A reference to this vector.
   */
  setComponent(t, e) {
    switch (t) {
      case 0:
        this.x = e;
        break;
      case 1:
        this.y = e;
        break;
      case 2:
        this.z = e;
        break;
      default:
        throw new Error("index is out of range: " + t);
    }
    return this;
  }
  /**
   * Returns the value of the vector component which matches the given index.
   *
   * @param {number} index - The component index. `0` equals to x, `1` equals to y, `2` equals to z.
   * @return {number} A vector component value.
   */
  getComponent(t) {
    switch (t) {
      case 0:
        return this.x;
      case 1:
        return this.y;
      case 2:
        return this.z;
      default:
        throw new Error("index is out of range: " + t);
    }
  }
  /**
   * Returns a new vector with copied values from this instance.
   *
   * @return {Vector3} A clone of this instance.
   */
  clone() {
    return new this.constructor(this.x, this.y, this.z);
  }
  /**
   * Copies the values of the given vector to this instance.
   *
   * @param {Vector3} v - The vector to copy.
   * @return {Vector3} A reference to this vector.
   */
  copy(t) {
    return this.x = t.x, this.y = t.y, this.z = t.z, this;
  }
  /**
   * Adds the given vector to this instance.
   *
   * @param {Vector3} v - The vector to add.
   * @return {Vector3} A reference to this vector.
   */
  add(t) {
    return this.x += t.x, this.y += t.y, this.z += t.z, this;
  }
  /**
   * Adds the given scalar value to all components of this instance.
   *
   * @param {number} s - The scalar to add.
   * @return {Vector3} A reference to this vector.
   */
  addScalar(t) {
    return this.x += t, this.y += t, this.z += t, this;
  }
  /**
   * Adds the given vectors and stores the result in this instance.
   *
   * @param {Vector3} a - The first vector.
   * @param {Vector3} b - The second vector.
   * @return {Vector3} A reference to this vector.
   */
  addVectors(t, e) {
    return this.x = t.x + e.x, this.y = t.y + e.y, this.z = t.z + e.z, this;
  }
  /**
   * Adds the given vector scaled by the given factor to this instance.
   *
   * @param {Vector3|Vector4} v - The vector.
   * @param {number} s - The factor that scales `v`.
   * @return {Vector3} A reference to this vector.
   */
  addScaledVector(t, e) {
    return this.x += t.x * e, this.y += t.y * e, this.z += t.z * e, this;
  }
  /**
   * Subtracts the given vector from this instance.
   *
   * @param {Vector3} v - The vector to subtract.
   * @return {Vector3} A reference to this vector.
   */
  sub(t) {
    return this.x -= t.x, this.y -= t.y, this.z -= t.z, this;
  }
  /**
   * Subtracts the given scalar value from all components of this instance.
   *
   * @param {number} s - The scalar to subtract.
   * @return {Vector3} A reference to this vector.
   */
  subScalar(t) {
    return this.x -= t, this.y -= t, this.z -= t, this;
  }
  /**
   * Subtracts the given vectors and stores the result in this instance.
   *
   * @param {Vector3} a - The first vector.
   * @param {Vector3} b - The second vector.
   * @return {Vector3} A reference to this vector.
   */
  subVectors(t, e) {
    return this.x = t.x - e.x, this.y = t.y - e.y, this.z = t.z - e.z, this;
  }
  /**
   * Multiplies the given vector with this instance.
   *
   * @param {Vector3} v - The vector to multiply.
   * @return {Vector3} A reference to this vector.
   */
  multiply(t) {
    return this.x *= t.x, this.y *= t.y, this.z *= t.z, this;
  }
  /**
   * Multiplies the given scalar value with all components of this instance.
   *
   * @param {number} scalar - The scalar to multiply.
   * @return {Vector3} A reference to this vector.
   */
  multiplyScalar(t) {
    return this.x *= t, this.y *= t, this.z *= t, this;
  }
  /**
   * Multiplies the given vectors and stores the result in this instance.
   *
   * @param {Vector3} a - The first vector.
   * @param {Vector3} b - The second vector.
   * @return {Vector3} A reference to this vector.
   */
  multiplyVectors(t, e) {
    return this.x = t.x * e.x, this.y = t.y * e.y, this.z = t.z * e.z, this;
  }
  /**
   * Applies the given Euler rotation to this vector.
   *
   * @param {Euler} euler - The Euler angles.
   * @return {Vector3} A reference to this vector.
   */
  applyEuler(t) {
    return this.applyQuaternion(fn.setFromEuler(t));
  }
  /**
   * Applies a rotation specified by an axis and an angle to this vector.
   *
   * @param {Vector3} axis - A normalized vector representing the rotation axis.
   * @param {number} angle - The angle in radians.
   * @return {Vector3} A reference to this vector.
   */
  applyAxisAngle(t, e) {
    return this.applyQuaternion(fn.setFromAxisAngle(t, e));
  }
  /**
   * Multiplies this vector with the given 3x3 matrix.
   *
   * @param {Matrix3} m - The 3x3 matrix.
   * @return {Vector3} A reference to this vector.
   */
  applyMatrix3(t) {
    const e = this.x, s = this.y, i = this.z, n = t.elements;
    return this.x = n[0] * e + n[3] * s + n[6] * i, this.y = n[1] * e + n[4] * s + n[7] * i, this.z = n[2] * e + n[5] * s + n[8] * i, this;
  }
  /**
   * Multiplies this vector by the given normal matrix and normalizes
   * the result.
   *
   * @param {Matrix3} m - The normal matrix.
   * @return {Vector3} A reference to this vector.
   */
  applyNormalMatrix(t) {
    return this.applyMatrix3(t).normalize();
  }
  /**
   * Multiplies this vector (with an implicit 1 in the 4th dimension) by m, and
   * divides by perspective.
   *
   * @param {Matrix4} m - The matrix to apply.
   * @return {Vector3} A reference to this vector.
   */
  applyMatrix4(t) {
    const e = this.x, s = this.y, i = this.z, n = t.elements, o = 1 / (n[3] * e + n[7] * s + n[11] * i + n[15]);
    return this.x = (n[0] * e + n[4] * s + n[8] * i + n[12]) * o, this.y = (n[1] * e + n[5] * s + n[9] * i + n[13]) * o, this.z = (n[2] * e + n[6] * s + n[10] * i + n[14]) * o, this;
  }
  /**
   * Applies the given Quaternion to this vector.
   *
   * @param {Quaternion} q - The Quaternion.
   * @return {Vector3} A reference to this vector.
   */
  applyQuaternion(t) {
    const e = this.x, s = this.y, i = this.z, n = t.x, o = t.y, a = t.z, h = t.w, l = 2 * (o * i - a * s), c = 2 * (a * e - n * i), u = 2 * (n * s - o * e);
    return this.x = e + h * l + o * u - a * c, this.y = s + h * c + a * l - n * u, this.z = i + h * u + n * c - o * l, this;
  }
  /**
   * Projects this vector from world space into the camera's normalized
   * device coordinate (NDC) space.
   *
   * @param {Camera} camera - The camera.
   * @return {Vector3} A reference to this vector.
   */
  project(t) {
    return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix);
  }
  /**
   * Unprojects this vector from the camera's normalized device coordinate (NDC)
   * space into world space.
   *
   * @param {Camera} camera - The camera.
   * @return {Vector3} A reference to this vector.
   */
  unproject(t) {
    return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld);
  }
  /**
   * Transforms the direction of this vector by a matrix (the upper left 3 x 3
   * subset of the given 4x4 matrix and then normalizes the result.
   *
   * @param {Matrix4} m - The matrix.
   * @return {Vector3} A reference to this vector.
   */
  transformDirection(t) {
    const e = this.x, s = this.y, i = this.z, n = t.elements;
    return this.x = n[0] * e + n[4] * s + n[8] * i, this.y = n[1] * e + n[5] * s + n[9] * i, this.z = n[2] * e + n[6] * s + n[10] * i, this.normalize();
  }
  /**
   * Divides this instance by the given vector.
   *
   * @param {Vector3} v - The vector to divide.
   * @return {Vector3} A reference to this vector.
   */
  divide(t) {
    return this.x /= t.x, this.y /= t.y, this.z /= t.z, this;
  }
  /**
   * Divides this vector by the given scalar.
   *
   * @param {number} scalar - The scalar to divide.
   * @return {Vector3} A reference to this vector.
   */
  divideScalar(t) {
    return this.multiplyScalar(1 / t);
  }
  /**
   * If this vector's x, y or z value is greater than the given vector's x, y or z
   * value, replace that value with the corresponding min value.
   *
   * @param {Vector3} v - The vector.
   * @return {Vector3} A reference to this vector.
   */
  min(t) {
    return this.x = Math.min(this.x, t.x), this.y = Math.min(this.y, t.y), this.z = Math.min(this.z, t.z), this;
  }
  /**
   * If this vector's x, y or z value is less than the given vector's x, y or z
   * value, replace that value with the corresponding max value.
   *
   * @param {Vector3} v - The vector.
   * @return {Vector3} A reference to this vector.
   */
  max(t) {
    return this.x = Math.max(this.x, t.x), this.y = Math.max(this.y, t.y), this.z = Math.max(this.z, t.z), this;
  }
  /**
   * If this vector's x, y or z value is greater than the max vector's x, y or z
   * value, it is replaced by the corresponding value.
   * If this vector's x, y or z value is less than the min vector's x, y or z value,
   * it is replaced by the corresponding value.
   *
   * @param {Vector3} min - The minimum x, y and z values.
   * @param {Vector3} max - The maximum x, y and z values in the desired range.
   * @return {Vector3} A reference to this vector.
   */
  clamp(t, e) {
    return this.x = H(this.x, t.x, e.x), this.y = H(this.y, t.y, e.y), this.z = H(this.z, t.z, e.z), this;
  }
  /**
   * If this vector's x, y or z values are greater than the max value, they are
   * replaced by the max value.
   * If this vector's x, y or z values are less than the min value, they are
   * replaced by the min value.
   *
   * @param {number} minVal - The minimum value the components will be clamped to.
   * @param {number} maxVal - The maximum value the components will be clamped to.
   * @return {Vector3} A reference to this vector.
   */
  clampScalar(t, e) {
    return this.x = H(this.x, t, e), this.y = H(this.y, t, e), this.z = H(this.z, t, e), this;
  }
  /**
   * If this vector's length is greater than the max value, it is replaced by
   * the max value.
   * If this vector's length is less than the min value, it is replaced by the
   * min value.
   *
   * @param {number} min - The minimum value the vector length will be clamped to.
   * @param {number} max - The maximum value the vector length will be clamped to.
   * @return {Vector3} A reference to this vector.
   */
  clampLength(t, e) {
    const s = this.length();
    return this.divideScalar(s || 1).multiplyScalar(H(s, t, e));
  }
  /**
   * The components of this vector are rounded down to the nearest integer value.
   *
   * @return {Vector3} A reference to this vector.
   */
  floor() {
    return this.x = Math.floor(this.x), this.y = Math.floor(this.y), this.z = Math.floor(this.z), this;
  }
  /**
   * The components of this vector are rounded up to the nearest integer value.
   *
   * @return {Vector3} A reference to this vector.
   */
  ceil() {
    return this.x = Math.ceil(this.x), this.y = Math.ceil(this.y), this.z = Math.ceil(this.z), this;
  }
  /**
   * The components of this vector are rounded to the nearest integer value
   *
   * @return {Vector3} A reference to this vector.
   */
  round() {
    return this.x = Math.round(this.x), this.y = Math.round(this.y), this.z = Math.round(this.z), this;
  }
  /**
   * The components of this vector are rounded towards zero (up if negative,
   * down if positive) to an integer value.
   *
   * @return {Vector3} A reference to this vector.
   */
  roundToZero() {
    return this.x = Math.trunc(this.x), this.y = Math.trunc(this.y), this.z = Math.trunc(this.z), this;
  }
  /**
   * Inverts this vector - i.e. sets x = -x, y = -y and z = -z.
   *
   * @return {Vector3} A reference to this vector.
   */
  negate() {
    return this.x = -this.x, this.y = -this.y, this.z = -this.z, this;
  }
  /**
   * Calculates the dot product of the given vector with this instance.
   *
   * @param {Vector3} v - The vector to compute the dot product with.
   * @return {number} The result of the dot product.
   */
  dot(t) {
    return this.x * t.x + this.y * t.y + this.z * t.z;
  }
  // TODO lengthSquared?
  /**
   * Computes the square of the Euclidean length (straight-line length) from
   * (0, 0, 0) to (x, y, z). If you are comparing the lengths of vectors, you should
   * compare the length squared instead as it is slightly more efficient to calculate.
   *
   * @return {number} The square length of this vector.
   */
  lengthSq() {
    return this.x * this.x + this.y * this.y + this.z * this.z;
  }
  /**
   * Computes the  Euclidean length (straight-line length) from (0, 0, 0) to (x, y, z).
   *
   * @return {number} The length of this vector.
   */
  length() {
    return Math.sqrt(this.x * this.x + this.y * this.y + this.z * this.z);
  }
  /**
   * Computes the Manhattan length of this vector.
   *
   * @return {number} The length of this vector.
   */
  manhattanLength() {
    return Math.abs(this.x) + Math.abs(this.y) + Math.abs(this.z);
  }
  /**
   * Converts this vector to a unit vector - that is, sets it equal to a vector
   * with the same direction as this one, but with a vector length of `1`.
   *
   * @return {Vector3} A reference to this vector.
   */
  normalize() {
    return this.divideScalar(this.length() || 1);
  }
  /**
   * Sets this vector to a vector with the same direction as this one, but
   * with the specified length.
   *
   * @param {number} length - The new length of this vector.
   * @return {Vector3} A reference to this vector.
   */
  setLength(t) {
    return this.normalize().multiplyScalar(t);
  }
  /**
   * Linearly interpolates between the given vector and this instance, where
   * alpha is the percent distance along the line - alpha = 0 will be this
   * vector, and alpha = 1 will be the given one.
   *
   * @param {Vector3} v - The vector to interpolate towards.
   * @param {number} alpha - The interpolation factor, typically in the closed interval `[0, 1]`.
   * @return {Vector3} A reference to this vector.
   */
  lerp(t, e) {
    return this.x += (t.x - this.x) * e, this.y += (t.y - this.y) * e, this.z += (t.z - this.z) * e, this;
  }
  /**
   * Linearly interpolates between the given vectors, where alpha is the percent
   * distance along the line - alpha = 0 will be first vector, and alpha = 1 will
   * be the second one. The result is stored in this instance.
   *
   * @param {Vector3} v1 - The first vector.
   * @param {Vector3} v2 - The second vector.
   * @param {number} alpha - The interpolation factor, typically in the closed interval `[0, 1]`.
   * @return {Vector3} A reference to this vector.
   */
  lerpVectors(t, e, s) {
    return this.x = t.x + (e.x - t.x) * s, this.y = t.y + (e.y - t.y) * s, this.z = t.z + (e.z - t.z) * s, this;
  }
  /**
   * Calculates the cross product of the given vector with this instance.
   *
   * @param {Vector3} v - The vector to compute the cross product with.
   * @return {Vector3} The result of the cross product.
   */
  cross(t) {
    return this.crossVectors(this, t);
  }
  /**
   * Calculates the cross product of the given vectors and stores the result
   * in this instance.
   *
   * @param {Vector3} a - The first vector.
   * @param {Vector3} b - The second vector.
   * @return {Vector3} A reference to this vector.
   */
  crossVectors(t, e) {
    const s = t.x, i = t.y, n = t.z, o = e.x, a = e.y, h = e.z;
    return this.x = i * h - n * a, this.y = n * o - s * h, this.z = s * a - i * o, this;
  }
  /**
   * Projects this vector onto the given one.
   *
   * @param {Vector3} v - The vector to project to.
   * @return {Vector3} A reference to this vector.
   */
  projectOnVector(t) {
    const e = t.lengthSq();
    if (e === 0) return this.set(0, 0, 0);
    const s = t.dot(this) / e;
    return this.copy(t).multiplyScalar(s);
  }
  /**
   * Projects this vector onto a plane by subtracting this
   * vector projected onto the plane's normal from this vector.
   *
   * @param {Vector3} planeNormal - The plane normal.
   * @return {Vector3} A reference to this vector.
   */
  projectOnPlane(t) {
    return oi.copy(this).projectOnVector(t), this.sub(oi);
  }
  /**
   * Reflects this vector off a plane orthogonal to the given normal vector.
   *
   * @param {Vector3} normal - The (normalized) normal vector.
   * @return {Vector3} A reference to this vector.
   */
  reflect(t) {
    return this.sub(oi.copy(t).multiplyScalar(2 * this.dot(t)));
  }
  /**
   * Returns the angle between the given vector and this instance in radians.
   *
   * @param {Vector3} v - The vector to compute the angle with.
   * @return {number} The angle in radians.
   */
  angleTo(t) {
    const e = Math.sqrt(this.lengthSq() * t.lengthSq());
    if (e === 0) return Math.PI / 2;
    const s = this.dot(t) / e;
    return Math.acos(H(s, -1, 1));
  }
  /**
   * Computes the distance from the given vector to this instance.
   *
   * @param {Vector3} v - The vector to compute the distance to.
   * @return {number} The distance.
   */
  distanceTo(t) {
    return Math.sqrt(this.distanceToSquared(t));
  }
  /**
   * Computes the squared distance from the given vector to this instance.
   * If you are just comparing the distance with another distance, you should compare
   * the distance squared instead as it is slightly more efficient to calculate.
   *
   * @param {Vector3} v - The vector to compute the squared distance to.
   * @return {number} The squared distance.
   */
  distanceToSquared(t) {
    const e = this.x - t.x, s = this.y - t.y, i = this.z - t.z;
    return e * e + s * s + i * i;
  }
  /**
   * Computes the Manhattan distance from the given vector to this instance.
   *
   * @param {Vector3} v - The vector to compute the Manhattan distance to.
   * @return {number} The Manhattan distance.
   */
  manhattanDistanceTo(t) {
    return Math.abs(this.x - t.x) + Math.abs(this.y - t.y) + Math.abs(this.z - t.z);
  }
  /**
   * Sets the vector components from the given spherical coordinates.
   *
   * @param {Spherical} s - The spherical coordinates.
   * @return {Vector3} A reference to this vector.
   */
  setFromSpherical(t) {
    return this.setFromSphericalCoords(t.radius, t.phi, t.theta);
  }
  /**
   * Sets the vector components from the given spherical coordinates.
   *
   * @param {number} radius - The radius.
   * @param {number} phi - The phi angle in radians.
   * @param {number} theta - The theta angle in radians.
   * @return {Vector3} A reference to this vector.
   */
  setFromSphericalCoords(t, e, s) {
    const i = Math.sin(e) * t;
    return this.x = i * Math.sin(s), this.y = Math.cos(e) * t, this.z = i * Math.cos(s), this;
  }
  /**
   * Sets the vector components from the given cylindrical coordinates.
   *
   * @param {Cylindrical} c - The cylindrical coordinates.
   * @return {Vector3} A reference to this vector.
   */
  setFromCylindrical(t) {
    return this.setFromCylindricalCoords(t.radius, t.theta, t.y);
  }
  /**
   * Sets the vector components from the given cylindrical coordinates.
   *
   * @param {number} radius - The radius.
   * @param {number} theta - The theta angle in radians.
   * @param {number} y - The y value.
   * @return {Vector3} A reference to this vector.
   */
  setFromCylindricalCoords(t, e, s) {
    return this.x = t * Math.sin(e), this.y = s, this.z = t * Math.cos(e), this;
  }
  /**
   * Sets the vector components to the position elements of the
   * given transformation matrix.
   *
   * @param {Matrix4} m - The 4x4 matrix.
   * @return {Vector3} A reference to this vector.
   */
  setFromMatrixPosition(t) {
    const e = t.elements;
    return this.x = e[12], this.y = e[13], this.z = e[14], this;
  }
  /**
   * Sets the vector components to the scale elements of the
   * given transformation matrix.
   *
   * @param {Matrix4} m - The 4x4 matrix.
   * @return {Vector3} A reference to this vector.
   */
  setFromMatrixScale(t) {
    const e = this.setFromMatrixColumn(t, 0).length(), s = this.setFromMatrixColumn(t, 1).length(), i = this.setFromMatrixColumn(t, 2).length();
    return this.x = e, this.y = s, this.z = i, this;
  }
  /**
   * Sets the vector components from the specified matrix column.
   *
   * @param {Matrix4} m - The 4x4 matrix.
   * @param {number} index - The column index.
   * @return {Vector3} A reference to this vector.
   */
  setFromMatrixColumn(t, e) {
    return this.fromArray(t.elements, e * 4);
  }
  /**
   * Sets the vector components from the specified matrix column.
   *
   * @param {Matrix3} m - The 3x3 matrix.
   * @param {number} index - The column index.
   * @return {Vector3} A reference to this vector.
   */
  setFromMatrix3Column(t, e) {
    return this.fromArray(t.elements, e * 3);
  }
  /**
   * Sets the vector components from the given Euler angles.
   *
   * @param {Euler} e - The Euler angles to set.
   * @return {Vector3} A reference to this vector.
   */
  setFromEuler(t) {
    return this.x = t._x, this.y = t._y, this.z = t._z, this;
  }
  /**
   * Sets the vector components from the RGB components of the
   * given color.
   *
   * @param {Color} c - The color to set.
   * @return {Vector3} A reference to this vector.
   */
  setFromColor(t) {
    return this.x = t.r, this.y = t.g, this.z = t.b, this;
  }
  /**
   * Returns `true` if this vector is equal with the given one.
   *
   * @param {Vector3} v - The vector to test for equality.
   * @return {boolean} Whether this vector is equal with the given one.
   */
  equals(t) {
    return t.x === this.x && t.y === this.y && t.z === this.z;
  }
  /**
   * Sets this vector's x value to be `array[ offset ]`, y value to be `array[ offset + 1 ]`
   * and z value to be `array[ offset + 2 ]`.
   *
   * @param {Array<number>} array - An array holding the vector component values.
   * @param {number} [offset=0] - The offset into the array.
   * @return {Vector3} A reference to this vector.
   */
  fromArray(t, e = 0) {
    return this.x = t[e], this.y = t[e + 1], this.z = t[e + 2], this;
  }
  /**
   * Writes the components of this vector to the given array. If no array is provided,
   * the method returns a new instance.
   *
   * @param {Array<number>} [array=[]] - The target array holding the vector components.
   * @param {number} [offset=0] - Index of the first element in the array.
   * @return {Array<number>} The vector components.
   */
  toArray(t = [], e = 0) {
    return t[e] = this.x, t[e + 1] = this.y, t[e + 2] = this.z, t;
  }
  /**
   * Sets the components of this vector from the given buffer attribute.
   *
   * @param {BufferAttribute} attribute - The buffer attribute holding vector data.
   * @param {number} index - The index into the attribute.
   * @return {Vector3} A reference to this vector.
   */
  fromBufferAttribute(t, e) {
    return this.x = t.getX(e), this.y = t.getY(e), this.z = t.getZ(e), this;
  }
  /**
   * Sets each component of this vector to a pseudo-random value between `0` and
   * `1`, excluding `1`.
   *
   * @return {Vector3} A reference to this vector.
   */
  random() {
    return this.x = Math.random(), this.y = Math.random(), this.z = Math.random(), this;
  }
  /**
   * Sets this vector to a uniformly random point on a unit sphere.
   *
   * @return {Vector3} A reference to this vector.
   */
  randomDirection() {
    const t = Math.random() * Math.PI * 2, e = Math.random() * 2 - 1, s = Math.sqrt(1 - e * e);
    return this.x = s * Math.cos(t), this.y = e, this.z = s * Math.sin(t), this;
  }
  *[Symbol.iterator]() {
    yield this.x, yield this.y, yield this.z;
  }
}
const oi = /* @__PURE__ */ new M(), fn = /* @__PURE__ */ new ls();
class us {
  /**
   * Constructs a new bounding box.
   *
   * @param {Vector3} [min=(Infinity,Infinity,Infinity)] - A vector representing the lower boundary of the box.
   * @param {Vector3} [max=(-Infinity,-Infinity,-Infinity)] - A vector representing the upper boundary of the box.
   */
  constructor(t = new M(1 / 0, 1 / 0, 1 / 0), e = new M(-1 / 0, -1 / 0, -1 / 0)) {
    this.isBox3 = !0, this.min = t, this.max = e;
  }
  /**
   * Sets the lower and upper boundaries of this box.
   * Please note that this method only copies the values from the given objects.
   *
   * @param {Vector3} min - The lower boundary of the box.
   * @param {Vector3} max - The upper boundary of the box.
   * @return {Box3} A reference to this bounding box.
   */
  set(t, e) {
    return this.min.copy(t), this.max.copy(e), this;
  }
  /**
   * Sets the upper and lower bounds of this box so it encloses the position data
   * in the given array.
   *
   * @param {Array<number>} array - An array holding 3D position data.
   * @return {Box3} A reference to this bounding box.
   */
  setFromArray(t) {
    this.makeEmpty();
    for (let e = 0, s = t.length; e < s; e += 3)
      this.expandByPoint(St.fromArray(t, e));
    return this;
  }
  /**
   * Sets the upper and lower bounds of this box so it encloses the position data
   * in the given buffer attribute.
   *
   * @param {BufferAttribute} attribute - A buffer attribute holding 3D position data.
   * @return {Box3} A reference to this bounding box.
   */
  setFromBufferAttribute(t) {
    this.makeEmpty();
    for (let e = 0, s = t.count; e < s; e++)
      this.expandByPoint(St.fromBufferAttribute(t, e));
    return this;
  }
  /**
   * Sets the upper and lower bounds of this box so it encloses the position data
   * in the given array.
   *
   * @param {Array<Vector3>} points - An array holding 3D position data as instances of {@link Vector3}.
   * @return {Box3} A reference to this bounding box.
   */
  setFromPoints(t) {
    this.makeEmpty();
    for (let e = 0, s = t.length; e < s; e++)
      this.expandByPoint(t[e]);
    return this;
  }
  /**
   * Centers this box on the given center vector and sets this box's width, height and
   * depth to the given size values.
   *
   * @param {Vector3} center - The center of the box.
   * @param {Vector3} size - The x, y and z dimensions of the box.
   * @return {Box3} A reference to this bounding box.
   */
  setFromCenterAndSize(t, e) {
    const s = St.copy(e).multiplyScalar(0.5);
    return this.min.copy(t).sub(s), this.max.copy(t).add(s), this;
  }
  /**
   * Computes the world-axis-aligned bounding box for the given 3D object
   * (including its children), accounting for the object's, and children's,
   * world transforms. The function may result in a larger box than strictly necessary.
   *
   * @param {Object3D} object - The 3D object to compute the bounding box for.
   * @param {boolean} [precise=false] - If set to `true`, the method computes the smallest
   * world-axis-aligned bounding box at the expense of more computation.
   * @return {Box3} A reference to this bounding box.
   */
  setFromObject(t, e = !1) {
    return this.makeEmpty(), this.expandByObject(t, e);
  }
  /**
   * Returns a new box with copied values from this instance.
   *
   * @return {Box3} A clone of this instance.
   */
  clone() {
    return new this.constructor().copy(this);
  }
  /**
   * Copies the values of the given box to this instance.
   *
   * @param {Box3} box - The box to copy.
   * @return {Box3} A reference to this bounding box.
   */
  copy(t) {
    return this.min.copy(t.min), this.max.copy(t.max), this;
  }
  /**
   * Makes this box empty which means in encloses a zero space in 3D.
   *
   * @return {Box3} A reference to this bounding box.
   */
  makeEmpty() {
    return this.min.x = this.min.y = this.min.z = 1 / 0, this.max.x = this.max.y = this.max.z = -1 / 0, this;
  }
  /**
   * Returns true if this box includes zero points within its bounds.
   * Note that a box with equal lower and upper bounds still includes one
   * point, the one both bounds share.
   *
   * @return {boolean} Whether this box is empty or not.
   */
  isEmpty() {
    return this.max.x < this.min.x || this.max.y < this.min.y || this.max.z < this.min.z;
  }
  /**
   * Returns the center point of this box.
   *
   * @param {Vector3} target - The target vector that is used to store the method's result.
   * @return {Vector3} The center point.
   */
  getCenter(t) {
    return this.isEmpty() ? t.set(0, 0, 0) : t.addVectors(this.min, this.max).multiplyScalar(0.5);
  }
  /**
   * Returns the dimensions of this box.
   *
   * @param {Vector3} target - The target vector that is used to store the method's result.
   * @return {Vector3} The size.
   */
  getSize(t) {
    return this.isEmpty() ? t.set(0, 0, 0) : t.subVectors(this.max, this.min);
  }
  /**
   * Expands the boundaries of this box to include the given point.
   *
   * @param {Vector3} point - The point that should be included by the bounding box.
   * @return {Box3} A reference to this bounding box.
   */
  expandByPoint(t) {
    return this.min.min(t), this.max.max(t), this;
  }
  /**
   * Expands this box equilaterally by the given vector. The width of this
   * box will be expanded by the x component of the vector in both
   * directions. The height of this box will be expanded by the y component of
   * the vector in both directions. The depth of this box will be
   * expanded by the z component of the vector in both directions.
   *
   * @param {Vector3} vector - The vector that should expand the bounding box.
   * @return {Box3} A reference to this bounding box.
   */
  expandByVector(t) {
    return this.min.sub(t), this.max.add(t), this;
  }
  /**
   * Expands each dimension of the box by the given scalar. If negative, the
   * dimensions of the box will be contracted.
   *
   * @param {number} scalar - The scalar value that should expand the bounding box.
   * @return {Box3} A reference to this bounding box.
   */
  expandByScalar(t) {
    return this.min.addScalar(-t), this.max.addScalar(t), this;
  }
  /**
   * Expands the boundaries of this box to include the given 3D object and
   * its children, accounting for the object's, and children's, world
   * transforms. The function may result in a larger box than strictly
   * necessary (unless the precise parameter is set to true).
   *
   * @param {Object3D} object - The 3D object that should expand the bounding box.
   * @param {boolean} precise - If set to `true`, the method expands the bounding box
   * as little as necessary at the expense of more computation.
   * @return {Box3} A reference to this bounding box.
   */
  expandByObject(t, e = !1) {
    t.updateWorldMatrix(!1, !1);
    const s = t.geometry;
    if (s !== void 0) {
      const n = s.getAttribute("position");
      if (e === !0 && n !== void 0 && t.isInstancedMesh !== !0)
        for (let o = 0, a = n.count; o < a; o++)
          t.isMesh === !0 ? t.getVertexPosition(o, St) : St.fromBufferAttribute(n, o), St.applyMatrix4(t.matrixWorld), this.expandByPoint(St);
      else
        t.boundingBox !== void 0 ? (t.boundingBox === null && t.computeBoundingBox(), fs.copy(t.boundingBox)) : (s.boundingBox === null && s.computeBoundingBox(), fs.copy(s.boundingBox)), fs.applyMatrix4(t.matrixWorld), this.union(fs);
    }
    const i = t.children;
    for (let n = 0, o = i.length; n < o; n++)
      this.expandByObject(i[n], e);
    return this;
  }
  /**
   * Returns `true` if the given point lies within or on the boundaries of this box.
   *
   * @param {Vector3} point - The point to test.
   * @return {boolean} Whether the bounding box contains the given point or not.
   */
  containsPoint(t) {
    return t.x >= this.min.x && t.x <= this.max.x && t.y >= this.min.y && t.y <= this.max.y && t.z >= this.min.z && t.z <= this.max.z;
  }
  /**
   * Returns `true` if this bounding box includes the entirety of the given bounding box.
   * If this box and the given one are identical, this function also returns `true`.
   *
   * @param {Box3} box - The bounding box to test.
   * @return {boolean} Whether the bounding box contains the given bounding box or not.
   */
  containsBox(t) {
    return this.min.x <= t.min.x && t.max.x <= this.max.x && this.min.y <= t.min.y && t.max.y <= this.max.y && this.min.z <= t.min.z && t.max.z <= this.max.z;
  }
  /**
   * Returns a point as a proportion of this box's width, height and depth.
   *
   * @param {Vector3} point - A point in 3D space.
   * @param {Vector3} target - The target vector that is used to store the method's result.
   * @return {Vector3} A point as a proportion of this box's width, height and depth.
   */
  getParameter(t, e) {
    return e.set(
      (t.x - this.min.x) / (this.max.x - this.min.x),
      (t.y - this.min.y) / (this.max.y - this.min.y),
      (t.z - this.min.z) / (this.max.z - this.min.z)
    );
  }
  /**
   * Returns `true` if the given bounding box intersects with this bounding box.
   *
   * @param {Box3} box - The bounding box to test.
   * @return {boolean} Whether the given bounding box intersects with this bounding box.
   */
  intersectsBox(t) {
    return t.max.x >= this.min.x && t.min.x <= this.max.x && t.max.y >= this.min.y && t.min.y <= this.max.y && t.max.z >= this.min.z && t.min.z <= this.max.z;
  }
  /**
   * Returns `true` if the given bounding sphere intersects with this bounding box.
   *
   * @param {Sphere} sphere - The bounding sphere to test.
   * @return {boolean} Whether the given bounding sphere intersects with this bounding box.
   */
  intersectsSphere(t) {
    return this.clampPoint(t.center, St), St.distanceToSquared(t.center) <= t.radius * t.radius;
  }
  /**
   * Returns `true` if the given plane intersects with this bounding box.
   *
   * @param {Plane} plane - The plane to test.
   * @return {boolean} Whether the given plane intersects with this bounding box.
   */
  intersectsPlane(t) {
    let e, s;
    return t.normal.x > 0 ? (e = t.normal.x * this.min.x, s = t.normal.x * this.max.x) : (e = t.normal.x * this.max.x, s = t.normal.x * this.min.x), t.normal.y > 0 ? (e += t.normal.y * this.min.y, s += t.normal.y * this.max.y) : (e += t.normal.y * this.max.y, s += t.normal.y * this.min.y), t.normal.z > 0 ? (e += t.normal.z * this.min.z, s += t.normal.z * this.max.z) : (e += t.normal.z * this.max.z, s += t.normal.z * this.min.z), e <= -t.constant && s >= -t.constant;
  }
  /**
   * Returns `true` if the given triangle intersects with this bounding box.
   *
   * @param {Triangle} triangle - The triangle to test.
   * @return {boolean} Whether the given triangle intersects with this bounding box.
   */
  intersectsTriangle(t) {
    if (this.isEmpty())
      return !1;
    this.getCenter(Ze), ys.subVectors(this.max, Ze), Ce.subVectors(t.a, Ze), Ee.subVectors(t.b, Ze), Te.subVectors(t.c, Ze), $t.subVectors(Ee, Ce), Qt.subVectors(Te, Ee), de.subVectors(Ce, Te);
    let e = [
      0,
      -$t.z,
      $t.y,
      0,
      -Qt.z,
      Qt.y,
      0,
      -de.z,
      de.y,
      $t.z,
      0,
      -$t.x,
      Qt.z,
      0,
      -Qt.x,
      de.z,
      0,
      -de.x,
      -$t.y,
      $t.x,
      0,
      -Qt.y,
      Qt.x,
      0,
      -de.y,
      de.x,
      0
    ];
    return !ai(e, Ce, Ee, Te, ys) || (e = [1, 0, 0, 0, 1, 0, 0, 0, 1], !ai(e, Ce, Ee, Te, ys)) ? !1 : (ms.crossVectors($t, Qt), e = [ms.x, ms.y, ms.z], ai(e, Ce, Ee, Te, ys));
  }
  /**
   * Clamps the given point within the bounds of this box.
   *
   * @param {Vector3} point - The point to clamp.
   * @param {Vector3} target - The target vector that is used to store the method's result.
   * @return {Vector3} The clamped point.
   */
  clampPoint(t, e) {
    return e.copy(t).clamp(this.min, this.max);
  }
  /**
   * Returns the euclidean distance from any edge of this box to the specified point. If
   * the given point lies inside of this box, the distance will be `0`.
   *
   * @param {Vector3} point - The point to compute the distance to.
   * @return {number} The euclidean distance.
   */
  distanceToPoint(t) {
    return this.clampPoint(t, St).distanceTo(t);
  }
  /**
   * Returns a bounding sphere that encloses this bounding box.
   *
   * @param {Sphere} target - The target sphere that is used to store the method's result.
   * @return {Sphere} The bounding sphere that encloses this bounding box.
   */
  getBoundingSphere(t) {
    return this.isEmpty() ? t.makeEmpty() : (this.getCenter(t.center), t.radius = this.getSize(St).length() * 0.5), t;
  }
  /**
   * Computes the intersection of this bounding box and the given one, setting the upper
   * bound of this box to the lesser of the two boxes' upper bounds and the
   * lower bound of this box to the greater of the two boxes' lower bounds. If
   * there's no overlap, makes this box empty.
   *
   * @param {Box3} box - The bounding box to intersect with.
   * @return {Box3} A reference to this bounding box.
   */
  intersect(t) {
    return this.min.max(t.min), this.max.min(t.max), this.isEmpty() && this.makeEmpty(), this;
  }
  /**
   * Computes the union of this box and another and the given one, setting the upper
   * bound of this box to the greater of the two boxes' upper bounds and the
   * lower bound of this box to the lesser of the two boxes' lower bounds.
   *
   * @param {Box3} box - The bounding box that will be unioned with this instance.
   * @return {Box3} A reference to this bounding box.
   */
  union(t) {
    return this.min.min(t.min), this.max.max(t.max), this;
  }
  /**
   * Transforms this bounding box by the given 4x4 transformation matrix.
   *
   * @param {Matrix4} matrix - The transformation matrix.
   * @return {Box3} A reference to this bounding box.
   */
  applyMatrix4(t) {
    return this.isEmpty() ? this : (Gt[0].set(this.min.x, this.min.y, this.min.z).applyMatrix4(t), Gt[1].set(this.min.x, this.min.y, this.max.z).applyMatrix4(t), Gt[2].set(this.min.x, this.max.y, this.min.z).applyMatrix4(t), Gt[3].set(this.min.x, this.max.y, this.max.z).applyMatrix4(t), Gt[4].set(this.max.x, this.min.y, this.min.z).applyMatrix4(t), Gt[5].set(this.max.x, this.min.y, this.max.z).applyMatrix4(t), Gt[6].set(this.max.x, this.max.y, this.min.z).applyMatrix4(t), Gt[7].set(this.max.x, this.max.y, this.max.z).applyMatrix4(t), this.setFromPoints(Gt), this);
  }
  /**
   * Adds the given offset to both the upper and lower bounds of this bounding box,
   * effectively moving it in 3D space.
   *
   * @param {Vector3} offset - The offset that should be used to translate the bounding box.
   * @return {Box3} A reference to this bounding box.
   */
  translate(t) {
    return this.min.add(t), this.max.add(t), this;
  }
  /**
   * Returns `true` if this bounding box is equal with the given one.
   *
   * @param {Box3} box - The box to test for equality.
   * @return {boolean} Whether this bounding box is equal with the given one.
   */
  equals(t) {
    return t.min.equals(this.min) && t.max.equals(this.max);
  }
}
const Gt = [
  /* @__PURE__ */ new M(),
  /* @__PURE__ */ new M(),
  /* @__PURE__ */ new M(),
  /* @__PURE__ */ new M(),
  /* @__PURE__ */ new M(),
  /* @__PURE__ */ new M(),
  /* @__PURE__ */ new M(),
  /* @__PURE__ */ new M()
], St = /* @__PURE__ */ new M(), fs = /* @__PURE__ */ new us(), Ce = /* @__PURE__ */ new M(), Ee = /* @__PURE__ */ new M(), Te = /* @__PURE__ */ new M(), $t = /* @__PURE__ */ new M(), Qt = /* @__PURE__ */ new M(), de = /* @__PURE__ */ new M(), Ze = /* @__PURE__ */ new M(), ys = /* @__PURE__ */ new M(), ms = /* @__PURE__ */ new M(), pe = /* @__PURE__ */ new M();
function ai(r, t, e, s, i) {
  for (let n = 0, o = r.length - 3; n <= o; n += 3) {
    pe.fromArray(r, n);
    const a = i.x * Math.abs(pe.x) + i.y * Math.abs(pe.y) + i.z * Math.abs(pe.z), h = t.dot(pe), l = e.dot(pe), c = s.dot(pe);
    if (Math.max(-Math.max(h, l, c), Math.min(h, l, c)) > a)
      return !1;
  }
  return !0;
}
const Kr = /* @__PURE__ */ new us(), Xe = /* @__PURE__ */ new M(), hi = /* @__PURE__ */ new M();
class Jn {
  /**
   * Constructs a new sphere.
   *
   * @param {Vector3} [center=(0,0,0)] - The center of the sphere
   * @param {number} [radius=-1] - The radius of the sphere.
   */
  constructor(t = new M(), e = -1) {
    this.isSphere = !0, this.center = t, this.radius = e;
  }
  /**
   * Sets the sphere's components by copying the given values.
   *
   * @param {Vector3} center - The center.
   * @param {number} radius - The radius.
   * @return {Sphere} A reference to this sphere.
   */
  set(t, e) {
    return this.center.copy(t), this.radius = e, this;
  }
  /**
   * Computes the minimum bounding sphere for list of points.
   * If the optional center point is given, it is used as the sphere's
   * center. Otherwise, the center of the axis-aligned bounding box
   * encompassing the points is calculated.
   *
   * @param {Array<Vector3>} points - A list of points in 3D space.
   * @param {Vector3} [optionalCenter] - The center of the sphere.
   * @return {Sphere} A reference to this sphere.
   */
  setFromPoints(t, e) {
    const s = this.center;
    e !== void 0 ? s.copy(e) : Kr.setFromPoints(t).getCenter(s);
    let i = 0;
    for (let n = 0, o = t.length; n < o; n++)
      i = Math.max(i, s.distanceToSquared(t[n]));
    return this.radius = Math.sqrt(i), this;
  }
  /**
   * Copies the values of the given sphere to this instance.
   *
   * @param {Sphere} sphere - The sphere to copy.
   * @return {Sphere} A reference to this sphere.
   */
  copy(t) {
    return this.center.copy(t.center), this.radius = t.radius, this;
  }
  /**
   * Returns `true` if the sphere is empty (the radius set to a negative number).
   *
   * Spheres with a radius of `0` contain only their center point and are not
   * considered to be empty.
   *
   * @return {boolean} Whether this sphere is empty or not.
   */
  isEmpty() {
    return this.radius < 0;
  }
  /**
   * Makes this sphere empty which means in encloses a zero space in 3D.
   *
   * @return {Sphere} A reference to this sphere.
   */
  makeEmpty() {
    return this.center.set(0, 0, 0), this.radius = -1, this;
  }
  /**
   * Returns `true` if this sphere contains the given point inclusive of
   * the surface of the sphere.
   *
   * @param {Vector3} point - The point to check.
   * @return {boolean} Whether this sphere contains the given point or not.
   */
  containsPoint(t) {
    return t.distanceToSquared(this.center) <= this.radius * this.radius;
  }
  /**
   * Returns the closest distance from the boundary of the sphere to the
   * given point. If the sphere contains the point, the distance will
   * be negative.
   *
   * @param {Vector3} point - The point to compute the distance to.
   * @return {number} The distance to the point.
   */
  distanceToPoint(t) {
    return t.distanceTo(this.center) - this.radius;
  }
  /**
   * Returns `true` if this sphere intersects with the given one.
   *
   * @param {Sphere} sphere - The sphere to test.
   * @return {boolean} Whether this sphere intersects with the given one or not.
   */
  intersectsSphere(t) {
    const e = this.radius + t.radius;
    return t.center.distanceToSquared(this.center) <= e * e;
  }
  /**
   * Returns `true` if this sphere intersects with the given box.
   *
   * @param {Box3} box - The box to test.
   * @return {boolean} Whether this sphere intersects with the given box or not.
   */
  intersectsBox(t) {
    return t.intersectsSphere(this);
  }
  /**
   * Returns `true` if this sphere intersects with the given plane.
   *
   * @param {Plane} plane - The plane to test.
   * @return {boolean} Whether this sphere intersects with the given plane or not.
   */
  intersectsPlane(t) {
    return Math.abs(t.distanceToPoint(this.center)) <= this.radius;
  }
  /**
   * Clamps a point within the sphere. If the point is outside the sphere, it
   * will clamp it to the closest point on the edge of the sphere. Points
   * already inside the sphere will not be affected.
   *
   * @param {Vector3} point - The plane to clamp.
   * @param {Vector3} target - The target vector that is used to store the method's result.
   * @return {Vector3} The clamped point.
   */
  clampPoint(t, e) {
    const s = this.center.distanceToSquared(t);
    return e.copy(t), s > this.radius * this.radius && (e.sub(this.center).normalize(), e.multiplyScalar(this.radius).add(this.center)), e;
  }
  /**
   * Returns a bounding box that encloses this sphere.
   *
   * @param {Box3} target - The target box that is used to store the method's result.
   * @return {Box3} The bounding box that encloses this sphere.
   */
  getBoundingBox(t) {
    return this.isEmpty() ? (t.makeEmpty(), t) : (t.set(this.center, this.center), t.expandByScalar(this.radius), t);
  }
  /**
   * Transforms this sphere with the given 4x4 transformation matrix.
   *
   * @param {Matrix4} matrix - The transformation matrix.
   * @return {Sphere} A reference to this sphere.
   */
  applyMatrix4(t) {
    return this.center.applyMatrix4(t), this.radius = this.radius * t.getMaxScaleOnAxis(), this;
  }
  /**
   * Translates the sphere's center by the given offset.
   *
   * @param {Vector3} offset - The offset.
   * @return {Sphere} A reference to this sphere.
   */
  translate(t) {
    return this.center.add(t), this;
  }
  /**
   * Expands the boundaries of this sphere to include the given point.
   *
   * @param {Vector3} point - The point to include.
   * @return {Sphere} A reference to this sphere.
   */
  expandByPoint(t) {
    if (this.isEmpty())
      return this.center.copy(t), this.radius = 0, this;
    Xe.subVectors(t, this.center);
    const e = Xe.lengthSq();
    if (e > this.radius * this.radius) {
      const s = Math.sqrt(e), i = (s - this.radius) * 0.5;
      this.center.addScaledVector(Xe, i / s), this.radius += i;
    }
    return this;
  }
  /**
   * Expands this sphere to enclose both the original sphere and the given sphere.
   *
   * @param {Sphere} sphere - The sphere to include.
   * @return {Sphere} A reference to this sphere.
   */
  union(t) {
    return t.isEmpty() ? this : this.isEmpty() ? (this.copy(t), this) : (this.center.equals(t.center) === !0 ? this.radius = Math.max(this.radius, t.radius) : (hi.subVectors(t.center, this.center).setLength(t.radius), this.expandByPoint(Xe.copy(t.center).add(hi)), this.expandByPoint(Xe.copy(t.center).sub(hi))), this);
  }
  /**
   * Returns `true` if this sphere is equal with the given one.
   *
   * @param {Sphere} sphere - The sphere to test for equality.
   * @return {boolean} Whether this bounding sphere is equal with the given one.
   */
  equals(t) {
    return t.center.equals(this.center) && t.radius === this.radius;
  }
  /**
   * Returns a new sphere with copied values from this instance.
   *
   * @return {Sphere} A clone of this instance.
   */
  clone() {
    return new this.constructor().copy(this);
  }
}
const qt = /* @__PURE__ */ new M(), ci = /* @__PURE__ */ new M(), xs = /* @__PURE__ */ new M(), jt = /* @__PURE__ */ new M(), li = /* @__PURE__ */ new M(), gs = /* @__PURE__ */ new M(), ui = /* @__PURE__ */ new M();
class to {
  /**
   * Constructs a new ray.
   *
   * @param {Vector3} [origin=(0,0,0)] - The origin of the ray.
   * @param {Vector3} [direction=(0,0,-1)] - The (normalized) direction of the ray.
   */
  constructor(t = new M(), e = new M(0, 0, -1)) {
    this.origin = t, this.direction = e;
  }
  /**
   * Sets the ray's components by copying the given values.
   *
   * @param {Vector3} origin - The origin.
   * @param {Vector3} direction - The direction.
   * @return {Ray} A reference to this ray.
   */
  set(t, e) {
    return this.origin.copy(t), this.direction.copy(e), this;
  }
  /**
   * Copies the values of the given ray to this instance.
   *
   * @param {Ray} ray - The ray to copy.
   * @return {Ray} A reference to this ray.
   */
  copy(t) {
    return this.origin.copy(t.origin), this.direction.copy(t.direction), this;
  }
  /**
   * Returns a vector that is located at a given distance along this ray.
   *
   * @param {number} t - The distance along the ray to retrieve a position for.
   * @param {Vector3} target - The target vector that is used to store the method's result.
   * @return {Vector3} A position on the ray.
   */
  at(t, e) {
    return e.copy(this.origin).addScaledVector(this.direction, t);
  }
  /**
   * Adjusts the direction of the ray to point at the given vector in world space.
   *
   * @param {Vector3} v - The target position.
   * @return {Ray} A reference to this ray.
   */
  lookAt(t) {
    return this.direction.copy(t).sub(this.origin).normalize(), this;
  }
  /**
   * Shift the origin of this ray along its direction by the given distance.
   *
   * @param {number} t - The distance along the ray to interpolate.
   * @return {Ray} A reference to this ray.
   */
  recast(t) {
    return this.origin.copy(this.at(t, qt)), this;
  }
  /**
   * Returns the point along this ray that is closest to the given point.
   *
   * @param {Vector3} point - A point in 3D space to get the closet location on the ray for.
   * @param {Vector3} target - The target vector that is used to store the method's result.
   * @return {Vector3} The closest point on this ray.
   */
  closestPointToPoint(t, e) {
    e.subVectors(t, this.origin);
    const s = e.dot(this.direction);
    return s < 0 ? e.copy(this.origin) : e.copy(this.origin).addScaledVector(this.direction, s);
  }
  /**
   * Returns the distance of the closest approach between this ray and the given point.
   *
   * @param {Vector3} point - A point in 3D space to compute the distance to.
   * @return {number} The distance.
   */
  distanceToPoint(t) {
    return Math.sqrt(this.distanceSqToPoint(t));
  }
  /**
   * Returns the squared distance of the closest approach between this ray and the given point.
   *
   * @param {Vector3} point - A point in 3D space to compute the distance to.
   * @return {number} The squared distance.
   */
  distanceSqToPoint(t) {
    const e = qt.subVectors(t, this.origin).dot(this.direction);
    return e < 0 ? this.origin.distanceToSquared(t) : (qt.copy(this.origin).addScaledVector(this.direction, e), qt.distanceToSquared(t));
  }
  /**
   * Returns the squared distance between this ray and the given line segment.
   *
   * @param {Vector3} v0 - The start point of the line segment.
   * @param {Vector3} v1 - The end point of the line segment.
   * @param {Vector3} [optionalPointOnRay] - When provided, it receives the point on this ray that is closest to the segment.
   * @param {Vector3} [optionalPointOnSegment] - When provided, it receives the point on the line segment that is closest to this ray.
   * @return {number} The squared distance.
   */
  distanceSqToSegment(t, e, s, i) {
    ci.copy(t).add(e).multiplyScalar(0.5), xs.copy(e).sub(t).normalize(), jt.copy(this.origin).sub(ci);
    const n = t.distanceTo(e) * 0.5, o = -this.direction.dot(xs), a = jt.dot(this.direction), h = -jt.dot(xs), l = jt.lengthSq(), c = Math.abs(1 - o * o);
    let u, d, p, f;
    if (c > 0)
      if (u = o * h - a, d = o * a - h, f = n * c, u >= 0)
        if (d >= -f)
          if (d <= f) {
            const y = 1 / c;
            u *= y, d *= y, p = u * (u + o * d + 2 * a) + d * (o * u + d + 2 * h) + l;
          } else
            d = n, u = Math.max(0, -(o * d + a)), p = -u * u + d * (d + 2 * h) + l;
        else
          d = -n, u = Math.max(0, -(o * d + a)), p = -u * u + d * (d + 2 * h) + l;
      else
        d <= -f ? (u = Math.max(0, -(-o * n + a)), d = u > 0 ? -n : Math.min(Math.max(-n, -h), n), p = -u * u + d * (d + 2 * h) + l) : d <= f ? (u = 0, d = Math.min(Math.max(-n, -h), n), p = d * (d + 2 * h) + l) : (u = Math.max(0, -(o * n + a)), d = u > 0 ? n : Math.min(Math.max(-n, -h), n), p = -u * u + d * (d + 2 * h) + l);
    else
      d = o > 0 ? -n : n, u = Math.max(0, -(o * d + a)), p = -u * u + d * (d + 2 * h) + l;
    return s && s.copy(this.origin).addScaledVector(this.direction, u), i && i.copy(ci).addScaledVector(xs, d), p;
  }
  /**
   * Intersects this ray with the given sphere, returning the intersection
   * point or `null` if there is no intersection.
   *
   * @param {Sphere} sphere - The sphere to intersect.
   * @param {Vector3} target - The target vector that is used to store the method's result.
   * @return {?Vector3} The intersection point.
   */
  intersectSphere(t, e) {
    qt.subVectors(t.center, this.origin);
    const s = qt.dot(this.direction), i = qt.dot(qt) - s * s, n = t.radius * t.radius;
    if (i > n) return null;
    const o = Math.sqrt(n - i), a = s - o, h = s + o;
    return h < 0 ? null : a < 0 ? this.at(h, e) : this.at(a, e);
  }
  /**
   * Returns `true` if this ray intersects with the given sphere.
   *
   * @param {Sphere} sphere - The sphere to intersect.
   * @return {boolean} Whether this ray intersects with the given sphere or not.
   */
  intersectsSphere(t) {
    return this.distanceSqToPoint(t.center) <= t.radius * t.radius;
  }
  /**
   * Computes the distance from the ray's origin to the given plane. Returns `null` if the ray
   * does not intersect with the plane.
   *
   * @param {Plane} plane - The plane to compute the distance to.
   * @return {?number} Whether this ray intersects with the given sphere or not.
   */
  distanceToPlane(t) {
    const e = t.normal.dot(this.direction);
    if (e === 0)
      return t.distanceToPoint(this.origin) === 0 ? 0 : null;
    const s = -(this.origin.dot(t.normal) + t.constant) / e;
    return s >= 0 ? s : null;
  }
  /**
   * Intersects this ray with the given plane, returning the intersection
   * point or `null` if there is no intersection.
   *
   * @param {Plane} plane - The plane to intersect.
   * @param {Vector3} target - The target vector that is used to store the method's result.
   * @return {?Vector3} The intersection point.
   */
  intersectPlane(t, e) {
    const s = this.distanceToPlane(t);
    return s === null ? null : this.at(s, e);
  }
  /**
   * Returns `true` if this ray intersects with the given plane.
   *
   * @param {Plane} plane - The plane to intersect.
   * @return {boolean} Whether this ray intersects with the given plane or not.
   */
  intersectsPlane(t) {
    const e = t.distanceToPoint(this.origin);
    return e === 0 || t.normal.dot(this.direction) * e < 0;
  }
  /**
   * Intersects this ray with the given bounding box, returning the intersection
   * point or `null` if there is no intersection.
   *
   * @param {Box3} box - The box to intersect.
   * @param {Vector3} target - The target vector that is used to store the method's result.
   * @return {?Vector3} The intersection point.
   */
  intersectBox(t, e) {
    let s, i, n, o, a, h;
    const l = 1 / this.direction.x, c = 1 / this.direction.y, u = 1 / this.direction.z, d = this.origin;
    return l >= 0 ? (s = (t.min.x - d.x) * l, i = (t.max.x - d.x) * l) : (s = (t.max.x - d.x) * l, i = (t.min.x - d.x) * l), c >= 0 ? (n = (t.min.y - d.y) * c, o = (t.max.y - d.y) * c) : (n = (t.max.y - d.y) * c, o = (t.min.y - d.y) * c), s > o || n > i || ((n > s || isNaN(s)) && (s = n), (o < i || isNaN(i)) && (i = o), u >= 0 ? (a = (t.min.z - d.z) * u, h = (t.max.z - d.z) * u) : (a = (t.max.z - d.z) * u, h = (t.min.z - d.z) * u), s > h || a > i) || ((a > s || s !== s) && (s = a), (h < i || i !== i) && (i = h), i < 0) ? null : this.at(s >= 0 ? s : i, e);
  }
  /**
   * Returns `true` if this ray intersects with the given box.
   *
   * @param {Box3} box - The box to intersect.
   * @return {boolean} Whether this ray intersects with the given box or not.
   */
  intersectsBox(t) {
    return this.intersectBox(t, qt) !== null;
  }
  /**
   * Intersects this ray with the given triangle, returning the intersection
   * point or `null` if there is no intersection.
   *
   * @param {Vector3} a - The first vertex of the triangle.
   * @param {Vector3} b - The second vertex of the triangle.
   * @param {Vector3} c - The third vertex of the triangle.
   * @param {boolean} backfaceCulling - Whether to use backface culling or not.
   * @param {Vector3} target - The target vector that is used to store the method's result.
   * @return {?Vector3} The intersection point.
   */
  intersectTriangle(t, e, s, i, n) {
    li.subVectors(e, t), gs.subVectors(s, t), ui.crossVectors(li, gs);
    let o = this.direction.dot(ui), a;
    if (o > 0) {
      if (i) return null;
      a = 1;
    } else if (o < 0)
      a = -1, o = -o;
    else
      return null;
    jt.subVectors(this.origin, t);
    const h = a * this.direction.dot(gs.crossVectors(jt, gs));
    if (h < 0)
      return null;
    const l = a * this.direction.dot(li.cross(jt));
    if (l < 0 || h + l > o)
      return null;
    const c = -a * jt.dot(ui);
    return c < 0 ? null : this.at(c / o, n);
  }
  /**
   * Transforms this ray with the given 4x4 transformation matrix.
   *
   * @param {Matrix4} matrix4 - The transformation matrix.
   * @return {Ray} A reference to this ray.
   */
  applyMatrix4(t) {
    return this.origin.applyMatrix4(t), this.direction.transformDirection(t), this;
  }
  /**
   * Returns `true` if this ray is equal with the given one.
   *
   * @param {Ray} ray - The ray to test for equality.
   * @return {boolean} Whether this ray is equal with the given one.
   */
  equals(t) {
    return t.origin.equals(this.origin) && t.direction.equals(this.direction);
  }
  /**
   * Returns a new ray with copied values from this instance.
   *
   * @return {Ray} A clone of this instance.
   */
  clone() {
    return new this.constructor().copy(this);
  }
}
class pt {
  /**
   * Constructs a new 4x4 matrix. The arguments are supposed to be
   * in row-major order. If no arguments are provided, the constructor
   * initializes the matrix as an identity matrix.
   *
   * @param {number} [n11] - 1-1 matrix element.
   * @param {number} [n12] - 1-2 matrix element.
   * @param {number} [n13] - 1-3 matrix element.
   * @param {number} [n14] - 1-4 matrix element.
   * @param {number} [n21] - 2-1 matrix element.
   * @param {number} [n22] - 2-2 matrix element.
   * @param {number} [n23] - 2-3 matrix element.
   * @param {number} [n24] - 2-4 matrix element.
   * @param {number} [n31] - 3-1 matrix element.
   * @param {number} [n32] - 3-2 matrix element.
   * @param {number} [n33] - 3-3 matrix element.
   * @param {number} [n34] - 3-4 matrix element.
   * @param {number} [n41] - 4-1 matrix element.
   * @param {number} [n42] - 4-2 matrix element.
   * @param {number} [n43] - 4-3 matrix element.
   * @param {number} [n44] - 4-4 matrix element.
   */
  constructor(t, e, s, i, n, o, a, h, l, c, u, d, p, f, y, x) {
    pt.prototype.isMatrix4 = !0, this.elements = [
      1,
      0,
      0,
      0,
      0,
      1,
      0,
      0,
      0,
      0,
      1,
      0,
      0,
      0,
      0,
      1
    ], t !== void 0 && this.set(t, e, s, i, n, o, a, h, l, c, u, d, p, f, y, x);
  }
  /**
   * Sets the elements of the matrix.The arguments are supposed to be
   * in row-major order.
   *
   * @param {number} [n11] - 1-1 matrix element.
   * @param {number} [n12] - 1-2 matrix element.
   * @param {number} [n13] - 1-3 matrix element.
   * @param {number} [n14] - 1-4 matrix element.
   * @param {number} [n21] - 2-1 matrix element.
   * @param {number} [n22] - 2-2 matrix element.
   * @param {number} [n23] - 2-3 matrix element.
   * @param {number} [n24] - 2-4 matrix element.
   * @param {number} [n31] - 3-1 matrix element.
   * @param {number} [n32] - 3-2 matrix element.
   * @param {number} [n33] - 3-3 matrix element.
   * @param {number} [n34] - 3-4 matrix element.
   * @param {number} [n41] - 4-1 matrix element.
   * @param {number} [n42] - 4-2 matrix element.
   * @param {number} [n43] - 4-3 matrix element.
   * @param {number} [n44] - 4-4 matrix element.
   * @return {Matrix4} A reference to this matrix.
   */
  set(t, e, s, i, n, o, a, h, l, c, u, d, p, f, y, x) {
    const b = this.elements;
    return b[0] = t, b[4] = e, b[8] = s, b[12] = i, b[1] = n, b[5] = o, b[9] = a, b[13] = h, b[2] = l, b[6] = c, b[10] = u, b[14] = d, b[3] = p, b[7] = f, b[11] = y, b[15] = x, this;
  }
  /**
   * Sets this matrix to the 4x4 identity matrix.
   *
   * @return {Matrix4} A reference to this matrix.
   */
  identity() {
    return this.set(
      1,
      0,
      0,
      0,
      0,
      1,
      0,
      0,
      0,
      0,
      1,
      0,
      0,
      0,
      0,
      1
    ), this;
  }
  /**
   * Returns a matrix with copied values from this instance.
   *
   * @return {Matrix4} A clone of this instance.
   */
  clone() {
    return new pt().fromArray(this.elements);
  }
  /**
   * Copies the values of the given matrix to this instance.
   *
   * @param {Matrix4} m - The matrix to copy.
   * @return {Matrix4} A reference to this matrix.
   */
  copy(t) {
    const e = this.elements, s = t.elements;
    return e[0] = s[0], e[1] = s[1], e[2] = s[2], e[3] = s[3], e[4] = s[4], e[5] = s[5], e[6] = s[6], e[7] = s[7], e[8] = s[8], e[9] = s[9], e[10] = s[10], e[11] = s[11], e[12] = s[12], e[13] = s[13], e[14] = s[14], e[15] = s[15], this;
  }
  /**
   * Copies the translation component of the given matrix
   * into this matrix's translation component.
   *
   * @param {Matrix4} m - The matrix to copy the translation component.
   * @return {Matrix4} A reference to this matrix.
   */
  copyPosition(t) {
    const e = this.elements, s = t.elements;
    return e[12] = s[12], e[13] = s[13], e[14] = s[14], this;
  }
  /**
   * Set the upper 3x3 elements of this matrix to the values of given 3x3 matrix.
   *
   * @param {Matrix3} m - The 3x3 matrix.
   * @return {Matrix4} A reference to this matrix.
   */
  setFromMatrix3(t) {
    const e = t.elements;
    return this.set(
      e[0],
      e[3],
      e[6],
      0,
      e[1],
      e[4],
      e[7],
      0,
      e[2],
      e[5],
      e[8],
      0,
      0,
      0,
      0,
      1
    ), this;
  }
  /**
   * Extracts the basis of this matrix into the three axis vectors provided.
   *
   * @param {Vector3} xAxis - The basis's x axis.
   * @param {Vector3} yAxis - The basis's y axis.
   * @param {Vector3} zAxis - The basis's z axis.
   * @return {Matrix4} A reference to this matrix.
   */
  extractBasis(t, e, s) {
    return t.setFromMatrixColumn(this, 0), e.setFromMatrixColumn(this, 1), s.setFromMatrixColumn(this, 2), this;
  }
  /**
   * Sets the given basis vectors to this matrix.
   *
   * @param {Vector3} xAxis - The basis's x axis.
   * @param {Vector3} yAxis - The basis's y axis.
   * @param {Vector3} zAxis - The basis's z axis.
   * @return {Matrix4} A reference to this matrix.
   */
  makeBasis(t, e, s) {
    return this.set(
      t.x,
      e.x,
      s.x,
      0,
      t.y,
      e.y,
      s.y,
      0,
      t.z,
      e.z,
      s.z,
      0,
      0,
      0,
      0,
      1
    ), this;
  }
  /**
   * Extracts the rotation component of the given matrix
   * into this matrix's rotation component.
   *
   * Note: This method does not support reflection matrices.
   *
   * @param {Matrix4} m - The matrix.
   * @return {Matrix4} A reference to this matrix.
   */
  extractRotation(t) {
    const e = this.elements, s = t.elements, i = 1 / Re.setFromMatrixColumn(t, 0).length(), n = 1 / Re.setFromMatrixColumn(t, 1).length(), o = 1 / Re.setFromMatrixColumn(t, 2).length();
    return e[0] = s[0] * i, e[1] = s[1] * i, e[2] = s[2] * i, e[3] = 0, e[4] = s[4] * n, e[5] = s[5] * n, e[6] = s[6] * n, e[7] = 0, e[8] = s[8] * o, e[9] = s[9] * o, e[10] = s[10] * o, e[11] = 0, e[12] = 0, e[13] = 0, e[14] = 0, e[15] = 1, this;
  }
  /**
   * Sets the rotation component (the upper left 3x3 matrix) of this matrix to
   * the rotation specified by the given Euler angles. The rest of
   * the matrix is set to the identity. Depending on the {@link Euler#order},
   * there are six possible outcomes. See [this page]{@link https://en.wikipedia.org/wiki/Euler_angles#Rotation_matrix}
   * for a complete list.
   *
   * @param {Euler} euler - The Euler angles.
   * @return {Matrix4} A reference to this matrix.
   */
  makeRotationFromEuler(t) {
    const e = this.elements, s = t.x, i = t.y, n = t.z, o = Math.cos(s), a = Math.sin(s), h = Math.cos(i), l = Math.sin(i), c = Math.cos(n), u = Math.sin(n);
    if (t.order === "XYZ") {
      const d = o * c, p = o * u, f = a * c, y = a * u;
      e[0] = h * c, e[4] = -h * u, e[8] = l, e[1] = p + f * l, e[5] = d - y * l, e[9] = -a * h, e[2] = y - d * l, e[6] = f + p * l, e[10] = o * h;
    } else if (t.order === "YXZ") {
      const d = h * c, p = h * u, f = l * c, y = l * u;
      e[0] = d + y * a, e[4] = f * a - p, e[8] = o * l, e[1] = o * u, e[5] = o * c, e[9] = -a, e[2] = p * a - f, e[6] = y + d * a, e[10] = o * h;
    } else if (t.order === "ZXY") {
      const d = h * c, p = h * u, f = l * c, y = l * u;
      e[0] = d - y * a, e[4] = -o * u, e[8] = f + p * a, e[1] = p + f * a, e[5] = o * c, e[9] = y - d * a, e[2] = -o * l, e[6] = a, e[10] = o * h;
    } else if (t.order === "ZYX") {
      const d = o * c, p = o * u, f = a * c, y = a * u;
      e[0] = h * c, e[4] = f * l - p, e[8] = d * l + y, e[1] = h * u, e[5] = y * l + d, e[9] = p * l - f, e[2] = -l, e[6] = a * h, e[10] = o * h;
    } else if (t.order === "YZX") {
      const d = o * h, p = o * l, f = a * h, y = a * l;
      e[0] = h * c, e[4] = y - d * u, e[8] = f * u + p, e[1] = u, e[5] = o * c, e[9] = -a * c, e[2] = -l * c, e[6] = p * u + f, e[10] = d - y * u;
    } else if (t.order === "XZY") {
      const d = o * h, p = o * l, f = a * h, y = a * l;
      e[0] = h * c, e[4] = -u, e[8] = l * c, e[1] = d * u + y, e[5] = o * c, e[9] = p * u - f, e[2] = f * u - p, e[6] = a * c, e[10] = y * u + d;
    }
    return e[3] = 0, e[7] = 0, e[11] = 0, e[12] = 0, e[13] = 0, e[14] = 0, e[15] = 1, this;
  }
  /**
   * Sets the rotation component of this matrix to the rotation specified by
   * the given Quaternion as outlined [here]{@link https://en.wikipedia.org/wiki/Rotation_matrix#Quaternion}
   * The rest of the matrix is set to the identity.
   *
   * @param {Quaternion} q - The Quaternion.
   * @return {Matrix4} A reference to this matrix.
   */
  makeRotationFromQuaternion(t) {
    return this.compose(eo, t, so);
  }
  /**
   * Sets the rotation component of the transformation matrix, looking from `eye` towards
   * `target`, and oriented by the up-direction.
   *
   * @param {Vector3} eye - The eye vector.
   * @param {Vector3} target - The target vector.
   * @param {Vector3} up - The up vector.
   * @return {Matrix4} A reference to this matrix.
   */
  lookAt(t, e, s) {
    const i = this.elements;
    return xt.subVectors(t, e), xt.lengthSq() === 0 && (xt.z = 1), xt.normalize(), Kt.crossVectors(s, xt), Kt.lengthSq() === 0 && (Math.abs(s.z) === 1 ? xt.x += 1e-4 : xt.z += 1e-4, xt.normalize(), Kt.crossVectors(s, xt)), Kt.normalize(), Ms.crossVectors(xt, Kt), i[0] = Kt.x, i[4] = Ms.x, i[8] = xt.x, i[1] = Kt.y, i[5] = Ms.y, i[9] = xt.y, i[2] = Kt.z, i[6] = Ms.z, i[10] = xt.z, this;
  }
  /**
   * Post-multiplies this matrix by the given 4x4 matrix.
   *
   * @param {Matrix4} m - The matrix to multiply with.
   * @return {Matrix4} A reference to this matrix.
   */
  multiply(t) {
    return this.multiplyMatrices(this, t);
  }
  /**
   * Pre-multiplies this matrix by the given 4x4 matrix.
   *
   * @param {Matrix4} m - The matrix to multiply with.
   * @return {Matrix4} A reference to this matrix.
   */
  premultiply(t) {
    return this.multiplyMatrices(t, this);
  }
  /**
   * Multiples the given 4x4 matrices and stores the result
   * in this matrix.
   *
   * @param {Matrix4} a - The first matrix.
   * @param {Matrix4} b - The second matrix.
   * @return {Matrix4} A reference to this matrix.
   */
  multiplyMatrices(t, e) {
    const s = t.elements, i = e.elements, n = this.elements, o = s[0], a = s[4], h = s[8], l = s[12], c = s[1], u = s[5], d = s[9], p = s[13], f = s[2], y = s[6], x = s[10], b = s[14], z = s[3], w = s[7], A = s[11], I = s[15], G = i[0], S = i[4], T = i[8], V = i[12], U = i[1], m = i[5], v = i[9], _ = i[13], C = i[2], R = i[6], F = i[10], D = i[14], J = i[3], k = i[7], P = i[11], W = i[15];
    return n[0] = o * G + a * U + h * C + l * J, n[4] = o * S + a * m + h * R + l * k, n[8] = o * T + a * v + h * F + l * P, n[12] = o * V + a * _ + h * D + l * W, n[1] = c * G + u * U + d * C + p * J, n[5] = c * S + u * m + d * R + p * k, n[9] = c * T + u * v + d * F + p * P, n[13] = c * V + u * _ + d * D + p * W, n[2] = f * G + y * U + x * C + b * J, n[6] = f * S + y * m + x * R + b * k, n[10] = f * T + y * v + x * F + b * P, n[14] = f * V + y * _ + x * D + b * W, n[3] = z * G + w * U + A * C + I * J, n[7] = z * S + w * m + A * R + I * k, n[11] = z * T + w * v + A * F + I * P, n[15] = z * V + w * _ + A * D + I * W, this;
  }
  /**
   * Multiplies every component of the matrix by the given scalar.
   *
   * @param {number} s - The scalar.
   * @return {Matrix4} A reference to this matrix.
   */
  multiplyScalar(t) {
    const e = this.elements;
    return e[0] *= t, e[4] *= t, e[8] *= t, e[12] *= t, e[1] *= t, e[5] *= t, e[9] *= t, e[13] *= t, e[2] *= t, e[6] *= t, e[10] *= t, e[14] *= t, e[3] *= t, e[7] *= t, e[11] *= t, e[15] *= t, this;
  }
  /**
   * Computes and returns the determinant of this matrix.
   *
   * Based on the method outlined [here]{@link http://www.euclideanspace.com/maths/algebra/matrix/functions/inverse/fourD/index.html}.
   *
   * @return {number} The determinant.
   */
  determinant() {
    const t = this.elements, e = t[0], s = t[4], i = t[8], n = t[12], o = t[1], a = t[5], h = t[9], l = t[13], c = t[2], u = t[6], d = t[10], p = t[14], f = t[3], y = t[7], x = t[11], b = t[15];
    return f * (+n * h * u - i * l * u - n * a * d + s * l * d + i * a * p - s * h * p) + y * (+e * h * p - e * l * d + n * o * d - i * o * p + i * l * c - n * h * c) + x * (+e * l * u - e * a * p - n * o * u + s * o * p + n * a * c - s * l * c) + b * (-i * a * c - e * h * u + e * a * d + i * o * u - s * o * d + s * h * c);
  }
  /**
   * Transposes this matrix in place.
   *
   * @return {Matrix4} A reference to this matrix.
   */
  transpose() {
    const t = this.elements;
    let e;
    return e = t[1], t[1] = t[4], t[4] = e, e = t[2], t[2] = t[8], t[8] = e, e = t[6], t[6] = t[9], t[9] = e, e = t[3], t[3] = t[12], t[12] = e, e = t[7], t[7] = t[13], t[13] = e, e = t[11], t[11] = t[14], t[14] = e, this;
  }
  /**
   * Sets the position component for this matrix from the given vector,
   * without affecting the rest of the matrix.
   *
   * @param {number|Vector3} x - The x component of the vector or alternatively the vector object.
   * @param {number} y - The y component of the vector.
   * @param {number} z - The z component of the vector.
   * @return {Matrix4} A reference to this matrix.
   */
  setPosition(t, e, s) {
    const i = this.elements;
    return t.isVector3 ? (i[12] = t.x, i[13] = t.y, i[14] = t.z) : (i[12] = t, i[13] = e, i[14] = s), this;
  }
  /**
   * Inverts this matrix, using the [analytic method]{@link https://en.wikipedia.org/wiki/Invertible_matrix#Analytic_solution}.
   * You can not invert with a determinant of zero. If you attempt this, the method produces
   * a zero matrix instead.
   *
   * @return {Matrix4} A reference to this matrix.
   */
  invert() {
    const t = this.elements, e = t[0], s = t[1], i = t[2], n = t[3], o = t[4], a = t[5], h = t[6], l = t[7], c = t[8], u = t[9], d = t[10], p = t[11], f = t[12], y = t[13], x = t[14], b = t[15], z = u * x * l - y * d * l + y * h * p - a * x * p - u * h * b + a * d * b, w = f * d * l - c * x * l - f * h * p + o * x * p + c * h * b - o * d * b, A = c * y * l - f * u * l + f * a * p - o * y * p - c * a * b + o * u * b, I = f * u * h - c * y * h - f * a * d + o * y * d + c * a * x - o * u * x, G = e * z + s * w + i * A + n * I;
    if (G === 0) return this.set(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0);
    const S = 1 / G;
    return t[0] = z * S, t[1] = (y * d * n - u * x * n - y * i * p + s * x * p + u * i * b - s * d * b) * S, t[2] = (a * x * n - y * h * n + y * i * l - s * x * l - a * i * b + s * h * b) * S, t[3] = (u * h * n - a * d * n - u * i * l + s * d * l + a * i * p - s * h * p) * S, t[4] = w * S, t[5] = (c * x * n - f * d * n + f * i * p - e * x * p - c * i * b + e * d * b) * S, t[6] = (f * h * n - o * x * n - f * i * l + e * x * l + o * i * b - e * h * b) * S, t[7] = (o * d * n - c * h * n + c * i * l - e * d * l - o * i * p + e * h * p) * S, t[8] = A * S, t[9] = (f * u * n - c * y * n - f * s * p + e * y * p + c * s * b - e * u * b) * S, t[10] = (o * y * n - f * a * n + f * s * l - e * y * l - o * s * b + e * a * b) * S, t[11] = (c * a * n - o * u * n - c * s * l + e * u * l + o * s * p - e * a * p) * S, t[12] = I * S, t[13] = (c * y * i - f * u * i + f * s * d - e * y * d - c * s * x + e * u * x) * S, t[14] = (f * a * i - o * y * i - f * s * h + e * y * h + o * s * x - e * a * x) * S, t[15] = (o * u * i - c * a * i + c * s * h - e * u * h - o * s * d + e * a * d) * S, this;
  }
  /**
   * Multiplies the columns of this matrix by the given vector.
   *
   * @param {Vector3} v - The scale vector.
   * @return {Matrix4} A reference to this matrix.
   */
  scale(t) {
    const e = this.elements, s = t.x, i = t.y, n = t.z;
    return e[0] *= s, e[4] *= i, e[8] *= n, e[1] *= s, e[5] *= i, e[9] *= n, e[2] *= s, e[6] *= i, e[10] *= n, e[3] *= s, e[7] *= i, e[11] *= n, this;
  }
  /**
   * Gets the maximum scale value of the three axes.
   *
   * @return {number} The maximum scale.
   */
  getMaxScaleOnAxis() {
    const t = this.elements, e = t[0] * t[0] + t[1] * t[1] + t[2] * t[2], s = t[4] * t[4] + t[5] * t[5] + t[6] * t[6], i = t[8] * t[8] + t[9] * t[9] + t[10] * t[10];
    return Math.sqrt(Math.max(e, s, i));
  }
  /**
   * Sets this matrix as a translation transform from the given vector.
   *
   * @param {number|Vector3} x - The amount to translate in the X axis or alternatively a translation vector.
   * @param {number} y - The amount to translate in the Y axis.
   * @param {number} z - The amount to translate in the z axis.
   * @return {Matrix4} A reference to this matrix.
   */
  makeTranslation(t, e, s) {
    return t.isVector3 ? this.set(
      1,
      0,
      0,
      t.x,
      0,
      1,
      0,
      t.y,
      0,
      0,
      1,
      t.z,
      0,
      0,
      0,
      1
    ) : this.set(
      1,
      0,
      0,
      t,
      0,
      1,
      0,
      e,
      0,
      0,
      1,
      s,
      0,
      0,
      0,
      1
    ), this;
  }
  /**
   * Sets this matrix as a rotational transformation around the X axis by
   * the given angle.
   *
   * @param {number} theta - The rotation in radians.
   * @return {Matrix4} A reference to this matrix.
   */
  makeRotationX(t) {
    const e = Math.cos(t), s = Math.sin(t);
    return this.set(
      1,
      0,
      0,
      0,
      0,
      e,
      -s,
      0,
      0,
      s,
      e,
      0,
      0,
      0,
      0,
      1
    ), this;
  }
  /**
   * Sets this matrix as a rotational transformation around the Y axis by
   * the given angle.
   *
   * @param {number} theta - The rotation in radians.
   * @return {Matrix4} A reference to this matrix.
   */
  makeRotationY(t) {
    const e = Math.cos(t), s = Math.sin(t);
    return this.set(
      e,
      0,
      s,
      0,
      0,
      1,
      0,
      0,
      -s,
      0,
      e,
      0,
      0,
      0,
      0,
      1
    ), this;
  }
  /**
   * Sets this matrix as a rotational transformation around the Z axis by
   * the given angle.
   *
   * @param {number} theta - The rotation in radians.
   * @return {Matrix4} A reference to this matrix.
   */
  makeRotationZ(t) {
    const e = Math.cos(t), s = Math.sin(t);
    return this.set(
      e,
      -s,
      0,
      0,
      s,
      e,
      0,
      0,
      0,
      0,
      1,
      0,
      0,
      0,
      0,
      1
    ), this;
  }
  /**
   * Sets this matrix as a rotational transformation around the given axis by
   * the given angle.
   *
   * This is a somewhat controversial but mathematically sound alternative to
   * rotating via Quaternions. See the discussion [here]{@link https://www.gamedev.net/articles/programming/math-and-physics/do-we-really-need-quaternions-r1199}.
   *
   * @param {Vector3} axis - The normalized rotation axis.
   * @param {number} angle - The rotation in radians.
   * @return {Matrix4} A reference to this matrix.
   */
  makeRotationAxis(t, e) {
    const s = Math.cos(e), i = Math.sin(e), n = 1 - s, o = t.x, a = t.y, h = t.z, l = n * o, c = n * a;
    return this.set(
      l * o + s,
      l * a - i * h,
      l * h + i * a,
      0,
      l * a + i * h,
      c * a + s,
      c * h - i * o,
      0,
      l * h - i * a,
      c * h + i * o,
      n * h * h + s,
      0,
      0,
      0,
      0,
      1
    ), this;
  }
  /**
   * Sets this matrix as a scale transformation.
   *
   * @param {number} x - The amount to scale in the X axis.
   * @param {number} y - The amount to scale in the Y axis.
   * @param {number} z - The amount to scale in the Z axis.
   * @return {Matrix4} A reference to this matrix.
   */
  makeScale(t, e, s) {
    return this.set(
      t,
      0,
      0,
      0,
      0,
      e,
      0,
      0,
      0,
      0,
      s,
      0,
      0,
      0,
      0,
      1
    ), this;
  }
  /**
   * Sets this matrix as a shear transformation.
   *
   * @param {number} xy - The amount to shear X by Y.
   * @param {number} xz - The amount to shear X by Z.
   * @param {number} yx - The amount to shear Y by X.
   * @param {number} yz - The amount to shear Y by Z.
   * @param {number} zx - The amount to shear Z by X.
   * @param {number} zy - The amount to shear Z by Y.
   * @return {Matrix4} A reference to this matrix.
   */
  makeShear(t, e, s, i, n, o) {
    return this.set(
      1,
      s,
      n,
      0,
      t,
      1,
      o,
      0,
      e,
      i,
      1,
      0,
      0,
      0,
      0,
      1
    ), this;
  }
  /**
   * Sets this matrix to the transformation composed of the given position,
   * rotation (Quaternion) and scale.
   *
   * @param {Vector3} position - The position vector.
   * @param {Quaternion} quaternion - The rotation as a Quaternion.
   * @param {Vector3} scale - The scale vector.
   * @return {Matrix4} A reference to this matrix.
   */
  compose(t, e, s) {
    const i = this.elements, n = e._x, o = e._y, a = e._z, h = e._w, l = n + n, c = o + o, u = a + a, d = n * l, p = n * c, f = n * u, y = o * c, x = o * u, b = a * u, z = h * l, w = h * c, A = h * u, I = s.x, G = s.y, S = s.z;
    return i[0] = (1 - (y + b)) * I, i[1] = (p + A) * I, i[2] = (f - w) * I, i[3] = 0, i[4] = (p - A) * G, i[5] = (1 - (d + b)) * G, i[6] = (x + z) * G, i[7] = 0, i[8] = (f + w) * S, i[9] = (x - z) * S, i[10] = (1 - (d + y)) * S, i[11] = 0, i[12] = t.x, i[13] = t.y, i[14] = t.z, i[15] = 1, this;
  }
  /**
   * Decomposes this matrix into its position, rotation and scale components
   * and provides the result in the given objects.
   *
   * Note: Not all matrices are decomposable in this way. For example, if an
   * object has a non-uniformly scaled parent, then the object's world matrix
   * may not be decomposable, and this method may not be appropriate.
   *
   * @param {Vector3} position - The position vector.
   * @param {Quaternion} quaternion - The rotation as a Quaternion.
   * @param {Vector3} scale - The scale vector.
   * @return {Matrix4} A reference to this matrix.
   */
  decompose(t, e, s) {
    const i = this.elements;
    let n = Re.set(i[0], i[1], i[2]).length();
    const o = Re.set(i[4], i[5], i[6]).length(), a = Re.set(i[8], i[9], i[10]).length();
    this.determinant() < 0 && (n = -n), t.x = i[12], t.y = i[13], t.z = i[14], zt.copy(this);
    const l = 1 / n, c = 1 / o, u = 1 / a;
    return zt.elements[0] *= l, zt.elements[1] *= l, zt.elements[2] *= l, zt.elements[4] *= c, zt.elements[5] *= c, zt.elements[6] *= c, zt.elements[8] *= u, zt.elements[9] *= u, zt.elements[10] *= u, e.setFromRotationMatrix(zt), s.x = n, s.y = o, s.z = a, this;
  }
  /**
  	 * Creates a perspective projection matrix. This is used internally by
  	 * {@link PerspectiveCamera#updateProjectionMatrix}.
  
  	 * @param {number} left - Left boundary of the viewing frustum at the near plane.
  	 * @param {number} right - Right boundary of the viewing frustum at the near plane.
  	 * @param {number} top - Top boundary of the viewing frustum at the near plane.
  	 * @param {number} bottom - Bottom boundary of the viewing frustum at the near plane.
  	 * @param {number} near - The distance from the camera to the near plane.
  	 * @param {number} far - The distance from the camera to the far plane.
  	 * @param {(WebGLCoordinateSystem|WebGPUCoordinateSystem)} [coordinateSystem=WebGLCoordinateSystem] - The coordinate system.
  	 * @return {Matrix4} A reference to this matrix.
  	 */
  makePerspective(t, e, s, i, n, o, a = 2e3) {
    const h = this.elements, l = 2 * n / (e - t), c = 2 * n / (s - i), u = (e + t) / (e - t), d = (s + i) / (s - i);
    let p, f;
    if (a === 2e3)
      p = -(o + n) / (o - n), f = -2 * o * n / (o - n);
    else if (a === 2001)
      p = -o / (o - n), f = -o * n / (o - n);
    else
      throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: " + a);
    return h[0] = l, h[4] = 0, h[8] = u, h[12] = 0, h[1] = 0, h[5] = c, h[9] = d, h[13] = 0, h[2] = 0, h[6] = 0, h[10] = p, h[14] = f, h[3] = 0, h[7] = 0, h[11] = -1, h[15] = 0, this;
  }
  /**
  	 * Creates a orthographic projection matrix. This is used internally by
  	 * {@link OrthographicCamera#updateProjectionMatrix}.
  
  	 * @param {number} left - Left boundary of the viewing frustum at the near plane.
  	 * @param {number} right - Right boundary of the viewing frustum at the near plane.
  	 * @param {number} top - Top boundary of the viewing frustum at the near plane.
  	 * @param {number} bottom - Bottom boundary of the viewing frustum at the near plane.
  	 * @param {number} near - The distance from the camera to the near plane.
  	 * @param {number} far - The distance from the camera to the far plane.
  	 * @param {(WebGLCoordinateSystem|WebGPUCoordinateSystem)} [coordinateSystem=WebGLCoordinateSystem] - The coordinate system.
  	 * @return {Matrix4} A reference to this matrix.
  	 */
  makeOrthographic(t, e, s, i, n, o, a = 2e3) {
    const h = this.elements, l = 1 / (e - t), c = 1 / (s - i), u = 1 / (o - n), d = (e + t) * l, p = (s + i) * c;
    let f, y;
    if (a === 2e3)
      f = (o + n) * u, y = -2 * u;
    else if (a === 2001)
      f = n * u, y = -1 * u;
    else
      throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: " + a);
    return h[0] = 2 * l, h[4] = 0, h[8] = 0, h[12] = -d, h[1] = 0, h[5] = 2 * c, h[9] = 0, h[13] = -p, h[2] = 0, h[6] = 0, h[10] = y, h[14] = -f, h[3] = 0, h[7] = 0, h[11] = 0, h[15] = 1, this;
  }
  /**
   * Returns `true` if this matrix is equal with the given one.
   *
   * @param {Matrix4} matrix - The matrix to test for equality.
   * @return {boolean} Whether this matrix is equal with the given one.
   */
  equals(t) {
    const e = this.elements, s = t.elements;
    for (let i = 0; i < 16; i++)
      if (e[i] !== s[i]) return !1;
    return !0;
  }
  /**
   * Sets the elements of the matrix from the given array.
   *
   * @param {Array<number>} array - The matrix elements in column-major order.
   * @param {number} [offset=0] - Index of the first element in the array.
   * @return {Matrix4} A reference to this matrix.
   */
  fromArray(t, e = 0) {
    for (let s = 0; s < 16; s++)
      this.elements[s] = t[s + e];
    return this;
  }
  /**
   * Writes the elements of this matrix to the given array. If no array is provided,
   * the method returns a new instance.
   *
   * @param {Array<number>} [array=[]] - The target array holding the matrix elements in column-major order.
   * @param {number} [offset=0] - Index of the first element in the array.
   * @return {Array<number>} The matrix elements in column-major order.
   */
  toArray(t = [], e = 0) {
    const s = this.elements;
    return t[e] = s[0], t[e + 1] = s[1], t[e + 2] = s[2], t[e + 3] = s[3], t[e + 4] = s[4], t[e + 5] = s[5], t[e + 6] = s[6], t[e + 7] = s[7], t[e + 8] = s[8], t[e + 9] = s[9], t[e + 10] = s[10], t[e + 11] = s[11], t[e + 12] = s[12], t[e + 13] = s[13], t[e + 14] = s[14], t[e + 15] = s[15], t;
  }
}
const Re = /* @__PURE__ */ new M(), zt = /* @__PURE__ */ new pt(), eo = /* @__PURE__ */ new M(0, 0, 0), so = /* @__PURE__ */ new M(1, 1, 1), Kt = /* @__PURE__ */ new M(), Ms = /* @__PURE__ */ new M(), xt = /* @__PURE__ */ new M(), yn = /* @__PURE__ */ new pt(), mn = /* @__PURE__ */ new ls();
class ds {
  /**
   * Constructs a new euler instance.
   *
   * @param {number} [x=0] - The angle of the x axis in radians.
   * @param {number} [y=0] - The angle of the y axis in radians.
   * @param {number} [z=0] - The angle of the z axis in radians.
   * @param {string} [order=Euler.DEFAULT_ORDER] - A string representing the order that the rotations are applied.
   */
  constructor(t = 0, e = 0, s = 0, i = ds.DEFAULT_ORDER) {
    this.isEuler = !0, this._x = t, this._y = e, this._z = s, this._order = i;
  }
  /**
   * The angle of the x axis in radians.
   *
   * @type {number}
   * @default 0
   */
  get x() {
    return this._x;
  }
  set x(t) {
    this._x = t, this._onChangeCallback();
  }
  /**
   * The angle of the y axis in radians.
   *
   * @type {number}
   * @default 0
   */
  get y() {
    return this._y;
  }
  set y(t) {
    this._y = t, this._onChangeCallback();
  }
  /**
   * The angle of the z axis in radians.
   *
   * @type {number}
   * @default 0
   */
  get z() {
    return this._z;
  }
  set z(t) {
    this._z = t, this._onChangeCallback();
  }
  /**
   * A string representing the order that the rotations are applied.
   *
   * @type {string}
   * @default 'XYZ'
   */
  get order() {
    return this._order;
  }
  set order(t) {
    this._order = t, this._onChangeCallback();
  }
  /**
   * Sets the Euler components.
   *
   * @param {number} x - The angle of the x axis in radians.
   * @param {number} y - The angle of the y axis in radians.
   * @param {number} z - The angle of the z axis in radians.
   * @param {string} [order] - A string representing the order that the rotations are applied.
   * @return {Euler} A reference to this Euler instance.
   */
  set(t, e, s, i = this._order) {
    return this._x = t, this._y = e, this._z = s, this._order = i, this._onChangeCallback(), this;
  }
  /**
   * Returns a new Euler instance with copied values from this instance.
   *
   * @return {Euler} A clone of this instance.
   */
  clone() {
    return new this.constructor(this._x, this._y, this._z, this._order);
  }
  /**
   * Copies the values of the given Euler instance to this instance.
   *
   * @param {Euler} euler - The Euler instance to copy.
   * @return {Euler} A reference to this Euler instance.
   */
  copy(t) {
    return this._x = t._x, this._y = t._y, this._z = t._z, this._order = t._order, this._onChangeCallback(), this;
  }
  /**
   * Sets the angles of this Euler instance from a pure rotation matrix.
   *
   * @param {Matrix4} m - A 4x4 matrix of which the upper 3x3 of matrix is a pure rotation matrix (i.e. unscaled).
   * @param {string} [order] - A string representing the order that the rotations are applied.
   * @param {boolean} [update=true] - Whether the internal `onChange` callback should be executed or not.
   * @return {Euler} A reference to this Euler instance.
   */
  setFromRotationMatrix(t, e = this._order, s = !0) {
    const i = t.elements, n = i[0], o = i[4], a = i[8], h = i[1], l = i[5], c = i[9], u = i[2], d = i[6], p = i[10];
    switch (e) {
      case "XYZ":
        this._y = Math.asin(H(a, -1, 1)), Math.abs(a) < 0.9999999 ? (this._x = Math.atan2(-c, p), this._z = Math.atan2(-o, n)) : (this._x = Math.atan2(d, l), this._z = 0);
        break;
      case "YXZ":
        this._x = Math.asin(-H(c, -1, 1)), Math.abs(c) < 0.9999999 ? (this._y = Math.atan2(a, p), this._z = Math.atan2(h, l)) : (this._y = Math.atan2(-u, n), this._z = 0);
        break;
      case "ZXY":
        this._x = Math.asin(H(d, -1, 1)), Math.abs(d) < 0.9999999 ? (this._y = Math.atan2(-u, p), this._z = Math.atan2(-o, l)) : (this._y = 0, this._z = Math.atan2(h, n));
        break;
      case "ZYX":
        this._y = Math.asin(-H(u, -1, 1)), Math.abs(u) < 0.9999999 ? (this._x = Math.atan2(d, p), this._z = Math.atan2(h, n)) : (this._x = 0, this._z = Math.atan2(-o, l));
        break;
      case "YZX":
        this._z = Math.asin(H(h, -1, 1)), Math.abs(h) < 0.9999999 ? (this._x = Math.atan2(-c, l), this._y = Math.atan2(-u, n)) : (this._x = 0, this._y = Math.atan2(a, p));
        break;
      case "XZY":
        this._z = Math.asin(-H(o, -1, 1)), Math.abs(o) < 0.9999999 ? (this._x = Math.atan2(d, l), this._y = Math.atan2(a, n)) : (this._x = Math.atan2(-c, p), this._y = 0);
        break;
      default:
        console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: " + e);
    }
    return this._order = e, s === !0 && this._onChangeCallback(), this;
  }
  /**
   * Sets the angles of this Euler instance from a normalized quaternion.
   *
   * @param {Quaternion} q - A normalized Quaternion.
   * @param {string} [order] - A string representing the order that the rotations are applied.
   * @param {boolean} [update=true] - Whether the internal `onChange` callback should be executed or not.
   * @return {Euler} A reference to this Euler instance.
   */
  setFromQuaternion(t, e, s) {
    return yn.makeRotationFromQuaternion(t), this.setFromRotationMatrix(yn, e, s);
  }
  /**
   * Sets the angles of this Euler instance from the given vector.
   *
   * @param {Vector3} v - The vector.
   * @param {string} [order] - A string representing the order that the rotations are applied.
   * @return {Euler} A reference to this Euler instance.
   */
  setFromVector3(t, e = this._order) {
    return this.set(t.x, t.y, t.z, e);
  }
  /**
   * Resets the euler angle with a new order by creating a quaternion from this
   * euler angle and then setting this euler angle with the quaternion and the
   * new order.
   *
   * Warning: This discards revolution information.
   *
   * @param {string} [newOrder] - A string representing the new order that the rotations are applied.
   * @return {Euler} A reference to this Euler instance.
   */
  reorder(t) {
    return mn.setFromEuler(this), this.setFromQuaternion(mn, t);
  }
  /**
   * Returns `true` if this Euler instance is equal with the given one.
   *
   * @param {Euler} euler - The Euler instance to test for equality.
   * @return {boolean} Whether this Euler instance is equal with the given one.
   */
  equals(t) {
    return t._x === this._x && t._y === this._y && t._z === this._z && t._order === this._order;
  }
  /**
   * Sets this Euler instance's components to values from the given array. The first three
   * entries of the array are assign to the x,y and z components. An optional fourth entry
   * defines the Euler order.
   *
   * @param {Array<number,number,number,?string>} array - An array holding the Euler component values.
   * @return {Euler} A reference to this Euler instance.
   */
  fromArray(t) {
    return this._x = t[0], this._y = t[1], this._z = t[2], t[3] !== void 0 && (this._order = t[3]), this._onChangeCallback(), this;
  }
  /**
   * Writes the components of this Euler instance to the given array. If no array is provided,
   * the method returns a new instance.
   *
   * @param {Array<number,number,number,string>} [array=[]] - The target array holding the Euler components.
   * @param {number} [offset=0] - Index of the first element in the array.
   * @return {Array<number,number,number,string>} The Euler components.
   */
  toArray(t = [], e = 0) {
    return t[e] = this._x, t[e + 1] = this._y, t[e + 2] = this._z, t[e + 3] = this._order, t;
  }
  _onChange(t) {
    return this._onChangeCallback = t, this;
  }
  _onChangeCallback() {
  }
  *[Symbol.iterator]() {
    yield this._x, yield this._y, yield this._z, yield this._order;
  }
}
ds.DEFAULT_ORDER = "XYZ";
class io {
  /**
   * Constructs a new layers instance, with membership
   * initially set to layer `0`.
   */
  constructor() {
    this.mask = 1;
  }
  /**
   * Sets membership to the given layer, and remove membership all other layers.
   *
   * @param {number} layer - The layer to set.
   */
  set(t) {
    this.mask = (1 << t | 0) >>> 0;
  }
  /**
   * Adds membership of the given layer.
   *
   * @param {number} layer - The layer to enable.
   */
  enable(t) {
    this.mask |= 1 << t | 0;
  }
  /**
   * Adds membership to all layers.
   */
  enableAll() {
    this.mask = -1;
  }
  /**
   * Toggles the membership of the given layer.
   *
   * @param {number} layer - The layer to toggle.
   */
  toggle(t) {
    this.mask ^= 1 << t | 0;
  }
  /**
   * Removes membership of the given layer.
   *
   * @param {number} layer - The layer to enable.
   */
  disable(t) {
    this.mask &= ~(1 << t | 0);
  }
  /**
   * Removes the membership from all layers.
   */
  disableAll() {
    this.mask = 0;
  }
  /**
   * Returns `true` if this and the given layers object have at least one
   * layer in common.
   *
   * @param {Layers} layers - The layers to test.
   * @return {boolean } Whether this and the given layers object have at least one layer in common or not.
   */
  test(t) {
    return (this.mask & t.mask) !== 0;
  }
  /**
   * Returns `true` if the given layer is enabled.
   *
   * @param {number} layer - The layer to test.
   * @return {boolean } Whether the given layer is enabled or not.
   */
  isEnabled(t) {
    return (this.mask & (1 << t | 0)) !== 0;
  }
}
let no = 0;
const xn = /* @__PURE__ */ new M(), Oe = /* @__PURE__ */ new ls(), Ut = /* @__PURE__ */ new pt(), bs = /* @__PURE__ */ new M(), Ye = /* @__PURE__ */ new M(), ro = /* @__PURE__ */ new M(), oo = /* @__PURE__ */ new ls(), gn = /* @__PURE__ */ new M(1, 0, 0), Mn = /* @__PURE__ */ new M(0, 1, 0), bn = /* @__PURE__ */ new M(0, 0, 1), wn = { type: "added" }, ao = { type: "removed" }, Fe = { type: "childadded", child: null }, di = { type: "childremoved", child: null };
class Ft extends Ws {
  /**
   * Constructs a new 3D object.
   */
  constructor() {
    super(), this.isObject3D = !0, Object.defineProperty(this, "id", { value: no++ }), this.uuid = qe(), this.name = "", this.type = "Object3D", this.parent = null, this.children = [], this.up = Ft.DEFAULT_UP.clone();
    const t = new M(), e = new ds(), s = new ls(), i = new M(1, 1, 1);
    function n() {
      s.setFromEuler(e, !1);
    }
    function o() {
      e.setFromQuaternion(s, void 0, !1);
    }
    e._onChange(n), s._onChange(o), Object.defineProperties(this, {
      /**
       * Represents the object's local position.
       *
       * @name Object3D#position
       * @type {Vector3}
       * @default (0,0,0)
       */
      position: {
        configurable: !0,
        enumerable: !0,
        value: t
      },
      /**
       * Represents the object's local rotation as Euler angles, in radians.
       *
       * @name Object3D#rotation
       * @type {Euler}
       * @default (0,0,0)
       */
      rotation: {
        configurable: !0,
        enumerable: !0,
        value: e
      },
      /**
       * Represents the object's local rotation as Quaternions.
       *
       * @name Object3D#quaternion
       * @type {Quaternion}
       */
      quaternion: {
        configurable: !0,
        enumerable: !0,
        value: s
      },
      /**
       * Represents the object's local scale.
       *
       * @name Object3D#scale
       * @type {Vector3}
       * @default (1,1,1)
       */
      scale: {
        configurable: !0,
        enumerable: !0,
        value: i
      },
      /**
       * Represents the object's model-view matrix.
       *
       * @name Object3D#modelViewMatrix
       * @type {Matrix4}
       */
      modelViewMatrix: {
        value: new pt()
      },
      /**
       * Represents the object's normal matrix.
       *
       * @name Object3D#normalMatrix
       * @type {Matrix3}
       */
      normalMatrix: {
        value: new ae()
      }
    }), this.matrix = new pt(), this.matrixWorld = new pt(), this.matrixAutoUpdate = Ft.DEFAULT_MATRIX_AUTO_UPDATE, this.matrixWorldAutoUpdate = Ft.DEFAULT_MATRIX_WORLD_AUTO_UPDATE, this.matrixWorldNeedsUpdate = !1, this.layers = new io(), this.visible = !0, this.castShadow = !1, this.receiveShadow = !1, this.frustumCulled = !0, this.renderOrder = 0, this.animations = [], this.customDepthMaterial = void 0, this.customDistanceMaterial = void 0, this.userData = {};
  }
  /**
   * A callback that is executed immediately before a 3D object is rendered to a shadow map.
   *
   * @param {Renderer|WebGLRenderer} renderer - The renderer.
   * @param {Object3D} object - The 3D object.
   * @param {Camera} camera - The camera that is used to render the scene.
   * @param {Camera} shadowCamera - The shadow camera.
   * @param {BufferGeometry} geometry - The 3D object's geometry.
   * @param {Material} depthMaterial - The depth material.
   * @param {Object} group - The geometry group data.
   */
  onBeforeShadow() {
  }
  /**
   * A callback that is executed immediately after a 3D object is rendered to a shadow map.
   *
   * @param {Renderer|WebGLRenderer} renderer - The renderer.
   * @param {Object3D} object - The 3D object.
   * @param {Camera} camera - The camera that is used to render the scene.
   * @param {Camera} shadowCamera - The shadow camera.
   * @param {BufferGeometry} geometry - The 3D object's geometry.
   * @param {Material} depthMaterial - The depth material.
   * @param {Object} group - The geometry group data.
   */
  onAfterShadow() {
  }
  /**
   * A callback that is executed immediately before a 3D object is rendered.
   *
   * @param {Renderer|WebGLRenderer} renderer - The renderer.
   * @param {Object3D} object - The 3D object.
   * @param {Camera} camera - The camera that is used to render the scene.
   * @param {BufferGeometry} geometry - The 3D object's geometry.
   * @param {Material} material - The 3D object's material.
   * @param {Object} group - The geometry group data.
   */
  onBeforeRender() {
  }
  /**
   * A callback that is executed immediately after a 3D object is rendered.
   *
   * @param {Renderer|WebGLRenderer} renderer - The renderer.
   * @param {Object3D} object - The 3D object.
   * @param {Camera} camera - The camera that is used to render the scene.
   * @param {BufferGeometry} geometry - The 3D object's geometry.
   * @param {Material} material - The 3D object's material.
   * @param {Object} group - The geometry group data.
   */
  onAfterRender() {
  }
  /**
   * Applies the given transformation matrix to the object and updates the object's position,
   * rotation and scale.
   *
   * @param {Matrix4} matrix - The transformation matrix.
   */
  applyMatrix4(t) {
    this.matrixAutoUpdate && this.updateMatrix(), this.matrix.premultiply(t), this.matrix.decompose(this.position, this.quaternion, this.scale);
  }
  /**
   * Applies a rotation represented by given the quaternion to the 3D object.
   *
   * @param {Quaternion} q - The quaternion.
   * @return {Object3D} A reference to this instance.
   */
  applyQuaternion(t) {
    return this.quaternion.premultiply(t), this;
  }
  /**
   * Sets the given rotation represented as an axis/angle couple to the 3D object.
   *
   * @param {Vector3} axis - The (normalized) axis vector.
   * @param {number} angle - The angle in radians.
   */
  setRotationFromAxisAngle(t, e) {
    this.quaternion.setFromAxisAngle(t, e);
  }
  /**
   * Sets the given rotation represented as Euler angles to the 3D object.
   *
   * @param {Euler} euler - The Euler angles.
   */
  setRotationFromEuler(t) {
    this.quaternion.setFromEuler(t, !0);
  }
  /**
   * Sets the given rotation represented as rotation matrix to the 3D object.
   *
   * @param {Matrix4} m - Although a 4x4 matrix is expected, the upper 3x3 portion must be
   * a pure rotation matrix (i.e, unscaled).
   */
  setRotationFromMatrix(t) {
    this.quaternion.setFromRotationMatrix(t);
  }
  /**
   * Sets the given rotation represented as a Quaternion to the 3D object.
   *
   * @param {Quaternion} q - The Quaternion
   */
  setRotationFromQuaternion(t) {
    this.quaternion.copy(t);
  }
  /**
   * Rotates the 3D object along an axis in local space.
   *
   * @param {Vector3} axis - The (normalized) axis vector.
   * @param {number} angle - The angle in radians.
   * @return {Object3D} A reference to this instance.
   */
  rotateOnAxis(t, e) {
    return Oe.setFromAxisAngle(t, e), this.quaternion.multiply(Oe), this;
  }
  /**
   * Rotates the 3D object along an axis in world space.
   *
   * @param {Vector3} axis - The (normalized) axis vector.
   * @param {number} angle - The angle in radians.
   * @return {Object3D} A reference to this instance.
   */
  rotateOnWorldAxis(t, e) {
    return Oe.setFromAxisAngle(t, e), this.quaternion.premultiply(Oe), this;
  }
  /**
   * Rotates the 3D object around its X axis in local space.
   *
   * @param {number} angle - The angle in radians.
   * @return {Object3D} A reference to this instance.
   */
  rotateX(t) {
    return this.rotateOnAxis(gn, t);
  }
  /**
   * Rotates the 3D object around its Y axis in local space.
   *
   * @param {number} angle - The angle in radians.
   * @return {Object3D} A reference to this instance.
   */
  rotateY(t) {
    return this.rotateOnAxis(Mn, t);
  }
  /**
   * Rotates the 3D object around its Z axis in local space.
   *
   * @param {number} angle - The angle in radians.
   * @return {Object3D} A reference to this instance.
   */
  rotateZ(t) {
    return this.rotateOnAxis(bn, t);
  }
  /**
   * Translate the 3D object by a distance along the given axis in local space.
   *
   * @param {Vector3} axis - The (normalized) axis vector.
   * @param {number} distance - The distance in world units.
   * @return {Object3D} A reference to this instance.
   */
  translateOnAxis(t, e) {
    return xn.copy(t).applyQuaternion(this.quaternion), this.position.add(xn.multiplyScalar(e)), this;
  }
  /**
   * Translate the 3D object by a distance along its X-axis in local space.
   *
   * @param {number} distance - The distance in world units.
   * @return {Object3D} A reference to this instance.
   */
  translateX(t) {
    return this.translateOnAxis(gn, t);
  }
  /**
   * Translate the 3D object by a distance along its Y-axis in local space.
   *
   * @param {number} distance - The distance in world units.
   * @return {Object3D} A reference to this instance.
   */
  translateY(t) {
    return this.translateOnAxis(Mn, t);
  }
  /**
   * Translate the 3D object by a distance along its Z-axis in local space.
   *
   * @param {number} distance - The distance in world units.
   * @return {Object3D} A reference to this instance.
   */
  translateZ(t) {
    return this.translateOnAxis(bn, t);
  }
  /**
   * Converts the given vector from this 3D object's local space to world space.
   *
   * @param {Vector3} vector - The vector to convert.
   * @return {Vector3} The converted vector.
   */
  localToWorld(t) {
    return this.updateWorldMatrix(!0, !1), t.applyMatrix4(this.matrixWorld);
  }
  /**
   * Converts the given vector from this 3D object's word space to local space.
   *
   * @param {Vector3} vector - The vector to convert.
   * @return {Vector3} The converted vector.
   */
  worldToLocal(t) {
    return this.updateWorldMatrix(!0, !1), t.applyMatrix4(Ut.copy(this.matrixWorld).invert());
  }
  /**
   * Rotates the object to face a point in world space.
   *
   * This method does not support objects having non-uniformly-scaled parent(s).
   *
   * @param {number|Vector3} x - The x coordinate in world space. Alternatively, a vector representing a position in world space
   * @param {number} [y] - The y coordinate in world space.
   * @param {number} [z] - The z coordinate in world space.
   */
  lookAt(t, e, s) {
    t.isVector3 ? bs.copy(t) : bs.set(t, e, s);
    const i = this.parent;
    this.updateWorldMatrix(!0, !1), Ye.setFromMatrixPosition(this.matrixWorld), this.isCamera || this.isLight ? Ut.lookAt(Ye, bs, this.up) : Ut.lookAt(bs, Ye, this.up), this.quaternion.setFromRotationMatrix(Ut), i && (Ut.extractRotation(i.matrixWorld), Oe.setFromRotationMatrix(Ut), this.quaternion.premultiply(Oe.invert()));
  }
  /**
   * Adds the given 3D object as a child to this 3D object. An arbitrary number of
   * objects may be added. Any current parent on an object passed in here will be
   * removed, since an object can have at most one parent.
   *
   * @fires Object3D#added
   * @fires Object3D#childadded
   * @param {Object3D} object - The 3D object to add.
   * @return {Object3D} A reference to this instance.
   */
  add(t) {
    if (arguments.length > 1) {
      for (let e = 0; e < arguments.length; e++)
        this.add(arguments[e]);
      return this;
    }
    return t === this ? (console.error("THREE.Object3D.add: object can't be added as a child of itself.", t), this) : (t && t.isObject3D ? (t.removeFromParent(), t.parent = this, this.children.push(t), t.dispatchEvent(wn), Fe.child = t, this.dispatchEvent(Fe), Fe.child = null) : console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.", t), this);
  }
  /**
   * Removes the given 3D object as child from this 3D object.
   * An arbitrary number of objects may be removed.
   *
   * @fires Object3D#removed
   * @fires Object3D#childremoved
   * @param {Object3D} object - The 3D object to remove.
   * @return {Object3D} A reference to this instance.
   */
  remove(t) {
    if (arguments.length > 1) {
      for (let s = 0; s < arguments.length; s++)
        this.remove(arguments[s]);
      return this;
    }
    const e = this.children.indexOf(t);
    return e !== -1 && (t.parent = null, this.children.splice(e, 1), t.dispatchEvent(ao), di.child = t, this.dispatchEvent(di), di.child = null), this;
  }
  /**
   * Removes this 3D object from its current parent.
   *
   * @fires Object3D#removed
   * @fires Object3D#childremoved
   * @return {Object3D} A reference to this instance.
   */
  removeFromParent() {
    const t = this.parent;
    return t !== null && t.remove(this), this;
  }
  /**
   * Removes all child objects.
   *
   * @fires Object3D#removed
   * @fires Object3D#childremoved
   * @return {Object3D} A reference to this instance.
   */
  clear() {
    return this.remove(...this.children);
  }
  /**
   * Adds the given 3D object as a child of this 3D object, while maintaining the object's world
   * transform. This method does not support scene graphs having non-uniformly-scaled nodes(s).
   *
   * @fires Object3D#added
   * @fires Object3D#childadded
   * @param {Object3D} object - The 3D object to attach.
   * @return {Object3D} A reference to this instance.
   */
  attach(t) {
    return this.updateWorldMatrix(!0, !1), Ut.copy(this.matrixWorld).invert(), t.parent !== null && (t.parent.updateWorldMatrix(!0, !1), Ut.multiply(t.parent.matrixWorld)), t.applyMatrix4(Ut), t.removeFromParent(), t.parent = this, this.children.push(t), t.updateWorldMatrix(!1, !0), t.dispatchEvent(wn), Fe.child = t, this.dispatchEvent(Fe), Fe.child = null, this;
  }
  /**
   * Searches through the 3D object and its children, starting with the 3D object
   * itself, and returns the first with a matching ID.
   *
   * @param {number} id - The id.
   * @return {Object3D|undefined} The found 3D object. Returns `undefined` if no 3D object has been found.
   */
  getObjectById(t) {
    return this.getObjectByProperty("id", t);
  }
  /**
   * Searches through the 3D object and its children, starting with the 3D object
   * itself, and returns the first with a matching name.
   *
   * @param {string} name - The name.
   * @return {Object3D|undefined} The found 3D object. Returns `undefined` if no 3D object has been found.
   */
  getObjectByName(t) {
    return this.getObjectByProperty("name", t);
  }
  /**
   * Searches through the 3D object and its children, starting with the 3D object
   * itself, and returns the first with a matching property value.
   *
   * @param {string} name - The name of the property.
   * @param {any} value - The value.
   * @return {Object3D|undefined} The found 3D object. Returns `undefined` if no 3D object has been found.
   */
  getObjectByProperty(t, e) {
    if (this[t] === e) return this;
    for (let s = 0, i = this.children.length; s < i; s++) {
      const o = this.children[s].getObjectByProperty(t, e);
      if (o !== void 0)
        return o;
    }
  }
  /**
   * Searches through the 3D object and its children, starting with the 3D object
   * itself, and returns all 3D objects with a matching property value.
   *
   * @param {string} name - The name of the property.
   * @param {any} value - The value.
   * @param {Array<Object3D>} result - The method stores the result in this array.
   * @return {Array<Object3D>} The found 3D objects.
   */
  getObjectsByProperty(t, e, s = []) {
    this[t] === e && s.push(this);
    const i = this.children;
    for (let n = 0, o = i.length; n < o; n++)
      i[n].getObjectsByProperty(t, e, s);
    return s;
  }
  /**
   * Returns a vector representing the position of the 3D object in world space.
   *
   * @param {Vector3} target - The target vector the result is stored to.
   * @return {Vector3} The 3D object's position in world space.
   */
  getWorldPosition(t) {
    return this.updateWorldMatrix(!0, !1), t.setFromMatrixPosition(this.matrixWorld);
  }
  /**
   * Returns a Quaternion representing the position of the 3D object in world space.
   *
   * @param {Quaternion} target - The target Quaternion the result is stored to.
   * @return {Quaternion} The 3D object's rotation in world space.
   */
  getWorldQuaternion(t) {
    return this.updateWorldMatrix(!0, !1), this.matrixWorld.decompose(Ye, t, ro), t;
  }
  /**
   * Returns a vector representing the scale of the 3D object in world space.
   *
   * @param {Vector3} target - The target vector the result is stored to.
   * @return {Vector3} The 3D object's scale in world space.
   */
  getWorldScale(t) {
    return this.updateWorldMatrix(!0, !1), this.matrixWorld.decompose(Ye, oo, t), t;
  }
  /**
   * Returns a vector representing the ("look") direction of the 3D object in world space.
   *
   * @param {Vector3} target - The target vector the result is stored to.
   * @return {Vector3} The 3D object's direction in world space.
   */
  getWorldDirection(t) {
    this.updateWorldMatrix(!0, !1);
    const e = this.matrixWorld.elements;
    return t.set(e[8], e[9], e[10]).normalize();
  }
  /**
   * Abstract method to get intersections between a casted ray and this
   * 3D object. Renderable 3D objects such as {@link Mesh}, {@link Line} or {@link Points}
   * implement this method in order to use raycasting.
   *
   * @abstract
   * @param {Raycaster} raycaster - The raycaster.
   * @param {Array<Object>} intersects - An array holding the result of the method.
   */
  raycast() {
  }
  /**
   * Executes the callback on this 3D object and all descendants.
   *
   * Note: Modifying the scene graph inside the callback is discouraged.
   *
   * @param {Function} callback - A callback function that allows to process the current 3D object.
   */
  traverse(t) {
    t(this);
    const e = this.children;
    for (let s = 0, i = e.length; s < i; s++)
      e[s].traverse(t);
  }
  /**
   * Like {@link Object3D#traverse}, but the callback will only be executed for visible 3D objects.
   * Descendants of invisible 3D objects are not traversed.
   *
   * Note: Modifying the scene graph inside the callback is discouraged.
   *
   * @param {Function} callback - A callback function that allows to process the current 3D object.
   */
  traverseVisible(t) {
    if (this.visible === !1) return;
    t(this);
    const e = this.children;
    for (let s = 0, i = e.length; s < i; s++)
      e[s].traverseVisible(t);
  }
  /**
   * Like {@link Object3D#traverse}, but the callback will only be executed for all ancestors.
   *
   * Note: Modifying the scene graph inside the callback is discouraged.
   *
   * @param {Function} callback - A callback function that allows to process the current 3D object.
   */
  traverseAncestors(t) {
    const e = this.parent;
    e !== null && (t(e), e.traverseAncestors(t));
  }
  /**
   * Updates the transformation matrix in local space by computing it from the current
   * position, rotation and scale values.
   */
  updateMatrix() {
    this.matrix.compose(this.position, this.quaternion, this.scale), this.matrixWorldNeedsUpdate = !0;
  }
  /**
   * Updates the transformation matrix in world space of this 3D objects and its descendants.
   *
   * To ensure correct results, this method also recomputes the 3D object's transformation matrix in
   * local space. The computation of the local and world matrix can be controlled with the
   * {@link Object3D#matrixAutoUpdate} and {@link Object3D#matrixWorldAutoUpdate} flags which are both
   * `true` by default.  Set these flags to `false` if you need more control over the update matrix process.
   *
   * @param {boolean} [force=false] - When set to `true`, a recomputation of world matrices is forced even
   * when {@link Object3D#matrixWorldAutoUpdate} is set to `false`.
   */
  updateMatrixWorld(t) {
    this.matrixAutoUpdate && this.updateMatrix(), (this.matrixWorldNeedsUpdate || t) && (this.matrixWorldAutoUpdate === !0 && (this.parent === null ? this.matrixWorld.copy(this.matrix) : this.matrixWorld.multiplyMatrices(this.parent.matrixWorld, this.matrix)), this.matrixWorldNeedsUpdate = !1, t = !0);
    const e = this.children;
    for (let s = 0, i = e.length; s < i; s++)
      e[s].updateMatrixWorld(t);
  }
  /**
   * An alternative version of {@link Object3D#updateMatrixWorld} with more control over the
   * update of ancestor and descendant nodes.
   *
   * @param {boolean} [updateParents=false] Whether ancestor nodes should be updated or not.
   * @param {boolean} [updateChildren=false] Whether descendant nodes should be updated or not.
   */
  updateWorldMatrix(t, e) {
    const s = this.parent;
    if (t === !0 && s !== null && s.updateWorldMatrix(!0, !1), this.matrixAutoUpdate && this.updateMatrix(), this.matrixWorldAutoUpdate === !0 && (this.parent === null ? this.matrixWorld.copy(this.matrix) : this.matrixWorld.multiplyMatrices(this.parent.matrixWorld, this.matrix)), e === !0) {
      const i = this.children;
      for (let n = 0, o = i.length; n < o; n++)
        i[n].updateWorldMatrix(!1, !0);
    }
  }
  /**
   * Serializes the 3D object into JSON.
   *
   * @param {?(Object|string)} meta - An optional value holding meta information about the serialization.
   * @return {Object} A JSON object representing the serialized 3D object.
   * @see {@link ObjectLoader#parse}
   */
  toJSON(t) {
    const e = t === void 0 || typeof t == "string", s = {};
    e && (t = {
      geometries: {},
      materials: {},
      textures: {},
      images: {},
      shapes: {},
      skeletons: {},
      animations: {},
      nodes: {}
    }, s.metadata = {
      version: 4.6,
      type: "Object",
      generator: "Object3D.toJSON"
    });
    const i = {};
    i.uuid = this.uuid, i.type = this.type, this.name !== "" && (i.name = this.name), this.castShadow === !0 && (i.castShadow = !0), this.receiveShadow === !0 && (i.receiveShadow = !0), this.visible === !1 && (i.visible = !1), this.frustumCulled === !1 && (i.frustumCulled = !1), this.renderOrder !== 0 && (i.renderOrder = this.renderOrder), Object.keys(this.userData).length > 0 && (i.userData = this.userData), i.layers = this.layers.mask, i.matrix = this.matrix.toArray(), i.up = this.up.toArray(), this.matrixAutoUpdate === !1 && (i.matrixAutoUpdate = !1), this.isInstancedMesh && (i.type = "InstancedMesh", i.count = this.count, i.instanceMatrix = this.instanceMatrix.toJSON(), this.instanceColor !== null && (i.instanceColor = this.instanceColor.toJSON())), this.isBatchedMesh && (i.type = "BatchedMesh", i.perObjectFrustumCulled = this.perObjectFrustumCulled, i.sortObjects = this.sortObjects, i.drawRanges = this._drawRanges, i.reservedRanges = this._reservedRanges, i.visibility = this._visibility, i.active = this._active, i.bounds = this._bounds.map((a) => ({
      boxInitialized: a.boxInitialized,
      boxMin: a.box.min.toArray(),
      boxMax: a.box.max.toArray(),
      sphereInitialized: a.sphereInitialized,
      sphereRadius: a.sphere.radius,
      sphereCenter: a.sphere.center.toArray()
    })), i.maxInstanceCount = this._maxInstanceCount, i.maxVertexCount = this._maxVertexCount, i.maxIndexCount = this._maxIndexCount, i.geometryInitialized = this._geometryInitialized, i.geometryCount = this._geometryCount, i.matricesTexture = this._matricesTexture.toJSON(t), this._colorsTexture !== null && (i.colorsTexture = this._colorsTexture.toJSON(t)), this.boundingSphere !== null && (i.boundingSphere = {
      center: i.boundingSphere.center.toArray(),
      radius: i.boundingSphere.radius
    }), this.boundingBox !== null && (i.boundingBox = {
      min: i.boundingBox.min.toArray(),
      max: i.boundingBox.max.toArray()
    }));
    function n(a, h) {
      return a[h.uuid] === void 0 && (a[h.uuid] = h.toJSON(t)), h.uuid;
    }
    if (this.isScene)
      this.background && (this.background.isColor ? i.background = this.background.toJSON() : this.background.isTexture && (i.background = this.background.toJSON(t).uuid)), this.environment && this.environment.isTexture && this.environment.isRenderTargetTexture !== !0 && (i.environment = this.environment.toJSON(t).uuid);
    else if (this.isMesh || this.isLine || this.isPoints) {
      i.geometry = n(t.geometries, this.geometry);
      const a = this.geometry.parameters;
      if (a !== void 0 && a.shapes !== void 0) {
        const h = a.shapes;
        if (Array.isArray(h))
          for (let l = 0, c = h.length; l < c; l++) {
            const u = h[l];
            n(t.shapes, u);
          }
        else
          n(t.shapes, h);
      }
    }
    if (this.isSkinnedMesh && (i.bindMode = this.bindMode, i.bindMatrix = this.bindMatrix.toArray(), this.skeleton !== void 0 && (n(t.skeletons, this.skeleton), i.skeleton = this.skeleton.uuid)), this.material !== void 0)
      if (Array.isArray(this.material)) {
        const a = [];
        for (let h = 0, l = this.material.length; h < l; h++)
          a.push(n(t.materials, this.material[h]));
        i.material = a;
      } else
        i.material = n(t.materials, this.material);
    if (this.children.length > 0) {
      i.children = [];
      for (let a = 0; a < this.children.length; a++)
        i.children.push(this.children[a].toJSON(t).object);
    }
    if (this.animations.length > 0) {
      i.animations = [];
      for (let a = 0; a < this.animations.length; a++) {
        const h = this.animations[a];
        i.animations.push(n(t.animations, h));
      }
    }
    if (e) {
      const a = o(t.geometries), h = o(t.materials), l = o(t.textures), c = o(t.images), u = o(t.shapes), d = o(t.skeletons), p = o(t.animations), f = o(t.nodes);
      a.length > 0 && (s.geometries = a), h.length > 0 && (s.materials = h), l.length > 0 && (s.textures = l), c.length > 0 && (s.images = c), u.length > 0 && (s.shapes = u), d.length > 0 && (s.skeletons = d), p.length > 0 && (s.animations = p), f.length > 0 && (s.nodes = f);
    }
    return s.object = i, s;
    function o(a) {
      const h = [];
      for (const l in a) {
        const c = a[l];
        delete c.metadata, h.push(c);
      }
      return h;
    }
  }
  /**
   * Returns a new 3D object with copied values from this instance.
   *
   * @param {boolean} [recursive=true] - When set to `true`, descendants of the 3D object are also cloned.
   * @return {Object3D} A clone of this instance.
   */
  clone(t) {
    return new this.constructor().copy(this, t);
  }
  /**
   * Copies the values of the given 3D object to this instance.
   *
   * @param {Object3D} source - The 3D object to copy.
   * @param {boolean} [recursive=true] - When set to `true`, descendants of the 3D object are cloned.
   * @return {Object3D} A reference to this instance.
   */
  copy(t, e = !0) {
    if (this.name = t.name, this.up.copy(t.up), this.position.copy(t.position), this.rotation.order = t.rotation.order, this.quaternion.copy(t.quaternion), this.scale.copy(t.scale), this.matrix.copy(t.matrix), this.matrixWorld.copy(t.matrixWorld), this.matrixAutoUpdate = t.matrixAutoUpdate, this.matrixWorldAutoUpdate = t.matrixWorldAutoUpdate, this.matrixWorldNeedsUpdate = t.matrixWorldNeedsUpdate, this.layers.mask = t.layers.mask, this.visible = t.visible, this.castShadow = t.castShadow, this.receiveShadow = t.receiveShadow, this.frustumCulled = t.frustumCulled, this.renderOrder = t.renderOrder, this.animations = t.animations.slice(), this.userData = JSON.parse(JSON.stringify(t.userData)), e === !0)
      for (let s = 0; s < t.children.length; s++) {
        const i = t.children[s];
        this.add(i.clone());
      }
    return this;
  }
}
Ft.DEFAULT_UP = /* @__PURE__ */ new M(0, 1, 0);
Ft.DEFAULT_MATRIX_AUTO_UPDATE = !0;
Ft.DEFAULT_MATRIX_WORLD_AUTO_UPDATE = !0;
const Ct = /* @__PURE__ */ new M(), Vt = /* @__PURE__ */ new M(), pi = /* @__PURE__ */ new M(), Wt = /* @__PURE__ */ new M(), Pe = /* @__PURE__ */ new M(), Be = /* @__PURE__ */ new M(), vn = /* @__PURE__ */ new M(), fi = /* @__PURE__ */ new M(), yi = /* @__PURE__ */ new M(), mi = /* @__PURE__ */ new M(), xi = /* @__PURE__ */ new cs(), gi = /* @__PURE__ */ new cs(), Mi = /* @__PURE__ */ new cs();
class Tt {
  /**
   * Constructs a new triangle.
   *
   * @param {Vector3} [a=(0,0,0)] - The first corner of the triangle.
   * @param {Vector3} [b=(0,0,0)] - The second corner of the triangle.
   * @param {Vector3} [c=(0,0,0)] - The third corner of the triangle.
   */
  constructor(t = new M(), e = new M(), s = new M()) {
    this.a = t, this.b = e, this.c = s;
  }
  /**
   * Computes the normal vector of a triangle.
   *
   * @param {Vector3} a - The first corner of the triangle.
   * @param {Vector3} b - The second corner of the triangle.
   * @param {Vector3} c - The third corner of the triangle.
   * @param {Vector3} target - The target vector that is used to store the method's result.
   * @return {Vector3} The triangle's normal.
   */
  static getNormal(t, e, s, i) {
    i.subVectors(s, e), Ct.subVectors(t, e), i.cross(Ct);
    const n = i.lengthSq();
    return n > 0 ? i.multiplyScalar(1 / Math.sqrt(n)) : i.set(0, 0, 0);
  }
  /**
   * Computes a barycentric coordinates from the given vector.
   * Returns `null` if the triangle is degenerate.
   *
   * @param {Vector3} point - A point in 3D space.
   * @param {Vector3} a - The first corner of the triangle.
   * @param {Vector3} b - The second corner of the triangle.
   * @param {Vector3} c - The third corner of the triangle.
   * @param {Vector3} target - The target vector that is used to store the method's result.
   * @return {?Vector3} The barycentric coordinates for the given point
   */
  static getBarycoord(t, e, s, i, n) {
    Ct.subVectors(i, e), Vt.subVectors(s, e), pi.subVectors(t, e);
    const o = Ct.dot(Ct), a = Ct.dot(Vt), h = Ct.dot(pi), l = Vt.dot(Vt), c = Vt.dot(pi), u = o * l - a * a;
    if (u === 0)
      return n.set(0, 0, 0), null;
    const d = 1 / u, p = (l * h - a * c) * d, f = (o * c - a * h) * d;
    return n.set(1 - p - f, f, p);
  }
  /**
   * Returns `true` if the given point, when projected onto the plane of the
   * triangle, lies within the triangle.
   *
   * @param {Vector3} point - The point in 3D space to test.
   * @param {Vector3} a - The first corner of the triangle.
   * @param {Vector3} b - The second corner of the triangle.
   * @param {Vector3} c - The third corner of the triangle.
   * @return {boolean} Whether the given point, when projected onto the plane of the
   * triangle, lies within the triangle or not.
   */
  static containsPoint(t, e, s, i) {
    return this.getBarycoord(t, e, s, i, Wt) === null ? !1 : Wt.x >= 0 && Wt.y >= 0 && Wt.x + Wt.y <= 1;
  }
  /**
   * Computes the value barycentrically interpolated for the given point on the
   * triangle. Returns `null` if the triangle is degenerate.
   *
   * @param {Vector3} point - Position of interpolated point.
   * @param {Vector3} p1 - The first corner of the triangle.
   * @param {Vector3} p2 - The second corner of the triangle.
   * @param {Vector3} p3 - The third corner of the triangle.
   * @param {Vector3} v1 - Value to interpolate of first vertex.
   * @param {Vector3} v2 - Value to interpolate of second vertex.
   * @param {Vector3} v3 - Value to interpolate of third vertex.
   * @param {Vector3} target - The target vector that is used to store the method's result.
   * @return {?Vector3} The interpolated value.
   */
  static getInterpolation(t, e, s, i, n, o, a, h) {
    return this.getBarycoord(t, e, s, i, Wt) === null ? (h.x = 0, h.y = 0, "z" in h && (h.z = 0), "w" in h && (h.w = 0), null) : (h.setScalar(0), h.addScaledVector(n, Wt.x), h.addScaledVector(o, Wt.y), h.addScaledVector(a, Wt.z), h);
  }
  /**
   * Computes the value barycentrically interpolated for the given attribute and indices.
   *
   * @param {BufferAttribute} attr - The attribute to interpolate.
   * @param {number} i1 - Index of first vertex.
   * @param {number} i2 - Index of second vertex.
   * @param {number} i3 - Index of third vertex.
   * @param {Vector3} barycoord - The barycoordinate value to use to interpolate.
   * @param {Vector3} target - The target vector that is used to store the method's result.
   * @return {Vector3} The interpolated attribute value.
   */
  static getInterpolatedAttribute(t, e, s, i, n, o) {
    return xi.setScalar(0), gi.setScalar(0), Mi.setScalar(0), xi.fromBufferAttribute(t, e), gi.fromBufferAttribute(t, s), Mi.fromBufferAttribute(t, i), o.setScalar(0), o.addScaledVector(xi, n.x), o.addScaledVector(gi, n.y), o.addScaledVector(Mi, n.z), o;
  }
  /**
   * Returns `true` if the triangle is oriented towards the given direction.
   *
   * @param {Vector3} a - The first corner of the triangle.
   * @param {Vector3} b - The second corner of the triangle.
   * @param {Vector3} c - The third corner of the triangle.
   * @param {Vector3} direction - The (normalized) direction vector.
   * @return {boolean} Whether the triangle is oriented towards the given direction or not.
   */
  static isFrontFacing(t, e, s, i) {
    return Ct.subVectors(s, e), Vt.subVectors(t, e), Ct.cross(Vt).dot(i) < 0;
  }
  /**
   * Sets the triangle's vertices by copying the given values.
   *
   * @param {Vector3} a - The first corner of the triangle.
   * @param {Vector3} b - The second corner of the triangle.
   * @param {Vector3} c - The third corner of the triangle.
   * @return {Triangle} A reference to this triangle.
   */
  set(t, e, s) {
    return this.a.copy(t), this.b.copy(e), this.c.copy(s), this;
  }
  /**
   * Sets the triangle's vertices by copying the given array values.
   *
   * @param {Array<Vector3>} points - An array with 3D points.
   * @param {number} i0 - The array index representing the first corner of the triangle.
   * @param {number} i1 - The array index representing the second corner of the triangle.
   * @param {number} i2 - The array index representing the third corner of the triangle.
   * @return {Triangle} A reference to this triangle.
   */
  setFromPointsAndIndices(t, e, s, i) {
    return this.a.copy(t[e]), this.b.copy(t[s]), this.c.copy(t[i]), this;
  }
  /**
   * Sets the triangle's vertices by copying the given attribute values.
   *
   * @param {BufferAttribute} attribute - A buffer attribute with 3D points data.
   * @param {number} i0 - The attribute index representing the first corner of the triangle.
   * @param {number} i1 - The attribute index representing the second corner of the triangle.
   * @param {number} i2 - The attribute index representing the third corner of the triangle.
   * @return {Triangle} A reference to this triangle.
   */
  setFromAttributeAndIndices(t, e, s, i) {
    return this.a.fromBufferAttribute(t, e), this.b.fromBufferAttribute(t, s), this.c.fromBufferAttribute(t, i), this;
  }
  /**
   * Returns a new triangle with copied values from this instance.
   *
   * @return {Triangle} A clone of this instance.
   */
  clone() {
    return new this.constructor().copy(this);
  }
  /**
   * Copies the values of the given triangle to this instance.
   *
   * @param {Triangle} triangle - The triangle to copy.
   * @return {Triangle} A reference to this triangle.
   */
  copy(t) {
    return this.a.copy(t.a), this.b.copy(t.b), this.c.copy(t.c), this;
  }
  /**
   * Computes the area of the triangle.
   *
   * @return {number} The triangle's area.
   */
  getArea() {
    return Ct.subVectors(this.c, this.b), Vt.subVectors(this.a, this.b), Ct.cross(Vt).length() * 0.5;
  }
  /**
   * Computes the midpoint of the triangle.
   *
   * @param {Vector3} target - The target vector that is used to store the method's result.
   * @return {Vector3} The triangle's midpoint.
   */
  getMidpoint(t) {
    return t.addVectors(this.a, this.b).add(this.c).multiplyScalar(1 / 3);
  }
  /**
   * Computes the normal of the triangle.
   *
   * @param {Vector3} target - The target vector that is used to store the method's result.
   * @return {Vector3} The triangle's normal.
   */
  getNormal(t) {
    return Tt.getNormal(this.a, this.b, this.c, t);
  }
  /**
   * Computes a plane the triangle lies within.
   *
   * @param {Plane} target - The target vector that is used to store the method's result.
   * @return {Plane} The plane the triangle lies within.
   */
  getPlane(t) {
    return t.setFromCoplanarPoints(this.a, this.b, this.c);
  }
  /**
   * Computes a barycentric coordinates from the given vector.
   * Returns `null` if the triangle is degenerate.
   *
   * @param {Vector3} point - A point in 3D space.
   * @param {Vector3} target - The target vector that is used to store the method's result.
   * @return {?Vector3} The barycentric coordinates for the given point
   */
  getBarycoord(t, e) {
    return Tt.getBarycoord(t, this.a, this.b, this.c, e);
  }
  /**
   * Computes the value barycentrically interpolated for the given point on the
   * triangle. Returns `null` if the triangle is degenerate.
   *
   * @param {Vector3} point - Position of interpolated point.
   * @param {Vector3} v1 - Value to interpolate of first vertex.
   * @param {Vector3} v2 - Value to interpolate of second vertex.
   * @param {Vector3} v3 - Value to interpolate of third vertex.
   * @param {Vector3} target - The target vector that is used to store the method's result.
   * @return {?Vector3} The interpolated value.
   */
  getInterpolation(t, e, s, i, n) {
    return Tt.getInterpolation(t, this.a, this.b, this.c, e, s, i, n);
  }
  /**
   * Returns `true` if the given point, when projected onto the plane of the
   * triangle, lies within the triangle.
   *
   * @param {Vector3} point - The point in 3D space to test.
   * @return {boolean} Whether the given point, when projected onto the plane of the
   * triangle, lies within the triangle or not.
   */
  containsPoint(t) {
    return Tt.containsPoint(t, this.a, this.b, this.c);
  }
  /**
   * Returns `true` if the triangle is oriented towards the given direction.
   *
   * @param {Vector3} direction - The (normalized) direction vector.
   * @return {boolean} Whether the triangle is oriented towards the given direction or not.
   */
  isFrontFacing(t) {
    return Tt.isFrontFacing(this.a, this.b, this.c, t);
  }
  /**
   * Returns `true` if this triangle intersects with the given box.
   *
   * @param {Box3} box - The box to intersect.
   * @return {boolean} Whether this triangle intersects with the given box or not.
   */
  intersectsBox(t) {
    return t.intersectsTriangle(this);
  }
  /**
   * Returns the closest point on the triangle to the given point.
   *
   * @param {Vector3} p - The point to compute the closest point for.
   * @param {Vector3} target - The target vector that is used to store the method's result.
   * @return {Vector3} The closest point on the triangle.
   */
  closestPointToPoint(t, e) {
    const s = this.a, i = this.b, n = this.c;
    let o, a;
    Pe.subVectors(i, s), Be.subVectors(n, s), fi.subVectors(t, s);
    const h = Pe.dot(fi), l = Be.dot(fi);
    if (h <= 0 && l <= 0)
      return e.copy(s);
    yi.subVectors(t, i);
    const c = Pe.dot(yi), u = Be.dot(yi);
    if (c >= 0 && u <= c)
      return e.copy(i);
    const d = h * u - c * l;
    if (d <= 0 && h >= 0 && c <= 0)
      return o = h / (h - c), e.copy(s).addScaledVector(Pe, o);
    mi.subVectors(t, n);
    const p = Pe.dot(mi), f = Be.dot(mi);
    if (f >= 0 && p <= f)
      return e.copy(n);
    const y = p * l - h * f;
    if (y <= 0 && l >= 0 && f <= 0)
      return a = l / (l - f), e.copy(s).addScaledVector(Be, a);
    const x = c * f - p * u;
    if (x <= 0 && u - c >= 0 && p - f >= 0)
      return vn.subVectors(n, i), a = (u - c) / (u - c + (p - f)), e.copy(i).addScaledVector(vn, a);
    const b = 1 / (x + y + d);
    return o = y * b, a = d * b, e.copy(s).addScaledVector(Pe, o).addScaledVector(Be, a);
  }
  /**
   * Returns `true` if this triangle is equal with the given one.
   *
   * @param {Triangle} triangle - The triangle to test for equality.
   * @return {boolean} Whether this triangle is equal with the given one.
   */
  equals(t) {
    return t.a.equals(this.a) && t.b.equals(this.b) && t.c.equals(this.c);
  }
}
const Zn = {
  aliceblue: 15792383,
  antiquewhite: 16444375,
  aqua: 65535,
  aquamarine: 8388564,
  azure: 15794175,
  beige: 16119260,
  bisque: 16770244,
  black: 0,
  blanchedalmond: 16772045,
  blue: 255,
  blueviolet: 9055202,
  brown: 10824234,
  burlywood: 14596231,
  cadetblue: 6266528,
  chartreuse: 8388352,
  chocolate: 13789470,
  coral: 16744272,
  cornflowerblue: 6591981,
  cornsilk: 16775388,
  crimson: 14423100,
  cyan: 65535,
  darkblue: 139,
  darkcyan: 35723,
  darkgoldenrod: 12092939,
  darkgray: 11119017,
  darkgreen: 25600,
  darkgrey: 11119017,
  darkkhaki: 12433259,
  darkmagenta: 9109643,
  darkolivegreen: 5597999,
  darkorange: 16747520,
  darkorchid: 10040012,
  darkred: 9109504,
  darksalmon: 15308410,
  darkseagreen: 9419919,
  darkslateblue: 4734347,
  darkslategray: 3100495,
  darkslategrey: 3100495,
  darkturquoise: 52945,
  darkviolet: 9699539,
  deeppink: 16716947,
  deepskyblue: 49151,
  dimgray: 6908265,
  dimgrey: 6908265,
  dodgerblue: 2003199,
  firebrick: 11674146,
  floralwhite: 16775920,
  forestgreen: 2263842,
  fuchsia: 16711935,
  gainsboro: 14474460,
  ghostwhite: 16316671,
  gold: 16766720,
  goldenrod: 14329120,
  gray: 8421504,
  green: 32768,
  greenyellow: 11403055,
  grey: 8421504,
  honeydew: 15794160,
  hotpink: 16738740,
  indianred: 13458524,
  indigo: 4915330,
  ivory: 16777200,
  khaki: 15787660,
  lavender: 15132410,
  lavenderblush: 16773365,
  lawngreen: 8190976,
  lemonchiffon: 16775885,
  lightblue: 11393254,
  lightcoral: 15761536,
  lightcyan: 14745599,
  lightgoldenrodyellow: 16448210,
  lightgray: 13882323,
  lightgreen: 9498256,
  lightgrey: 13882323,
  lightpink: 16758465,
  lightsalmon: 16752762,
  lightseagreen: 2142890,
  lightskyblue: 8900346,
  lightslategray: 7833753,
  lightslategrey: 7833753,
  lightsteelblue: 11584734,
  lightyellow: 16777184,
  lime: 65280,
  limegreen: 3329330,
  linen: 16445670,
  magenta: 16711935,
  maroon: 8388608,
  mediumaquamarine: 6737322,
  mediumblue: 205,
  mediumorchid: 12211667,
  mediumpurple: 9662683,
  mediumseagreen: 3978097,
  mediumslateblue: 8087790,
  mediumspringgreen: 64154,
  mediumturquoise: 4772300,
  mediumvioletred: 13047173,
  midnightblue: 1644912,
  mintcream: 16121850,
  mistyrose: 16770273,
  moccasin: 16770229,
  navajowhite: 16768685,
  navy: 128,
  oldlace: 16643558,
  olive: 8421376,
  olivedrab: 7048739,
  orange: 16753920,
  orangered: 16729344,
  orchid: 14315734,
  palegoldenrod: 15657130,
  palegreen: 10025880,
  paleturquoise: 11529966,
  palevioletred: 14381203,
  papayawhip: 16773077,
  peachpuff: 16767673,
  peru: 13468991,
  pink: 16761035,
  plum: 14524637,
  powderblue: 11591910,
  purple: 8388736,
  rebeccapurple: 6697881,
  red: 16711680,
  rosybrown: 12357519,
  royalblue: 4286945,
  saddlebrown: 9127187,
  salmon: 16416882,
  sandybrown: 16032864,
  seagreen: 3050327,
  seashell: 16774638,
  sienna: 10506797,
  silver: 12632256,
  skyblue: 8900331,
  slateblue: 6970061,
  slategray: 7372944,
  slategrey: 7372944,
  snow: 16775930,
  springgreen: 65407,
  steelblue: 4620980,
  tan: 13808780,
  teal: 32896,
  thistle: 14204888,
  tomato: 16737095,
  turquoise: 4251856,
  violet: 15631086,
  wheat: 16113331,
  white: 16777215,
  whitesmoke: 16119285,
  yellow: 16776960,
  yellowgreen: 10145074
}, te = { h: 0, s: 0, l: 0 }, ws = { h: 0, s: 0, l: 0 };
function bi(r, t, e) {
  return e < 0 && (e += 1), e > 1 && (e -= 1), e < 1 / 6 ? r + (t - r) * 6 * e : e < 1 / 2 ? t : e < 2 / 3 ? r + (t - r) * 6 * (2 / 3 - e) : r;
}
class Hs {
  /**
   * Constructs a new color.
   *
   * Note that standard method of specifying color in three.js is with a hexadecimal triplet,
   * and that method is used throughout the rest of the documentation.
   *
   * @param {(number|string|Color)} [r] - The red component of the color. If `g` and `b` are
   * not provided, it can be hexadecimal triplet, a CSS-style string or another `Color` instance.
   * @param {number} [g] - The green component.
   * @param {number} [b] - The blue component.
   */
  constructor(t, e, s) {
    return this.isColor = !0, this.r = 1, this.g = 1, this.b = 1, this.set(t, e, s);
  }
  /**
   * Sets the colors's components from the given values.
   *
   * @param {(number|string|Color)} [r] - The red component of the color. If `g` and `b` are
   * not provided, it can be hexadecimal triplet, a CSS-style string or another `Color` instance.
   * @param {number} [g] - The green component.
   * @param {number} [b] - The blue component.
   * @return {Color} A reference to this color.
   */
  set(t, e, s) {
    if (e === void 0 && s === void 0) {
      const i = t;
      i && i.isColor ? this.copy(i) : typeof i == "number" ? this.setHex(i) : typeof i == "string" && this.setStyle(i);
    } else
      this.setRGB(t, e, s);
    return this;
  }
  /**
   * Sets the colors's components to the given scalar value.
   *
   * @param {number} scalar - The scalar value.
   * @return {Color} A reference to this color.
   */
  setScalar(t) {
    return this.r = t, this.g = t, this.b = t, this;
  }
  /**
   * Sets this color from a hexadecimal value.
   *
   * @param {number} hex - The hexadecimal value.
   * @param {string} [colorSpace=SRGBColorSpace] - The color space.
   * @return {Color} A reference to this color.
   */
  setHex(t, e = Et) {
    return t = Math.floor(t), this.r = (t >> 16 & 255) / 255, this.g = (t >> 8 & 255) / 255, this.b = (t & 255) / 255, _t.toWorkingColorSpace(this, e), this;
  }
  /**
   * Sets this color from RGB values.
   *
   * @param {number} r - Red channel value between `0.0` and `1.0`.
   * @param {number} g - Green channel value between `0.0` and `1.0`.
   * @param {number} b - Blue channel value between `0.0` and `1.0`.
   * @param {string} [colorSpace=ColorManagement.workingColorSpace] - The color space.
   * @return {Color} A reference to this color.
   */
  setRGB(t, e, s, i = _t.workingColorSpace) {
    return this.r = t, this.g = e, this.b = s, _t.toWorkingColorSpace(this, i), this;
  }
  /**
   * Sets this color from RGB values.
   *
   * @param {number} h - Hue value between `0.0` and `1.0`.
   * @param {number} s - Saturation value between `0.0` and `1.0`.
   * @param {number} l - Lightness value between `0.0` and `1.0`.
   * @param {string} [colorSpace=ColorManagement.workingColorSpace] - The color space.
   * @return {Color} A reference to this color.
   */
  setHSL(t, e, s, i = _t.workingColorSpace) {
    if (t = Jr(t, 1), e = H(e, 0, 1), s = H(s, 0, 1), e === 0)
      this.r = this.g = this.b = s;
    else {
      const n = s <= 0.5 ? s * (1 + e) : s + e - s * e, o = 2 * s - n;
      this.r = bi(o, n, t + 1 / 3), this.g = bi(o, n, t), this.b = bi(o, n, t - 1 / 3);
    }
    return _t.toWorkingColorSpace(this, i), this;
  }
  /**
   * Sets this color from a CSS-style string. For example, `rgb(250, 0,0)`,
   * `rgb(100%, 0%, 0%)`, `hsl(0, 100%, 50%)`, `#ff0000`, `#f00`, or `red` ( or
   * any [X11 color name]{@link https://en.wikipedia.org/wiki/X11_color_names#Color_name_chart} -
   * all 140 color names are supported).
   *
   * @param {string} style - Color as a CSS-style string.
   * @param {string} [colorSpace=SRGBColorSpace] - The color space.
   * @return {Color} A reference to this color.
   */
  setStyle(t, e = Et) {
    function s(n) {
      n !== void 0 && parseFloat(n) < 1 && console.warn("THREE.Color: Alpha component of " + t + " will be ignored.");
    }
    let i;
    if (i = /^(\w+)\(([^\)]*)\)/.exec(t)) {
      let n;
      const o = i[1], a = i[2];
      switch (o) {
        case "rgb":
        case "rgba":
          if (n = /^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))
            return s(n[4]), this.setRGB(
              Math.min(255, parseInt(n[1], 10)) / 255,
              Math.min(255, parseInt(n[2], 10)) / 255,
              Math.min(255, parseInt(n[3], 10)) / 255,
              e
            );
          if (n = /^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))
            return s(n[4]), this.setRGB(
              Math.min(100, parseInt(n[1], 10)) / 100,
              Math.min(100, parseInt(n[2], 10)) / 100,
              Math.min(100, parseInt(n[3], 10)) / 100,
              e
            );
          break;
        case "hsl":
        case "hsla":
          if (n = /^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))
            return s(n[4]), this.setHSL(
              parseFloat(n[1]) / 360,
              parseFloat(n[2]) / 100,
              parseFloat(n[3]) / 100,
              e
            );
          break;
        default:
          console.warn("THREE.Color: Unknown color model " + t);
      }
    } else if (i = /^\#([A-Fa-f\d]+)$/.exec(t)) {
      const n = i[1], o = n.length;
      if (o === 3)
        return this.setRGB(
          parseInt(n.charAt(0), 16) / 15,
          parseInt(n.charAt(1), 16) / 15,
          parseInt(n.charAt(2), 16) / 15,
          e
        );
      if (o === 6)
        return this.setHex(parseInt(n, 16), e);
      console.warn("THREE.Color: Invalid hex color " + t);
    } else if (t && t.length > 0)
      return this.setColorName(t, e);
    return this;
  }
  /**
   * Sets this color from a color name. Faster than {@link Color#setStyle} if
   * you don't need the other CSS-style formats.
   *
   * For convenience, the list of names is exposed in `Color.NAMES` as a hash.
   * ```js
   * Color.NAMES.aliceblue // returns 0xF0F8FF
   * ```
   *
   * @param {string} style - The color name.
   * @param {string} [colorSpace=SRGBColorSpace] - The color space.
   * @return {Color} A reference to this color.
   */
  setColorName(t, e = Et) {
    const s = Zn[t.toLowerCase()];
    return s !== void 0 ? this.setHex(s, e) : console.warn("THREE.Color: Unknown color " + t), this;
  }
  /**
   * Returns a new color with copied values from this instance.
   *
   * @return {Color} A clone of this instance.
   */
  clone() {
    return new this.constructor(this.r, this.g, this.b);
  }
  /**
   * Copies the values of the given color to this instance.
   *
   * @param {Color} color - The color to copy.
   * @return {Color} A reference to this color.
   */
  copy(t) {
    return this.r = t.r, this.g = t.g, this.b = t.b, this;
  }
  /**
   * Copies the given color into this color, and then converts this color from
   * `SRGBColorSpace` to `LinearSRGBColorSpace`.
   *
   * @param {Color} color - The color to copy/convert.
   * @return {Color} A reference to this color.
   */
  copySRGBToLinear(t) {
    return this.r = Ht(t.r), this.g = Ht(t.g), this.b = Ht(t.b), this;
  }
  /**
   * Copies the given color into this color, and then converts this color from
   * `LinearSRGBColorSpace` to `SRGBColorSpace`.
   *
   * @param {Color} color - The color to copy/convert.
   * @return {Color} A reference to this color.
   */
  copyLinearToSRGB(t) {
    return this.r = ke(t.r), this.g = ke(t.g), this.b = ke(t.b), this;
  }
  /**
   * Converts this color from `SRGBColorSpace` to `LinearSRGBColorSpace`.
   *
   * @return {Color} A reference to this color.
   */
  convertSRGBToLinear() {
    return this.copySRGBToLinear(this), this;
  }
  /**
   * Converts this color from `LinearSRGBColorSpace` to `SRGBColorSpace`.
   *
   * @return {Color} A reference to this color.
   */
  convertLinearToSRGB() {
    return this.copyLinearToSRGB(this), this;
  }
  /**
   * Returns the hexadecimal value of this color.
   *
   * @param {string} [colorSpace=SRGBColorSpace] - The color space.
   * @return {number} The hexadecimal value.
   */
  getHex(t = Et) {
    return _t.fromWorkingColorSpace(dt.copy(this), t), Math.round(H(dt.r * 255, 0, 255)) * 65536 + Math.round(H(dt.g * 255, 0, 255)) * 256 + Math.round(H(dt.b * 255, 0, 255));
  }
  /**
   * Returns the hexadecimal value of this color as a string (for example, 'FFFFFF').
   *
   * @param {string} [colorSpace=SRGBColorSpace] - The color space.
   * @return {string} The hexadecimal value as a string.
   */
  getHexString(t = Et) {
    return ("000000" + this.getHex(t).toString(16)).slice(-6);
  }
  /**
   * Converts the colors RGB values into the HSL format and stores them into the
   * given target object.
   *
   * @param {{h:number,s:number,l:number}} target - The target object that is used to store the method's result.
   * @param {string} [colorSpace=ColorManagement.workingColorSpace] - The color space.
   * @return {{h:number,s:number,l:number}} The HSL representation of this color.
   */
  getHSL(t, e = _t.workingColorSpace) {
    _t.fromWorkingColorSpace(dt.copy(this), e);
    const s = dt.r, i = dt.g, n = dt.b, o = Math.max(s, i, n), a = Math.min(s, i, n);
    let h, l;
    const c = (a + o) / 2;
    if (a === o)
      h = 0, l = 0;
    else {
      const u = o - a;
      switch (l = c <= 0.5 ? u / (o + a) : u / (2 - o - a), o) {
        case s:
          h = (i - n) / u + (i < n ? 6 : 0);
          break;
        case i:
          h = (n - s) / u + 2;
          break;
        case n:
          h = (s - i) / u + 4;
          break;
      }
      h /= 6;
    }
    return t.h = h, t.s = l, t.l = c, t;
  }
  /**
   * Returns the RGB values of this color and stores them into the given target object.
   *
   * @param {Color} target - The target color that is used to store the method's result.
   * @param {string} [colorSpace=ColorManagement.workingColorSpace] - The color space.
   * @return {Color} The RGB representation of this color.
   */
  getRGB(t, e = _t.workingColorSpace) {
    return _t.fromWorkingColorSpace(dt.copy(this), e), t.r = dt.r, t.g = dt.g, t.b = dt.b, t;
  }
  /**
   * Returns the value of this color as a CSS style string. Example: `rgb(255,0,0)`.
   *
   * @param {string} [colorSpace=SRGBColorSpace] - The color space.
   * @return {string} The CSS representation of this color.
   */
  getStyle(t = Et) {
    _t.fromWorkingColorSpace(dt.copy(this), t);
    const e = dt.r, s = dt.g, i = dt.b;
    return t !== Et ? `color(${t} ${e.toFixed(3)} ${s.toFixed(3)} ${i.toFixed(3)})` : `rgb(${Math.round(e * 255)},${Math.round(s * 255)},${Math.round(i * 255)})`;
  }
  /**
   * Adds the given HSL values to this color's values.
   * Internally, this converts the color's RGB values to HSL, adds HSL
   * and then converts the color back to RGB.
   *
   * @param {number} h - Hue value between `0.0` and `1.0`.
   * @param {number} s - Saturation value between `0.0` and `1.0`.
   * @param {number} l - Lightness value between `0.0` and `1.0`.
   * @return {Color} A reference to this color.
   */
  offsetHSL(t, e, s) {
    return this.getHSL(te), this.setHSL(te.h + t, te.s + e, te.l + s);
  }
  /**
   * Adds the RGB values of the given color to the RGB values of this color.
   *
   * @param {Color} color - The color to add.
   * @return {Color} A reference to this color.
   */
  add(t) {
    return this.r += t.r, this.g += t.g, this.b += t.b, this;
  }
  /**
   * Adds the RGB values of the given colors and stores the result in this instance.
   *
   * @param {Color} color1 - The first color.
   * @param {Color} color2 - The second color.
   * @return {Color} A reference to this color.
   */
  addColors(t, e) {
    return this.r = t.r + e.r, this.g = t.g + e.g, this.b = t.b + e.b, this;
  }
  /**
   * Adds the given scalar value to the RGB values of this color.
   *
   * @param {number} s - The scalar to add.
   * @return {Color} A reference to this color.
   */
  addScalar(t) {
    return this.r += t, this.g += t, this.b += t, this;
  }
  /**
   * Subtracts the RGB values of the given color from the RGB values of this color.
   *
   * @param {Color} color - The color to subtract.
   * @return {Color} A reference to this color.
   */
  sub(t) {
    return this.r = Math.max(0, this.r - t.r), this.g = Math.max(0, this.g - t.g), this.b = Math.max(0, this.b - t.b), this;
  }
  /**
   * Multiplies the RGB values of the given color with the RGB values of this color.
   *
   * @param {Color} color - The color to multiply.
   * @return {Color} A reference to this color.
   */
  multiply(t) {
    return this.r *= t.r, this.g *= t.g, this.b *= t.b, this;
  }
  /**
   * Multiplies the given scalar value with the RGB values of this color.
   *
   * @param {number} s - The scalar to multiply.
   * @return {Color} A reference to this color.
   */
  multiplyScalar(t) {
    return this.r *= t, this.g *= t, this.b *= t, this;
  }
  /**
   * Linearly interpolates this color's RGB values toward the RGB values of the
   * given color. The alpha argument can be thought of as the ratio between
   * the two colors, where `0.0` is this color and `1.0` is the first argument.
   *
   * @param {Color} color - The color to converge on.
   * @param {number} alpha - The interpolation factor in the closed interval `[0,1]`.
   * @return {Color} A reference to this color.
   */
  lerp(t, e) {
    return this.r += (t.r - this.r) * e, this.g += (t.g - this.g) * e, this.b += (t.b - this.b) * e, this;
  }
  /**
   * Linearly interpolates between the given colors and stores the result in this instance.
   * The alpha argument can be thought of as the ratio between the two colors, where `0.0`
   * is the first and `1.0` is the second color.
   *
   * @param {Color} color1 - The first color.
   * @param {Color} color2 - The second color.
   * @param {number} alpha - The interpolation factor in the closed interval `[0,1]`.
   * @return {Color} A reference to this color.
   */
  lerpColors(t, e, s) {
    return this.r = t.r + (e.r - t.r) * s, this.g = t.g + (e.g - t.g) * s, this.b = t.b + (e.b - t.b) * s, this;
  }
  /**
   * Linearly interpolates this color's HSL values toward the HSL values of the
   * given color. It differs from {@link Color#lerp} by not interpolating straight
   * from one color to the other, but instead going through all the hues in between
   * those two colors. The alpha argument can be thought of as the ratio between
   * the two colors, where 0.0 is this color and 1.0 is the first argument.
   *
   * @param {Color} color - The color to converge on.
   * @param {number} alpha - The interpolation factor in the closed interval `[0,1]`.
   * @return {Color} A reference to this color.
   */
  lerpHSL(t, e) {
    this.getHSL(te), t.getHSL(ws);
    const s = ii(te.h, ws.h, e), i = ii(te.s, ws.s, e), n = ii(te.l, ws.l, e);
    return this.setHSL(s, i, n), this;
  }
  /**
   * Sets the color's RGB components from the given 3D vector.
   *
   * @param {Vector3} v - The vector to set.
   * @return {Color} A reference to this color.
   */
  setFromVector3(t) {
    return this.r = t.x, this.g = t.y, this.b = t.z, this;
  }
  /**
   * Transforms this color with the given 3x3 matrix.
   *
   * @param {Matrix3} m - The matrix.
   * @return {Color} A reference to this color.
   */
  applyMatrix3(t) {
    const e = this.r, s = this.g, i = this.b, n = t.elements;
    return this.r = n[0] * e + n[3] * s + n[6] * i, this.g = n[1] * e + n[4] * s + n[7] * i, this.b = n[2] * e + n[5] * s + n[8] * i, this;
  }
  /**
   * Returns `true` if this color is equal with the given one.
   *
   * @param {Color} c - The color to test for equality.
   * @return {boolean} Whether this bounding color is equal with the given one.
   */
  equals(t) {
    return t.r === this.r && t.g === this.g && t.b === this.b;
  }
  /**
   * Sets this color's RGB components from the given array.
   *
   * @param {Array<number>} array - An array holding the RGB values.
   * @param {number} [offset=0] - The offset into the array.
   * @return {Color} A reference to this color.
   */
  fromArray(t, e = 0) {
    return this.r = t[e], this.g = t[e + 1], this.b = t[e + 2], this;
  }
  /**
   * Writes the RGB components of this color to the given array. If no array is provided,
   * the method returns a new instance.
   *
   * @param {Array<number>} [array=[]] - The target array holding the color components.
   * @param {number} [offset=0] - Index of the first element in the array.
   * @return {Array<number>} The color components.
   */
  toArray(t = [], e = 0) {
    return t[e] = this.r, t[e + 1] = this.g, t[e + 2] = this.b, t;
  }
  /**
   * Sets the components of this color from the given buffer attribute.
   *
   * @param {BufferAttribute} attribute - The buffer attribute holding color data.
   * @param {number} index - The index into the attribute.
   * @return {Color} A reference to this color.
   */
  fromBufferAttribute(t, e) {
    return this.r = t.getX(e), this.g = t.getY(e), this.b = t.getZ(e), this;
  }
  /**
   * This methods defines the serialization result of this class. Returns the color
   * as a hexadecimal value.
   *
   * @return {number} The hexadecimal value.
   */
  toJSON() {
    return this.getHex();
  }
  *[Symbol.iterator]() {
    yield this.r, yield this.g, yield this.b;
  }
}
const dt = /* @__PURE__ */ new Hs();
Hs.NAMES = Zn;
let ho = 0;
class co extends Ws {
  /**
   * Constructs a new material.
   */
  constructor() {
    super(), this.isMaterial = !0, Object.defineProperty(this, "id", { value: ho++ }), this.uuid = qe(), this.name = "", this.type = "Material", this.blending = 1, this.side = 0, this.vertexColors = !1, this.opacity = 1, this.transparent = !1, this.alphaHash = !1, this.blendSrc = 204, this.blendDst = 205, this.blendEquation = 100, this.blendSrcAlpha = null, this.blendDstAlpha = null, this.blendEquationAlpha = null, this.blendColor = new Hs(0, 0, 0), this.blendAlpha = 0, this.depthFunc = 3, this.depthTest = !0, this.depthWrite = !0, this.stencilWriteMask = 255, this.stencilFunc = 519, this.stencilRef = 0, this.stencilFuncMask = 255, this.stencilFail = 7680, this.stencilZFail = 7680, this.stencilZPass = 7680, this.stencilWrite = !1, this.clippingPlanes = null, this.clipIntersection = !1, this.clipShadows = !1, this.shadowSide = null, this.colorWrite = !0, this.precision = null, this.polygonOffset = !1, this.polygonOffsetFactor = 0, this.polygonOffsetUnits = 0, this.dithering = !1, this.alphaToCoverage = !1, this.premultipliedAlpha = !1, this.forceSinglePass = !1, this.allowOverride = !0, this.visible = !0, this.toneMapped = !0, this.userData = {}, this.version = 0, this._alphaTest = 0;
  }
  /**
   * Sets the alpha value to be used when running an alpha test. The material
   * will not be rendered if the opacity is lower than this value.
   *
   * @type {number}
   * @readonly
   * @default 0
   */
  get alphaTest() {
    return this._alphaTest;
  }
  set alphaTest(t) {
    this._alphaTest > 0 != t > 0 && this.version++, this._alphaTest = t;
  }
  /**
   * An optional callback that is executed immediately before the material is used to render a 3D object.
   *
   * This method can only be used when rendering with {@link WebGLRenderer}.
   *
   * @param {WebGLRenderer} renderer - The renderer.
   * @param {Scene} scene - The scene.
   * @param {Camera} camera - The camera that is used to render the scene.
   * @param {BufferGeometry} geometry - The 3D object's geometry.
   * @param {Object3D} object - The 3D object.
   * @param {Object} group - The geometry group data.
   */
  onBeforeRender() {
  }
  /**
   * An optional callback that is executed immediately before the shader
   * program is compiled. This function is called with the shader source code
   * as a parameter. Useful for the modification of built-in materials.
   *
   * This method can only be used when rendering with {@link WebGLRenderer}. The
   * recommended approach when customizing materials is to use `WebGPURenderer` with the new
   * Node Material system and [TSL]{@link https://github.com/mrdoob/three.js/wiki/Three.js-Shading-Language}.
   *
   * @param {{vertexShader:string,fragmentShader:string,uniforms:Object}} shaderobject - The object holds the uniforms and the vertex and fragment shader source.
   * @param {WebGLRenderer} renderer - A reference to the renderer.
   */
  onBeforeCompile() {
  }
  /**
   * In case {@link Material#onBeforeCompile} is used, this callback can be used to identify
   * values of settings used in `onBeforeCompile()`, so three.js can reuse a cached
   * shader or recompile the shader for this material as needed.
   *
   * This method can only be used when rendering with {@link WebGLRenderer}.
   *
   * @return {string} The custom program cache key.
   */
  customProgramCacheKey() {
    return this.onBeforeCompile.toString();
  }
  /**
   * This method can be used to set default values from parameter objects.
   * It is a generic implementation so it can be used with different types
   * of materials.
   *
   * @param {Object} [values] - The material values to set.
   */
  setValues(t) {
    if (t !== void 0)
      for (const e in t) {
        const s = t[e];
        if (s === void 0) {
          console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);
          continue;
        }
        const i = this[e];
        if (i === void 0) {
          console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);
          continue;
        }
        i && i.isColor ? i.set(s) : i && i.isVector3 && s && s.isVector3 ? i.copy(s) : this[e] = s;
      }
  }
  /**
   * Serializes the material into JSON.
   *
   * @param {?(Object|string)} meta - An optional value holding meta information about the serialization.
   * @return {Object} A JSON object representing the serialized material.
   * @see {@link ObjectLoader#parse}
   */
  toJSON(t) {
    const e = t === void 0 || typeof t == "string";
    e && (t = {
      textures: {},
      images: {}
    });
    const s = {
      metadata: {
        version: 4.6,
        type: "Material",
        generator: "Material.toJSON"
      }
    };
    s.uuid = this.uuid, s.type = this.type, this.name !== "" && (s.name = this.name), this.color && this.color.isColor && (s.color = this.color.getHex()), this.roughness !== void 0 && (s.roughness = this.roughness), this.metalness !== void 0 && (s.metalness = this.metalness), this.sheen !== void 0 && (s.sheen = this.sheen), this.sheenColor && this.sheenColor.isColor && (s.sheenColor = this.sheenColor.getHex()), this.sheenRoughness !== void 0 && (s.sheenRoughness = this.sheenRoughness), this.emissive && this.emissive.isColor && (s.emissive = this.emissive.getHex()), this.emissiveIntensity !== void 0 && this.emissiveIntensity !== 1 && (s.emissiveIntensity = this.emissiveIntensity), this.specular && this.specular.isColor && (s.specular = this.specular.getHex()), this.specularIntensity !== void 0 && (s.specularIntensity = this.specularIntensity), this.specularColor && this.specularColor.isColor && (s.specularColor = this.specularColor.getHex()), this.shininess !== void 0 && (s.shininess = this.shininess), this.clearcoat !== void 0 && (s.clearcoat = this.clearcoat), this.clearcoatRoughness !== void 0 && (s.clearcoatRoughness = this.clearcoatRoughness), this.clearcoatMap && this.clearcoatMap.isTexture && (s.clearcoatMap = this.clearcoatMap.toJSON(t).uuid), this.clearcoatRoughnessMap && this.clearcoatRoughnessMap.isTexture && (s.clearcoatRoughnessMap = this.clearcoatRoughnessMap.toJSON(t).uuid), this.clearcoatNormalMap && this.clearcoatNormalMap.isTexture && (s.clearcoatNormalMap = this.clearcoatNormalMap.toJSON(t).uuid, s.clearcoatNormalScale = this.clearcoatNormalScale.toArray()), this.dispersion !== void 0 && (s.dispersion = this.dispersion), this.iridescence !== void 0 && (s.iridescence = this.iridescence), this.iridescenceIOR !== void 0 && (s.iridescenceIOR = this.iridescenceIOR), this.iridescenceThicknessRange !== void 0 && (s.iridescenceThicknessRange = this.iridescenceThicknessRange), this.iridescenceMap && this.iridescenceMap.isTexture && (s.iridescenceMap = this.iridescenceMap.toJSON(t).uuid), this.iridescenceThicknessMap && this.iridescenceThicknessMap.isTexture && (s.iridescenceThicknessMap = this.iridescenceThicknessMap.toJSON(t).uuid), this.anisotropy !== void 0 && (s.anisotropy = this.anisotropy), this.anisotropyRotation !== void 0 && (s.anisotropyRotation = this.anisotropyRotation), this.anisotropyMap && this.anisotropyMap.isTexture && (s.anisotropyMap = this.anisotropyMap.toJSON(t).uuid), this.map && this.map.isTexture && (s.map = this.map.toJSON(t).uuid), this.matcap && this.matcap.isTexture && (s.matcap = this.matcap.toJSON(t).uuid), this.alphaMap && this.alphaMap.isTexture && (s.alphaMap = this.alphaMap.toJSON(t).uuid), this.lightMap && this.lightMap.isTexture && (s.lightMap = this.lightMap.toJSON(t).uuid, s.lightMapIntensity = this.lightMapIntensity), this.aoMap && this.aoMap.isTexture && (s.aoMap = this.aoMap.toJSON(t).uuid, s.aoMapIntensity = this.aoMapIntensity), this.bumpMap && this.bumpMap.isTexture && (s.bumpMap = this.bumpMap.toJSON(t).uuid, s.bumpScale = this.bumpScale), this.normalMap && this.normalMap.isTexture && (s.normalMap = this.normalMap.toJSON(t).uuid, s.normalMapType = this.normalMapType, s.normalScale = this.normalScale.toArray()), this.displacementMap && this.displacementMap.isTexture && (s.displacementMap = this.displacementMap.toJSON(t).uuid, s.displacementScale = this.displacementScale, s.displacementBias = this.displacementBias), this.roughnessMap && this.roughnessMap.isTexture && (s.roughnessMap = this.roughnessMap.toJSON(t).uuid), this.metalnessMap && this.metalnessMap.isTexture && (s.metalnessMap = this.metalnessMap.toJSON(t).uuid), this.emissiveMap && this.emissiveMap.isTexture && (s.emissiveMap = this.emissiveMap.toJSON(t).uuid), this.specularMap && this.specularMap.isTexture && (s.specularMap = this.specularMap.toJSON(t).uuid), this.specularIntensityMap && this.specularIntensityMap.isTexture && (s.specularIntensityMap = this.specularIntensityMap.toJSON(t).uuid), this.specularColorMap && this.specularColorMap.isTexture && (s.specularColorMap = this.specularColorMap.toJSON(t).uuid), this.envMap && this.envMap.isTexture && (s.envMap = this.envMap.toJSON(t).uuid, this.combine !== void 0 && (s.combine = this.combine)), this.envMapRotation !== void 0 && (s.envMapRotation = this.envMapRotation.toArray()), this.envMapIntensity !== void 0 && (s.envMapIntensity = this.envMapIntensity), this.reflectivity !== void 0 && (s.reflectivity = this.reflectivity), this.refractionRatio !== void 0 && (s.refractionRatio = this.refractionRatio), this.gradientMap && this.gradientMap.isTexture && (s.gradientMap = this.gradientMap.toJSON(t).uuid), this.transmission !== void 0 && (s.transmission = this.transmission), this.transmissionMap && this.transmissionMap.isTexture && (s.transmissionMap = this.transmissionMap.toJSON(t).uuid), this.thickness !== void 0 && (s.thickness = this.thickness), this.thicknessMap && this.thicknessMap.isTexture && (s.thicknessMap = this.thicknessMap.toJSON(t).uuid), this.attenuationDistance !== void 0 && this.attenuationDistance !== 1 / 0 && (s.attenuationDistance = this.attenuationDistance), this.attenuationColor !== void 0 && (s.attenuationColor = this.attenuationColor.getHex()), this.size !== void 0 && (s.size = this.size), this.shadowSide !== null && (s.shadowSide = this.shadowSide), this.sizeAttenuation !== void 0 && (s.sizeAttenuation = this.sizeAttenuation), this.blending !== 1 && (s.blending = this.blending), this.side !== 0 && (s.side = this.side), this.vertexColors === !0 && (s.vertexColors = !0), this.opacity < 1 && (s.opacity = this.opacity), this.transparent === !0 && (s.transparent = !0), this.blendSrc !== 204 && (s.blendSrc = this.blendSrc), this.blendDst !== 205 && (s.blendDst = this.blendDst), this.blendEquation !== 100 && (s.blendEquation = this.blendEquation), this.blendSrcAlpha !== null && (s.blendSrcAlpha = this.blendSrcAlpha), this.blendDstAlpha !== null && (s.blendDstAlpha = this.blendDstAlpha), this.blendEquationAlpha !== null && (s.blendEquationAlpha = this.blendEquationAlpha), this.blendColor && this.blendColor.isColor && (s.blendColor = this.blendColor.getHex()), this.blendAlpha !== 0 && (s.blendAlpha = this.blendAlpha), this.depthFunc !== 3 && (s.depthFunc = this.depthFunc), this.depthTest === !1 && (s.depthTest = this.depthTest), this.depthWrite === !1 && (s.depthWrite = this.depthWrite), this.colorWrite === !1 && (s.colorWrite = this.colorWrite), this.stencilWriteMask !== 255 && (s.stencilWriteMask = this.stencilWriteMask), this.stencilFunc !== 519 && (s.stencilFunc = this.stencilFunc), this.stencilRef !== 0 && (s.stencilRef = this.stencilRef), this.stencilFuncMask !== 255 && (s.stencilFuncMask = this.stencilFuncMask), this.stencilFail !== 7680 && (s.stencilFail = this.stencilFail), this.stencilZFail !== 7680 && (s.stencilZFail = this.stencilZFail), this.stencilZPass !== 7680 && (s.stencilZPass = this.stencilZPass), this.stencilWrite === !0 && (s.stencilWrite = this.stencilWrite), this.rotation !== void 0 && this.rotation !== 0 && (s.rotation = this.rotation), this.polygonOffset === !0 && (s.polygonOffset = !0), this.polygonOffsetFactor !== 0 && (s.polygonOffsetFactor = this.polygonOffsetFactor), this.polygonOffsetUnits !== 0 && (s.polygonOffsetUnits = this.polygonOffsetUnits), this.linewidth !== void 0 && this.linewidth !== 1 && (s.linewidth = this.linewidth), this.dashSize !== void 0 && (s.dashSize = this.dashSize), this.gapSize !== void 0 && (s.gapSize = this.gapSize), this.scale !== void 0 && (s.scale = this.scale), this.dithering === !0 && (s.dithering = !0), this.alphaTest > 0 && (s.alphaTest = this.alphaTest), this.alphaHash === !0 && (s.alphaHash = !0), this.alphaToCoverage === !0 && (s.alphaToCoverage = !0), this.premultipliedAlpha === !0 && (s.premultipliedAlpha = !0), this.forceSinglePass === !0 && (s.forceSinglePass = !0), this.wireframe === !0 && (s.wireframe = !0), this.wireframeLinewidth > 1 && (s.wireframeLinewidth = this.wireframeLinewidth), this.wireframeLinecap !== "round" && (s.wireframeLinecap = this.wireframeLinecap), this.wireframeLinejoin !== "round" && (s.wireframeLinejoin = this.wireframeLinejoin), this.flatShading === !0 && (s.flatShading = !0), this.visible === !1 && (s.visible = !1), this.toneMapped === !1 && (s.toneMapped = !1), this.fog === !1 && (s.fog = !1), Object.keys(this.userData).length > 0 && (s.userData = this.userData);
    function i(n) {
      const o = [];
      for (const a in n) {
        const h = n[a];
        delete h.metadata, o.push(h);
      }
      return o;
    }
    if (e) {
      const n = i(t.textures), o = i(t.images);
      n.length > 0 && (s.textures = n), o.length > 0 && (s.images = o);
    }
    return s;
  }
  /**
   * Returns a new material with copied values from this instance.
   *
   * @return {Material} A clone of this instance.
   */
  clone() {
    return new this.constructor().copy(this);
  }
  /**
   * Copies the values of the given material to this instance.
   *
   * @param {Material} source - The material to copy.
   * @return {Material} A reference to this instance.
   */
  copy(t) {
    this.name = t.name, this.blending = t.blending, this.side = t.side, this.vertexColors = t.vertexColors, this.opacity = t.opacity, this.transparent = t.transparent, this.blendSrc = t.blendSrc, this.blendDst = t.blendDst, this.blendEquation = t.blendEquation, this.blendSrcAlpha = t.blendSrcAlpha, this.blendDstAlpha = t.blendDstAlpha, this.blendEquationAlpha = t.blendEquationAlpha, this.blendColor.copy(t.blendColor), this.blendAlpha = t.blendAlpha, this.depthFunc = t.depthFunc, this.depthTest = t.depthTest, this.depthWrite = t.depthWrite, this.stencilWriteMask = t.stencilWriteMask, this.stencilFunc = t.stencilFunc, this.stencilRef = t.stencilRef, this.stencilFuncMask = t.stencilFuncMask, this.stencilFail = t.stencilFail, this.stencilZFail = t.stencilZFail, this.stencilZPass = t.stencilZPass, this.stencilWrite = t.stencilWrite;
    const e = t.clippingPlanes;
    let s = null;
    if (e !== null) {
      const i = e.length;
      s = new Array(i);
      for (let n = 0; n !== i; ++n)
        s[n] = e[n].clone();
    }
    return this.clippingPlanes = s, this.clipIntersection = t.clipIntersection, this.clipShadows = t.clipShadows, this.shadowSide = t.shadowSide, this.colorWrite = t.colorWrite, this.precision = t.precision, this.polygonOffset = t.polygonOffset, this.polygonOffsetFactor = t.polygonOffsetFactor, this.polygonOffsetUnits = t.polygonOffsetUnits, this.dithering = t.dithering, this.alphaTest = t.alphaTest, this.alphaHash = t.alphaHash, this.alphaToCoverage = t.alphaToCoverage, this.premultipliedAlpha = t.premultipliedAlpha, this.forceSinglePass = t.forceSinglePass, this.visible = t.visible, this.toneMapped = t.toneMapped, this.userData = JSON.parse(JSON.stringify(t.userData)), this;
  }
  /**
   * Frees the GPU-related resources allocated by this instance. Call this
   * method whenever this instance is no longer used in your app.
   *
   * @fires Material#dispose
   */
  dispose() {
    this.dispatchEvent({ type: "dispose" });
  }
  /**
   * Setting this property to `true` indicates the engine the material
   * needs to be recompiled.
   *
   * @type {boolean}
   * @default false
   * @param {boolean} value
   */
  set needsUpdate(t) {
    t === !0 && this.version++;
  }
  onBuild() {
    console.warn("Material: onBuild() has been removed.");
  }
}
class Xn extends co {
  /**
   * Constructs a new mesh basic material.
   *
   * @param {Object} [parameters] - An object with one or more properties
   * defining the material's appearance. Any property of the material
   * (including any property from inherited materials) can be passed
   * in here. Color values can be passed any type of value accepted
   * by {@link Color#set}.
   */
  constructor(t) {
    super(), this.isMeshBasicMaterial = !0, this.type = "MeshBasicMaterial", this.color = new Hs(16777215), this.map = null, this.lightMap = null, this.lightMapIntensity = 1, this.aoMap = null, this.aoMapIntensity = 1, this.specularMap = null, this.alphaMap = null, this.envMap = null, this.envMapRotation = new ds(), this.combine = 0, this.reflectivity = 1, this.refractionRatio = 0.98, this.wireframe = !1, this.wireframeLinewidth = 1, this.wireframeLinecap = "round", this.wireframeLinejoin = "round", this.fog = !0, this.setValues(t);
  }
  copy(t) {
    return super.copy(t), this.color.copy(t.color), this.map = t.map, this.lightMap = t.lightMap, this.lightMapIntensity = t.lightMapIntensity, this.aoMap = t.aoMap, this.aoMapIntensity = t.aoMapIntensity, this.specularMap = t.specularMap, this.alphaMap = t.alphaMap, this.envMap = t.envMap, this.envMapRotation.copy(t.envMapRotation), this.combine = t.combine, this.reflectivity = t.reflectivity, this.refractionRatio = t.refractionRatio, this.wireframe = t.wireframe, this.wireframeLinewidth = t.wireframeLinewidth, this.wireframeLinecap = t.wireframeLinecap, this.wireframeLinejoin = t.wireframeLinejoin, this.fog = t.fog, this;
  }
}
const nt = /* @__PURE__ */ new M(), vs = /* @__PURE__ */ new L();
let lo = 0;
class ge {
  /**
   * Constructs a new buffer attribute.
   *
   * @param {TypedArray} array - The array holding the attribute data.
   * @param {number} itemSize - The item size.
   * @param {boolean} [normalized=false] - Whether the data are normalized or not.
   */
  constructor(t, e, s = !1) {
    if (Array.isArray(t))
      throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");
    this.isBufferAttribute = !0, Object.defineProperty(this, "id", { value: lo++ }), this.name = "", this.array = t, this.itemSize = e, this.count = t !== void 0 ? t.length / e : 0, this.normalized = s, this.usage = 35044, this.updateRanges = [], this.gpuType = 1015, this.version = 0;
  }
  /**
   * A callback function that is executed after the renderer has transferred the attribute
   * array data to the GPU.
   */
  onUploadCallback() {
  }
  /**
   * Flag to indicate that this attribute has changed and should be re-sent to
   * the GPU. Set this to `true` when you modify the value of the array.
   *
   * @type {number}
   * @default false
   * @param {boolean} value
   */
  set needsUpdate(t) {
    t === !0 && this.version++;
  }
  /**
   * Sets the usage of this buffer attribute.
   *
   * @param {(StaticDrawUsage|DynamicDrawUsage|StreamDrawUsage|StaticReadUsage|DynamicReadUsage|StreamReadUsage|StaticCopyUsage|DynamicCopyUsage|StreamCopyUsage)} value - The usage to set.
   * @return {BufferAttribute} A reference to this buffer attribute.
   */
  setUsage(t) {
    return this.usage = t, this;
  }
  /**
   * Adds a range of data in the data array to be updated on the GPU.
   *
   * @param {number} start - Position at which to start update.
   * @param {number} count - The number of components to update.
   */
  addUpdateRange(t, e) {
    this.updateRanges.push({ start: t, count: e });
  }
  /**
   * Clears the update ranges.
   */
  clearUpdateRanges() {
    this.updateRanges.length = 0;
  }
  /**
   * Copies the values of the given buffer attribute to this instance.
   *
   * @param {BufferAttribute} source - The buffer attribute to copy.
   * @return {BufferAttribute} A reference to this instance.
   */
  copy(t) {
    return this.name = t.name, this.array = new t.array.constructor(t.array), this.itemSize = t.itemSize, this.count = t.count, this.normalized = t.normalized, this.usage = t.usage, this.gpuType = t.gpuType, this;
  }
  /**
   * Copies a vector from the given buffer attribute to this one. The start
   * and destination position in the attribute buffers are represented by the
   * given indices.
   *
   * @param {number} index1 - The destination index into this buffer attribute.
   * @param {BufferAttribute} attribute - The buffer attribute to copy from.
   * @param {number} index2 - The source index into the given buffer attribute.
   * @return {BufferAttribute} A reference to this instance.
   */
  copyAt(t, e, s) {
    t *= this.itemSize, s *= e.itemSize;
    for (let i = 0, n = this.itemSize; i < n; i++)
      this.array[t + i] = e.array[s + i];
    return this;
  }
  /**
   * Copies the given array data into this buffer attribute.
   *
   * @param {(TypedArray|Array)} array - The array to copy.
   * @return {BufferAttribute} A reference to this instance.
   */
  copyArray(t) {
    return this.array.set(t), this;
  }
  /**
   * Applies the given 3x3 matrix to the given attribute. Works with
   * item size `2` and `3`.
   *
   * @param {Matrix3} m - The matrix to apply.
   * @return {BufferAttribute} A reference to this instance.
   */
  applyMatrix3(t) {
    if (this.itemSize === 2)
      for (let e = 0, s = this.count; e < s; e++)
        vs.fromBufferAttribute(this, e), vs.applyMatrix3(t), this.setXY(e, vs.x, vs.y);
    else if (this.itemSize === 3)
      for (let e = 0, s = this.count; e < s; e++)
        nt.fromBufferAttribute(this, e), nt.applyMatrix3(t), this.setXYZ(e, nt.x, nt.y, nt.z);
    return this;
  }
  /**
   * Applies the given 4x4 matrix to the given attribute. Only works with
   * item size `3`.
   *
   * @param {Matrix4} m - The matrix to apply.
   * @return {BufferAttribute} A reference to this instance.
   */
  applyMatrix4(t) {
    for (let e = 0, s = this.count; e < s; e++)
      nt.fromBufferAttribute(this, e), nt.applyMatrix4(t), this.setXYZ(e, nt.x, nt.y, nt.z);
    return this;
  }
  /**
   * Applies the given 3x3 normal matrix to the given attribute. Only works with
   * item size `3`.
   *
   * @param {Matrix3} m - The normal matrix to apply.
   * @return {BufferAttribute} A reference to this instance.
   */
  applyNormalMatrix(t) {
    for (let e = 0, s = this.count; e < s; e++)
      nt.fromBufferAttribute(this, e), nt.applyNormalMatrix(t), this.setXYZ(e, nt.x, nt.y, nt.z);
    return this;
  }
  /**
   * Applies the given 4x4 matrix to the given attribute. Only works with
   * item size `3` and with direction vectors.
   *
   * @param {Matrix4} m - The matrix to apply.
   * @return {BufferAttribute} A reference to this instance.
   */
  transformDirection(t) {
    for (let e = 0, s = this.count; e < s; e++)
      nt.fromBufferAttribute(this, e), nt.transformDirection(t), this.setXYZ(e, nt.x, nt.y, nt.z);
    return this;
  }
  /**
   * Sets the given array data in the buffer attribute.
   *
   * @param {(TypedArray|Array)} value - The array data to set.
   * @param {number} [offset=0] - The offset in this buffer attribute's array.
   * @return {BufferAttribute} A reference to this instance.
   */
  set(t, e = 0) {
    return this.array.set(t, e), this;
  }
  /**
   * Returns the given component of the vector at the given index.
   *
   * @param {number} index - The index into the buffer attribute.
   * @param {number} component - The component index.
   * @return {number} The returned value.
   */
  getComponent(t, e) {
    let s = this.array[t * this.itemSize + e];
    return this.normalized && (s = Je(s, this.array)), s;
  }
  /**
   * Sets the given value to the given component of the vector at the given index.
   *
   * @param {number} index - The index into the buffer attribute.
   * @param {number} component - The component index.
   * @param {number} value - The value to set.
   * @return {BufferAttribute} A reference to this instance.
   */
  setComponent(t, e, s) {
    return this.normalized && (s = mt(s, this.array)), this.array[t * this.itemSize + e] = s, this;
  }
  /**
   * Returns the x component of the vector at the given index.
   *
   * @param {number} index - The index into the buffer attribute.
   * @return {number} The x component.
   */
  getX(t) {
    let e = this.array[t * this.itemSize];
    return this.normalized && (e = Je(e, this.array)), e;
  }
  /**
   * Sets the x component of the vector at the given index.
   *
   * @param {number} index - The index into the buffer attribute.
   * @param {number} x - The value to set.
   * @return {BufferAttribute} A reference to this instance.
   */
  setX(t, e) {
    return this.normalized && (e = mt(e, this.array)), this.array[t * this.itemSize] = e, this;
  }
  /**
   * Returns the y component of the vector at the given index.
   *
   * @param {number} index - The index into the buffer attribute.
   * @return {number} The y component.
   */
  getY(t) {
    let e = this.array[t * this.itemSize + 1];
    return this.normalized && (e = Je(e, this.array)), e;
  }
  /**
   * Sets the y component of the vector at the given index.
   *
   * @param {number} index - The index into the buffer attribute.
   * @param {number} y - The value to set.
   * @return {BufferAttribute} A reference to this instance.
   */
  setY(t, e) {
    return this.normalized && (e = mt(e, this.array)), this.array[t * this.itemSize + 1] = e, this;
  }
  /**
   * Returns the z component of the vector at the given index.
   *
   * @param {number} index - The index into the buffer attribute.
   * @return {number} The z component.
   */
  getZ(t) {
    let e = this.array[t * this.itemSize + 2];
    return this.normalized && (e = Je(e, this.array)), e;
  }
  /**
   * Sets the z component of the vector at the given index.
   *
   * @param {number} index - The index into the buffer attribute.
   * @param {number} z - The value to set.
   * @return {BufferAttribute} A reference to this instance.
   */
  setZ(t, e) {
    return this.normalized && (e = mt(e, this.array)), this.array[t * this.itemSize + 2] = e, this;
  }
  /**
   * Returns the w component of the vector at the given index.
   *
   * @param {number} index - The index into the buffer attribute.
   * @return {number} The w component.
   */
  getW(t) {
    let e = this.array[t * this.itemSize + 3];
    return this.normalized && (e = Je(e, this.array)), e;
  }
  /**
   * Sets the w component of the vector at the given index.
   *
   * @param {number} index - The index into the buffer attribute.
   * @param {number} w - The value to set.
   * @return {BufferAttribute} A reference to this instance.
   */
  setW(t, e) {
    return this.normalized && (e = mt(e, this.array)), this.array[t * this.itemSize + 3] = e, this;
  }
  /**
   * Sets the x and y component of the vector at the given index.
   *
   * @param {number} index - The index into the buffer attribute.
   * @param {number} x - The value for the x component to set.
   * @param {number} y - The value for the y component to set.
   * @return {BufferAttribute} A reference to this instance.
   */
  setXY(t, e, s) {
    return t *= this.itemSize, this.normalized && (e = mt(e, this.array), s = mt(s, this.array)), this.array[t + 0] = e, this.array[t + 1] = s, this;
  }
  /**
   * Sets the x, y and z component of the vector at the given index.
   *
   * @param {number} index - The index into the buffer attribute.
   * @param {number} x - The value for the x component to set.
   * @param {number} y - The value for the y component to set.
   * @param {number} z - The value for the z component to set.
   * @return {BufferAttribute} A reference to this instance.
   */
  setXYZ(t, e, s, i) {
    return t *= this.itemSize, this.normalized && (e = mt(e, this.array), s = mt(s, this.array), i = mt(i, this.array)), this.array[t + 0] = e, this.array[t + 1] = s, this.array[t + 2] = i, this;
  }
  /**
   * Sets the x, y, z and w component of the vector at the given index.
   *
   * @param {number} index - The index into the buffer attribute.
   * @param {number} x - The value for the x component to set.
   * @param {number} y - The value for the y component to set.
   * @param {number} z - The value for the z component to set.
   * @param {number} w - The value for the w component to set.
   * @return {BufferAttribute} A reference to this instance.
   */
  setXYZW(t, e, s, i, n) {
    return t *= this.itemSize, this.normalized && (e = mt(e, this.array), s = mt(s, this.array), i = mt(i, this.array), n = mt(n, this.array)), this.array[t + 0] = e, this.array[t + 1] = s, this.array[t + 2] = i, this.array[t + 3] = n, this;
  }
  /**
   * Sets the given callback function that is executed after the Renderer has transferred
   * the attribute array data to the GPU. Can be used to perform clean-up operations after
   * the upload when attribute data are not needed anymore on the CPU side.
   *
   * @param {Function} callback - The `onUpload()` callback.
   * @return {BufferAttribute} A reference to this instance.
   */
  onUpload(t) {
    return this.onUploadCallback = t, this;
  }
  /**
   * Returns a new buffer attribute with copied values from this instance.
   *
   * @return {BufferAttribute} A clone of this instance.
   */
  clone() {
    return new this.constructor(this.array, this.itemSize).copy(this);
  }
  /**
   * Serializes the buffer attribute into JSON.
   *
   * @return {Object} A JSON object representing the serialized buffer attribute.
   */
  toJSON() {
    const t = {
      itemSize: this.itemSize,
      type: this.array.constructor.name,
      array: Array.from(this.array),
      normalized: this.normalized
    };
    return this.name !== "" && (t.name = this.name), this.usage !== 35044 && (t.usage = this.usage), t;
  }
}
class uo extends ge {
  /**
   * Constructs a new buffer attribute.
   *
   * @param {(Array<number>|Uint16Array)} array - The array holding the attribute data.
   * @param {number} itemSize - The item size.
   * @param {boolean} [normalized=false] - Whether the data are normalized or not.
   */
  constructor(t, e, s) {
    super(new Uint16Array(t), e, s);
  }
}
class po extends ge {
  /**
   * Constructs a new buffer attribute.
   *
   * @param {(Array<number>|Uint32Array)} array - The array holding the attribute data.
   * @param {number} itemSize - The item size.
   * @param {boolean} [normalized=false] - Whether the data are normalized or not.
   */
  constructor(t, e, s) {
    super(new Uint32Array(t), e, s);
  }
}
class Jt extends ge {
  /**
   * Constructs a new buffer attribute.
   *
   * @param {(Array<number>|Float32Array)} array - The array holding the attribute data.
   * @param {number} itemSize - The item size.
   * @param {boolean} [normalized=false] - Whether the data are normalized or not.
   */
  constructor(t, e, s) {
    super(new Float32Array(t), e, s);
  }
}
let fo = 0;
const vt = /* @__PURE__ */ new pt(), wi = /* @__PURE__ */ new Ft(), Ie = /* @__PURE__ */ new M(), gt = /* @__PURE__ */ new us(), $e = /* @__PURE__ */ new us(), ht = /* @__PURE__ */ new M();
class he extends Ws {
  /**
   * Constructs a new geometry.
   */
  constructor() {
    super(), this.isBufferGeometry = !0, Object.defineProperty(this, "id", { value: fo++ }), this.uuid = qe(), this.name = "", this.type = "BufferGeometry", this.index = null, this.indirect = null, this.attributes = {}, this.morphAttributes = {}, this.morphTargetsRelative = !1, this.groups = [], this.boundingBox = null, this.boundingSphere = null, this.drawRange = { start: 0, count: 1 / 0 }, this.userData = {};
  }
  /**
   * Returns the index of this geometry.
   *
   * @return {?BufferAttribute} The index. Returns `null` if no index is defined.
   */
  getIndex() {
    return this.index;
  }
  /**
   * Sets the given index to this geometry.
   *
   * @param {Array<number>|BufferAttribute} index - The index to set.
   * @return {BufferGeometry} A reference to this instance.
   */
  setIndex(t) {
    return Array.isArray(t) ? this.index = new (Zr(t) ? po : uo)(t, 1) : this.index = t, this;
  }
  /**
   * Sets the given indirect attribute to this geometry.
   *
   * @param {BufferAttribute} indirect - The attribute holding indirect draw calls.
   * @return {BufferGeometry} A reference to this instance.
   */
  setIndirect(t) {
    return this.indirect = t, this;
  }
  /**
   * Returns the indirect attribute of this geometry.
   *
   * @return {?BufferAttribute} The indirect attribute. Returns `null` if no indirect attribute is defined.
   */
  getIndirect() {
    return this.indirect;
  }
  /**
   * Returns the buffer attribute for the given name.
   *
   * @param {string} name - The attribute name.
   * @return {BufferAttribute|InterleavedBufferAttribute|undefined} The buffer attribute.
   * Returns `undefined` if not attribute has been found.
   */
  getAttribute(t) {
    return this.attributes[t];
  }
  /**
   * Sets the given attribute for the given name.
   *
   * @param {string} name - The attribute name.
   * @param {BufferAttribute|InterleavedBufferAttribute} attribute - The attribute to set.
   * @return {BufferGeometry} A reference to this instance.
   */
  setAttribute(t, e) {
    return this.attributes[t] = e, this;
  }
  /**
   * Deletes the attribute for the given name.
   *
   * @param {string} name - The attribute name to delete.
   * @return {BufferGeometry} A reference to this instance.
   */
  deleteAttribute(t) {
    return delete this.attributes[t], this;
  }
  /**
   * Returns `true` if this geometry has an attribute for the given name.
   *
   * @param {string} name - The attribute name.
   * @return {boolean} Whether this geometry has an attribute for the given name or not.
   */
  hasAttribute(t) {
    return this.attributes[t] !== void 0;
  }
  /**
   * Adds a group to this geometry.
   *
   * @param {number} start - The first element in this draw call. That is the first
   * vertex for non-indexed geometry, otherwise the first triangle index.
   * @param {number} count - Specifies how many vertices (or indices) are part of this group.
   * @param {number} [materialIndex=0] - The material array index to use.
   */
  addGroup(t, e, s = 0) {
    this.groups.push({
      start: t,
      count: e,
      materialIndex: s
    });
  }
  /**
   * Clears all groups.
   */
  clearGroups() {
    this.groups = [];
  }
  /**
   * Sets the draw range for this geometry.
   *
   * @param {number} start - The first vertex for non-indexed geometry, otherwise the first triangle index.
   * @param {number} count - For non-indexed BufferGeometry, `count` is the number of vertices to render.
   * For indexed BufferGeometry, `count` is the number of indices to render.
   */
  setDrawRange(t, e) {
    this.drawRange.start = t, this.drawRange.count = e;
  }
  /**
   * Applies the given 4x4 transformation matrix to the geometry.
   *
   * @param {Matrix4} matrix - The matrix to apply.
   * @return {BufferGeometry} A reference to this instance.
   */
  applyMatrix4(t) {
    const e = this.attributes.position;
    e !== void 0 && (e.applyMatrix4(t), e.needsUpdate = !0);
    const s = this.attributes.normal;
    if (s !== void 0) {
      const n = new ae().getNormalMatrix(t);
      s.applyNormalMatrix(n), s.needsUpdate = !0;
    }
    const i = this.attributes.tangent;
    return i !== void 0 && (i.transformDirection(t), i.needsUpdate = !0), this.boundingBox !== null && this.computeBoundingBox(), this.boundingSphere !== null && this.computeBoundingSphere(), this;
  }
  /**
   * Applies the rotation represented by the Quaternion to the geometry.
   *
   * @param {Quaternion} q - The Quaternion to apply.
   * @return {BufferGeometry} A reference to this instance.
   */
  applyQuaternion(t) {
    return vt.makeRotationFromQuaternion(t), this.applyMatrix4(vt), this;
  }
  /**
   * Rotates the geometry about the X axis. This is typically done as a one time
   * operation, and not during a loop. Use {@link Object3D#rotation} for typical
   * real-time mesh rotation.
   *
   * @param {number} angle - The angle in radians.
   * @return {BufferGeometry} A reference to this instance.
   */
  rotateX(t) {
    return vt.makeRotationX(t), this.applyMatrix4(vt), this;
  }
  /**
   * Rotates the geometry about the Y axis. This is typically done as a one time
   * operation, and not during a loop. Use {@link Object3D#rotation} for typical
   * real-time mesh rotation.
   *
   * @param {number} angle - The angle in radians.
   * @return {BufferGeometry} A reference to this instance.
   */
  rotateY(t) {
    return vt.makeRotationY(t), this.applyMatrix4(vt), this;
  }
  /**
   * Rotates the geometry about the Z axis. This is typically done as a one time
   * operation, and not during a loop. Use {@link Object3D#rotation} for typical
   * real-time mesh rotation.
   *
   * @param {number} angle - The angle in radians.
   * @return {BufferGeometry} A reference to this instance.
   */
  rotateZ(t) {
    return vt.makeRotationZ(t), this.applyMatrix4(vt), this;
  }
  /**
   * Translates the geometry. This is typically done as a one time
   * operation, and not during a loop. Use {@link Object3D#position} for typical
   * real-time mesh rotation.
   *
   * @param {number} x - The x offset.
   * @param {number} y - The y offset.
   * @param {number} z - The z offset.
   * @return {BufferGeometry} A reference to this instance.
   */
  translate(t, e, s) {
    return vt.makeTranslation(t, e, s), this.applyMatrix4(vt), this;
  }
  /**
   * Scales the geometry. This is typically done as a one time
   * operation, and not during a loop. Use {@link Object3D#scale} for typical
   * real-time mesh rotation.
   *
   * @param {number} x - The x scale.
   * @param {number} y - The y scale.
   * @param {number} z - The z scale.
   * @return {BufferGeometry} A reference to this instance.
   */
  scale(t, e, s) {
    return vt.makeScale(t, e, s), this.applyMatrix4(vt), this;
  }
  /**
   * Rotates the geometry to face a point in 3D space. This is typically done as a one time
   * operation, and not during a loop. Use {@link Object3D#lookAt} for typical
   * real-time mesh rotation.
   *
   * @param {Vector3} vector - The target point.
   * @return {BufferGeometry} A reference to this instance.
   */
  lookAt(t) {
    return wi.lookAt(t), wi.updateMatrix(), this.applyMatrix4(wi.matrix), this;
  }
  /**
   * Center the geometry based on its bounding box.
   *
   * @return {BufferGeometry} A reference to this instance.
   */
  center() {
    return this.computeBoundingBox(), this.boundingBox.getCenter(Ie).negate(), this.translate(Ie.x, Ie.y, Ie.z), this;
  }
  /**
   * Defines a geometry by creating a `position` attribute based on the given array of points. The array
   * can hold 2D or 3D vectors. When using two-dimensional data, the `z` coordinate for all vertices is
   * set to `0`.
   *
   * If the method is used with an existing `position` attribute, the vertex data are overwritten with the
   * data from the array. The length of the array must match the vertex count.
   *
   * @param {Array<Vector2>|Array<Vector3>} points - The points.
   * @return {BufferGeometry} A reference to this instance.
   */
  setFromPoints(t) {
    const e = this.getAttribute("position");
    if (e === void 0) {
      const s = [];
      for (let i = 0, n = t.length; i < n; i++) {
        const o = t[i];
        s.push(o.x, o.y, o.z || 0);
      }
      this.setAttribute("position", new Jt(s, 3));
    } else {
      const s = Math.min(t.length, e.count);
      for (let i = 0; i < s; i++) {
        const n = t[i];
        e.setXYZ(i, n.x, n.y, n.z || 0);
      }
      t.length > e.count && console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."), e.needsUpdate = !0;
    }
    return this;
  }
  /**
   * Computes the bounding box of the geometry, and updates the `boundingBox` member.
   * The bounding box is not computed by the engine; it must be computed by your app.
   * You may need to recompute the bounding box if the geometry vertices are modified.
   */
  computeBoundingBox() {
    this.boundingBox === null && (this.boundingBox = new us());
    const t = this.attributes.position, e = this.morphAttributes.position;
    if (t && t.isGLBufferAttribute) {
      console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.", this), this.boundingBox.set(
        new M(-1 / 0, -1 / 0, -1 / 0),
        new M(1 / 0, 1 / 0, 1 / 0)
      );
      return;
    }
    if (t !== void 0) {
      if (this.boundingBox.setFromBufferAttribute(t), e)
        for (let s = 0, i = e.length; s < i; s++) {
          const n = e[s];
          gt.setFromBufferAttribute(n), this.morphTargetsRelative ? (ht.addVectors(this.boundingBox.min, gt.min), this.boundingBox.expandByPoint(ht), ht.addVectors(this.boundingBox.max, gt.max), this.boundingBox.expandByPoint(ht)) : (this.boundingBox.expandByPoint(gt.min), this.boundingBox.expandByPoint(gt.max));
        }
    } else
      this.boundingBox.makeEmpty();
    (isNaN(this.boundingBox.min.x) || isNaN(this.boundingBox.min.y) || isNaN(this.boundingBox.min.z)) && console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.', this);
  }
  /**
   * Computes the bounding sphere of the geometry, and updates the `boundingSphere` member.
   * The engine automatically computes the bounding sphere when it is needed, e.g., for ray casting or view frustum culling.
   * You may need to recompute the bounding sphere if the geometry vertices are modified.
   */
  computeBoundingSphere() {
    this.boundingSphere === null && (this.boundingSphere = new Jn());
    const t = this.attributes.position, e = this.morphAttributes.position;
    if (t && t.isGLBufferAttribute) {
      console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.", this), this.boundingSphere.set(new M(), 1 / 0);
      return;
    }
    if (t) {
      const s = this.boundingSphere.center;
      if (gt.setFromBufferAttribute(t), e)
        for (let n = 0, o = e.length; n < o; n++) {
          const a = e[n];
          $e.setFromBufferAttribute(a), this.morphTargetsRelative ? (ht.addVectors(gt.min, $e.min), gt.expandByPoint(ht), ht.addVectors(gt.max, $e.max), gt.expandByPoint(ht)) : (gt.expandByPoint($e.min), gt.expandByPoint($e.max));
        }
      gt.getCenter(s);
      let i = 0;
      for (let n = 0, o = t.count; n < o; n++)
        ht.fromBufferAttribute(t, n), i = Math.max(i, s.distanceToSquared(ht));
      if (e)
        for (let n = 0, o = e.length; n < o; n++) {
          const a = e[n], h = this.morphTargetsRelative;
          for (let l = 0, c = a.count; l < c; l++)
            ht.fromBufferAttribute(a, l), h && (Ie.fromBufferAttribute(t, l), ht.add(Ie)), i = Math.max(i, s.distanceToSquared(ht));
        }
      this.boundingSphere.radius = Math.sqrt(i), isNaN(this.boundingSphere.radius) && console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.', this);
    }
  }
  /**
   * Calculates and adds a tangent attribute to this geometry.
   *
   * The computation is only supported for indexed geometries and if position, normal, and uv attributes
   * are defined. When using a tangent space normal map, prefer the MikkTSpace algorithm provided by
   * {@link BufferGeometryUtils#computeMikkTSpaceTangents} instead.
   */
  computeTangents() {
    const t = this.index, e = this.attributes;
    if (t === null || e.position === void 0 || e.normal === void 0 || e.uv === void 0) {
      console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");
      return;
    }
    const s = e.position, i = e.normal, n = e.uv;
    this.hasAttribute("tangent") === !1 && this.setAttribute("tangent", new ge(new Float32Array(4 * s.count), 4));
    const o = this.getAttribute("tangent"), a = [], h = [];
    for (let T = 0; T < s.count; T++)
      a[T] = new M(), h[T] = new M();
    const l = new M(), c = new M(), u = new M(), d = new L(), p = new L(), f = new L(), y = new M(), x = new M();
    function b(T, V, U) {
      l.fromBufferAttribute(s, T), c.fromBufferAttribute(s, V), u.fromBufferAttribute(s, U), d.fromBufferAttribute(n, T), p.fromBufferAttribute(n, V), f.fromBufferAttribute(n, U), c.sub(l), u.sub(l), p.sub(d), f.sub(d);
      const m = 1 / (p.x * f.y - f.x * p.y);
      isFinite(m) && (y.copy(c).multiplyScalar(f.y).addScaledVector(u, -p.y).multiplyScalar(m), x.copy(u).multiplyScalar(p.x).addScaledVector(c, -f.x).multiplyScalar(m), a[T].add(y), a[V].add(y), a[U].add(y), h[T].add(x), h[V].add(x), h[U].add(x));
    }
    let z = this.groups;
    z.length === 0 && (z = [{
      start: 0,
      count: t.count
    }]);
    for (let T = 0, V = z.length; T < V; ++T) {
      const U = z[T], m = U.start, v = U.count;
      for (let _ = m, C = m + v; _ < C; _ += 3)
        b(
          t.getX(_ + 0),
          t.getX(_ + 1),
          t.getX(_ + 2)
        );
    }
    const w = new M(), A = new M(), I = new M(), G = new M();
    function S(T) {
      I.fromBufferAttribute(i, T), G.copy(I);
      const V = a[T];
      w.copy(V), w.sub(I.multiplyScalar(I.dot(V))).normalize(), A.crossVectors(G, V);
      const m = A.dot(h[T]) < 0 ? -1 : 1;
      o.setXYZW(T, w.x, w.y, w.z, m);
    }
    for (let T = 0, V = z.length; T < V; ++T) {
      const U = z[T], m = U.start, v = U.count;
      for (let _ = m, C = m + v; _ < C; _ += 3)
        S(t.getX(_ + 0)), S(t.getX(_ + 1)), S(t.getX(_ + 2));
    }
  }
  /**
   * Computes vertex normals for the given vertex data. For indexed geometries, the method sets
   * each vertex normal to be the average of the face normals of the faces that share that vertex.
   * For non-indexed geometries, vertices are not shared, and the method sets each vertex normal
   * to be the same as the face normal.
   */
  computeVertexNormals() {
    const t = this.index, e = this.getAttribute("position");
    if (e !== void 0) {
      let s = this.getAttribute("normal");
      if (s === void 0)
        s = new ge(new Float32Array(e.count * 3), 3), this.setAttribute("normal", s);
      else
        for (let d = 0, p = s.count; d < p; d++)
          s.setXYZ(d, 0, 0, 0);
      const i = new M(), n = new M(), o = new M(), a = new M(), h = new M(), l = new M(), c = new M(), u = new M();
      if (t)
        for (let d = 0, p = t.count; d < p; d += 3) {
          const f = t.getX(d + 0), y = t.getX(d + 1), x = t.getX(d + 2);
          i.fromBufferAttribute(e, f), n.fromBufferAttribute(e, y), o.fromBufferAttribute(e, x), c.subVectors(o, n), u.subVectors(i, n), c.cross(u), a.fromBufferAttribute(s, f), h.fromBufferAttribute(s, y), l.fromBufferAttribute(s, x), a.add(c), h.add(c), l.add(c), s.setXYZ(f, a.x, a.y, a.z), s.setXYZ(y, h.x, h.y, h.z), s.setXYZ(x, l.x, l.y, l.z);
        }
      else
        for (let d = 0, p = e.count; d < p; d += 3)
          i.fromBufferAttribute(e, d + 0), n.fromBufferAttribute(e, d + 1), o.fromBufferAttribute(e, d + 2), c.subVectors(o, n), u.subVectors(i, n), c.cross(u), s.setXYZ(d + 0, c.x, c.y, c.z), s.setXYZ(d + 1, c.x, c.y, c.z), s.setXYZ(d + 2, c.x, c.y, c.z);
      this.normalizeNormals(), s.needsUpdate = !0;
    }
  }
  /**
   * Ensures every normal vector in a geometry will have a magnitude of `1`. This will
   * correct lighting on the geometry surfaces.
   */
  normalizeNormals() {
    const t = this.attributes.normal;
    for (let e = 0, s = t.count; e < s; e++)
      ht.fromBufferAttribute(t, e), ht.normalize(), t.setXYZ(e, ht.x, ht.y, ht.z);
  }
  /**
   * Return a new non-index version of this indexed geometry. If the geometry
   * is already non-indexed, the method is a NOOP.
   *
   * @return {BufferGeometry} The non-indexed version of this indexed geometry.
   */
  toNonIndexed() {
    function t(a, h) {
      const l = a.array, c = a.itemSize, u = a.normalized, d = new l.constructor(h.length * c);
      let p = 0, f = 0;
      for (let y = 0, x = h.length; y < x; y++) {
        a.isInterleavedBufferAttribute ? p = h[y] * a.data.stride + a.offset : p = h[y] * c;
        for (let b = 0; b < c; b++)
          d[f++] = l[p++];
      }
      return new ge(d, c, u);
    }
    if (this.index === null)
      return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."), this;
    const e = new he(), s = this.index.array, i = this.attributes;
    for (const a in i) {
      const h = i[a], l = t(h, s);
      e.setAttribute(a, l);
    }
    const n = this.morphAttributes;
    for (const a in n) {
      const h = [], l = n[a];
      for (let c = 0, u = l.length; c < u; c++) {
        const d = l[c], p = t(d, s);
        h.push(p);
      }
      e.morphAttributes[a] = h;
    }
    e.morphTargetsRelative = this.morphTargetsRelative;
    const o = this.groups;
    for (let a = 0, h = o.length; a < h; a++) {
      const l = o[a];
      e.addGroup(l.start, l.count, l.materialIndex);
    }
    return e;
  }
  /**
   * Serializes the geometry into JSON.
   *
   * @return {Object} A JSON object representing the serialized geometry.
   */
  toJSON() {
    const t = {
      metadata: {
        version: 4.6,
        type: "BufferGeometry",
        generator: "BufferGeometry.toJSON"
      }
    };
    if (t.uuid = this.uuid, t.type = this.type, this.name !== "" && (t.name = this.name), Object.keys(this.userData).length > 0 && (t.userData = this.userData), this.parameters !== void 0) {
      const h = this.parameters;
      for (const l in h)
        h[l] !== void 0 && (t[l] = h[l]);
      return t;
    }
    t.data = { attributes: {} };
    const e = this.index;
    e !== null && (t.data.index = {
      type: e.array.constructor.name,
      array: Array.prototype.slice.call(e.array)
    });
    const s = this.attributes;
    for (const h in s) {
      const l = s[h];
      t.data.attributes[h] = l.toJSON(t.data);
    }
    const i = {};
    let n = !1;
    for (const h in this.morphAttributes) {
      const l = this.morphAttributes[h], c = [];
      for (let u = 0, d = l.length; u < d; u++) {
        const p = l[u];
        c.push(p.toJSON(t.data));
      }
      c.length > 0 && (i[h] = c, n = !0);
    }
    n && (t.data.morphAttributes = i, t.data.morphTargetsRelative = this.morphTargetsRelative);
    const o = this.groups;
    o.length > 0 && (t.data.groups = JSON.parse(JSON.stringify(o)));
    const a = this.boundingSphere;
    return a !== null && (t.data.boundingSphere = {
      center: a.center.toArray(),
      radius: a.radius
    }), t;
  }
  /**
   * Returns a new geometry with copied values from this instance.
   *
   * @return {BufferGeometry} A clone of this instance.
   */
  clone() {
    return new this.constructor().copy(this);
  }
  /**
   * Copies the values of the given geometry to this instance.
   *
   * @param {BufferGeometry} source - The geometry to copy.
   * @return {BufferGeometry} A reference to this instance.
   */
  copy(t) {
    this.index = null, this.attributes = {}, this.morphAttributes = {}, this.groups = [], this.boundingBox = null, this.boundingSphere = null;
    const e = {};
    this.name = t.name;
    const s = t.index;
    s !== null && this.setIndex(s.clone());
    const i = t.attributes;
    for (const l in i) {
      const c = i[l];
      this.setAttribute(l, c.clone(e));
    }
    const n = t.morphAttributes;
    for (const l in n) {
      const c = [], u = n[l];
      for (let d = 0, p = u.length; d < p; d++)
        c.push(u[d].clone(e));
      this.morphAttributes[l] = c;
    }
    this.morphTargetsRelative = t.morphTargetsRelative;
    const o = t.groups;
    for (let l = 0, c = o.length; l < c; l++) {
      const u = o[l];
      this.addGroup(u.start, u.count, u.materialIndex);
    }
    const a = t.boundingBox;
    a !== null && (this.boundingBox = a.clone());
    const h = t.boundingSphere;
    return h !== null && (this.boundingSphere = h.clone()), this.drawRange.start = t.drawRange.start, this.drawRange.count = t.drawRange.count, this.userData = t.userData, this;
  }
  /**
   * Frees the GPU-related resources allocated by this instance. Call this
   * method whenever this instance is no longer used in your app.
   *
   * @fires BufferGeometry#dispose
   */
  dispose() {
    this.dispatchEvent({ type: "dispose" });
  }
}
const An = /* @__PURE__ */ new pt(), fe = /* @__PURE__ */ new to(), As = /* @__PURE__ */ new Jn(), _n = /* @__PURE__ */ new M(), _s = /* @__PURE__ */ new M(), Ss = /* @__PURE__ */ new M(), zs = /* @__PURE__ */ new M(), vi = /* @__PURE__ */ new M(), Cs = /* @__PURE__ */ new M(), Sn = /* @__PURE__ */ new M(), Es = /* @__PURE__ */ new M();
class Ts extends Ft {
  /**
   * Constructs a new mesh.
   *
   * @param {BufferGeometry} [geometry] - The mesh geometry.
   * @param {Material|Array<Material>} [material] - The mesh material.
   */
  constructor(t = new he(), e = new Xn()) {
    super(), this.isMesh = !0, this.type = "Mesh", this.geometry = t, this.material = e, this.morphTargetDictionary = void 0, this.morphTargetInfluences = void 0, this.updateMorphTargets();
  }
  copy(t, e) {
    return super.copy(t, e), t.morphTargetInfluences !== void 0 && (this.morphTargetInfluences = t.morphTargetInfluences.slice()), t.morphTargetDictionary !== void 0 && (this.morphTargetDictionary = Object.assign({}, t.morphTargetDictionary)), this.material = Array.isArray(t.material) ? t.material.slice() : t.material, this.geometry = t.geometry, this;
  }
  /**
   * Sets the values of {@link Mesh#morphTargetDictionary} and {@link Mesh#morphTargetInfluences}
   * to make sure existing morph targets can influence this 3D object.
   */
  updateMorphTargets() {
    const e = this.geometry.morphAttributes, s = Object.keys(e);
    if (s.length > 0) {
      const i = e[s[0]];
      if (i !== void 0) {
        this.morphTargetInfluences = [], this.morphTargetDictionary = {};
        for (let n = 0, o = i.length; n < o; n++) {
          const a = i[n].name || String(n);
          this.morphTargetInfluences.push(0), this.morphTargetDictionary[a] = n;
        }
      }
    }
  }
  /**
   * Returns the local-space position of the vertex at the given index, taking into
   * account the current animation state of both morph targets and skinning.
   *
   * @param {number} index - The vertex index.
   * @param {Vector3} target - The target object that is used to store the method's result.
   * @return {Vector3} The vertex position in local space.
   */
  getVertexPosition(t, e) {
    const s = this.geometry, i = s.attributes.position, n = s.morphAttributes.position, o = s.morphTargetsRelative;
    e.fromBufferAttribute(i, t);
    const a = this.morphTargetInfluences;
    if (n && a) {
      Cs.set(0, 0, 0);
      for (let h = 0, l = n.length; h < l; h++) {
        const c = a[h], u = n[h];
        c !== 0 && (vi.fromBufferAttribute(u, t), o ? Cs.addScaledVector(vi, c) : Cs.addScaledVector(vi.sub(e), c));
      }
      e.add(Cs);
    }
    return e;
  }
  /**
   * Computes intersection points between a casted ray and this line.
   *
   * @param {Raycaster} raycaster - The raycaster.
   * @param {Array<Object>} intersects - The target array that holds the intersection points.
   */
  raycast(t, e) {
    const s = this.geometry, i = this.material, n = this.matrixWorld;
    i !== void 0 && (s.boundingSphere === null && s.computeBoundingSphere(), As.copy(s.boundingSphere), As.applyMatrix4(n), fe.copy(t.ray).recast(t.near), !(As.containsPoint(fe.origin) === !1 && (fe.intersectSphere(As, _n) === null || fe.origin.distanceToSquared(_n) > (t.far - t.near) ** 2)) && (An.copy(n).invert(), fe.copy(t.ray).applyMatrix4(An), !(s.boundingBox !== null && fe.intersectsBox(s.boundingBox) === !1) && this._computeIntersections(t, e, fe)));
  }
  _computeIntersections(t, e, s) {
    let i;
    const n = this.geometry, o = this.material, a = n.index, h = n.attributes.position, l = n.attributes.uv, c = n.attributes.uv1, u = n.attributes.normal, d = n.groups, p = n.drawRange;
    if (a !== null)
      if (Array.isArray(o))
        for (let f = 0, y = d.length; f < y; f++) {
          const x = d[f], b = o[x.materialIndex], z = Math.max(x.start, p.start), w = Math.min(a.count, Math.min(x.start + x.count, p.start + p.count));
          for (let A = z, I = w; A < I; A += 3) {
            const G = a.getX(A), S = a.getX(A + 1), T = a.getX(A + 2);
            i = Rs(this, b, t, s, l, c, u, G, S, T), i && (i.faceIndex = Math.floor(A / 3), i.face.materialIndex = x.materialIndex, e.push(i));
          }
        }
      else {
        const f = Math.max(0, p.start), y = Math.min(a.count, p.start + p.count);
        for (let x = f, b = y; x < b; x += 3) {
          const z = a.getX(x), w = a.getX(x + 1), A = a.getX(x + 2);
          i = Rs(this, o, t, s, l, c, u, z, w, A), i && (i.faceIndex = Math.floor(x / 3), e.push(i));
        }
      }
    else if (h !== void 0)
      if (Array.isArray(o))
        for (let f = 0, y = d.length; f < y; f++) {
          const x = d[f], b = o[x.materialIndex], z = Math.max(x.start, p.start), w = Math.min(h.count, Math.min(x.start + x.count, p.start + p.count));
          for (let A = z, I = w; A < I; A += 3) {
            const G = A, S = A + 1, T = A + 2;
            i = Rs(this, b, t, s, l, c, u, G, S, T), i && (i.faceIndex = Math.floor(A / 3), i.face.materialIndex = x.materialIndex, e.push(i));
          }
        }
      else {
        const f = Math.max(0, p.start), y = Math.min(h.count, p.start + p.count);
        for (let x = f, b = y; x < b; x += 3) {
          const z = x, w = x + 1, A = x + 2;
          i = Rs(this, o, t, s, l, c, u, z, w, A), i && (i.faceIndex = Math.floor(x / 3), e.push(i));
        }
      }
  }
}
function yo(r, t, e, s, i, n, o, a) {
  let h;
  if (t.side === 1 ? h = s.intersectTriangle(o, n, i, !0, a) : h = s.intersectTriangle(i, n, o, t.side === 0, a), h === null) return null;
  Es.copy(a), Es.applyMatrix4(r.matrixWorld);
  const l = e.ray.origin.distanceTo(Es);
  return l < e.near || l > e.far ? null : {
    distance: l,
    point: Es.clone(),
    object: r
  };
}
function Rs(r, t, e, s, i, n, o, a, h, l) {
  r.getVertexPosition(a, _s), r.getVertexPosition(h, Ss), r.getVertexPosition(l, zs);
  const c = yo(r, t, e, s, _s, Ss, zs, Sn);
  if (c) {
    const u = new M();
    Tt.getBarycoord(Sn, _s, Ss, zs, u), i && (c.uv = Tt.getInterpolatedAttribute(i, a, h, l, u, new L())), n && (c.uv1 = Tt.getInterpolatedAttribute(n, a, h, l, u, new L())), o && (c.normal = Tt.getInterpolatedAttribute(o, a, h, l, u, new M()), c.normal.dot(s.direction) > 0 && c.normal.multiplyScalar(-1));
    const d = {
      a,
      b: h,
      c: l,
      normal: new M(),
      materialIndex: 0
    };
    Tt.getNormal(_s, Ss, zs, d.normal), c.face = d, c.barycoord = u;
  }
  return c;
}
class Vi extends he {
  /**
   * Constructs a new box geometry.
   *
   * @param {number} [width=1] - The width. That is, the length of the edges parallel to the X axis.
   * @param {number} [height=1] - The height. That is, the length of the edges parallel to the Y axis.
   * @param {number} [depth=1] - The depth. That is, the length of the edges parallel to the Z axis.
   * @param {number} [widthSegments=1] - Number of segmented rectangular faces along the width of the sides.
   * @param {number} [heightSegments=1] - Number of segmented rectangular faces along the height of the sides.
   * @param {number} [depthSegments=1] - Number of segmented rectangular faces along the depth of the sides.
   */
  constructor(t = 1, e = 1, s = 1, i = 1, n = 1, o = 1) {
    super(), this.type = "BoxGeometry", this.parameters = {
      width: t,
      height: e,
      depth: s,
      widthSegments: i,
      heightSegments: n,
      depthSegments: o
    };
    const a = this;
    i = Math.floor(i), n = Math.floor(n), o = Math.floor(o);
    const h = [], l = [], c = [], u = [];
    let d = 0, p = 0;
    f("z", "y", "x", -1, -1, s, e, t, o, n, 0), f("z", "y", "x", 1, -1, s, e, -t, o, n, 1), f("x", "z", "y", 1, 1, t, s, e, i, o, 2), f("x", "z", "y", 1, -1, t, s, -e, i, o, 3), f("x", "y", "z", 1, -1, t, e, s, i, n, 4), f("x", "y", "z", -1, -1, t, e, -s, i, n, 5), this.setIndex(h), this.setAttribute("position", new Jt(l, 3)), this.setAttribute("normal", new Jt(c, 3)), this.setAttribute("uv", new Jt(u, 2));
    function f(y, x, b, z, w, A, I, G, S, T, V) {
      const U = A / S, m = I / T, v = A / 2, _ = I / 2, C = G / 2, R = S + 1, F = T + 1;
      let D = 0, J = 0;
      const k = new M();
      for (let P = 0; P < F; P++) {
        const W = P * m - _;
        for (let ot = 0; ot < R; ot++) {
          const ft = ot * U - v;
          k[y] = ft * z, k[x] = W * w, k[b] = C, l.push(k.x, k.y, k.z), k[y] = 0, k[x] = 0, k[b] = G > 0 ? 1 : -1, c.push(k.x, k.y, k.z), u.push(ot / S), u.push(1 - P / T), D += 1;
        }
      }
      for (let P = 0; P < T; P++)
        for (let W = 0; W < S; W++) {
          const ot = d + W + R * P, ft = d + W + R * (P + 1), bt = d + (W + 1) + R * (P + 1), yt = d + (W + 1) + R * P;
          h.push(ot, ft, yt), h.push(ft, bt, yt), J += 6;
        }
      a.addGroup(p, J, V), p += J, d += D;
    }
  }
  copy(t) {
    return super.copy(t), this.parameters = Object.assign({}, t.parameters), this;
  }
  /**
   * Factory method for creating an instance of this class from the given
   * JSON object.
   *
   * @param {Object} data - A JSON object representing the serialized geometry.
   * @return {BoxGeometry} A new instance.
   */
  static fromJSON(t) {
    return new Vi(t.width, t.height, t.depth, t.widthSegments, t.heightSegments, t.depthSegments);
  }
}
class Yn extends Ft {
  constructor() {
    super(), this.isGroup = !0, this.type = "Group";
  }
}
class Nt {
  /**
   * Constructs a new curve.
   */
  constructor() {
    this.type = "Curve", this.arcLengthDivisions = 200, this.needsUpdate = !1, this.cacheArcLengths = null;
  }
  /**
   * This method returns a vector in 2D or 3D space (depending on the curve definition)
   * for the given interpolation factor.
   *
   * @abstract
   * @param {number} t - A interpolation factor representing a position on the curve. Must be in the range `[0,1]`.
   * @param {(Vector2|Vector3)} [optionalTarget] - The optional target vector the result is written to.
   * @return {(Vector2|Vector3)} The position on the curve. It can be a 2D or 3D vector depending on the curve definition.
   */
  getPoint() {
    console.warn("THREE.Curve: .getPoint() not implemented.");
  }
  /**
   * This method returns a vector in 2D or 3D space (depending on the curve definition)
   * for the given interpolation factor. Unlike {@link Curve#getPoint}, this method honors the length
   * of the curve which equidistant samples.
   *
   * @param {number} u - A interpolation factor representing a position on the curve. Must be in the range `[0,1]`.
   * @param {(Vector2|Vector3)} [optionalTarget] - The optional target vector the result is written to.
   * @return {(Vector2|Vector3)} The position on the curve. It can be a 2D or 3D vector depending on the curve definition.
   */
  getPointAt(t, e) {
    const s = this.getUtoTmapping(t);
    return this.getPoint(s, e);
  }
  /**
   * This method samples the curve via {@link Curve#getPoint} and returns an array of points representing
   * the curve shape.
   *
   * @param {number} [divisions=5] - The number of divisions.
   * @return {Array<(Vector2|Vector3)>} An array holding the sampled curve values. The number of points is `divisions + 1`.
   */
  getPoints(t = 5) {
    const e = [];
    for (let s = 0; s <= t; s++)
      e.push(this.getPoint(s / t));
    return e;
  }
  // Get sequence of points using getPointAt( u )
  /**
   * This method samples the curve via {@link Curve#getPointAt} and returns an array of points representing
   * the curve shape. Unlike {@link Curve#getPoints}, this method returns equi-spaced points across the entire
   * curve.
   *
   * @param {number} [divisions=5] - The number of divisions.
   * @return {Array<(Vector2|Vector3)>} An array holding the sampled curve values. The number of points is `divisions + 1`.
   */
  getSpacedPoints(t = 5) {
    const e = [];
    for (let s = 0; s <= t; s++)
      e.push(this.getPointAt(s / t));
    return e;
  }
  /**
   * Returns the total arc length of the curve.
   *
   * @return {number} The length of the curve.
   */
  getLength() {
    const t = this.getLengths();
    return t[t.length - 1];
  }
  /**
   * Returns an array of cumulative segment lengths of the curve.
   *
   * @param {number} [divisions=this.arcLengthDivisions] - The number of divisions.
   * @return {Array<number>} An array holding the cumulative segment lengths.
   */
  getLengths(t = this.arcLengthDivisions) {
    if (this.cacheArcLengths && this.cacheArcLengths.length === t + 1 && !this.needsUpdate)
      return this.cacheArcLengths;
    this.needsUpdate = !1;
    const e = [];
    let s, i = this.getPoint(0), n = 0;
    e.push(0);
    for (let o = 1; o <= t; o++)
      s = this.getPoint(o / t), n += s.distanceTo(i), e.push(n), i = s;
    return this.cacheArcLengths = e, e;
  }
  /**
   * Update the cumulative segment distance cache. The method must be called
   * every time curve parameters are changed. If an updated curve is part of a
   * composed curve like {@link CurvePath}, this method must be called on the
   * composed curve, too.
   */
  updateArcLengths() {
    this.needsUpdate = !0, this.getLengths();
  }
  /**
   * Given an interpolation factor in the range `[0,1]`, this method returns an updated
   * interpolation factor in the same range that can be ued to sample equidistant points
   * from a curve.
   *
   * @param {number} u - The interpolation factor.
   * @param {?number} distance - An optional distance on the curve.
   * @return {number} The updated interpolation factor.
   */
  getUtoTmapping(t, e = null) {
    const s = this.getLengths();
    let i = 0;
    const n = s.length;
    let o;
    e ? o = e : o = t * s[n - 1];
    let a = 0, h = n - 1, l;
    for (; a <= h; )
      if (i = Math.floor(a + (h - a) / 2), l = s[i] - o, l < 0)
        a = i + 1;
      else if (l > 0)
        h = i - 1;
      else {
        h = i;
        break;
      }
    if (i = h, s[i] === o)
      return i / (n - 1);
    const c = s[i], d = s[i + 1] - c, p = (o - c) / d;
    return (i + p) / (n - 1);
  }
  /**
   * Returns a unit vector tangent for the given interpolation factor.
   * If the derived curve does not implement its tangent derivation,
   * two points a small delta apart will be used to find its gradient
   * which seems to give a reasonable approximation.
   *
   * @param {number} t - The interpolation factor.
   * @param {(Vector2|Vector3)} [optionalTarget] - The optional target vector the result is written to.
   * @return {(Vector2|Vector3)} The tangent vector.
   */
  getTangent(t, e) {
    let i = t - 1e-4, n = t + 1e-4;
    i < 0 && (i = 0), n > 1 && (n = 1);
    const o = this.getPoint(i), a = this.getPoint(n), h = e || (o.isVector2 ? new L() : new M());
    return h.copy(a).sub(o).normalize(), h;
  }
  /**
   * Same as {@link Curve#getTangent} but with equidistant samples.
   *
   * @param {number} u - The interpolation factor.
   * @param {(Vector2|Vector3)} [optionalTarget] - The optional target vector the result is written to.
   * @return {(Vector2|Vector3)} The tangent vector.
   * @see {@link Curve#getPointAt}
   */
  getTangentAt(t, e) {
    const s = this.getUtoTmapping(t);
    return this.getTangent(s, e);
  }
  /**
   * Generates the Frenet Frames. Requires a curve definition in 3D space. Used
   * in geometries like {@link TubeGeometry} or {@link ExtrudeGeometry}.
   *
   * @param {number} segments - The number of segments.
   * @param {boolean} [closed=false] - Whether the curve is closed or not.
   * @return {{tangents: Array<Vector3>, normals: Array<Vector3>, binormals: Array<Vector3>}} The Frenet Frames.
   */
  computeFrenetFrames(t, e = !1) {
    const s = new M(), i = [], n = [], o = [], a = new M(), h = new pt();
    for (let p = 0; p <= t; p++) {
      const f = p / t;
      i[p] = this.getTangentAt(f, new M());
    }
    n[0] = new M(), o[0] = new M();
    let l = Number.MAX_VALUE;
    const c = Math.abs(i[0].x), u = Math.abs(i[0].y), d = Math.abs(i[0].z);
    c <= l && (l = c, s.set(1, 0, 0)), u <= l && (l = u, s.set(0, 1, 0)), d <= l && s.set(0, 0, 1), a.crossVectors(i[0], s).normalize(), n[0].crossVectors(i[0], a), o[0].crossVectors(i[0], n[0]);
    for (let p = 1; p <= t; p++) {
      if (n[p] = n[p - 1].clone(), o[p] = o[p - 1].clone(), a.crossVectors(i[p - 1], i[p]), a.length() > Number.EPSILON) {
        a.normalize();
        const f = Math.acos(H(i[p - 1].dot(i[p]), -1, 1));
        n[p].applyMatrix4(h.makeRotationAxis(a, f));
      }
      o[p].crossVectors(i[p], n[p]);
    }
    if (e === !0) {
      let p = Math.acos(H(n[0].dot(n[t]), -1, 1));
      p /= t, i[0].dot(a.crossVectors(n[0], n[t])) > 0 && (p = -p);
      for (let f = 1; f <= t; f++)
        n[f].applyMatrix4(h.makeRotationAxis(i[f], p * f)), o[f].crossVectors(i[f], n[f]);
    }
    return {
      tangents: i,
      normals: n,
      binormals: o
    };
  }
  /**
   * Returns a new curve with copied values from this instance.
   *
   * @return {Curve} A clone of this instance.
   */
  clone() {
    return new this.constructor().copy(this);
  }
  /**
   * Copies the values of the given curve to this instance.
   *
   * @param {Curve} source - The curve to copy.
   * @return {Curve} A reference to this curve.
   */
  copy(t) {
    return this.arcLengthDivisions = t.arcLengthDivisions, this;
  }
  /**
   * Serializes the curve into JSON.
   *
   * @return {Object} A JSON object representing the serialized curve.
   * @see {@link ObjectLoader#parse}
   */
  toJSON() {
    const t = {
      metadata: {
        version: 4.6,
        type: "Curve",
        generator: "Curve.toJSON"
      }
    };
    return t.arcLengthDivisions = this.arcLengthDivisions, t.type = this.type, t;
  }
  /**
   * Deserializes the curve from the given JSON.
   *
   * @param {Object} json - The JSON holding the serialized curve.
   * @return {Curve} A reference to this curve.
   */
  fromJSON(t) {
    return this.arcLengthDivisions = t.arcLengthDivisions, this;
  }
}
class Js extends Nt {
  /**
   * Constructs a new ellipse curve.
   *
   * @param {number} [aX=0] - The X center of the ellipse.
   * @param {number} [aY=0] - The Y center of the ellipse.
   * @param {number} [xRadius=1] - The radius of the ellipse in the x direction.
   * @param {number} [yRadius=1] - The radius of the ellipse in the y direction.
   * @param {number} [aStartAngle=0] - The start angle of the curve in radians starting from the positive X axis.
   * @param {number} [aEndAngle=Math.PI*2] - The end angle of the curve in radians starting from the positive X axis.
   * @param {boolean} [aClockwise=false] - Whether the ellipse is drawn clockwise or not.
   * @param {number} [aRotation=0] - The rotation angle of the ellipse in radians, counterclockwise from the positive X axis.
   */
  constructor(t = 0, e = 0, s = 1, i = 1, n = 0, o = Math.PI * 2, a = !1, h = 0) {
    super(), this.isEllipseCurve = !0, this.type = "EllipseCurve", this.aX = t, this.aY = e, this.xRadius = s, this.yRadius = i, this.aStartAngle = n, this.aEndAngle = o, this.aClockwise = a, this.aRotation = h;
  }
  /**
   * Returns a point on the curve.
   *
   * @param {number} t - A interpolation factor representing a position on the curve. Must be in the range `[0,1]`.
   * @param {Vector2} [optionalTarget] - The optional target vector the result is written to.
   * @return {Vector2} The position on the curve.
   */
  getPoint(t, e = new L()) {
    const s = e, i = Math.PI * 2;
    let n = this.aEndAngle - this.aStartAngle;
    const o = Math.abs(n) < Number.EPSILON;
    for (; n < 0; ) n += i;
    for (; n > i; ) n -= i;
    n < Number.EPSILON && (o ? n = 0 : n = i), this.aClockwise === !0 && !o && (n === i ? n = -i : n = n - i);
    const a = this.aStartAngle + t * n;
    let h = this.aX + this.xRadius * Math.cos(a), l = this.aY + this.yRadius * Math.sin(a);
    if (this.aRotation !== 0) {
      const c = Math.cos(this.aRotation), u = Math.sin(this.aRotation), d = h - this.aX, p = l - this.aY;
      h = d * c - p * u + this.aX, l = d * u + p * c + this.aY;
    }
    return s.set(h, l);
  }
  copy(t) {
    return super.copy(t), this.aX = t.aX, this.aY = t.aY, this.xRadius = t.xRadius, this.yRadius = t.yRadius, this.aStartAngle = t.aStartAngle, this.aEndAngle = t.aEndAngle, this.aClockwise = t.aClockwise, this.aRotation = t.aRotation, this;
  }
  toJSON() {
    const t = super.toJSON();
    return t.aX = this.aX, t.aY = this.aY, t.xRadius = this.xRadius, t.yRadius = this.yRadius, t.aStartAngle = this.aStartAngle, t.aEndAngle = this.aEndAngle, t.aClockwise = this.aClockwise, t.aRotation = this.aRotation, t;
  }
  fromJSON(t) {
    return super.fromJSON(t), this.aX = t.aX, this.aY = t.aY, this.xRadius = t.xRadius, this.yRadius = t.yRadius, this.aStartAngle = t.aStartAngle, this.aEndAngle = t.aEndAngle, this.aClockwise = t.aClockwise, this.aRotation = t.aRotation, this;
  }
}
class mo extends Js {
  /**
   * Constructs a new arc curve.
   *
   * @param {number} [aX=0] - The X center of the ellipse.
   * @param {number} [aY=0] - The Y center of the ellipse.
   * @param {number} [aRadius=1] - The radius of the ellipse in the x direction.
   * @param {number} [aStartAngle=0] - The start angle of the curve in radians starting from the positive X axis.
   * @param {number} [aEndAngle=Math.PI*2] - The end angle of the curve in radians starting from the positive X axis.
   * @param {boolean} [aClockwise=false] - Whether the ellipse is drawn clockwise or not.
   */
  constructor(t, e, s, i, n, o) {
    super(t, e, s, s, i, n, o), this.isArcCurve = !0, this.type = "ArcCurve";
  }
}
function Wi() {
  let r = 0, t = 0, e = 0, s = 0;
  function i(n, o, a, h) {
    r = n, t = a, e = -3 * n + 3 * o - 2 * a - h, s = 2 * n - 2 * o + a + h;
  }
  return {
    initCatmullRom: function(n, o, a, h, l) {
      i(o, a, l * (a - n), l * (h - o));
    },
    initNonuniformCatmullRom: function(n, o, a, h, l, c, u) {
      let d = (o - n) / l - (a - n) / (l + c) + (a - o) / c, p = (a - o) / c - (h - o) / (c + u) + (h - a) / u;
      d *= c, p *= c, i(o, a, d, p);
    },
    calc: function(n) {
      const o = n * n, a = o * n;
      return r + t * n + e * o + s * a;
    }
  };
}
const Os = /* @__PURE__ */ new M(), Ai = /* @__PURE__ */ new Wi(), _i = /* @__PURE__ */ new Wi(), Si = /* @__PURE__ */ new Wi();
class $n extends Nt {
  /**
   * Constructs a new Catmull-Rom curve.
   *
   * @param {Array<Vector3>} [points] - An array of 3D points defining the curve.
   * @param {boolean} [closed=false] - Whether the curve is closed or not.
   * @param {('centripetal'|'chordal'|'catmullrom')} [curveType='centripetal'] - The curve type.
   * @param {number} [tension=0.5] - Tension of the curve.
   */
  constructor(t = [], e = !1, s = "centripetal", i = 0.5) {
    super(), this.isCatmullRomCurve3 = !0, this.type = "CatmullRomCurve3", this.points = t, this.closed = e, this.curveType = s, this.tension = i;
  }
  /**
   * Returns a point on the curve.
   *
   * @param {number} t - A interpolation factor representing a position on the curve. Must be in the range `[0,1]`.
   * @param {Vector3} [optionalTarget] - The optional target vector the result is written to.
   * @return {Vector3} The position on the curve.
   */
  getPoint(t, e = new M()) {
    const s = e, i = this.points, n = i.length, o = (n - (this.closed ? 0 : 1)) * t;
    let a = Math.floor(o), h = o - a;
    this.closed ? a += a > 0 ? 0 : (Math.floor(Math.abs(a) / n) + 1) * n : h === 0 && a === n - 1 && (a = n - 2, h = 1);
    let l, c;
    this.closed || a > 0 ? l = i[(a - 1) % n] : (Os.subVectors(i[0], i[1]).add(i[0]), l = Os);
    const u = i[a % n], d = i[(a + 1) % n];
    if (this.closed || a + 2 < n ? c = i[(a + 2) % n] : (Os.subVectors(i[n - 1], i[n - 2]).add(i[n - 1]), c = Os), this.curveType === "centripetal" || this.curveType === "chordal") {
      const p = this.curveType === "chordal" ? 0.5 : 0.25;
      let f = Math.pow(l.distanceToSquared(u), p), y = Math.pow(u.distanceToSquared(d), p), x = Math.pow(d.distanceToSquared(c), p);
      y < 1e-4 && (y = 1), f < 1e-4 && (f = y), x < 1e-4 && (x = y), Ai.initNonuniformCatmullRom(l.x, u.x, d.x, c.x, f, y, x), _i.initNonuniformCatmullRom(l.y, u.y, d.y, c.y, f, y, x), Si.initNonuniformCatmullRom(l.z, u.z, d.z, c.z, f, y, x);
    } else this.curveType === "catmullrom" && (Ai.initCatmullRom(l.x, u.x, d.x, c.x, this.tension), _i.initCatmullRom(l.y, u.y, d.y, c.y, this.tension), Si.initCatmullRom(l.z, u.z, d.z, c.z, this.tension));
    return s.set(
      Ai.calc(h),
      _i.calc(h),
      Si.calc(h)
    ), s;
  }
  copy(t) {
    super.copy(t), this.points = [];
    for (let e = 0, s = t.points.length; e < s; e++) {
      const i = t.points[e];
      this.points.push(i.clone());
    }
    return this.closed = t.closed, this.curveType = t.curveType, this.tension = t.tension, this;
  }
  toJSON() {
    const t = super.toJSON();
    t.points = [];
    for (let e = 0, s = this.points.length; e < s; e++) {
      const i = this.points[e];
      t.points.push(i.toArray());
    }
    return t.closed = this.closed, t.curveType = this.curveType, t.tension = this.tension, t;
  }
  fromJSON(t) {
    super.fromJSON(t), this.points = [];
    for (let e = 0, s = t.points.length; e < s; e++) {
      const i = t.points[e];
      this.points.push(new M().fromArray(i));
    }
    return this.closed = t.closed, this.curveType = t.curveType, this.tension = t.tension, this;
  }
}
function zn(r, t, e, s, i) {
  const n = (s - t) * 0.5, o = (i - e) * 0.5, a = r * r, h = r * a;
  return (2 * e - 2 * s + n + o) * h + (-3 * e + 3 * s - 2 * n - o) * a + n * r + e;
}
function xo(r, t) {
  const e = 1 - r;
  return e * e * t;
}
function go(r, t) {
  return 2 * (1 - r) * r * t;
}
function Mo(r, t) {
  return r * r * t;
}
function je(r, t, e, s) {
  return xo(r, t) + go(r, e) + Mo(r, s);
}
function bo(r, t) {
  const e = 1 - r;
  return e * e * e * t;
}
function wo(r, t) {
  const e = 1 - r;
  return 3 * e * e * r * t;
}
function vo(r, t) {
  return 3 * (1 - r) * r * r * t;
}
function Ao(r, t) {
  return r * r * r * t;
}
function Ke(r, t, e, s, i) {
  return bo(r, t) + wo(r, e) + vo(r, s) + Ao(r, i);
}
class Qn extends Nt {
  /**
   * Constructs a new Cubic Bezier curve.
   *
   * @param {Vector2} [v0] - The start point.
   * @param {Vector2} [v1] - The first control point.
   * @param {Vector2} [v2] - The second control point.
   * @param {Vector2} [v3] - The end point.
   */
  constructor(t = new L(), e = new L(), s = new L(), i = new L()) {
    super(), this.isCubicBezierCurve = !0, this.type = "CubicBezierCurve", this.v0 = t, this.v1 = e, this.v2 = s, this.v3 = i;
  }
  /**
   * Returns a point on the curve.
   *
   * @param {number} t - A interpolation factor representing a position on the curve. Must be in the range `[0,1]`.
   * @param {Vector2} [optionalTarget] - The optional target vector the result is written to.
   * @return {Vector2} The position on the curve.
   */
  getPoint(t, e = new L()) {
    const s = e, i = this.v0, n = this.v1, o = this.v2, a = this.v3;
    return s.set(
      Ke(t, i.x, n.x, o.x, a.x),
      Ke(t, i.y, n.y, o.y, a.y)
    ), s;
  }
  copy(t) {
    return super.copy(t), this.v0.copy(t.v0), this.v1.copy(t.v1), this.v2.copy(t.v2), this.v3.copy(t.v3), this;
  }
  toJSON() {
    const t = super.toJSON();
    return t.v0 = this.v0.toArray(), t.v1 = this.v1.toArray(), t.v2 = this.v2.toArray(), t.v3 = this.v3.toArray(), t;
  }
  fromJSON(t) {
    return super.fromJSON(t), this.v0.fromArray(t.v0), this.v1.fromArray(t.v1), this.v2.fromArray(t.v2), this.v3.fromArray(t.v3), this;
  }
}
class _o extends Nt {
  /**
   * Constructs a new Cubic Bezier curve.
   *
   * @param {Vector3} [v0] - The start point.
   * @param {Vector3} [v1] - The first control point.
   * @param {Vector3} [v2] - The second control point.
   * @param {Vector3} [v3] - The end point.
   */
  constructor(t = new M(), e = new M(), s = new M(), i = new M()) {
    super(), this.isCubicBezierCurve3 = !0, this.type = "CubicBezierCurve3", this.v0 = t, this.v1 = e, this.v2 = s, this.v3 = i;
  }
  /**
   * Returns a point on the curve.
   *
   * @param {number} t - A interpolation factor representing a position on the curve. Must be in the range `[0,1]`.
   * @param {Vector3} [optionalTarget] - The optional target vector the result is written to.
   * @return {Vector3} The position on the curve.
   */
  getPoint(t, e = new M()) {
    const s = e, i = this.v0, n = this.v1, o = this.v2, a = this.v3;
    return s.set(
      Ke(t, i.x, n.x, o.x, a.x),
      Ke(t, i.y, n.y, o.y, a.y),
      Ke(t, i.z, n.z, o.z, a.z)
    ), s;
  }
  copy(t) {
    return super.copy(t), this.v0.copy(t.v0), this.v1.copy(t.v1), this.v2.copy(t.v2), this.v3.copy(t.v3), this;
  }
  toJSON() {
    const t = super.toJSON();
    return t.v0 = this.v0.toArray(), t.v1 = this.v1.toArray(), t.v2 = this.v2.toArray(), t.v3 = this.v3.toArray(), t;
  }
  fromJSON(t) {
    return super.fromJSON(t), this.v0.fromArray(t.v0), this.v1.fromArray(t.v1), this.v2.fromArray(t.v2), this.v3.fromArray(t.v3), this;
  }
}
class Hi extends Nt {
  /**
   * Constructs a new line curve.
   *
   * @param {Vector2} [v1] - The start point.
   * @param {Vector2} [v2] - The end point.
   */
  constructor(t = new L(), e = new L()) {
    super(), this.isLineCurve = !0, this.type = "LineCurve", this.v1 = t, this.v2 = e;
  }
  /**
   * Returns a point on the line.
   *
   * @param {number} t - A interpolation factor representing a position on the line. Must be in the range `[0,1]`.
   * @param {Vector2} [optionalTarget] - The optional target vector the result is written to.
   * @return {Vector2} The position on the line.
   */
  getPoint(t, e = new L()) {
    const s = e;
    return t === 1 ? s.copy(this.v2) : (s.copy(this.v2).sub(this.v1), s.multiplyScalar(t).add(this.v1)), s;
  }
  // Line curve is linear, so we can overwrite default getPointAt
  getPointAt(t, e) {
    return this.getPoint(t, e);
  }
  getTangent(t, e = new L()) {
    return e.subVectors(this.v2, this.v1).normalize();
  }
  getTangentAt(t, e) {
    return this.getTangent(t, e);
  }
  copy(t) {
    return super.copy(t), this.v1.copy(t.v1), this.v2.copy(t.v2), this;
  }
  toJSON() {
    const t = super.toJSON();
    return t.v1 = this.v1.toArray(), t.v2 = this.v2.toArray(), t;
  }
  fromJSON(t) {
    return super.fromJSON(t), this.v1.fromArray(t.v1), this.v2.fromArray(t.v2), this;
  }
}
class So extends Nt {
  /**
   * Constructs a new line curve.
   *
   * @param {Vector3} [v1] - The start point.
   * @param {Vector3} [v2] - The end point.
   */
  constructor(t = new M(), e = new M()) {
    super(), this.isLineCurve3 = !0, this.type = "LineCurve3", this.v1 = t, this.v2 = e;
  }
  /**
   * Returns a point on the line.
   *
   * @param {number} t - A interpolation factor representing a position on the line. Must be in the range `[0,1]`.
   * @param {Vector3} [optionalTarget] - The optional target vector the result is written to.
   * @return {Vector3} The position on the line.
   */
  getPoint(t, e = new M()) {
    const s = e;
    return t === 1 ? s.copy(this.v2) : (s.copy(this.v2).sub(this.v1), s.multiplyScalar(t).add(this.v1)), s;
  }
  // Line curve is linear, so we can overwrite default getPointAt
  getPointAt(t, e) {
    return this.getPoint(t, e);
  }
  getTangent(t, e = new M()) {
    return e.subVectors(this.v2, this.v1).normalize();
  }
  getTangentAt(t, e) {
    return this.getTangent(t, e);
  }
  copy(t) {
    return super.copy(t), this.v1.copy(t.v1), this.v2.copy(t.v2), this;
  }
  toJSON() {
    const t = super.toJSON();
    return t.v1 = this.v1.toArray(), t.v2 = this.v2.toArray(), t;
  }
  fromJSON(t) {
    return super.fromJSON(t), this.v1.fromArray(t.v1), this.v2.fromArray(t.v2), this;
  }
}
class jn extends Nt {
  /**
   * Constructs a new Quadratic Bezier curve.
   *
   * @param {Vector2} [v0] - The start point.
   * @param {Vector2} [v1] - The control point.
   * @param {Vector2} [v2] - The end point.
   */
  constructor(t = new L(), e = new L(), s = new L()) {
    super(), this.isQuadraticBezierCurve = !0, this.type = "QuadraticBezierCurve", this.v0 = t, this.v1 = e, this.v2 = s;
  }
  /**
   * Returns a point on the curve.
   *
   * @param {number} t - A interpolation factor representing a position on the curve. Must be in the range `[0,1]`.
   * @param {Vector2} [optionalTarget] - The optional target vector the result is written to.
   * @return {Vector2} The position on the curve.
   */
  getPoint(t, e = new L()) {
    const s = e, i = this.v0, n = this.v1, o = this.v2;
    return s.set(
      je(t, i.x, n.x, o.x),
      je(t, i.y, n.y, o.y)
    ), s;
  }
  copy(t) {
    return super.copy(t), this.v0.copy(t.v0), this.v1.copy(t.v1), this.v2.copy(t.v2), this;
  }
  toJSON() {
    const t = super.toJSON();
    return t.v0 = this.v0.toArray(), t.v1 = this.v1.toArray(), t.v2 = this.v2.toArray(), t;
  }
  fromJSON(t) {
    return super.fromJSON(t), this.v0.fromArray(t.v0), this.v1.fromArray(t.v1), this.v2.fromArray(t.v2), this;
  }
}
class zo extends Nt {
  /**
   * Constructs a new Quadratic Bezier curve.
   *
   * @param {Vector3} [v0] - The start point.
   * @param {Vector3} [v1] - The control point.
   * @param {Vector3} [v2] - The end point.
   */
  constructor(t = new M(), e = new M(), s = new M()) {
    super(), this.isQuadraticBezierCurve3 = !0, this.type = "QuadraticBezierCurve3", this.v0 = t, this.v1 = e, this.v2 = s;
  }
  /**
   * Returns a point on the curve.
   *
   * @param {number} t - A interpolation factor representing a position on the curve. Must be in the range `[0,1]`.
   * @param {Vector3} [optionalTarget] - The optional target vector the result is written to.
   * @return {Vector3} The position on the curve.
   */
  getPoint(t, e = new M()) {
    const s = e, i = this.v0, n = this.v1, o = this.v2;
    return s.set(
      je(t, i.x, n.x, o.x),
      je(t, i.y, n.y, o.y),
      je(t, i.z, n.z, o.z)
    ), s;
  }
  copy(t) {
    return super.copy(t), this.v0.copy(t.v0), this.v1.copy(t.v1), this.v2.copy(t.v2), this;
  }
  toJSON() {
    const t = super.toJSON();
    return t.v0 = this.v0.toArray(), t.v1 = this.v1.toArray(), t.v2 = this.v2.toArray(), t;
  }
  fromJSON(t) {
    return super.fromJSON(t), this.v0.fromArray(t.v0), this.v1.fromArray(t.v1), this.v2.fromArray(t.v2), this;
  }
}
class Kn extends Nt {
  /**
   * Constructs a new 2D spline curve.
   *
   * @param {Array<Vector2>} [points] -  An array of 2D points defining the curve.
   */
  constructor(t = []) {
    super(), this.isSplineCurve = !0, this.type = "SplineCurve", this.points = t;
  }
  /**
   * Returns a point on the curve.
   *
   * @param {number} t - A interpolation factor representing a position on the curve. Must be in the range `[0,1]`.
   * @param {Vector2} [optionalTarget] - The optional target vector the result is written to.
   * @return {Vector2} The position on the curve.
   */
  getPoint(t, e = new L()) {
    const s = e, i = this.points, n = (i.length - 1) * t, o = Math.floor(n), a = n - o, h = i[o === 0 ? o : o - 1], l = i[o], c = i[o > i.length - 2 ? i.length - 1 : o + 1], u = i[o > i.length - 3 ? i.length - 1 : o + 2];
    return s.set(
      zn(a, h.x, l.x, c.x, u.x),
      zn(a, h.y, l.y, c.y, u.y)
    ), s;
  }
  copy(t) {
    super.copy(t), this.points = [];
    for (let e = 0, s = t.points.length; e < s; e++) {
      const i = t.points[e];
      this.points.push(i.clone());
    }
    return this;
  }
  toJSON() {
    const t = super.toJSON();
    t.points = [];
    for (let e = 0, s = this.points.length; e < s; e++) {
      const i = this.points[e];
      t.points.push(i.toArray());
    }
    return t;
  }
  fromJSON(t) {
    super.fromJSON(t), this.points = [];
    for (let e = 0, s = t.points.length; e < s; e++) {
      const i = t.points[e];
      this.points.push(new L().fromArray(i));
    }
    return this;
  }
}
var Pi = /* @__PURE__ */ Object.freeze({
  __proto__: null,
  ArcCurve: mo,
  CatmullRomCurve3: $n,
  CubicBezierCurve: Qn,
  CubicBezierCurve3: _o,
  EllipseCurve: Js,
  LineCurve: Hi,
  LineCurve3: So,
  QuadraticBezierCurve: jn,
  QuadraticBezierCurve3: zo,
  SplineCurve: Kn
});
class Co extends Nt {
  /**
   * Constructs a new curve path.
   */
  constructor() {
    super(), this.type = "CurvePath", this.curves = [], this.autoClose = !1;
  }
  /**
   * Adds a curve to this curve path.
   *
   * @param {Curve} curve - The curve to add.
   */
  add(t) {
    this.curves.push(t);
  }
  /**
   * Adds a line curve to close the path.
   *
   * @return {CurvePath} A reference to this curve path.
   */
  closePath() {
    const t = this.curves[0].getPoint(0), e = this.curves[this.curves.length - 1].getPoint(1);
    if (!t.equals(e)) {
      const s = t.isVector2 === !0 ? "LineCurve" : "LineCurve3";
      this.curves.push(new Pi[s](e, t));
    }
    return this;
  }
  /**
   * This method returns a vector in 2D or 3D space (depending on the curve definitions)
   * for the given interpolation factor.
   *
   * @param {number} t - A interpolation factor representing a position on the curve. Must be in the range `[0,1]`.
   * @param {(Vector2|Vector3)} [optionalTarget] - The optional target vector the result is written to.
   * @return {?(Vector2|Vector3)} The position on the curve. It can be a 2D or 3D vector depending on the curve definition.
   */
  getPoint(t, e) {
    const s = t * this.getLength(), i = this.getCurveLengths();
    let n = 0;
    for (; n < i.length; ) {
      if (i[n] >= s) {
        const o = i[n] - s, a = this.curves[n], h = a.getLength(), l = h === 0 ? 0 : 1 - o / h;
        return a.getPointAt(l, e);
      }
      n++;
    }
    return null;
  }
  getLength() {
    const t = this.getCurveLengths();
    return t[t.length - 1];
  }
  updateArcLengths() {
    this.needsUpdate = !0, this.cacheLengths = null, this.getCurveLengths();
  }
  /**
   * Returns list of cumulative curve lengths of the defined curves.
   *
   * @return {Array<number>} The curve lengths.
   */
  getCurveLengths() {
    if (this.cacheLengths && this.cacheLengths.length === this.curves.length)
      return this.cacheLengths;
    const t = [];
    let e = 0;
    for (let s = 0, i = this.curves.length; s < i; s++)
      e += this.curves[s].getLength(), t.push(e);
    return this.cacheLengths = t, t;
  }
  getSpacedPoints(t = 40) {
    const e = [];
    for (let s = 0; s <= t; s++)
      e.push(this.getPoint(s / t));
    return this.autoClose && e.push(e[0]), e;
  }
  getPoints(t = 12) {
    const e = [];
    let s;
    for (let i = 0, n = this.curves; i < n.length; i++) {
      const o = n[i], a = o.isEllipseCurve ? t * 2 : o.isLineCurve || o.isLineCurve3 ? 1 : o.isSplineCurve ? t * o.points.length : t, h = o.getPoints(a);
      for (let l = 0; l < h.length; l++) {
        const c = h[l];
        s && s.equals(c) || (e.push(c), s = c);
      }
    }
    return this.autoClose && e.length > 1 && !e[e.length - 1].equals(e[0]) && e.push(e[0]), e;
  }
  copy(t) {
    super.copy(t), this.curves = [];
    for (let e = 0, s = t.curves.length; e < s; e++) {
      const i = t.curves[e];
      this.curves.push(i.clone());
    }
    return this.autoClose = t.autoClose, this;
  }
  toJSON() {
    const t = super.toJSON();
    t.autoClose = this.autoClose, t.curves = [];
    for (let e = 0, s = this.curves.length; e < s; e++) {
      const i = this.curves[e];
      t.curves.push(i.toJSON());
    }
    return t;
  }
  fromJSON(t) {
    super.fromJSON(t), this.autoClose = t.autoClose, this.curves = [];
    for (let e = 0, s = t.curves.length; e < s; e++) {
      const i = t.curves[e];
      this.curves.push(new Pi[i.type]().fromJSON(i));
    }
    return this;
  }
}
class Cn extends Co {
  /**
   * Constructs a new path.
   *
   * @param {Array<Vector2>} [points] - An array of 2D points defining the path.
   */
  constructor(t) {
    super(), this.type = "Path", this.currentPoint = new L(), t && this.setFromPoints(t);
  }
  /**
   * Creates a path from the given list of points. The points are added
   * to the path as instances of {@link LineCurve}.
   *
   * @param {Array<Vector2>} points - An array of 2D points.
   * @return {Path} A reference to this path.
   */
  setFromPoints(t) {
    this.moveTo(t[0].x, t[0].y);
    for (let e = 1, s = t.length; e < s; e++)
      this.lineTo(t[e].x, t[e].y);
    return this;
  }
  /**
   * Moves {@link Path#currentPoint} to the given point.
   *
   * @param {number} x - The x coordinate.
   * @param {number} y - The y coordinate.
   * @return {Path} A reference to this path.
   */
  moveTo(t, e) {
    return this.currentPoint.set(t, e), this;
  }
  /**
   * Adds an instance of {@link LineCurve} to the path by connecting
   * the current point with the given one.
   *
   * @param {number} x - The x coordinate of the end point.
   * @param {number} y - The y coordinate of the end point.
   * @return {Path} A reference to this path.
   */
  lineTo(t, e) {
    const s = new Hi(this.currentPoint.clone(), new L(t, e));
    return this.curves.push(s), this.currentPoint.set(t, e), this;
  }
  /**
   * Adds an instance of {@link QuadraticBezierCurve} to the path by connecting
   * the current point with the given one.
   *
   * @param {number} aCPx - The x coordinate of the control point.
   * @param {number} aCPy - The y coordinate of the control point.
   * @param {number} aX - The x coordinate of the end point.
   * @param {number} aY - The y coordinate of the end point.
   * @return {Path} A reference to this path.
   */
  quadraticCurveTo(t, e, s, i) {
    const n = new jn(
      this.currentPoint.clone(),
      new L(t, e),
      new L(s, i)
    );
    return this.curves.push(n), this.currentPoint.set(s, i), this;
  }
  /**
   * Adds an instance of {@link CubicBezierCurve} to the path by connecting
   * the current point with the given one.
   *
   * @param {number} aCP1x - The x coordinate of the first control point.
   * @param {number} aCP1y - The y coordinate of the first control point.
   * @param {number} aCP2x - The x coordinate of the second control point.
   * @param {number} aCP2y - The y coordinate of the second control point.
   * @param {number} aX - The x coordinate of the end point.
   * @param {number} aY - The y coordinate of the end point.
   * @return {Path} A reference to this path.
   */
  bezierCurveTo(t, e, s, i, n, o) {
    const a = new Qn(
      this.currentPoint.clone(),
      new L(t, e),
      new L(s, i),
      new L(n, o)
    );
    return this.curves.push(a), this.currentPoint.set(n, o), this;
  }
  /**
   * Adds an instance of {@link SplineCurve} to the path by connecting
   * the current point with the given list of points.
   *
   * @param {Array<Vector2>} pts - An array of points in 2D space.
   * @return {Path} A reference to this path.
   */
  splineThru(t) {
    const e = [this.currentPoint.clone()].concat(t), s = new Kn(e);
    return this.curves.push(s), this.currentPoint.copy(t[t.length - 1]), this;
  }
  /**
   * Adds an arc as an instance of {@link EllipseCurve} to the path, positioned relative
   * to the current point.
   *
   * @param {number} aX - The x coordinate of the center of the arc offsetted from the previous curve.
   * @param {number} aY - The y coordinate of the center of the arc offsetted from the previous curve.
   * @param {number} aRadius - The radius of the arc.
   * @param {number} aStartAngle - The start angle in radians.
   * @param {number} aEndAngle - The end angle in radians.
   * @param {boolean} [aClockwise=false] - Whether to sweep the arc clockwise or not.
   * @return {Path} A reference to this path.
   */
  arc(t, e, s, i, n, o) {
    const a = this.currentPoint.x, h = this.currentPoint.y;
    return this.absarc(
      t + a,
      e + h,
      s,
      i,
      n,
      o
    ), this;
  }
  /**
   * Adds an absolutely positioned arc as an instance of {@link EllipseCurve} to the path.
   *
   * @param {number} aX - The x coordinate of the center of the arc.
   * @param {number} aY - The y coordinate of the center of the arc.
   * @param {number} aRadius - The radius of the arc.
   * @param {number} aStartAngle - The start angle in radians.
   * @param {number} aEndAngle - The end angle in radians.
   * @param {boolean} [aClockwise=false] - Whether to sweep the arc clockwise or not.
   * @return {Path} A reference to this path.
   */
  absarc(t, e, s, i, n, o) {
    return this.absellipse(t, e, s, s, i, n, o), this;
  }
  /**
   * Adds an ellipse as an instance of {@link EllipseCurve} to the path, positioned relative
   * to the current point
   *
   * @param {number} aX - The x coordinate of the center of the ellipse offsetted from the previous curve.
   * @param {number} aY - The y coordinate of the center of the ellipse offsetted from the previous curve.
   * @param {number} xRadius - The radius of the ellipse in the x axis.
   * @param {number} yRadius - The radius of the ellipse in the y axis.
   * @param {number} aStartAngle - The start angle in radians.
   * @param {number} aEndAngle - The end angle in radians.
   * @param {boolean} [aClockwise=false] - Whether to sweep the ellipse clockwise or not.
   * @param {number} [aRotation=0] - The rotation angle of the ellipse in radians, counterclockwise from the positive X axis.
   * @return {Path} A reference to this path.
   */
  ellipse(t, e, s, i, n, o, a, h) {
    const l = this.currentPoint.x, c = this.currentPoint.y;
    return this.absellipse(t + l, e + c, s, i, n, o, a, h), this;
  }
  /**
   * Adds an absolutely positioned ellipse as an instance of {@link EllipseCurve} to the path.
   *
   * @param {number} aX - The x coordinate of the absolute center of the ellipse.
   * @param {number} aY - The y coordinate of the absolute center of the ellipse.
   * @param {number} xRadius - The radius of the ellipse in the x axis.
   * @param {number} yRadius - The radius of the ellipse in the y axis.
   * @param {number} aStartAngle - The start angle in radians.
   * @param {number} aEndAngle - The end angle in radians.
   * @param {boolean} [aClockwise=false] - Whether to sweep the ellipse clockwise or not.
   * @param {number} [aRotation=0] - The rotation angle of the ellipse in radians, counterclockwise from the positive X axis.
   * @return {Path} A reference to this path.
   */
  absellipse(t, e, s, i, n, o, a, h) {
    const l = new Js(t, e, s, i, n, o, a, h);
    if (this.curves.length > 0) {
      const u = l.getPoint(0);
      u.equals(this.currentPoint) || this.lineTo(u.x, u.y);
    }
    this.curves.push(l);
    const c = l.getPoint(1);
    return this.currentPoint.copy(c), this;
  }
  copy(t) {
    return super.copy(t), this.currentPoint.copy(t.currentPoint), this;
  }
  toJSON() {
    const t = super.toJSON();
    return t.currentPoint = this.currentPoint.toArray(), t;
  }
  fromJSON(t) {
    return super.fromJSON(t), this.currentPoint.fromArray(t.currentPoint), this;
  }
}
class Zs extends he {
  /**
   * Constructs a new cylinder geometry.
   *
   * @param {number} [radiusTop=1] - Radius of the cylinder at the top.
   * @param {number} [radiusBottom=1] - Radius of the cylinder at the bottom.
   * @param {number} [height=1] - Height of the cylinder.
   * @param {number} [radialSegments=32] - Number of segmented faces around the circumference of the cylinder.
   * @param {number} [heightSegments=1] - Number of rows of faces along the height of the cylinder.
   * @param {boolean} [openEnded=false] - Whether the base of the cylinder is open or capped.
   * @param {number} [thetaStart=0] - Start angle for first segment, in radians.
   * @param {number} [thetaLength=Math.PI*2] - The central angle, often called theta, of the circular sector, in radians.
   * The default value results in a complete cylinder.
   */
  constructor(t = 1, e = 1, s = 1, i = 32, n = 1, o = !1, a = 0, h = Math.PI * 2) {
    super(), this.type = "CylinderGeometry", this.parameters = {
      radiusTop: t,
      radiusBottom: e,
      height: s,
      radialSegments: i,
      heightSegments: n,
      openEnded: o,
      thetaStart: a,
      thetaLength: h
    };
    const l = this;
    i = Math.floor(i), n = Math.floor(n);
    const c = [], u = [], d = [], p = [];
    let f = 0;
    const y = [], x = s / 2;
    let b = 0;
    z(), o === !1 && (t > 0 && w(!0), e > 0 && w(!1)), this.setIndex(c), this.setAttribute("position", new Jt(u, 3)), this.setAttribute("normal", new Jt(d, 3)), this.setAttribute("uv", new Jt(p, 2));
    function z() {
      const A = new M(), I = new M();
      let G = 0;
      const S = (e - t) / s;
      for (let T = 0; T <= n; T++) {
        const V = [], U = T / n, m = U * (e - t) + t;
        for (let v = 0; v <= i; v++) {
          const _ = v / i, C = _ * h + a, R = Math.sin(C), F = Math.cos(C);
          I.x = m * R, I.y = -U * s + x, I.z = m * F, u.push(I.x, I.y, I.z), A.set(R, S, F).normalize(), d.push(A.x, A.y, A.z), p.push(_, 1 - U), V.push(f++);
        }
        y.push(V);
      }
      for (let T = 0; T < i; T++)
        for (let V = 0; V < n; V++) {
          const U = y[V][T], m = y[V + 1][T], v = y[V + 1][T + 1], _ = y[V][T + 1];
          (t > 0 || V !== 0) && (c.push(U, m, _), G += 3), (e > 0 || V !== n - 1) && (c.push(m, v, _), G += 3);
        }
      l.addGroup(b, G, 0), b += G;
    }
    function w(A) {
      const I = f, G = new L(), S = new M();
      let T = 0;
      const V = A === !0 ? t : e, U = A === !0 ? 1 : -1;
      for (let v = 1; v <= i; v++)
        u.push(0, x * U, 0), d.push(0, U, 0), p.push(0.5, 0.5), f++;
      const m = f;
      for (let v = 0; v <= i; v++) {
        const C = v / i * h + a, R = Math.cos(C), F = Math.sin(C);
        S.x = V * F, S.y = x * U, S.z = V * R, u.push(S.x, S.y, S.z), d.push(0, U, 0), G.x = R * 0.5 + 0.5, G.y = F * 0.5 * U + 0.5, p.push(G.x, G.y), f++;
      }
      for (let v = 0; v < i; v++) {
        const _ = I + v, C = m + v;
        A === !0 ? c.push(C, C + 1, _) : c.push(C + 1, C, _), T += 3;
      }
      l.addGroup(b, T, A === !0 ? 1 : 2), b += T;
    }
  }
  copy(t) {
    return super.copy(t), this.parameters = Object.assign({}, t.parameters), this;
  }
  /**
   * Factory method for creating an instance of this class from the given
   * JSON object.
   *
   * @param {Object} data - A JSON object representing the serialized geometry.
   * @return {CylinderGeometry} A new instance.
   */
  static fromJSON(t) {
    return new Zs(t.radiusTop, t.radiusBottom, t.height, t.radialSegments, t.heightSegments, t.openEnded, t.thetaStart, t.thetaLength);
  }
}
class Ue extends Cn {
  /**
   * Constructs a new shape.
   *
   * @param {Array<Vector2>} [points] - An array of 2D points defining the shape.
   */
  constructor(t) {
    super(t), this.uuid = qe(), this.type = "Shape", this.holes = [];
  }
  /**
   * Returns an array representing each contour of the holes
   * as a list of 2D points.
   *
   * @param {number} divisions - The fineness of the result.
   * @return {Array<Array<Vector2>>} The holes as a series of 2D points.
   */
  getPointsHoles(t) {
    const e = [];
    for (let s = 0, i = this.holes.length; s < i; s++)
      e[s] = this.holes[s].getPoints(t);
    return e;
  }
  // get points of shape and holes (keypoints based on segments parameter)
  /**
   * Returns an object that holds contour data for the shape and its holes as
   * arrays of 2D points.
   *
   * @param {number} divisions - The fineness of the result.
   * @return {{shape:Array<Vector2>,holes:Array<Array<Vector2>>}} An object with contour data.
   */
  extractPoints(t) {
    return {
      shape: this.getPoints(t),
      holes: this.getPointsHoles(t)
    };
  }
  copy(t) {
    super.copy(t), this.holes = [];
    for (let e = 0, s = t.holes.length; e < s; e++) {
      const i = t.holes[e];
      this.holes.push(i.clone());
    }
    return this;
  }
  toJSON() {
    const t = super.toJSON();
    t.uuid = this.uuid, t.holes = [];
    for (let e = 0, s = this.holes.length; e < s; e++) {
      const i = this.holes[e];
      t.holes.push(i.toJSON());
    }
    return t;
  }
  fromJSON(t) {
    super.fromJSON(t), this.uuid = t.uuid, this.holes = [];
    for (let e = 0, s = t.holes.length; e < s; e++) {
      const i = t.holes[e];
      this.holes.push(new Cn().fromJSON(i));
    }
    return this;
  }
}
function Eo(r, t, e = 2) {
  const s = t && t.length, i = s ? t[0] * e : r.length;
  let n = tr(r, 0, i, e, !0);
  const o = [];
  if (!n || n.next === n.prev) return o;
  let a, h, l;
  if (s && (n = Po(r, t, n, e)), r.length > 80 * e) {
    a = 1 / 0, h = 1 / 0;
    let c = -1 / 0, u = -1 / 0;
    for (let d = e; d < i; d += e) {
      const p = r[d], f = r[d + 1];
      p < a && (a = p), f < h && (h = f), p > c && (c = p), f > u && (u = f);
    }
    l = Math.max(c - a, u - h), l = l !== 0 ? 32767 / l : 0;
  }
  return is(n, o, e, a, h, l, 0), o;
}
function tr(r, t, e, s, i) {
  let n;
  if (i === Wo(r, t, e, s) > 0)
    for (let o = t; o < e; o += s) n = En(o / s | 0, r[o], r[o + 1], n);
  else
    for (let o = e - s; o >= t; o -= s) n = En(o / s | 0, r[o], r[o + 1], n);
  return n && Le(n, n.next) && (rs(n), n = n.next), n;
}
function we(r, t) {
  if (!r) return r;
  t || (t = r);
  let e = r, s;
  do
    if (s = !1, !e.steiner && (Le(e, e.next) || tt(e.prev, e, e.next) === 0)) {
      if (rs(e), e = t = e.prev, e === e.next) break;
      s = !0;
    } else
      e = e.next;
  while (s || e !== t);
  return t;
}
function is(r, t, e, s, i, n, o) {
  if (!r) return;
  !o && n && Lo(r, s, i, n);
  let a = r;
  for (; r.prev !== r.next; ) {
    const h = r.prev, l = r.next;
    if (n ? Ro(r, s, i, n) : To(r)) {
      t.push(h.i, r.i, l.i), rs(r), r = l.next, a = l.next;
      continue;
    }
    if (r = l, r === a) {
      o ? o === 1 ? (r = Oo(we(r), t), is(r, t, e, s, i, n, 2)) : o === 2 && Fo(r, t, e, s, i, n) : is(we(r), t, e, s, i, n, 1);
      break;
    }
  }
}
function To(r) {
  const t = r.prev, e = r, s = r.next;
  if (tt(t, e, s) >= 0) return !1;
  const i = t.x, n = e.x, o = s.x, a = t.y, h = e.y, l = s.y, c = Math.min(i, n, o), u = Math.min(a, h, l), d = Math.max(i, n, o), p = Math.max(a, h, l);
  let f = s.next;
  for (; f !== t; ) {
    if (f.x >= c && f.x <= d && f.y >= u && f.y <= p && Qe(i, a, n, h, o, l, f.x, f.y) && tt(f.prev, f, f.next) >= 0) return !1;
    f = f.next;
  }
  return !0;
}
function Ro(r, t, e, s) {
  const i = r.prev, n = r, o = r.next;
  if (tt(i, n, o) >= 0) return !1;
  const a = i.x, h = n.x, l = o.x, c = i.y, u = n.y, d = o.y, p = Math.min(a, h, l), f = Math.min(c, u, d), y = Math.max(a, h, l), x = Math.max(c, u, d), b = Bi(p, f, t, e, s), z = Bi(y, x, t, e, s);
  let w = r.prevZ, A = r.nextZ;
  for (; w && w.z >= b && A && A.z <= z; ) {
    if (w.x >= p && w.x <= y && w.y >= f && w.y <= x && w !== i && w !== o && Qe(a, c, h, u, l, d, w.x, w.y) && tt(w.prev, w, w.next) >= 0 || (w = w.prevZ, A.x >= p && A.x <= y && A.y >= f && A.y <= x && A !== i && A !== o && Qe(a, c, h, u, l, d, A.x, A.y) && tt(A.prev, A, A.next) >= 0)) return !1;
    A = A.nextZ;
  }
  for (; w && w.z >= b; ) {
    if (w.x >= p && w.x <= y && w.y >= f && w.y <= x && w !== i && w !== o && Qe(a, c, h, u, l, d, w.x, w.y) && tt(w.prev, w, w.next) >= 0) return !1;
    w = w.prevZ;
  }
  for (; A && A.z <= z; ) {
    if (A.x >= p && A.x <= y && A.y >= f && A.y <= x && A !== i && A !== o && Qe(a, c, h, u, l, d, A.x, A.y) && tt(A.prev, A, A.next) >= 0) return !1;
    A = A.nextZ;
  }
  return !0;
}
function Oo(r, t) {
  let e = r;
  do {
    const s = e.prev, i = e.next.next;
    !Le(s, i) && sr(s, e, e.next, i) && ns(s, i) && ns(i, s) && (t.push(s.i, e.i, i.i), rs(e), rs(e.next), e = r = i), e = e.next;
  } while (e !== r);
  return we(e);
}
function Fo(r, t, e, s, i, n) {
  let o = r;
  do {
    let a = o.next.next;
    for (; a !== o.prev; ) {
      if (o.i !== a.i && qo(o, a)) {
        let h = ir(o, a);
        o = we(o, o.next), h = we(h, h.next), is(o, t, e, s, i, n, 0), is(h, t, e, s, i, n, 0);
        return;
      }
      a = a.next;
    }
    o = o.next;
  } while (o !== r);
}
function Po(r, t, e, s) {
  const i = [];
  for (let n = 0, o = t.length; n < o; n++) {
    const a = t[n] * s, h = n < o - 1 ? t[n + 1] * s : r.length, l = tr(r, a, h, s, !1);
    l === l.next && (l.steiner = !0), i.push(Go(l));
  }
  i.sort(Bo);
  for (let n = 0; n < i.length; n++)
    e = Io(i[n], e);
  return e;
}
function Bo(r, t) {
  let e = r.x - t.x;
  if (e === 0 && (e = r.y - t.y, e === 0)) {
    const s = (r.next.y - r.y) / (r.next.x - r.x), i = (t.next.y - t.y) / (t.next.x - t.x);
    e = s - i;
  }
  return e;
}
function Io(r, t) {
  const e = No(r, t);
  if (!e)
    return t;
  const s = ir(e, r);
  return we(s, s.next), we(e, e.next);
}
function No(r, t) {
  let e = t;
  const s = r.x, i = r.y;
  let n = -1 / 0, o;
  if (Le(r, e)) return e;
  do {
    if (Le(r, e.next)) return e.next;
    if (i <= e.y && i >= e.next.y && e.next.y !== e.y) {
      const u = e.x + (i - e.y) * (e.next.x - e.x) / (e.next.y - e.y);
      if (u <= s && u > n && (n = u, o = e.x < e.next.x ? e : e.next, u === s))
        return o;
    }
    e = e.next;
  } while (e !== t);
  if (!o) return null;
  const a = o, h = o.x, l = o.y;
  let c = 1 / 0;
  e = o;
  do {
    if (s >= e.x && e.x >= h && s !== e.x && er(i < l ? s : n, i, h, l, i < l ? n : s, i, e.x, e.y)) {
      const u = Math.abs(i - e.y) / (s - e.x);
      ns(e, r) && (u < c || u === c && (e.x > o.x || e.x === o.x && ko(o, e))) && (o = e, c = u);
    }
    e = e.next;
  } while (e !== a);
  return o;
}
function ko(r, t) {
  return tt(r.prev, r, t.prev) < 0 && tt(t.next, r, r.next) < 0;
}
function Lo(r, t, e, s) {
  let i = r;
  do
    i.z === 0 && (i.z = Bi(i.x, i.y, t, e, s)), i.prevZ = i.prev, i.nextZ = i.next, i = i.next;
  while (i !== r);
  i.prevZ.nextZ = null, i.prevZ = null, Do(i);
}
function Do(r) {
  let t, e = 1;
  do {
    let s = r, i;
    r = null;
    let n = null;
    for (t = 0; s; ) {
      t++;
      let o = s, a = 0;
      for (let l = 0; l < e && (a++, o = o.nextZ, !!o); l++)
        ;
      let h = e;
      for (; a > 0 || h > 0 && o; )
        a !== 0 && (h === 0 || !o || s.z <= o.z) ? (i = s, s = s.nextZ, a--) : (i = o, o = o.nextZ, h--), n ? n.nextZ = i : r = i, i.prevZ = n, n = i;
      s = o;
    }
    n.nextZ = null, e *= 2;
  } while (t > 1);
  return r;
}
function Bi(r, t, e, s, i) {
  return r = (r - e) * i | 0, t = (t - s) * i | 0, r = (r | r << 8) & 16711935, r = (r | r << 4) & 252645135, r = (r | r << 2) & 858993459, r = (r | r << 1) & 1431655765, t = (t | t << 8) & 16711935, t = (t | t << 4) & 252645135, t = (t | t << 2) & 858993459, t = (t | t << 1) & 1431655765, r | t << 1;
}
function Go(r) {
  let t = r, e = r;
  do
    (t.x < e.x || t.x === e.x && t.y < e.y) && (e = t), t = t.next;
  while (t !== r);
  return e;
}
function er(r, t, e, s, i, n, o, a) {
  return (i - o) * (t - a) >= (r - o) * (n - a) && (r - o) * (s - a) >= (e - o) * (t - a) && (e - o) * (n - a) >= (i - o) * (s - a);
}
function Qe(r, t, e, s, i, n, o, a) {
  return !(r === o && t === a) && er(r, t, e, s, i, n, o, a);
}
function qo(r, t) {
  return r.next.i !== t.i && r.prev.i !== t.i && !Uo(r, t) && // dones't intersect other edges
  (ns(r, t) && ns(t, r) && Vo(r, t) && // locally visible
  (tt(r.prev, r, t.prev) || tt(r, t.prev, t)) || // does not create opposite-facing sectors
  Le(r, t) && tt(r.prev, r, r.next) > 0 && tt(t.prev, t, t.next) > 0);
}
function tt(r, t, e) {
  return (t.y - r.y) * (e.x - t.x) - (t.x - r.x) * (e.y - t.y);
}
function Le(r, t) {
  return r.x === t.x && r.y === t.y;
}
function sr(r, t, e, s) {
  const i = Ps(tt(r, t, e)), n = Ps(tt(r, t, s)), o = Ps(tt(e, s, r)), a = Ps(tt(e, s, t));
  return !!(i !== n && o !== a || i === 0 && Fs(r, e, t) || n === 0 && Fs(r, s, t) || o === 0 && Fs(e, r, s) || a === 0 && Fs(e, t, s));
}
function Fs(r, t, e) {
  return t.x <= Math.max(r.x, e.x) && t.x >= Math.min(r.x, e.x) && t.y <= Math.max(r.y, e.y) && t.y >= Math.min(r.y, e.y);
}
function Ps(r) {
  return r > 0 ? 1 : r < 0 ? -1 : 0;
}
function Uo(r, t) {
  let e = r;
  do {
    if (e.i !== r.i && e.next.i !== r.i && e.i !== t.i && e.next.i !== t.i && sr(e, e.next, r, t)) return !0;
    e = e.next;
  } while (e !== r);
  return !1;
}
function ns(r, t) {
  return tt(r.prev, r, r.next) < 0 ? tt(r, t, r.next) >= 0 && tt(r, r.prev, t) >= 0 : tt(r, t, r.prev) < 0 || tt(r, r.next, t) < 0;
}
function Vo(r, t) {
  let e = r, s = !1;
  const i = (r.x + t.x) / 2, n = (r.y + t.y) / 2;
  do
    e.y > n != e.next.y > n && e.next.y !== e.y && i < (e.next.x - e.x) * (n - e.y) / (e.next.y - e.y) + e.x && (s = !s), e = e.next;
  while (e !== r);
  return s;
}
function ir(r, t) {
  const e = Ii(r.i, r.x, r.y), s = Ii(t.i, t.x, t.y), i = r.next, n = t.prev;
  return r.next = t, t.prev = r, e.next = i, i.prev = e, s.next = e, e.prev = s, n.next = s, s.prev = n, s;
}
function En(r, t, e, s) {
  const i = Ii(r, t, e);
  return s ? (i.next = s.next, i.prev = s, s.next.prev = i, s.next = i) : (i.prev = i, i.next = i), i;
}
function rs(r) {
  r.next.prev = r.prev, r.prev.next = r.next, r.prevZ && (r.prevZ.nextZ = r.nextZ), r.nextZ && (r.nextZ.prevZ = r.prevZ);
}
function Ii(r, t, e) {
  return {
    i: r,
    // vertex index in coordinates array
    x: t,
    y: e,
    // vertex coordinates
    prev: null,
    // previous and next vertex nodes in a polygon ring
    next: null,
    z: 0,
    // z-order curve value
    prevZ: null,
    // previous and next nodes in z-order
    nextZ: null,
    steiner: !1
    // indicates whether this is a steiner point
  };
}
function Wo(r, t, e, s) {
  let i = 0;
  for (let n = t, o = e - s; n < e; n += s)
    i += (r[o] - r[n]) * (r[n + 1] + r[o + 1]), o = n;
  return i;
}
class Ho {
  /**
   * Triangulates the given shape definition by returning an array of triangles.
   *
   * @param {Array<number>} data - An array with 2D points.
   * @param {Array<number>} holeIndices - An array with indices defining holes.
   * @param {number} [dim=2] - The number of coordinates per vertex in the input array.
   * @return {Array<number>} An array representing the triangulated faces. Each face is defined by three consecutive numbers
   * representing vertex indices.
   */
  static triangulate(t, e, s = 2) {
    return Eo(t, e, s);
  }
}
class ts {
  /**
   * Calculate area of a ( 2D ) contour polygon.
   *
   * @param {Array<Vector2>} contour - An array of 2D points.
   * @return {number} The area.
   */
  static area(t) {
    const e = t.length;
    let s = 0;
    for (let i = e - 1, n = 0; n < e; i = n++)
      s += t[i].x * t[n].y - t[n].x * t[i].y;
    return s * 0.5;
  }
  /**
   * Returns `true` if the given contour uses a clockwise winding order.
   *
   * @param {Array<Vector2>} pts - An array of 2D points defining a polygon.
   * @return {boolean} Whether the given contour uses a clockwise winding order or not.
   */
  static isClockWise(t) {
    return ts.area(t) < 0;
  }
  /**
   * Triangulates the given shape definition.
   *
   * @param {Array<Vector2>} contour - An array of 2D points defining the contour.
   * @param {Array<Array<Vector2>>} holes - An array that holds arrays of 2D points defining the holes.
   * @return {Array<Array<number>>} An array that holds for each face definition an array with three indices.
   */
  static triangulateShape(t, e) {
    const s = [], i = [], n = [];
    Tn(t), Rn(s, t);
    let o = t.length;
    e.forEach(Tn);
    for (let h = 0; h < e.length; h++)
      i.push(o), o += e[h].length, Rn(s, e[h]);
    const a = Ho.triangulate(s, i);
    for (let h = 0; h < a.length; h += 3)
      n.push(a.slice(h, h + 3));
    return n;
  }
}
function Tn(r) {
  const t = r.length;
  t > 2 && r[t - 1].equals(r[0]) && r.pop();
}
function Rn(r, t) {
  for (let e = 0; e < t.length; e++)
    r.push(t[e].x), r.push(t[e].y);
}
class Se extends he {
  /**
   * Constructs a new extrude geometry.
   *
   * @param {Shape|Array<Shape>} [shapes] - A shape or an array of shapes.
   * @param {ExtrudeGeometry~Options} [options] - The extrude settings.
   */
  constructor(t = new Ue([new L(0.5, 0.5), new L(-0.5, 0.5), new L(-0.5, -0.5), new L(0.5, -0.5)]), e = {}) {
    super(), this.type = "ExtrudeGeometry", this.parameters = {
      shapes: t,
      options: e
    }, t = Array.isArray(t) ? t : [t];
    const s = this, i = [], n = [];
    for (let a = 0, h = t.length; a < h; a++) {
      const l = t[a];
      o(l);
    }
    this.setAttribute("position", new Jt(i, 3)), this.setAttribute("uv", new Jt(n, 2)), this.computeVertexNormals();
    function o(a) {
      const h = [], l = e.curveSegments !== void 0 ? e.curveSegments : 12, c = e.steps !== void 0 ? e.steps : 1, u = e.depth !== void 0 ? e.depth : 1;
      let d = e.bevelEnabled !== void 0 ? e.bevelEnabled : !0, p = e.bevelThickness !== void 0 ? e.bevelThickness : 0.2, f = e.bevelSize !== void 0 ? e.bevelSize : p - 0.1, y = e.bevelOffset !== void 0 ? e.bevelOffset : 0, x = e.bevelSegments !== void 0 ? e.bevelSegments : 3;
      const b = e.extrudePath, z = e.UVGenerator !== void 0 ? e.UVGenerator : Jo;
      let w, A = !1, I, G, S, T;
      b && (w = b.getSpacedPoints(c), A = !0, d = !1, I = b.computeFrenetFrames(c, !1), G = new M(), S = new M(), T = new M()), d || (x = 0, p = 0, f = 0, y = 0);
      const V = a.extractPoints(l);
      let U = V.shape;
      const m = V.holes;
      if (!ts.isClockWise(U)) {
        U = U.reverse();
        for (let E = 0, O = m.length; E < O; E++) {
          const B = m[E];
          ts.isClockWise(B) && (m[E] = B.reverse());
        }
      }
      function _(E) {
        const B = 10000000000000001e-36;
        let q = E[0];
        for (let N = 1; N <= E.length; N++) {
          const X = N % E.length, Z = E[X], j = Z.x - q.x, et = Z.y - q.y, at = j * j + et * et, wt = Math.max(
            Math.abs(Z.x),
            Math.abs(Z.y),
            Math.abs(q.x),
            Math.abs(q.y)
          ), He = B * wt * wt;
          if (at <= He) {
            E.splice(X, 1), N--;
            continue;
          }
          q = Z;
        }
      }
      _(U), m.forEach(_);
      const C = m.length, R = U;
      for (let E = 0; E < C; E++) {
        const O = m[E];
        U = U.concat(O);
      }
      function F(E, O, B) {
        return O || console.error("THREE.ExtrudeGeometry: vec does not exist"), E.clone().addScaledVector(O, B);
      }
      const D = U.length;
      function J(E, O, B) {
        let q, N, X;
        const Z = E.x - O.x, j = E.y - O.y, et = B.x - E.x, at = B.y - E.y, wt = Z * Z + j * j, He = Z * at - j * et;
        if (Math.abs(He) > Number.EPSILON) {
          const Dt = Math.sqrt(wt), nn = Math.sqrt(et * et + at * at), rn = O.x - j / Dt, on = O.y + Z / Dt, Wr = B.x - at / nn, Hr = B.y + et / nn, an = ((Wr - rn) * at - (Hr - on) * et) / (Z * at - j * et);
          q = rn + Z * an - E.x, N = on + j * an - E.y;
          const hn = q * q + N * N;
          if (hn <= 2)
            return new L(q, N);
          X = Math.sqrt(hn / 2);
        } else {
          let Dt = !1;
          Z > Number.EPSILON ? et > Number.EPSILON && (Dt = !0) : Z < -Number.EPSILON ? et < -Number.EPSILON && (Dt = !0) : Math.sign(j) === Math.sign(at) && (Dt = !0), Dt ? (q = -j, N = Z, X = Math.sqrt(wt)) : (q = Z, N = j, X = Math.sqrt(wt / 2));
        }
        return new L(q / X, N / X);
      }
      const k = [];
      for (let E = 0, O = R.length, B = O - 1, q = E + 1; E < O; E++, B++, q++)
        B === O && (B = 0), q === O && (q = 0), k[E] = J(R[E], R[B], R[q]);
      const P = [];
      let W, ot = k.concat();
      for (let E = 0, O = C; E < O; E++) {
        const B = m[E];
        W = [];
        for (let q = 0, N = B.length, X = N - 1, Z = q + 1; q < N; q++, X++, Z++)
          X === N && (X = 0), Z === N && (Z = 0), W[q] = J(B[q], B[X], B[Z]);
        P.push(W), ot = ot.concat(W);
      }
      const ft = [], bt = [];
      for (let E = 0; E < x; E++) {
        const O = E / x, B = p * Math.cos(O * Math.PI / 2), q = f * Math.sin(O * Math.PI / 2) + y;
        for (let N = 0, X = R.length; N < X; N++) {
          const Z = F(R[N], k[N], q);
          At(Z.x, Z.y, -B), O == 0 && ft.push(Z);
        }
        for (let N = 0, X = C; N < X; N++) {
          const Z = m[N];
          W = P[N];
          const j = [];
          for (let et = 0, at = Z.length; et < at; et++) {
            const wt = F(Z[et], W[et], q);
            At(wt.x, wt.y, -B), O == 0 && j.push(wt);
          }
          O == 0 && bt.push(j);
        }
      }
      const yt = ts.triangulateShape(ft, bt), lt = yt.length, Xt = f + y;
      for (let E = 0; E < D; E++) {
        const O = d ? F(U[E], ot[E], Xt) : U[E];
        A ? (S.copy(I.normals[0]).multiplyScalar(O.x), G.copy(I.binormals[0]).multiplyScalar(O.y), T.copy(w[0]).add(S).add(G), At(T.x, T.y, T.z)) : At(O.x, O.y, 0);
      }
      for (let E = 1; E <= c; E++)
        for (let O = 0; O < D; O++) {
          const B = d ? F(U[O], ot[O], Xt) : U[O];
          A ? (S.copy(I.normals[E]).multiplyScalar(B.x), G.copy(I.binormals[E]).multiplyScalar(B.y), T.copy(w[E]).add(S).add(G), At(T.x, T.y, T.z)) : At(B.x, B.y, u / c * E);
        }
      for (let E = x - 1; E >= 0; E--) {
        const O = E / x, B = p * Math.cos(O * Math.PI / 2), q = f * Math.sin(O * Math.PI / 2) + y;
        for (let N = 0, X = R.length; N < X; N++) {
          const Z = F(R[N], k[N], q);
          At(Z.x, Z.y, u + B);
        }
        for (let N = 0, X = m.length; N < X; N++) {
          const Z = m[N];
          W = P[N];
          for (let j = 0, et = Z.length; j < et; j++) {
            const at = F(Z[j], W[j], q);
            A ? At(at.x, at.y + w[c - 1].y, w[c - 1].x + B) : At(at.x, at.y, u + B);
          }
        }
      }
      Yt(), le();
      function Yt() {
        const E = i.length / 3;
        if (d) {
          let O = 0, B = D * O;
          for (let q = 0; q < lt; q++) {
            const N = yt[q];
            ps(N[2] + B, N[1] + B, N[0] + B);
          }
          O = c + x * 2, B = D * O;
          for (let q = 0; q < lt; q++) {
            const N = yt[q];
            ps(N[0] + B, N[1] + B, N[2] + B);
          }
        } else {
          for (let O = 0; O < lt; O++) {
            const B = yt[O];
            ps(B[2], B[1], B[0]);
          }
          for (let O = 0; O < lt; O++) {
            const B = yt[O];
            ps(B[0] + D * c, B[1] + D * c, B[2] + D * c);
          }
        }
        s.addGroup(E, i.length / 3 - E, 0);
      }
      function le() {
        const E = i.length / 3;
        let O = 0;
        ue(R, O), O += R.length;
        for (let B = 0, q = m.length; B < q; B++) {
          const N = m[B];
          ue(N, O), O += N.length;
        }
        s.addGroup(E, i.length / 3 - E, 1);
      }
      function ue(E, O) {
        let B = E.length;
        for (; --B >= 0; ) {
          const q = B;
          let N = B - 1;
          N < 0 && (N = E.length - 1);
          for (let X = 0, Z = c + x * 2; X < Z; X++) {
            const j = D * X, et = D * (X + 1), at = O + q + j, wt = O + N + j, He = O + N + et, Dt = O + q + et;
            Vr(at, wt, He, Dt);
          }
        }
      }
      function At(E, O, B) {
        h.push(E), h.push(O), h.push(B);
      }
      function ps(E, O, B) {
        kt(E), kt(O), kt(B);
        const q = i.length / 3, N = z.generateTopUV(s, i, q - 3, q - 2, q - 1);
        Lt(N[0]), Lt(N[1]), Lt(N[2]);
      }
      function Vr(E, O, B, q) {
        kt(E), kt(O), kt(q), kt(O), kt(B), kt(q);
        const N = i.length / 3, X = z.generateSideWallUV(s, i, N - 6, N - 3, N - 2, N - 1);
        Lt(X[0]), Lt(X[1]), Lt(X[3]), Lt(X[1]), Lt(X[2]), Lt(X[3]);
      }
      function kt(E) {
        i.push(h[E * 3 + 0]), i.push(h[E * 3 + 1]), i.push(h[E * 3 + 2]);
      }
      function Lt(E) {
        n.push(E.x), n.push(E.y);
      }
    }
  }
  copy(t) {
    return super.copy(t), this.parameters = Object.assign({}, t.parameters), this;
  }
  toJSON() {
    const t = super.toJSON(), e = this.parameters.shapes, s = this.parameters.options;
    return Zo(e, s, t);
  }
  /**
   * Factory method for creating an instance of this class from the given
   * JSON object.
   *
   * @param {Object} data - A JSON object representing the serialized geometry.
   * @param {Array<Shape>} shapes - An array of shapes.
   * @return {ExtrudeGeometry} A new instance.
   */
  static fromJSON(t, e) {
    const s = [];
    for (let n = 0, o = t.shapes.length; n < o; n++) {
      const a = e[t.shapes[n]];
      s.push(a);
    }
    const i = t.options.extrudePath;
    return i !== void 0 && (t.options.extrudePath = new Pi[i.type]().fromJSON(i)), new Se(s, t.options);
  }
}
const Jo = {
  generateTopUV: function(r, t, e, s, i) {
    const n = t[e * 3], o = t[e * 3 + 1], a = t[s * 3], h = t[s * 3 + 1], l = t[i * 3], c = t[i * 3 + 1];
    return [
      new L(n, o),
      new L(a, h),
      new L(l, c)
    ];
  },
  generateSideWallUV: function(r, t, e, s, i, n) {
    const o = t[e * 3], a = t[e * 3 + 1], h = t[e * 3 + 2], l = t[s * 3], c = t[s * 3 + 1], u = t[s * 3 + 2], d = t[i * 3], p = t[i * 3 + 1], f = t[i * 3 + 2], y = t[n * 3], x = t[n * 3 + 1], b = t[n * 3 + 2];
    return Math.abs(a - c) < Math.abs(o - l) ? [
      new L(o, 1 - h),
      new L(l, 1 - u),
      new L(d, 1 - f),
      new L(y, 1 - b)
    ] : [
      new L(a, 1 - h),
      new L(c, 1 - u),
      new L(p, 1 - f),
      new L(x, 1 - b)
    ];
  }
};
function Zo(r, t, e) {
  if (e.shapes = [], Array.isArray(r))
    for (let s = 0, i = r.length; s < i; s++) {
      const n = r[s];
      e.shapes.push(n.uuid);
    }
  else
    e.shapes.push(r.uuid);
  return e.options = Object.assign({}, t), t.extrudePath !== void 0 && (e.options.extrudePath = t.extrudePath.toJSON()), e;
}
typeof __THREE_DEVTOOLS__ < "u" && __THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register", { detail: {
  revision: Wn
} }));
typeof window < "u" && (window.__THREE__ ? console.warn("WARNING: Multiple instances of Three.js being imported.") : window.__THREE__ = Wn);
function Xo(r) {
  return r && r.__esModule && Object.prototype.hasOwnProperty.call(r, "default") ? r.default : r;
}
var Ns = { exports: {} }, Yo = Ns.exports, On;
function $o() {
  return On || (On = 1, function(r) {
    (function(t, e) {
      r.exports ? r.exports = e() : t.moo = e();
    })(Yo, function() {
      var t = Object.prototype.hasOwnProperty, e = Object.prototype.toString, s = typeof new RegExp().sticky == "boolean";
      function i(m) {
        return m && e.call(m) === "[object RegExp]";
      }
      function n(m) {
        return m && typeof m == "object" && !i(m) && !Array.isArray(m);
      }
      function o(m) {
        return m.replace(/[-\/\\^$*+?.()|[\]{}]/g, "\\$&");
      }
      function a(m) {
        var v = new RegExp("|" + m);
        return v.exec("").length - 1;
      }
      function h(m) {
        return "(" + m + ")";
      }
      function l(m) {
        if (!m.length) return "(?!)";
        var v = m.map(function(_) {
          return "(?:" + _ + ")";
        }).join("|");
        return "(?:" + v + ")";
      }
      function c(m) {
        if (typeof m == "string")
          return "(?:" + o(m) + ")";
        if (i(m)) {
          if (m.ignoreCase) throw new Error("RegExp /i flag not allowed");
          if (m.global) throw new Error("RegExp /g flag is implied");
          if (m.sticky) throw new Error("RegExp /y flag is implied");
          if (m.multiline) throw new Error("RegExp /m flag is implied");
          return m.source;
        } else
          throw new Error("Not a pattern: " + m);
      }
      function u(m, v) {
        return m.length > v ? m : Array(v - m.length + 1).join(" ") + m;
      }
      function d(m, v) {
        for (var _ = m.length, C = 0; ; ) {
          var R = m.lastIndexOf(`
`, _ - 1);
          if (R === -1 || (C++, _ = R, C === v) || _ === 0)
            break;
        }
        var F = C < v ? 0 : _ + 1;
        return m.substring(F).split(`
`);
      }
      function p(m) {
        for (var v = Object.getOwnPropertyNames(m), _ = [], C = 0; C < v.length; C++) {
          var R = v[C], F = m[R], D = [].concat(F);
          if (R === "include") {
            for (var J = 0; J < D.length; J++)
              _.push({ include: D[J] });
            continue;
          }
          var k = [];
          D.forEach(function(P) {
            n(P) ? (k.length && _.push(y(R, k)), _.push(y(R, P)), k = []) : k.push(P);
          }), k.length && _.push(y(R, k));
        }
        return _;
      }
      function f(m) {
        for (var v = [], _ = 0; _ < m.length; _++) {
          var C = m[_];
          if (C.include) {
            for (var R = [].concat(C.include), F = 0; F < R.length; F++)
              v.push({ include: R[F] });
            continue;
          }
          if (!C.type)
            throw new Error("Rule has no type: " + JSON.stringify(C));
          v.push(y(C.type, C));
        }
        return v;
      }
      function y(m, v) {
        if (n(v) || (v = { match: v }), v.include)
          throw new Error("Matching rules cannot also include states");
        var _ = {
          defaultType: m,
          lineBreaks: !!v.error || !!v.fallback,
          pop: !1,
          next: null,
          push: null,
          error: !1,
          fallback: !1,
          value: null,
          type: null,
          shouldThrow: !1
        };
        for (var C in v)
          t.call(v, C) && (_[C] = v[C]);
        if (typeof _.type == "string" && m !== _.type)
          throw new Error("Type transform cannot be a string (type '" + _.type + "' for token '" + m + "')");
        var R = _.match;
        return _.match = Array.isArray(R) ? R : R ? [R] : [], _.match.sort(function(F, D) {
          return i(F) && i(D) ? 0 : i(D) ? -1 : i(F) ? 1 : D.length - F.length;
        }), _;
      }
      function x(m) {
        return Array.isArray(m) ? f(m) : p(m);
      }
      var b = y("error", { lineBreaks: !0, shouldThrow: !0 });
      function z(m, v) {
        for (var _ = null, C = /* @__PURE__ */ Object.create(null), R = !0, F = null, D = [], J = [], k = 0; k < m.length; k++)
          m[k].fallback && (R = !1);
        for (var k = 0; k < m.length; k++) {
          var P = m[k];
          if (P.include)
            throw new Error("Inheritance is not allowed in stateless lexers");
          if (P.error || P.fallback) {
            if (_)
              throw !P.fallback == !_.fallback ? new Error("Multiple " + (P.fallback ? "fallback" : "error") + " rules not allowed (for token '" + P.defaultType + "')") : new Error("fallback and error are mutually exclusive (for token '" + P.defaultType + "')");
            _ = P;
          }
          var W = P.match.slice();
          if (R)
            for (; W.length && typeof W[0] == "string" && W[0].length === 1; ) {
              var ot = W.shift();
              C[ot.charCodeAt(0)] = P;
            }
          if (P.pop || P.push || P.next) {
            if (!v)
              throw new Error("State-switching options are not allowed in stateless lexers (for token '" + P.defaultType + "')");
            if (P.fallback)
              throw new Error("State-switching options are not allowed on fallback tokens (for token '" + P.defaultType + "')");
          }
          if (W.length !== 0) {
            R = !1, D.push(P);
            for (var ft = 0; ft < W.length; ft++) {
              var bt = W[ft];
              if (i(bt)) {
                if (F === null)
                  F = bt.unicode;
                else if (F !== bt.unicode && P.fallback === !1)
                  throw new Error("If one rule is /u then all must be");
              }
            }
            var yt = l(W.map(c)), lt = new RegExp(yt);
            if (lt.test(""))
              throw new Error("RegExp matches empty string: " + lt);
            var Xt = a(yt);
            if (Xt > 0)
              throw new Error("RegExp has capture groups: " + lt + `
Use (?: … ) instead`);
            if (!P.lineBreaks && lt.test(`
`))
              throw new Error("Rule should declare lineBreaks: " + lt);
            J.push(h(yt));
          }
        }
        var Yt = _ && _.fallback, le = s && !Yt ? "ym" : "gm", ue = s || Yt ? "" : "|";
        F === !0 && (le += "u");
        var At = new RegExp(l(J) + ue, le);
        return { regexp: At, groups: D, fast: C, error: _ || b };
      }
      function w(m) {
        var v = z(x(m));
        return new S({ start: v }, "start");
      }
      function A(m, v, _) {
        var C = m && (m.push || m.next);
        if (C && !_[C])
          throw new Error("Missing state '" + C + "' (in token '" + m.defaultType + "' of state '" + v + "')");
        if (m && m.pop && +m.pop != 1)
          throw new Error("pop must be 1 (in token '" + m.defaultType + "' of state '" + v + "')");
      }
      function I(m, v) {
        var _ = m.$all ? x(m.$all) : [];
        delete m.$all;
        var C = Object.getOwnPropertyNames(m);
        v || (v = C[0]);
        for (var R = /* @__PURE__ */ Object.create(null), F = 0; F < C.length; F++) {
          var D = C[F];
          R[D] = x(m[D]).concat(_);
        }
        for (var F = 0; F < C.length; F++)
          for (var D = C[F], J = R[D], k = /* @__PURE__ */ Object.create(null), P = 0; P < J.length; P++) {
            var W = J[P];
            if (W.include) {
              var ot = [P, 1];
              if (W.include !== D && !k[W.include]) {
                k[W.include] = !0;
                var ft = R[W.include];
                if (!ft)
                  throw new Error("Cannot include nonexistent state '" + W.include + "' (in state '" + D + "')");
                for (var bt = 0; bt < ft.length; bt++) {
                  var yt = ft[bt];
                  J.indexOf(yt) === -1 && ot.push(yt);
                }
              }
              J.splice.apply(J, ot), P--;
            }
          }
        for (var lt = /* @__PURE__ */ Object.create(null), F = 0; F < C.length; F++) {
          var D = C[F];
          lt[D] = z(R[D], !0);
        }
        for (var F = 0; F < C.length; F++) {
          for (var Xt = C[F], Yt = lt[Xt], le = Yt.groups, P = 0; P < le.length; P++)
            A(le[P], Xt, lt);
          for (var ue = Object.getOwnPropertyNames(Yt.fast), P = 0; P < ue.length; P++)
            A(Yt.fast[ue[P]], Xt, lt);
        }
        return new S(lt, v);
      }
      function G(m) {
        for (var v = typeof Map < "u", _ = v ? /* @__PURE__ */ new Map() : /* @__PURE__ */ Object.create(null), C = Object.getOwnPropertyNames(m), R = 0; R < C.length; R++) {
          var F = C[R], D = m[F], J = Array.isArray(D) ? D : [D];
          J.forEach(function(k) {
            if (typeof k != "string")
              throw new Error("keyword must be string (in keyword '" + F + "')");
            v ? _.set(k, F) : _[k] = F;
          });
        }
        return function(k) {
          return v ? _.get(k) : _[k];
        };
      }
      var S = function(m, v) {
        this.startState = v, this.states = m, this.buffer = "", this.stack = [], this.reset();
      };
      S.prototype.reset = function(m, v) {
        return this.buffer = m || "", this.index = 0, this.line = v ? v.line : 1, this.col = v ? v.col : 1, this.queuedToken = v ? v.queuedToken : null, this.queuedText = v ? v.queuedText : "", this.queuedThrow = v ? v.queuedThrow : null, this.setState(v ? v.state : this.startState), this.stack = v && v.stack ? v.stack.slice() : [], this;
      }, S.prototype.save = function() {
        return {
          line: this.line,
          col: this.col,
          state: this.state,
          stack: this.stack.slice(),
          queuedToken: this.queuedToken,
          queuedText: this.queuedText,
          queuedThrow: this.queuedThrow
        };
      }, S.prototype.setState = function(m) {
        if (!(!m || this.state === m)) {
          this.state = m;
          var v = this.states[m];
          this.groups = v.groups, this.error = v.error, this.re = v.regexp, this.fast = v.fast;
        }
      }, S.prototype.popState = function() {
        this.setState(this.stack.pop());
      }, S.prototype.pushState = function(m) {
        this.stack.push(this.state), this.setState(m);
      };
      var T = s ? function(m, v) {
        return m.exec(v);
      } : function(m, v) {
        var _ = m.exec(v);
        return _[0].length === 0 ? null : _;
      };
      S.prototype._getGroup = function(m) {
        for (var v = this.groups.length, _ = 0; _ < v; _++)
          if (m[_ + 1] !== void 0)
            return this.groups[_];
        throw new Error("Cannot find token type for matched text");
      };
      function V() {
        return this.value;
      }
      if (S.prototype.next = function() {
        var m = this.index;
        if (this.queuedGroup) {
          var v = this._token(this.queuedGroup, this.queuedText, m);
          return this.queuedGroup = null, this.queuedText = "", v;
        }
        var _ = this.buffer;
        if (m !== _.length) {
          var D = this.fast[_.charCodeAt(m)];
          if (D)
            return this._token(D, _.charAt(m), m);
          var C = this.re;
          C.lastIndex = m;
          var R = T(C, _), F = this.error;
          if (R == null)
            return this._token(F, _.slice(m, _.length), m);
          var D = this._getGroup(R), J = R[0];
          return F.fallback && R.index !== m ? (this.queuedGroup = D, this.queuedText = J, this._token(F, _.slice(m, R.index), m)) : this._token(D, J, m);
        }
      }, S.prototype._token = function(m, v, _) {
        var C = 0;
        if (m.lineBreaks) {
          var R = /\n/g, F = 1;
          if (v === `
`)
            C = 1;
          else
            for (; R.exec(v); )
              C++, F = R.lastIndex;
        }
        var D = {
          type: typeof m.type == "function" && m.type(v) || m.defaultType,
          value: typeof m.value == "function" ? m.value(v) : v,
          text: v,
          toString: V,
          offset: _,
          lineBreaks: C,
          line: this.line,
          col: this.col
        }, J = v.length;
        if (this.index += J, this.line += C, C !== 0 ? this.col = J - F + 1 : this.col += J, m.shouldThrow) {
          var k = new Error(this.formatError(D, "invalid syntax"));
          throw k;
        }
        return m.pop ? this.popState() : m.push ? this.pushState(m.push) : m.next && this.setState(m.next), D;
      }, typeof Symbol < "u" && Symbol.iterator) {
        var U = function(m) {
          this.lexer = m;
        };
        U.prototype.next = function() {
          var m = this.lexer.next();
          return { value: m, done: !m };
        }, U.prototype[Symbol.iterator] = function() {
          return this;
        }, S.prototype[Symbol.iterator] = function() {
          return new U(this);
        };
      }
      return S.prototype.formatError = function(m, v) {
        if (m == null)
          var _ = this.buffer.slice(this.index), m = {
            text: _,
            offset: this.index,
            lineBreaks: _.indexOf(`
`) === -1 ? 0 : 1,
            line: this.line,
            col: this.col
          };
        var C = 2, R = Math.max(m.line - C, 1), F = m.line + C, D = String(F).length, J = d(
          this.buffer,
          this.line - m.line + C + 1
        ).slice(0, 5), k = [];
        k.push(v + " at line " + m.line + " col " + m.col + ":"), k.push("");
        for (var P = 0; P < J.length; P++) {
          var W = J[P], ot = R + P;
          k.push(u(String(ot), D) + "  " + W), ot === m.line && k.push(u("", D + m.col + 1) + "^");
        }
        return k.join(`
`);
      }, S.prototype.clone = function() {
        return new S(this.states, this.state);
      }, S.prototype.has = function(m) {
        return !0;
      }, {
        compile: w,
        states: I,
        error: Object.freeze({ error: !0 }),
        fallback: Object.freeze({ fallback: !0 }),
        keywords: G
      };
    });
  }(Ns)), Ns.exports;
}
var Qo = $o();
const nr = /* @__PURE__ */ Xo(Qo), es = "T_CODE", Y = "G_CODE", ie = "M_CODE", Pt = "D_CODE", Q = "ASTERISK", ct = "PERCENT", rr = "EQUALS", De = "COMMA", me = "OPERATOR", Ni = "GERBER_FORMAT", ks = "GERBER_UNITS", or = "GERBER_TOOL_MACRO", ar = "GERBER_TOOL_DEF", hr = "GERBER_LOAD_POLARITY", cr = "GERBER_STEP_REPEAT", os = "GERBER_MACRO_VARIABLE", lr = "SEMICOLON", ur = "DRILL_UNITS", ki = "DRILL_ZERO_INCLUSION", st = "COORD_CHAR", it = "NUMBER", jo = "WORD", Ko = "WHITESPACE", Rt = "NEWLINE", ta = "CATCHALL", ea = "ERROR", sa = /^0*/, dr = (r) => r.replace(sa, ""), Bs = (r) => {
  const t = dr(r.slice(1));
  return t === "" ? "0" : t;
}, ia = {
  [es]: {
    match: /T\d+/,
    value: Bs
  },
  [Y]: {
    match: /G\d+/,
    value: Bs
  },
  [ie]: {
    match: /M\d+/,
    value: Bs
  },
  [Pt]: {
    match: /D\d+/,
    value: Bs
  },
  [Q]: "*",
  [ct]: "%",
  [rr]: "=",
  [Ni]: {
    match: /FS[ADILT]+/,
    value: (r) => r.slice(2)
  },
  [ks]: {
    match: /MO(?:IN|MM)/,
    value: (r) => r.slice(2)
  },
  [or]: {
    // "-" in a tool name is illegal, but some gerber writers misbehave
    // https://github.com/mcous/gerber-parser/pull/13
    match: /AM[$.A-Z_a-z][\w.-]*/,
    value: (r) => r.slice(2)
  },
  [ar]: {
    match: /ADD\d+[$.A-Z_a-z][\w.-]*/,
    value: (r) => dr(r.slice(3))
  },
  [hr]: {
    match: /LP[CD]/,
    value: (r) => r.slice(2)
  },
  [cr]: "SR",
  [os]: /\$\d+/,
  [lr]: ";",
  [ur]: /^(?:METRIC|INCH)/,
  [ki]: {
    match: /,(?:TZ|LZ)/,
    value: (r) => r.slice(1)
  },
  [st]: /[A-CFH-JNSX-Z]/,
  [it]: /[+-]?[\d.]+/,
  [me]: ["x", "/", "+", "-", "(", ")"],
  [De]: ",",
  [jo]: /[A-Za-z]+/,
  [Ko]: /[\t ]+/,
  [Rt]: {
    match: /\r?\n/,
    lineBreaks: !0
  },
  [ta]: /\S/,
  [ea]: nr.error
};
function na() {
  const r = nr.compile(ia);
  return { feed: t };
  function t(s, i) {
    return r.reset(s, i), e((i == null ? void 0 : i.offset) ?? 0);
  }
  function e(s) {
    return {
      [Symbol.iterator]() {
        return this;
      },
      next() {
        const i = r.next();
        if (i !== void 0) {
          const n = { ...i, offset: s + i.offset }, o = {
            ...r.save(),
            offset: s + (r.index ?? 0)
          };
          return { value: [n, o] };
        }
        return { value: void 0, done: !0 };
      }
    };
  }
}
const pr = "gerber", Xs = "drill", Ji = "mm", Ys = "in", ss = "leading", as = "trailing", ra = "absolute", oa = "incremental", $s = "circle", Zi = "rectangle", Li = "obround", fr = "polygon", yr = "macroShape", aa = "1", ha = "2", ca = "20", la = "21", ua = "22", da = "4", pa = "5", fa = "6", ya = "7", ee = "shape", Me = "move", Ne = "segment", mr = "slot", xr = "line", Xi = "cwArc", Yi = "ccwArc", gr = "single", ma = "multi", Mr = "dark", xa = "clear", Qs = "TOKEN", Ve = "MIN_TO_MAX";
function g(r, t) {
  return { rule: Qs, type: r, value: t };
}
function ve(r, t) {
  return { rule: Qs, type: r, value: t, negate: !0 };
}
function ce(r) {
  return { rule: Ve, min: 1, max: 1, match: r };
}
function Ge(r) {
  return { rule: Ve, min: 0, max: 1, match: r };
}
function It(r) {
  return { rule: Ve, min: 0, max: Number.POSITIVE_INFINITY, match: r };
}
function br(r) {
  return { rule: Ve, min: 1, max: Number.POSITIVE_INFINITY, match: r };
}
function Ae(r, t, e) {
  return { rule: Ve, min: r, max: t, match: e };
}
function wr(r, t) {
  const e = [];
  for (const s of t) {
    const i = Ma(r, s.rules);
    if (i === Ar)
      e.push(s);
    else if (i === vr)
      return {
        filetype: s.filetype,
        nodes: s.createNodes(r)
      };
  }
  return e.length > 0 ? { candidates: e, tokens: r } : {};
}
const vr = "FULL_MATCH", Ar = "PARTIAL_MATCH", ga = "NO_MATCH";
function Ma(r, t) {
  let e = 0, s = 0, i = 0;
  for (; e < t.length && s < r.length; ) {
    const n = t[e], o = r[s];
    if (_r(n, o))
      n.rule === Qs || i >= n.max - 1 ? (e++, s++, i = 0) : (s++, i++);
    else if (n.rule === Ve && i >= n.min)
      i = 0, e++;
    else
      return ga;
  }
  return e < t.length ? Ar : vr;
}
function _r(r, t) {
  if (r.rule === Qs) {
    const e = r.type === t.type, s = r.value === null || r.value === void 0 || typeof r.value == "string" && r.value === t.value || r.value instanceof RegExp && r.value.test(t.value), i = e && s;
    return r.negate === !0 ? !i : i;
  }
  return Array.isArray(r.match) ? r.match.some((e) => _r(e, t)) : !1;
}
const ba = "root", $i = "comment", wa = "drillHeader", Qi = "done", js = "units", ji = "coordinateFormat", Ls = "toolDefinition", Sr = "toolMacro", Ks = "toolChange", Di = "loadPolarity", va = "stepRepeat", ne = "graphic", We = "interpolateMode", Gi = "regionMode", zr = "quadrantMode", Aa = "unimplemented", _a = "macroComment", Cr = "macroVariable", Er = "macroPrimitive";
function _e(r) {
  return Object.fromEntries(
    r.map((t, e) => [
      t,
      e > 0 ? r[e - 1] : void 0
    ]).filter((t) => {
      const [e, s] = t;
      return e.type === it && (s == null ? void 0 : s.type) === st;
    }).map(([t, e]) => [e.value.toLowerCase(), t.value])
  );
}
function ti(r) {
  const t = r.filter((e) => e.type === Y).map((e) => e.value === "0" ? Me : e.value === "1" ? xr : e.value === "2" ? Xi : e.value === "3" ? Yi : e.value === "5" ? Xs : !1);
  return typeof t[0] == "string" ? t[0] : void 0;
}
function Sa(r) {
  const t = r.filter((e) => e.type === Pt).map((e) => e.value === "1" ? Ne : e.value === "2" ? Me : e.value === "3" ? ee : !1);
  return typeof t[0] == "string" ? t[0] : void 0;
}
function Ki(r) {
  return r.map((t) => t.value).join("").trim();
}
function $(r, t = {}) {
  const { head: e = r[0], length: s = 0 } = t, i = s > 0 ? r[r.indexOf(e) + s - 1] : r[r.length - 1];
  return {
    start: { line: e.line, column: e.col, offset: e.offset },
    end: { line: i.line, column: i.col, offset: i.offset }
  };
}
const za = {
  name: "units",
  rules: [
    ce([
      g(ur),
      g(ie, "71"),
      g(ie, "72")
    ]),
    It([
      g(De),
      g(ki),
      g(it, /^0{1,8}\.0{1,8}$/)
    ]),
    g(Rt)
  ],
  createNodes(r) {
    const t = r[0].value === "INCH" || r[0].value === "72" ? Ys : Ji, e = r.filter((n) => n.type === ki).map((n) => n.value === "LZ" ? as : ss), s = r.filter((n) => n.type === it).map((n) => {
      const [o = "", a = ""] = n.value.split(".");
      return [o.length, a.length];
    }), i = [
      { type: js, position: $(r.slice(0, 2)), units: t }
    ];
    return (e.length > 0 || s.length > 0) && i.push({
      type: ji,
      position: $(r.slice(1)),
      mode: void 0,
      format: s[0],
      zeroSuppression: e[0]
    }), i;
  }
}, Ca = {
  name: "tool",
  rules: [
    g(es),
    Ae(0, 12, [
      g(st, "C"),
      g(st, "F"),
      g(st, "S"),
      g(st, "B"),
      g(st, "H"),
      g(st, "Z"),
      g(it)
    ]),
    g(Rt)
  ],
  createNodes(r) {
    const t = r[0].value, e = $(r), { c: s } = _e(r.slice(1, -1));
    return s === void 0 ? [{ type: Ks, position: e, code: t }] : [
      {
        type: Ls,
        shape: { type: $s, diameter: Number(s) },
        hole: void 0,
        position: e,
        code: t
      }
    ];
  }
}, Ea = {
  name: "operationMode",
  rules: [
    ce([
      g(Y, "0"),
      g(Y, "1"),
      g(Y, "2"),
      g(Y, "3"),
      g(Y, "5")
    ]),
    g(Rt)
  ],
  createNodes: (r) => [
    {
      type: We,
      position: $(r),
      mode: ti(r)
    }
  ]
}, Ta = {
  name: "operation",
  rules: [
    Ae(0, 2, [
      g(es),
      g(Y, "0"),
      g(Y, "1"),
      g(Y, "2"),
      g(Y, "3"),
      g(Y, "5")
    ]),
    Ae(2, 8, [g(st), g(it)]),
    Ge([g(es)]),
    g(Rt)
  ],
  createNodes(r) {
    const t = r.filter(
      (u) => u.type === st || u.type === it
    ), e = r.find((u) => u.type === Y), s = r.find((u) => u.type === es), i = _e(t), n = s == null ? void 0 : s.value, o = ti(r), a = $(r, {
      head: t[0],
      length: t.length + 1
    }), h = $(r, { head: e, length: 2 }), l = $(r, { head: s, length: 2 }), c = [
      {
        type: ne,
        position: a,
        graphic: void 0,
        coordinates: i
      }
    ];
    return o !== void 0 && c.unshift({ type: We, position: h, mode: o }), n !== void 0 && c.unshift({ type: Ks, position: l, code: n }), c;
  }
}, Ra = {
  name: "slot",
  rules: [
    Ae(2, 4, [g(st), g(it)]),
    g(Y, "85"),
    Ae(2, 4, [g(st), g(it)]),
    g(Rt)
  ],
  createNodes(r) {
    const t = r.find((n) => n.type === Y), e = t === void 0 ? -1 : r.indexOf(t), s = Object.fromEntries(
      Object.entries(_e(r.slice(0, e))).map(
        ([n, o]) => [`${n}0`, o]
      )
    ), i = _e(r.slice(e));
    return [
      {
        type: ne,
        position: $(r),
        graphic: mr,
        coordinates: { ...s, ...i }
      }
    ];
  }
}, Oa = {
  name: "done",
  rules: [
    ce([g(ie, "30"), g(ie, "0")]),
    g(Rt)
  ],
  createNodes: (r) => [
    { type: Qi, position: $(r) }
  ]
}, Fa = {
  name: "header",
  rules: [
    ce([g(ie, "48"), g(ct)]),
    g(Rt)
  ],
  createNodes: (r) => [
    { type: wa, position: $(r) }
  ]
}, Pa = {
  name: "comment",
  rules: [
    g(lr),
    It([ve(Rt)]),
    g(Rt)
  ],
  createNodes: (r) => [
    {
      type: $i,
      comment: Ki(r.slice(1, -1)),
      position: $(r)
    }
  ]
}, Tr = [
  Ca,
  Ea,
  Ta,
  Ra,
  Pa,
  za,
  Oa,
  Fa
].map((r) => ({ ...r, filetype: Xs })), Ba = {
  name: "macroComment",
  rules: [
    g(it, "0"),
    It([ve(Q)]),
    g(Q)
  ],
  createNodes: ka
}, Ia = {
  name: "macroVariable",
  rules: [
    g(os),
    g(rr),
    br([
      g(it),
      g(me),
      g(os),
      g(st, "X")
    ]),
    g(Q)
  ],
  createNodes: Da
}, Na = {
  name: "macroPrimitive",
  rules: [
    g(it),
    g(De),
    br([
      g(Rt),
      g(De),
      g(it),
      g(me),
      g(os),
      g(st, "X")
    ]),
    g(Q)
  ],
  createNodes: La
};
function ka(r) {
  const t = r.slice(1, -1).map((e) => e.text).join("").trim();
  return [
    { type: _a, position: $(r), comment: t }
  ];
}
function La(r) {
  const t = r[0].value, e = [[]];
  let s = e[0];
  for (const n of r.slice(2, -1))
    n.type === De ? (s = [], e.push(s)) : s.push(n);
  const i = e.map(
    (n) => Rr(n)
  );
  return [
    {
      type: Er,
      position: $(r),
      code: t,
      parameters: i
    }
  ];
}
function Da(r) {
  const t = r[0].value, e = Rr(r.slice(2, -1));
  return [
    {
      type: Cr,
      position: $(r),
      name: t,
      value: e
    }
  ];
}
function Rr(r) {
  const t = r.map((o) => o.type === st ? (
    // ? {...token, type: Lexer.OPERATOR, value: 'x'}
    Object.assign(o, { type: me, value: "x" })
  ) : o);
  return n();
  function e() {
    return t[0];
  }
  function s() {
    const o = t.shift();
    if ((o == null ? void 0 : o.type) === it) return Number(o.value);
    if ((o == null ? void 0 : o.type) === os) return o.value;
    const a = n();
    return t.shift(), a;
  }
  function i() {
    let o = s(), a = e();
    for (; (a == null ? void 0 : a.type) === me && (a.value === "x" || a.value === "/"); )
      t.shift(), o = {
        left: o,
        right: s(),
        operator: a.value
      }, a = e();
    return o;
  }
  function n() {
    let o = i(), a = e();
    for (; (a == null ? void 0 : a.type) === me && (a.value === "+" || a.value === "-") || (a == null ? void 0 : a.type) === it; ) {
      let h = "+";
      a.type === me && (t.shift(), h = a.value);
      const l = i();
      o = { left: o, right: l, operator: h }, a = e();
    }
    return o;
  }
}
const Fn = [Na, Ia, Ba];
function Ga(r) {
  let t = Fn, e = [];
  const s = [];
  for (const i of r) {
    e.push(i);
    const n = wr(e, t);
    n.nodes !== void 0 && s.push(...n.nodes), e = n.tokens ?? [], t = n.candidates ?? Fn;
  }
  return s;
}
const zi = (r) => {
  if (r.length === 1) {
    const [t] = r;
    return { type: $s, diameter: t };
  }
  if (r.length === 2) {
    const [t, e] = r;
    return { type: Zi, xSize: t, ySize: e };
  }
}, qa = {
  name: "done",
  rules: [
    ce([g(ie, "0"), g(ie, "2")]),
    g(Q)
  ],
  createNodes: (r) => [
    { type: Qi, position: $(r) }
  ]
}, Ua = {
  name: "comment",
  rules: [
    g(Y, "4"),
    It([ve(Q)]),
    g(Q)
  ],
  createNodes: (r) => [
    {
      type: $i,
      position: $(r),
      comment: Ki(r.slice(1, -1))
    }
  ]
}, Va = {
  name: "format",
  rules: [
    g(ct),
    g(Ni),
    It([ve(st, "X")]),
    g(st, "X"),
    g(it),
    g(st, "Y"),
    g(it),
    It([ve(Q)]),
    g(Q),
    // Including units here is invalid syntax, but Cadence Allegro does it
    // https://github.com/tracespace/tracespace/issues/234
    Ae(0, 2, [g(ks), g(Q)]),
    g(ct)
  ],
  createNodes(r) {
    var h;
    let t, e, s;
    const i = _e(r), n = r.findIndex((l) => l.type === Q), o = r.find((l) => l.type === ks);
    for (const l of r.filter((c) => c.type === Ni))
      l.value.includes("T") && (e = as), l.value.includes("L") && (e = ss), l.value.includes("I") && (s = oa), l.value.includes("A") && (s = ra);
    if (i.x === i.y && ((h = i.x) == null ? void 0 : h.length) === 2) {
      const l = Number(i.x[0]), c = Number(i.x[1]);
      l > 0 && c > 0 && (t = [l, c]);
    }
    const a = [
      {
        type: ji,
        position: $(r.slice(1, n + 1)),
        zeroSuppression: e,
        format: t,
        mode: s
      }
    ];
    return o !== void 0 && a.push({
      type: js,
      position: $(r.slice(1, -1), { head: o }),
      units: o.value === "MM" ? Ji : Ys
    }), a;
  }
}, Wa = {
  name: "units",
  rules: [
    g(ct),
    g(ks),
    g(Q),
    g(ct)
  ],
  createNodes: (r) => [
    {
      type: js,
      position: $(r.slice(1, -1)),
      units: r[1].value === "MM" ? Ji : Ys
    }
  ]
}, Ha = {
  name: "toolMacro",
  rules: [
    g(ct),
    g(or),
    g(Q),
    It([ve(ct)]),
    g(ct)
  ],
  createNodes(r) {
    const t = r[1].value, e = $(r.slice(1, -1)), s = r.slice(3, -1);
    return [
      {
        type: Sr,
        position: e,
        children: Ga(s),
        name: t
      }
    ];
  }
}, Ja = {
  name: "toolDefinition",
  rules: [
    g(ct),
    g(ar),
    It([
      g(De),
      g(it),
      g(st, "X")
    ]),
    g(Q),
    g(ct)
  ],
  createNodes(r) {
    let t, e;
    const s = /(\d+)(.+)/.exec(r[1].value), [, i = "", n = ""] = s ?? [], o = r.slice(3, -2).filter((a) => a.type === it).map((a) => Number(a.value));
    switch (n) {
      case "C": {
        const [a, ...h] = o;
        t = { type: $s, diameter: a }, e = zi(h);
        break;
      }
      case "R":
      case "O": {
        const [a, h, ...l] = o;
        t = { type: n === "R" ? Zi : Li, xSize: a, ySize: h }, e = zi(l);
        break;
      }
      case "P": {
        const [a, h, l, ...c] = o;
        t = { type: fr, diameter: a, vertices: h, rotation: l }, e = zi(c);
        break;
      }
      default:
        t = { type: yr, name: n, variableValues: o };
    }
    return [
      {
        type: Ls,
        position: $(r.slice(1, -1)),
        code: i,
        shape: t,
        hole: e
      }
    ];
  }
}, Za = {
  name: "toolChange",
  rules: [
    Ge([g(Y, "54")]),
    g(Pt),
    g(Q)
  ],
  createNodes: (r) => r.filter(({ type: t }) => t === Pt).map(({ value: t }) => ({
    type: Ks,
    position: $(r),
    code: t
  }))
}, Or = (r) => {
  const t = Sa(r), e = _e(r), s = ti(r), i = $(r, {
    head: s === void 0 ? r[0] : r[1]
  }), n = Object.keys(e).length > 0 || t !== void 0 ? [{ type: ne, position: i, graphic: t, coordinates: e }] : [];
  if (s !== void 0) {
    const o = $(r, { head: r[0], length: 2 });
    n.unshift({ type: We, position: o, mode: s });
  }
  return n;
}, Xa = {
  name: "operation",
  rules: [
    Ge([
      g(Y, "1"),
      g(Y, "2"),
      g(Y, "3")
    ]),
    Ae(2, 8, [g(st), g(it)]),
    Ge([
      g(Pt, "1"),
      g(Pt, "2"),
      g(Pt, "3")
    ]),
    g(Q)
  ],
  createNodes: Or
}, Ya = {
  name: "operationWithoutCoords",
  rules: [
    Ge([
      g(Y, "1"),
      g(Y, "2"),
      g(Y, "3")
    ]),
    Ge([
      g(Pt, "1"),
      g(Pt, "2"),
      g(Pt, "3")
    ]),
    g(Q)
  ],
  createNodes: Or
}, $a = {
  name: "interpolationMode",
  rules: [
    ce([
      g(Y, "1"),
      g(Y, "2"),
      g(Y, "3")
    ]),
    g(Q)
  ],
  createNodes: (r) => [
    {
      type: We,
      position: $(r),
      mode: ti(r)
    }
  ]
}, Qa = {
  name: "regionMode",
  rules: [
    ce([g(Y, "36"), g(Y, "37")]),
    g(Q)
  ],
  createNodes: (r) => [
    {
      type: Gi,
      position: $(r),
      region: r[0].value === "36"
    }
  ]
}, ja = {
  name: "quadrantMode",
  rules: [
    ce([g(Y, "74"), g(Y, "75")]),
    g(Q)
  ],
  createNodes: (r) => [
    {
      type: zr,
      position: $(r),
      quadrant: r[0].value === "74" ? gr : ma
    }
  ]
}, Ka = {
  name: "loadPolarity",
  rules: [
    g(ct),
    g(hr),
    g(Q),
    g(ct)
  ],
  createNodes: (r) => [
    {
      type: Di,
      position: $(r.slice(1, -1)),
      polarity: r[1].value === "D" ? Mr : xa
    }
  ]
}, th = {
  name: "stepRepeat",
  rules: [
    g(ct),
    g(cr),
    It([g(st), g(it)]),
    g(Q),
    g(ct)
  ],
  createNodes(r) {
    const t = _e(r), e = Object.fromEntries(
      Object.entries(t).map(([s, i]) => [
        s,
        Number(i)
      ])
    );
    return [
      {
        type: va,
        position: $(r.slice(1, -1)),
        stepRepeat: e
      }
    ];
  }
}, eh = {
  name: "unimplementedExtendedCommand",
  rules: [
    g(ct),
    It([ve(Q)]),
    g(Q),
    g(ct)
  ],
  createNodes: (r) => [
    {
      type: Aa,
      position: $(r.slice(1, -1)),
      value: Ki(r)
    }
  ]
}, Fr = [
  Xa,
  Ya,
  $a,
  Za,
  Ja,
  Ha,
  Ua,
  Qa,
  ja,
  Ka,
  th,
  Va,
  Wa,
  qa,
  eh
].map((r) => ({ ...r, filetype: pr })), sh = [...Fr, ...Tr];
function ih(r, t) {
  const e = [];
  let s = a(), i = [], n, o = "";
  for (const [h, l] of r) {
    i.push(h);
    const c = wr(i, s);
    c.nodes === void 0 ? o += h.text : (e.push(...c.nodes), n = l, o = ""), t = t ?? c.filetype, i = c.tokens ?? [], s = c.candidates ?? a();
  }
  return {
    filetype: t,
    unmatched: o,
    nodes: e,
    lexerState: n
  };
  function a() {
    return t === pr ? Fr : t === Xs ? Tr : sh;
  }
}
function nh() {
  const r = na(), t = [];
  let e, s, i = "";
  const n = { lexer: r, feed: o, result: a };
  return n;
  function o(h) {
    const l = r.feed(`${i}${h}`, s), c = ih(l, e);
    e = e ?? c.filetype, i = c.unmatched, s = c.lexerState ?? s;
    for (const u of c.nodes)
      t.push(u);
    return n;
  }
  function a() {
    if (e === void 0)
      throw new Error("File type not recognized");
    return { type: ba, filetype: e, children: t };
  }
}
function Ci(r) {
  return nh().feed(r).result();
}
const { PI: re } = Math, Zt = re / 2, Pr = 3 * Zt, Ot = 2 * re;
function qi(r) {
  return r >= 0 && r <= Ot ? r : r < 0 ? r + Ot : r > Ot ? r - Ot : qi(r);
}
function Pn(r) {
  return r >= Zt ? r - Zt : r + Pr;
}
function Br(r) {
  return r * re / 180;
}
function Bt(r, t, e = 0) {
  const s = Br(e), [i, n] = [Math.sin(s), Math.cos(s)], [o, a] = r, h = o * n - a * i + t[0], l = o * i + a * n + t[1];
  return [h, l];
}
function Ir(r, t) {
  return r[0] === t[0] && r[1] === t[1];
}
const rh = "image", Ds = "imageShape", tn = "imagePath", en = "imageRegion", rt = "line", K = "arc", oe = "circle", be = "rectangle", Mt = "polygon", hs = "outline", ei = "layeredShape";
function Bn(r) {
  return r.length === 0;
}
function oh() {
  return [];
}
function ah(r, t) {
  return Bn(r) ? t : Bn(t) ? r : [Math.min(r[0], t[0]), Math.min(r[1], t[1]), Math.max(r[2], t[2]), Math.max(r[3], t[3])];
}
function Gs(r) {
  return r.reduce(ah, oh());
}
function hh(r) {
  return Gs(r.map(ch));
}
function ch(r) {
  return r.type === Ds ? Nr(r.shape) : kr(r.segments, r.type === tn ? r.width : void 0);
}
function Nr(r) {
  switch (r.type) {
    case oe: {
      const { cx: t, cy: e, r: s } = r;
      return Ui([t, e], s);
    }
    case be: {
      const { x: t, y: e, xSize: s, ySize: i } = r;
      return [t, e, t + s, e + i];
    }
    case Mt:
      return Gs(r.points.map((t) => Ui(t)));
    case hs:
      return kr(r.segments);
    case ei:
      return Gs(r.shapes.filter(({ erase: t }) => t !== !0).map(Nr));
  }
}
function kr(r, t = 0) {
  const e = t / 2, s = [];
  for (const i of r)
    if (s.push(i.start, i.end), i.type === K) {
      const { start: n, end: o, center: a, radius: h } = i, l = Math.abs(o[2] - n[2]);
      let [c, u] = o[2] > n[2] ? [n[2], o[2]] : [o[2], n[2]];
      c = qi(c), u = qi(u);
      const d = [
        [a[0] + h, a[1]],
        [a[0], a[1] + h],
        [a[0] - h, a[1]],
        [a[0], a[1] - h]
      ];
      for (const p of d)
        (c > u || l === Ot) && s.push(p), c = Pn(c), u = Pn(u);
    }
  return Gs(s.map((i) => Ui(i, e)));
}
function Ui(r, t = 0) {
  return [r[0] - t, r[1] - t, r[0] + t, r[1] + t];
}
const qs = "simpleTool", Lr = "macroTool";
function lh() {
  return Object.create(uh);
}
const uh = {
  _currentToolCode: void 0,
  _toolsByCode: {},
  _macrosByName: {},
  use(r) {
    if (r.type === Sr && (this._macrosByName[r.name] = r.children), r.type === Ls) {
      const { code: t, shape: e, hole: s } = r, i = e.type === yr ? {
        type: Lr,
        name: e.name,
        dcode: t,
        macro: this._macrosByName[e.name] ?? [],
        variableValues: e.variableValues
      } : { type: qs, dcode: t, shape: e, hole: s ?? void 0 };
      this._toolsByCode[t] = i;
    }
    return (r.type === Ls || r.type === Ks) && (this._currentToolCode = r.code), typeof this._currentToolCode == "string" ? this._toolsByCode[this._currentToolCode] : void 0;
  }
};
function dh(r, t) {
  const e = r.type === rt ? ph(r, t) : [];
  return { type: en, segments: e };
}
function ph(r, t) {
  const { start: e, end: s } = r, [i, n] = e, [o, a] = s, [h, l] = [t.xSize / 2, t.ySize / 2], c = Math.atan2(a - n, o - i), [u, d] = [i - h, i + h], [p, f] = [n - l, n + l], [y, x] = [o - h, o + h], [b, z] = [a - l, a + l];
  let w = [];
  return Ir(e, s) ? w = [
    [u, p],
    [d, p],
    [x, b],
    [x, z],
    [y, z],
    [u, f]
  ] : c >= 0 && c < Zt ? w = [
    [u, p],
    [d, p],
    [x, b],
    [x, z],
    [y, z],
    [u, f]
  ] : c >= Zt && c <= re ? w = [
    [d, p],
    [d, f],
    [x, z],
    [y, z],
    [y, b],
    [u, p]
  ] : c >= -re && c < -Zt ? w = [
    [d, f],
    [u, f],
    [y, z],
    [y, b],
    [x, b],
    [d, p]
  ] : w = [
    [u, f],
    [u, p],
    [y, b],
    [x, b],
    [x, z],
    [d, f]
  ], w.map((I, G) => ({
    type: rt,
    start: I,
    end: w[(G + 1) % w.length]
  }));
}
const Dr = "cw", sn = "ccw";
function Ei(r, t, e) {
  return t === void 0 ? qr(r) : yh(r, t, e);
}
function Gr(r) {
  if (r.length > 0)
    return { type: en, segments: r };
}
function In(r, t, e = !1) {
  if ((t == null ? void 0 : t.type) === qs && t.shape.type === oe)
    return e ? {
      type: tn,
      width: t.shape.diameter,
      segments: [r]
    } : Gr(fh(r, t.shape.diameter));
  if ((t == null ? void 0 : t.type) === qs && t.shape.type === be)
    return dh(r, t.shape);
}
function qr(r) {
  return {
    type: rt,
    start: [r.startPoint.x, r.startPoint.y],
    end: [r.endPoint.x, r.endPoint.y]
  };
}
function fh(r, t) {
  const { start: e, end: s } = r;
  if (r.type === rt) {
    const [i, n] = e, [o, a] = s, h = Math.atan2(a - n, o - i), l = -(t / 2) * Math.sin(h), c = t / 2 * Math.cos(h);
    return [
      {
        type: rt,
        start: [i + l, n + c],
        end: [o + l, a + c]
      },
      {
        type: K,
        start: [o + l, a + c, h + Math.PI / 2],
        end: [o - l, a - c, h - Math.PI / 2],
        center: [o, a],
        radius: t / 2
      },
      {
        type: rt,
        start: [o - l, a - c],
        end: [i - l, n - c]
      },
      {
        type: K,
        start: [i - l, n - c, h + Math.PI * 3 / 2],
        end: [i + l, n + c, h + Math.PI / 2],
        center: [i, n],
        radius: t / 2
      }
    ];
  } else {
    const { start: i, end: n, radius: o, center: a } = r, [h, l] = i, [c, u] = n, [d, p] = a, f = i[2], y = n[2], x = -(t / 2) * Math.sin(f - Math.PI / 2), b = t / 2 * Math.cos(f - Math.PI / 2), z = -(t / 2) * Math.sin(y - Math.PI / 2), w = t / 2 * Math.cos(y - Math.PI / 2);
    return f > y ? [
      {
        type: K,
        start: [h + x, l + b, f],
        end: [c + z, u + w, y],
        center: [d, p],
        radius: o + t / 2
      },
      {
        type: K,
        start: [c + z, u + w, y],
        end: [c - z, u - w, y - Math.PI],
        center: [c, u],
        radius: t / 2
      },
      {
        type: K,
        start: [c - z, u - w, y],
        end: [h - x, l - b, f],
        center: [d, p],
        radius: o - t / 2
      },
      {
        type: K,
        start: [h - x, l - b, f + Math.PI],
        end: [h + x, l + b, f],
        center: [h, l],
        radius: t / 2
      }
    ] : [
      {
        type: K,
        start: [h + x, l + b, f],
        end: [c + z, u + w, y],
        center: [d, p],
        radius: o + t / 2
      },
      {
        type: K,
        start: [c + z, u + w, y],
        end: [c - z, u - w, y + Math.PI],
        center: [c, u],
        radius: t / 2
      },
      {
        type: K,
        start: [c - z, u - w, y],
        end: [h - x, l - b, f],
        center: [d, p],
        radius: o - t / 2
      },
      {
        type: K,
        start: [h - x, l - b, f - Math.PI],
        end: [h + x, l + b, f],
        center: [h, l],
        radius: t / 2
      }
    ];
  }
}
function yh(r, t, e = !1) {
  const { startPoint: s, endPoint: i, arcOffsets: n } = r, o = n.a > 0 ? n.a : (n.i ** 2 + n.j ** 2) ** 0.5;
  if (e || n.a > 0) {
    if (s.x === i.x && s.y === i.y)
      return qr(r);
    const [u, d, p] = mh(r, o).map((f) => Us(s, i, f, t)).sort(([f, y], [x, b]) => {
      const z = Math.abs(y[2] - f[2]), w = Math.abs(b[2] - x[2]);
      return z - w;
    })[0];
    return { type: K, start: u, end: d, center: p, radius: o };
  }
  const a = {
    x: s.x + n.i,
    y: s.y + n.j
  }, [h, l, c] = Us(s, i, a, t);
  return { type: K, start: h, end: l, center: c, radius: o };
}
function Us(r, t, e, s) {
  let i = Math.atan2(r.y - e.y, r.x - e.x), n = Math.atan2(t.y - e.y, t.x - e.x);
  return s === sn ? n = n > i ? n : n + Ot : i = i > n ? i : i + Ot, [
    [r.x, r.y, i],
    [t.x, t.y, n],
    [e.x, e.y]
  ];
}
function mh(r, t) {
  const { x: e, y: s } = r.startPoint, { x: i, y: n } = r.endPoint, [o, a] = [i - e, n - s], [h, l] = [i + e, n + s], c = Math.sqrt(o ** 2 + a ** 2);
  if (t <= c / 2)
    return [{ x: e + o / 2, y: s + a / 2 }];
  const u = Math.sqrt(4 * t ** 2 / c ** 2 - 1), [d, p] = [h / 2, l / 2], [f, y] = [a * u / 2, o * u / 2];
  return [
    { x: d + f, y: p - y },
    { x: d - f, y: p + y }
  ];
}
function xh(r, t) {
  const e = [], s = Object.fromEntries(
    r.variableValues.map((i, n) => [`$${n + 1}`, i])
  );
  for (const i of r.macro)
    if (i.type === Cr && (s[i.name] = Vs(i.value, s)), i.type === Er) {
      const n = [t.endPoint.x, t.endPoint.y], o = i.parameters.map((a) => Vs(a, s));
      e.push(...gh(i.code, n, o));
    }
  return { type: ei, shapes: e };
}
function Vs(r, t) {
  if (typeof r == "number") return r;
  if (typeof r == "string") return t[r];
  const e = Vs(r.left, t), s = Vs(r.right, t);
  switch (r.operator) {
    case "+":
      return e + s;
    case "-":
      return e - s;
    case "x":
      return e * s;
    case "/":
      return e / s;
  }
}
function gh(r, t, e) {
  switch (r) {
    case aa:
      return [Mh(t, e)];
    case ca:
    case ha:
      return [bh(t, e)];
    case la:
      return [wh(t, e)];
    case ua:
      return [vh(t, e)];
    case da:
      return [Ah(t, e)];
    case pa:
      return [_h(t, e)];
    case fa:
      return Sh(t, e);
    case ya:
      return [zh(t, e)];
  }
  return [];
}
function Mh(r, t) {
  const [e, s, i, n, o] = t, a = s / 2, [h, l] = Bt([i, n], r, o);
  return { type: oe, erase: e === 0, cx: h, cy: l, r: a };
}
function bh(r, t) {
  const [e, s, i, n, o, a, h] = t, [l, c] = [a - n, o - i], u = s / 2, d = Math.sqrt(l ** 2 + c ** 2), [p, f] = [u * l / d, u * c / d];
  return {
    type: Mt,
    erase: e === 0,
    points: [
      [i + p, n - f],
      [o + p, a - f],
      [o - p, a + f],
      [i - p, n + f]
    ].map((y) => Bt(y, r, h))
  };
}
function wh(r, t) {
  const [e, s, i, n, o, a] = t, [h, l] = [s / 2, i / 2];
  return {
    type: Mt,
    erase: e === 0,
    points: [
      [n - h, o - l],
      [n + h, o - l],
      [n + h, o + l],
      [n - h, o + l]
    ].map((c) => Bt(c, r, a))
  };
}
function vh(r, t) {
  const [e, s, i, n, o, a] = t;
  return {
    type: Mt,
    erase: e === 0,
    points: [
      [n, o],
      [n + s, o],
      [n + s, o + i],
      [n, o + i]
    ].map((h) => Bt(h, r, a))
  };
}
function Ah(r, t) {
  const [e, , ...s] = t.slice(0, -1), i = t[t.length - 1];
  return {
    type: Mt,
    erase: e === 0,
    points: s.flatMap(
      (n, o) => o % 2 === 1 ? [[s[o - 1], n]] : []
    ).map((n) => Bt(n, r, i))
  };
}
function _h(r, t) {
  const [e, s, i, n, o, a] = t, h = o / 2, l = 2 * re / s, c = [];
  let u;
  for (u = 0; u < s; u++) {
    const d = l * u, p = i + h * Math.cos(d), f = n + h * Math.sin(d);
    c.push(Bt([p, f], r, a));
  }
  return { type: Mt, erase: e === 0, points: c };
}
function Sh(r, t) {
  const e = (z) => Bt(z, r, t[8]), [s, i, n, o, a, h, l, c] = t, [u, d] = e([s, i]), p = l / 2, f = c / 2, y = [];
  let x = 0, b = n;
  for (; b >= 0 && x < h; ) {
    const z = b / 2, w = z - o;
    y.push({ r: z, erase: !1 }), w > 0 && y.push({ r: w, erase: !0 }), x += 1, b = 2 * (w - a);
  }
  return [
    ...y.flatMap(({ r: z, erase: w }) => ({ type: oe, cx: u, cy: d, r: z, erase: w })),
    // Vertical stroke
    {
      type: Mt,
      erase: !1,
      points: [
        [s - p, i - f],
        [s + p, i - f],
        [s + p, i + f],
        [s - p, i + f]
      ].map(e)
    },
    // Horizontal stroke
    {
      type: Mt,
      erase: !1,
      points: [
        [s - f, i - p],
        [s + f, i - p],
        [s + f, i + p],
        [s - f, i + p]
      ].map(e)
    }
  ];
}
function zh(r, t) {
  const [e, s, i, n, o, a] = t, h = Bt([e, s], r, a), [l, c] = [i / 2, n / 2], u = o / 2, d = l ** 2 - u ** 2, p = c ** 2 - u ** 2, f = Math.sqrt(d), y = p >= 0 ? Math.sqrt(p) : u, x = [0, 90, 180, 270], b = [];
  for (const z of x) {
    const w = [
      [y, u],
      [f, u],
      [u, f],
      [u, y]
    ].map((S) => Bt(S, [e, s], z)).map((S) => Bt(S, r, a)), [A, I, G] = Us(
      { x: w[1][0], y: w[1][1] },
      { x: w[2][0], y: w[2][1] },
      { x: h[0], y: h[1] },
      sn
    );
    if (b.push(
      { type: rt, start: w[0], end: w[1] },
      { type: K, start: A, end: I, center: G, radius: l },
      { type: rt, start: w[2], end: w[3] }
    ), !Ir(w[0], w[3])) {
      const [S, T, V] = Us(
        { x: w[3][0], y: w[3][1] },
        { x: w[0][0], y: w[0][1] },
        { x: h[0], y: h[1] },
        Dr
      );
      b.push({
        type: K,
        start: S,
        end: T,
        center: V,
        radius: c
      });
    }
  }
  return { type: hs, segments: b };
}
function Nn(r, t) {
  const { x: e, y: s } = t;
  switch (r.type) {
    case $s: {
      const { diameter: i } = r;
      return { type: oe, cx: e, cy: s, r: i / 2 };
    }
    case Zi:
    case Li: {
      const { xSize: i, ySize: n } = r, o = i / 2, a = n / 2, h = {
        type: be,
        x: e - o,
        y: s - a,
        xSize: i,
        ySize: n
      };
      return r.type === Li && (h.r = Math.min(o, a)), h;
    }
    case fr: {
      const { diameter: i, rotation: n, vertices: o } = r, a = i / 2, h = Br(n ?? 0), l = Ot / o, c = Array.from({ length: o }).map((u, d) => {
        const p = l * d + h, f = e + a * Math.cos(p), y = s + a * Math.sin(p);
        return [f, y];
      });
      return { type: Mt, points: c };
    }
  }
}
function kn(r) {
  if (r.type === oe) {
    const { cx: t, cy: e, r: s } = r;
    return [
      {
        type: K,
        start: [t + s, e, 0],
        end: [t + s, e, Ot],
        center: [t, e],
        radius: s
      }
    ];
  }
  if (r.type === be) {
    const { x: t, y: e, xSize: s, ySize: i, r: n } = r;
    return n === s / 2 ? [
      {
        type: rt,
        start: [t + s, e + n],
        end: [t + s, e + i - n]
      },
      {
        type: K,
        start: [t + s, e + i - n, 0],
        end: [t, e + i - n, re],
        center: [t + n, e + i - n],
        radius: n
      },
      { type: rt, start: [t, e + i - n], end: [t, e + n] },
      {
        type: K,
        start: [t, e + n, re],
        end: [t + s, e + n, Ot],
        center: [t + n, e + n],
        radius: n
      }
    ] : n === i / 2 ? [
      { type: rt, start: [t + n, e], end: [t + s - n, e] },
      {
        type: K,
        start: [t + s - n, e, -Zt],
        end: [t + s - n, e + i, Zt],
        center: [t + s - n, e + n],
        radius: n
      },
      {
        type: rt,
        start: [t + s - n, e + i],
        end: [t + n, e + i]
      },
      {
        type: K,
        start: [t + n, e + i, Zt],
        end: [t + n, e, Pr],
        center: [t + n, e + n],
        radius: n
      }
    ] : [
      { type: rt, start: [t, e], end: [t + s, e] },
      { type: rt, start: [t + s, e], end: [t + s, e + i] },
      { type: rt, start: [t + s, e + i], end: [t, e + i] },
      { type: rt, start: [t, e + i], end: [t, e] }
    ];
  }
  return r.type === Mt ? r.points.map((t, e) => {
    const s = e < r.points.length - 1 ? e + 1 : 0;
    return { type: rt, start: t, end: r.points[s] };
  }) : r.segments;
}
function Ch(r, t) {
  const { shape: e, hole: s } = r, i = Nn(e, t.endPoint);
  if (s !== void 0) {
    const n = Nn(s, t.endPoint);
    return {
      type: ei,
      shapes: [
        {
          type: hs,
          erase: !1,
          segments: kn(i)
        },
        {
          type: hs,
          erase: !0,
          segments: kn(n)
        }
      ]
    };
  }
  return i;
}
function Eh(r, t) {
  let e = { ...Th };
  e._isOutline = t;
  const s = Object.create(e);
  return r === Xs ? Object.assign(s, Rh) : s;
}
const Th = {
  _currentPath: void 0,
  _arcDirection: void 0,
  _ambiguousArcCenter: !1,
  _regionMode: !1,
  _defaultGraphic: void 0,
  _polarity: Mr,
  _isOutline: !1,
  plot(r, t, e) {
    const s = [];
    let i;
    r.type !== ne ? i = void 0 : r.graphic !== void 0 ? i = r.graphic : this._defaultGraphic !== void 0 && (i = this._defaultGraphic);
    const n = this._plotCurrentPath(r, t, i);
    if (n !== void 0 && s.push({
      ...n,
      polarity: this._polarity,
      dcode: void 0
    }), this._setGraphicState(r), i === ee && (t == null ? void 0 : t.type) === qs && s.push({
      type: Ds,
      shape: Ch(t, e),
      polarity: this._polarity,
      dcode: t.dcode
    }), i === ee && (t == null ? void 0 : t.type) === Lr && s.push({
      type: Ds,
      shape: xh(t, e),
      polarity: this._polarity,
      dcode: t.dcode
    }), i === Ne && this._regionMode && (this._currentPath = this._currentPath ?? {
      segments: [],
      region: this._regionMode,
      tool: t
    }, this._currentPath.segments.push(
      Ei(e, this._arcDirection, this._ambiguousArcCenter)
    )), i === Ne && !this._regionMode) {
      const o = In(
        Ei(e, this._arcDirection, this._ambiguousArcCenter),
        t,
        this._isOutline
      );
      o !== void 0 && s.push({
        ...o,
        polarity: this._polarity,
        dcode: t == null ? void 0 : t.dcode
      });
    }
    if (i === mr) {
      const o = In(Ei(e), t);
      o !== void 0 && s.push({
        ...o,
        polarity: this._polarity,
        dcode: t == null ? void 0 : t.dcode
      });
    }
    return s;
  },
  _setGraphicState(r) {
    if (r.type === We && (this._arcDirection = Ur(r.mode)), r.type === zr && (this._ambiguousArcCenter = r.quadrant === gr), r.type === Gi && (this._regionMode = r.region), r.type === Di && (this._polarity = r.polarity), r.type === ne)
      switch (r.graphic) {
        case Ne: {
          this._defaultGraphic = Ne;
          break;
        }
        case Me: {
          this._defaultGraphic = Me;
          break;
        }
        case ee: {
          this._defaultGraphic = ee;
          break;
        }
      }
  },
  _plotCurrentPath(r, t, e) {
    if (this._currentPath !== void 0 && (t !== this._currentPath.tool || r.type === Gi || r.type === Qi || e === Me && this._currentPath.region || e === ee || r.type === Di)) {
      const s = Gr(this._currentPath.segments);
      return this._currentPath = void 0, s;
    }
  }
}, Rh = {
  _defaultGraphic: ee,
  _ambiguousArcCenter: !0,
  _setGraphicState(r) {
    if (r.type === We) {
      const { mode: t } = r;
      this._arcDirection = Ur(t), t === Xi || t === Yi || t === xr ? this._defaultGraphic = Ne : t === Me ? this._defaultGraphic = Me : this._defaultGraphic = ee;
    }
    if (r.type === ne)
      return r.graphic ?? this._defaultGraphic;
  }
};
function Ur(r) {
  if (r === Yi) return sn;
  if (r === Xi) return Dr;
}
function Oh() {
  return Object.create(Fh);
}
const Fh = {
  _DEFAULT_ARC_OFFSETS: { i: 0, j: 0, a: 0 },
  _previousPoint: { x: 0, y: 0 },
  use(r, t) {
    let e = this._DEFAULT_ARC_OFFSETS, s = this._previousPoint, i = s;
    if (r.type === ne) {
      const { coordinates: n } = r, o = ye(n.x0, s.x, t), a = ye(n.y0, s.y, t), h = ye(n.x, o, t), l = ye(n.y, a, t), c = ye(n.i, 0, t), u = ye(n.j, 0, t), d = ye(n.a, 0, t);
      (s.x !== o || s.y !== a) && (s = { x: o, y: a }), (i.x !== h || i.y !== l) && (i = { x: h, y: l }), (c !== 0 || u !== 0 || d !== 0) && (e = { i: c, j: u, a: d });
    }
    return this._previousPoint = i, { startPoint: s, endPoint: i, arcOffsets: e };
  }
};
function ye(r, t, e) {
  if (typeof r != "string")
    return t;
  if (r.includes(".") || r === "0")
    return Number(r);
  const { coordinateFormat: s, zeroSuppression: i } = e, [n, o] = s, [a, h] = r.startsWith("+") || r.startsWith("-") ? [r[0], r.slice(1)] : ["+", r], l = n + o, c = i === as ? h.padEnd(l, "0") : h.padStart(l, "0"), u = c.slice(0, n), d = c.slice(n);
  return +`${a}${u}.${d}`;
}
const Ph = /FORMAT={?(\d):(\d)/;
function Bh(r) {
  const { children: t } = r;
  let e, s, i, n = 0;
  for (; n < t.length && (e === void 0 || s === void 0 || i === void 0); ) {
    const o = t[n];
    switch (o.type) {
      case js: {
        e = o.units;
        break;
      }
      case ji: {
        s = o.format ?? void 0, i = o.zeroSuppression ?? void 0;
        break;
      }
      case ne: {
        const { coordinates: a } = o;
        for (const h of Object.values(a)) {
          if (i !== void 0) break;
          (h == null ? void 0 : h.endsWith("0")) === !0 || (h == null ? void 0 : h.includes(".")) === !0 ? i = ss : (h == null ? void 0 : h.startsWith("0")) === !0 && (i = as);
        }
        break;
      }
      case $i: {
        const { comment: a } = o, h = Ph.exec(a);
        /suppress trailing/i.test(a) ? i = as : /(suppress leading|keep zeros)/i.test(a) && (i = ss), h !== null && (s = [Number(h[1]), Number(h[2])]);
        break;
      }
    }
    n += 1;
  }
  return {
    units: e ?? Ys,
    coordinateFormat: s ?? [2, 4],
    zeroSuppression: i ?? ss
  };
}
function Ti(r, t) {
  const e = Bh(r), s = lh(), i = Oh(), n = Eh(r.filetype, t), o = [];
  for (const a of r.children) {
    const h = s.use(a), l = i.use(a, e), c = n.plot(a, h, l);
    o.push(...c);
  }
  return {
    type: rh,
    units: e.units,
    tools: s._toolsByCode,
    size: hh(o),
    children: o
  };
}
function Is(r, t = !1) {
  const e = r[0].index !== null, s = new Set(Object.keys(r[0].attributes)), i = new Set(Object.keys(r[0].morphAttributes)), n = {}, o = {}, a = r[0].morphTargetsRelative, h = new he();
  let l = 0;
  for (let c = 0; c < r.length; ++c) {
    const u = r[c];
    let d = 0;
    if (e !== (u.index !== null))
      return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index " + c + ". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."), null;
    for (const p in u.attributes) {
      if (!s.has(p))
        return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index " + c + '. All geometries must have compatible attributes; make sure "' + p + '" attribute exists among all geometries, or in none of them.'), null;
      n[p] === void 0 && (n[p] = []), n[p].push(u.attributes[p]), d++;
    }
    if (d !== s.size)
      return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index " + c + ". Make sure all geometries have the same number of attributes."), null;
    if (a !== u.morphTargetsRelative)
      return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index " + c + ". .morphTargetsRelative must be consistent throughout all geometries."), null;
    for (const p in u.morphAttributes) {
      if (!i.has(p))
        return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index " + c + ".  .morphAttributes must be consistent throughout all geometries."), null;
      o[p] === void 0 && (o[p] = []), o[p].push(u.morphAttributes[p]);
    }
    if (t) {
      let p;
      if (e)
        p = u.index.count;
      else if (u.attributes.position !== void 0)
        p = u.attributes.position.count;
      else
        return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index " + c + ". The geometry must have either an index or a position attribute"), null;
      h.addGroup(l, p, c), l += p;
    }
  }
  if (e) {
    let c = 0;
    const u = [];
    for (let d = 0; d < r.length; ++d) {
      const p = r[d].index;
      for (let f = 0; f < p.count; ++f)
        u.push(p.getX(f) + c);
      c += r[d].attributes.position.count;
    }
    h.setIndex(u);
  }
  for (const c in n) {
    const u = Ln(n[c]);
    if (!u)
      return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the " + c + " attribute."), null;
    h.setAttribute(c, u);
  }
  for (const c in o) {
    const u = o[c][0].length;
    if (u === 0) break;
    h.morphAttributes = h.morphAttributes || {}, h.morphAttributes[c] = [];
    for (let d = 0; d < u; ++d) {
      const p = [];
      for (let y = 0; y < o[c].length; ++y)
        p.push(o[c][y][d]);
      const f = Ln(p);
      if (!f)
        return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the " + c + " morphAttribute."), null;
      h.morphAttributes[c].push(f);
    }
  }
  return h;
}
function Ln(r) {
  let t, e, s, i = -1, n = 0;
  for (let l = 0; l < r.length; ++l) {
    const c = r[l];
    if (t === void 0 && (t = c.array.constructor), t !== c.array.constructor)
      return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."), null;
    if (e === void 0 && (e = c.itemSize), e !== c.itemSize)
      return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."), null;
    if (s === void 0 && (s = c.normalized), s !== c.normalized)
      return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."), null;
    if (i === -1 && (i = c.gpuType), i !== c.gpuType)
      return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."), null;
    n += c.count * e;
  }
  const o = new t(n), a = new ge(o, e, s);
  let h = 0;
  for (let l = 0; l < r.length; ++l) {
    const c = r[l];
    if (c.isInterleavedBufferAttribute) {
      const u = h / e;
      for (let d = 0, p = c.count; d < p; d++)
        for (let f = 0; f < e; f++) {
          const y = c.getComponent(d, f);
          a.setComponent(d + u, f, y);
        }
    } else
      o.set(c.array, h);
    h += c.count * e;
  }
  return i !== void 0 && (a.gpuType = i), a;
}
const se = {
  depth: 1,
  bevelEnabled: !0,
  bevelSize: 0,
  bevelSegments: 1,
  bevelThickness: 0,
  steps: 1
}, Ih = (r, t) => {
  if (r.type != "imagePath")
    return console.warn("[WebGerber] Invalid outline type", r), null;
  if (r.segments.length != 1)
    return console.warn("[WebGerber] Invalid outline segments length", r), null;
  const e = r.segments[0];
  if (t.moveTo(e.start[0], e.start[1]), e.type == K) {
    const s = e;
    t.absarc(
      s.center[0],
      s.center[1],
      s.radius,
      s.start[2],
      s.end[2],
      s.start[2] > s.end[2]
    );
  } else e.type == rt ? t.lineTo(e.end[0], e.end[1]) : console.warn("[WebGerber] Invalid outline type", e);
}, Nh = (r) => new Hi(
  new L(r.start[0], r.start[1]),
  new L(r.end[0], r.end[1])
), kh = (r) => new Js(
  r.center[0],
  r.center[1],
  r.radius,
  r.radius,
  r.start[2],
  r.end[2],
  r.start[2] > r.end[2]
), Lh = (r) => {
  let t = [];
  const s = r.width, i = new Ue();
  i.moveTo(-1 / 2, -s / 2), i.lineTo(1 / 2, -s / 2), i.lineTo(1 / 2, s / 2), i.lineTo(-1 / 2, s / 2), i.lineTo(-1 / 2, -s / 2);
  for (const n in r.segments)
    if (Object.prototype.hasOwnProperty.call(r.segments, n)) {
      const o = r.segments[n];
      let a = null;
      if (o.type == rt)
        a = Nh(o);
      else if (o.type == K)
        a = kh(o);
      else {
        console.warn("[WebGerber] Invalid segment type:", o);
        continue;
      }
      const h = a.getPoints(50).map((d) => new M(d.x, d.y, 0)), c = {
        steps: 1,
        bevelEnabled: !0,
        extrudePath: new $n(h, !1, "catmullrom", 2)
      }, u = new Se(i, c);
      t.push(u);
    }
  return t;
}, Dh = (r) => {
  const t = new Ue();
  t.moveTo(r.segments[0].start[0], r.segments[0].start[1]);
  for (let s = 0; s < r.segments.length; s++) {
    const i = r.segments[s];
    if (i.start.length < 2 || i.end.length < 2) {
      console.warn("[WebGerber] Invalid segment data length (need 2):", i);
      continue;
    }
    if (i.type == K) {
      const n = i;
      t.absarc(
        n.center[0],
        n.center[1],
        n.radius,
        n.start[2],
        n.end[2],
        n.start[2] > n.end[2]
      );
    } else i.type == rt ? t.lineTo(i.end[0], i.end[1]) : console.warn("[WebGerber] invalid region type", i);
  }
  const e = new Se(t, se);
  return e.translate(0, 0, -0.5), e;
}, Dn = (r) => {
  const t = new Zs(r.r, r.r, 1);
  t.translate(r.cx, r.cy, 0);
  const e = new pt().makeTranslation(-r.cx, -r.cy, 0), s = new pt().makeRotationX(Math.PI / 2), i = new pt().makeTranslation(r.cx, r.cy, 0), n = new pt().multiply(i).multiply(s).multiply(e);
  return t.applyMatrix4(n), t.deleteAttribute("uv"), t;
}, Gh = (r, t, e, s, i) => {
  const n = new Ue();
  return n.moveTo(r + i, t), n.lineTo(r + e - i, t), n.quadraticCurveTo(r + e, t, r + e, t + i), n.lineTo(r + e, t + s - i), n.quadraticCurveTo(r + e, t + s, r + e - i, t + s), n.lineTo(r + i, t + s), n.quadraticCurveTo(r, t + s, r, t + s - i), n.lineTo(r, t + i), n.quadraticCurveTo(r, t, r + i, t), n;
}, Gn = (r) => {
  let t;
  if (r.r)
    t = new Se(
      Gh(
        r.x,
        r.y,
        r.xSize,
        r.ySize,
        r.r
      ),
      se
    ), t.translate(0, 0, se.depth ? -se.depth / 2 : -0.5);
  else {
    t = new Vi(r.xSize, r.ySize, 1);
    const e = r.x + r.xSize / 2, s = r.y + r.ySize / 2;
    t.translate(e, s, 0);
  }
  return t.deleteAttribute("uv"), t;
}, qh = (r) => {
  const t = new Zs(r[0].radius, r[0].radius, 1);
  return t.translate(r[0].center[0], r[0].center[1], 0), t.deleteAttribute("uv"), t;
}, Uh = (r) => {
  const t = new Ue();
  if (r.length <= 2)
    return console.warn("[WebGerber] Invalid polygon points length (need 3):", r), new he();
  t.moveTo(r[0][0], r[0][1]);
  for (let s = 1; s < r.length; s++) {
    const i = r[s];
    if (i.length < 2) {
      console.warn("[WebGerber] Invalid segment data length (need 2):", i);
      continue;
    }
    t.lineTo(i[0], i[1]), t.moveTo(i[0], i[1]);
  }
  t.lineTo(r[0][0], r[0][1]);
  const e = new Se(t, se);
  return e.deleteAttribute("uv"), e.translate(0, 0, se.depth ? -se.depth / 2 : -0.5), e;
}, Vh = (r) => {
  let t = [];
  switch (r.shape.type) {
    case oe:
      const e = r.shape;
      t.push({
        erase: !1,
        geometry: Dn(e),
        type: r.shape.type
      });
      break;
    case be:
      const s = r.shape, i = Gn(s);
      s.r ? t.push({
        erase: !1,
        geometry: i,
        type: Mt
      }) : t.push({
        erase: !1,
        geometry: i,
        type: be
      });
      break;
    case ei:
      r.shape.shapes.forEach((o) => {
        switch (o.erase && console.warn("[WebGerber] Invalid layered shape (erase):", o), o.type) {
          case oe:
            const a = o;
            t.push({
              erase: !1,
              geometry: Dn(a),
              type: o.type
            });
            break;
          case be:
            const h = o;
            t.push({
              erase: !1,
              geometry: Gn(h),
              type: o.type
            });
            break;
          case Mt:
            const l = o;
            t.push({
              erase: !1,
              geometry: Uh(l.points),
              type: o.type
            });
            break;
          case hs:
            const c = o;
            t.push({
              erase: !1,
              geometry: qh(
                c.segments
              ),
              type: "polygon"
            });
            break;
          default:
            console.warn("[WebGerber] Invalid shape type in layered shapes", o);
            break;
        }
      });
      break;
    default:
      console.warn("[WebGerber] Invalid shape type:", r.shape.type, r);
  }
  return t;
}, Ri = (r, t, e = () => {
}, s) => {
  let i = [], n = [], o = [], a = [], h = 0;
  e(h);
  const l = s ? new Ue() : null;
  for (let d = 0; d < r.children.length; d++) {
    const p = r.children[d];
    if (Math.ceil(d / r.children.length * 100) != h && (h = Math.ceil(d / r.children.length * 100), e(h)), l) {
      Ih(p, l);
      continue;
    }
    if (p.type == en) {
      const f = Dh(p);
      f != null && i.push(f);
      continue;
    }
    if (p.type == tn) {
      const f = Lh(p);
      n.push(...f);
      continue;
    }
    if (p.type == Ds) {
      Vh(p).forEach((y) => {
        y.type == Mt ? a.push(y.geometry) : o.push(y.geometry);
      });
      continue;
    }
  }
  const c = new Yn();
  if (l) {
    const d = new Se(l, se);
    d.translate(0, 0, -0.5), i.push(d);
  }
  const u = new Xn({
    color: t
  });
  if (i.length > 0) {
    const d = Is(i, !1), p = new Ts(d, u);
    d.dispose(), c.add(p);
    for (const f of i)
      f.dispose();
    i = [];
  }
  if (n.length > 0) {
    const d = Is(n, !1), p = new Ts(d, u);
    c.add(p);
    for (const f of n)
      f.dispose();
    n = [], d.dispose();
  }
  if (o.length > 0) {
    const d = Is(o, !1), p = new Ts(d, u);
    c.add(p);
    for (const f of o)
      f.dispose();
    o = [], d.dispose();
  }
  if (a.length > 0) {
    const d = Is(a, !1), p = new Ts(d, u);
    c.add(p);
    for (const f of a)
      f.dispose();
    a = [], d.dispose();
  }
  return u.dispose(), c;
}, Wh = "parseAndPlotAndRender", qn = "parse", Un = "plot", Oi = "render", Vn = "renderDrill", Fi = "renderProgress";
onmessage = (r) => {
  switch (r.data.mod) {
    case qn:
      postMessage({
        mod: qn,
        uuid: r.data.uuid,
        data: Ci(r.data.data)
      });
      break;
    case Un:
      postMessage({
        mod: Un,
        uuid: r.data.uuid,
        data: Ti(r.data.data, r.data.outline)
      });
      break;
    case Oi:
      let t;
      r.data.opt._progress && (t = (u) => {
        postMessage({
          mod: Fi,
          uuid: r.data.uuid,
          data: u
        });
      });
      const e = Ri(
        r.data.data,
        r.data.opt._color,
        t,
        r.data.outline
      );
      postMessage({
        mod: Oi,
        uuid: r.data.uuid,
        data: e.toJSON()
      });
      break;
    case Wh:
      let s;
      r.data.opt._progress && (s = (u) => {
        postMessage({
          mod: Fi,
          uuid: r.data.uuid,
          data: u
        });
      });
      const i = Ti(Ci(r.data.data), r.data.outline), n = Ri(
        i,
        r.data.opt._color,
        s,
        r.data.outline
      );
      postMessage({
        mod: Oi,
        uuid: r.data.uuid,
        data: n.toJSON()
      });
      break;
    case Vn:
      let o, a = 0;
      const l = 1 / r.data.data.length;
      r.data.opt._progress && (o = (u) => {
        u = (u / 100 * l + a * l) * 100, postMessage({
          mod: Fi,
          uuid: r.data.uuid,
          data: u
        });
      });
      let c = new Yn();
      for (a = 0; a < r.data.data.length; a++) {
        const u = r.data.data[a], d = Ci(u);
        if (console.log("drillParseResult", d), d.filetype != "drill")
          continue;
        const p = Ti(d, !1), f = Ri(
          p,
          r.data.opt._color,
          o,
          !1
        );
        c.add(f);
      }
      postMessage({
        mod: Vn,
        uuid: r.data.uuid,
        data: c.toJSON()
      });
      break;
    default:
      console.warn("[WebGerber] Invalid worker message", r.data);
  }
};
