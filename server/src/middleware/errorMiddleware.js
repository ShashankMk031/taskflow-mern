// Centralized error handler: responds with appropriate status and message
// For development, include stack trace; for production, hide it
const errorMiddleware = (err, req, res, next) => {
  // Determine status code
  const statusCode = err.statusCode || 500;

  // Log error details
  console.error(`[${req.method}] ${req.originalUrl} - ${err.message}`);
  console.error(err.stack);

  // Build response
  const response = {
    message: err.message || 'Internal Server Error',
    status: 'error',
  };

  // Include stack only in development
  if (process.env.NODE_ENV !== 'production') {
    response.stack = err.stack;
  }

  res.status(statusCode).json(response);
};

// 404 handler: routes not matched above
const notFoundHandler = (req, res, next) => {
  const error = new Error(`Not Found - ${req.originalUrl}`);
  error.statusCode = 404;
  next(error);
};

export { errorMiddleware, notFoundHandler };