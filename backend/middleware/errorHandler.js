function notFound(req, res) {
  res.status(404).json({ message: `Route not found: ${req.method} ${req.originalUrl}` });
}

function errorHandler(err, req, res, next) {
  // Mongoose validation errors (missing name, bad email, ...)
  if (err.name === "ValidationError") {
    const message = Object.values(err.errors).map((e) => e.message).join(", ");
    return res.status(400).json({ message });
  }
  // Invalid ObjectId in the URL
  if (err.name === "CastError") {
    return res.status(400).json({ message: "Invalid student id" });
  }
  // Duplicate email (unique index)
  if (err.code === 11000) {
    return res.status(409).json({ message: "A student with this email already exists" });
  }
    console.error(err);
  res.status(500).json({ message: err.message || "Something went wrong on the server" });
}

module.exports = { notFound, errorHandler };