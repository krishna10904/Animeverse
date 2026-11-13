// Throw this anywhere: throw new ApiError(404, 'Not found')  -> the error middleware turns it into JSON.
class ApiError extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
  }
}
module.exports = ApiError;
