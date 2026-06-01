export function notFound(req, res, next) {
  res.status(404).json({ message: "Not Found" });
}

export function errorHandler(err, req, res, next) {
  // Mongoose invalid ObjectId
  if (err.name === "CastError" && err.kind === "ObjectId") {
    return res.status(404).json({ message: "Topilmadi" });
  }

  // Mongoose validation error
  if (err.name === "ValidationError") {
    return res.status(400).json({ message: err.message });
  }

  // Mongoose duplicate key
  if (err.code === 11000) {
    return res.status(409).json({ message: "Bu qiymat allaqachon mavjud" });
  }

  const status = err.statusCode || err.status || 500;
  const message = err.message || "Server Error";

  const details =
    process.env.NODE_ENV === "development" ? err.stack : undefined;

  res.status(status).json({ message, details });
}
