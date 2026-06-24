// Polyfill process.getBuiltinModule for older Node.js versions (< 20.16.0)
// to prevent BSON/MongoDB static initialization errors during page collection.
if (typeof process !== 'undefined' && !(process as any).getBuiltinModule) {
  (process as any).getBuiltinModule = function () {
    return {};
  };
}
