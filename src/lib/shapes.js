// Shapes and their measures.

export function area(width, height) {
  return width * height;
}

export function perimeter(width, height) {
  return 2 * (width + height);
}

export function scale(shape, factor) {
  return { width: shape.width * factor, height: shape.height * factor };
}

// A note.

// A note.
