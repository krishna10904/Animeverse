const notFound = (req, res) => res.status(404).json({ message: 'Route not found' });

// eslint-disable-next-line no-unused-vars
const errorHandler = (err, req, res, next) => {
  if (!err.status) console.error(err); // unexpected bug -> log it, hide details from the client
  res.status(err.status || 500).json({ message: err.status ? err.message : 'Something went wrong on the server.' });
};

module.exports = { notFound, errorHandler };
