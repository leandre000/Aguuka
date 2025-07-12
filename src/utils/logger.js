function log(...args) {
  console.log('[LOG]', ...args);
}
function info(...args) {
  console.info('[INFO]', ...args);
}
function warn(...args) {
  console.warn('[WARN]', ...args);
}
function error(...args) {
  console.error('[ERROR]', ...args);
}

module.exports = { log, info, warn, error }; 