module.exports = function errorHandler(err, req, res, next) {
  console.error(err);
  if (err.name === 'MulterError') {
    const status = err.code === 'LIMIT_FILE_SIZE' ? 413 : 400;
    const message = err.code === 'LIMIT_FILE_SIZE'
      ? 'Each uploaded file must be 5 MB or smaller.'
      : 'The uploaded files or form fields exceed the allowed limits.';
    return res.status(status).json({ message });
  }
  if (err.status === 413) {
    return res.status(413).json({ message: 'Each uploaded file must be 5 MB or smaller.' });
  }
  if (err.name === 'ValidationError') {
    return res.status(400).json({ message: 'Validation failed', details: err.errors });
  }
  if (err.code === 11000) {
    return res.status(409).json({ message: 'An account with this email already exists' });
  }
  res.status(err.status || 500).json({ message: err.message || 'Internal server error' });
};

