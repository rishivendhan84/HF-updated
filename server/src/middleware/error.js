export function notFound(req, res, next) {
  res.status(404).json({ error: `Route not found: ${req.method} ${req.originalUrl}` });
}

// eslint-disable-next-line no-unused-vars
export function errorHandler(err, req, res, next) {
  console.error('✗ API error:', err.message);
  const status = err.status || 500;
  res.status(status).json({ error: err.message || 'Something went wrong' });
}

/** Wrap async route handlers so rejected promises hit the error middleware. */
export const asyncHandler = (fn) => (req, res, next) => Promise.resolve(fn(req, res, next)).catch(next);
