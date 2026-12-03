/* Same-origin worker wrapper: fetch Stockfish from CDN and resolve its WASM beside the CDN script. */
self.Module = {
  locateFile: function(path) {
    return 'https://cdn.jsdelivr.net/npm/stockfish@19.0.1/bin/' + path;
  }
};
importScripts('https://cdn.jsdelivr.net/npm/stockfish@19.0.1/bin/stockfish-19-lite-single.js');
