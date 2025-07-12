function success(res, data, message = 'Success', status = 200) {
  return res.status(status).json({ success: true, message, data });
}

function error(res, message = 'Error', status = 500, data = null) {
  if (status === 500 && data) {
    // Log the error stack or object for debugging
    console.error('[ERROR]', message, data);
  }
  return res.status(status).json({ success: false, message, data });
}

module.exports = { success, error }; 