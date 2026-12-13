/* Standalone host bridge for the study site.
   The app asks its host for saved state and routing; here the host is this page,
   and saved state lives in this browser's localStorage. */
(function () {
  var PREFIX = 'study-site:';
  function read(key) {
    try { return localStorage.getItem(PREFIX + key); } catch (e) { return null; }
  }
  function write(key, value) {
    try { localStorage.setItem(PREFIX + key, value); return true; } catch (e) { return false; }
  }
  function unavailable() { return Promise.resolve({ status: 'unavailable' }); }

  var route = decodeURIComponent(location.hash.slice(1) || '/');
  if (route.charAt(0) !== '/') route = '/';

  window.instinctFile = Object.freeze({
    initialRoute: route,
    route: function (path) {
      if (typeof path !== 'string' || path.charAt(0) !== '/' || path.indexOf('//') === 0) return;
      try { history.replaceState(null, '', '#' + path); } catch (e) {}
    },
    asset: function (url) { return url; },
    request: function (method, params) {
      if (method === 'local.read') {
        var saved = read(params && params.key);
        return Promise.resolve(saved === null ? { status: 'memory' } : { status: 'saved', value: saved });
      }
      if (method === 'local.write') {
        var ok = write(params && params.key, params && params.value);
        return Promise.resolve({ status: ok ? 'saved' : 'unavailable' });
      }
      return unavailable();
    },
    live: {
      hold: function () {},
      reveal: function () {},
      subscribe: function () { return function () {}; }
    }
  });
})();
