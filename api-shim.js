// api-shim.js — the phi-harmony-ai site's own backend, in the browser.
//
// The original site called Emergent's backend at
// https://phi-harmony-ai.emergent.host/api/* for five endpoints. That
// backend went down with Emergent (HTTP 400 "Application not found"),
// so this shim answers all five endpoints locally, with exact phi math,
// before the app bundle loads. No network call to Emergent remains.
//
// Endpoints answered:
//   GET  /api/phi            -> {phi, phi_inverse, phi_squared, golden_angle}
//   POST /api/fibonacci      -> {sequence, ratios}   (count in body)
//   GET  /api/e8-symmetry    -> {vertices: [{x,y,z} x 240]}  (real E8 roots, 3D-projected)
//   POST /api/phi-calculator -> {result, explanation}
//   POST /api/eudaimonia     -> {eudaimonia_index, phi_harmonic_resonance,
//                                quantum_amplification, ai_human_synergy_score,
//                                dimensional_coherence, explanation}
//
// NOTE on /eudaimonia: the Emergent backend's exact formula went down
// with the backend, so the local formula below is the documented
// replacement — phi-weighted, in the open, in this file:
//   inputs 0-10 -> fractions h, e, a, q (value / 10)
//   phi_harmonic_resonance = h * phi
//   quantum_amplification  = q * phi
//   ai_human_synergy_score = a * phi
//   dimensional_coherence  = e * phi
//   eudaimonia_index = 10 * (h*1 + e/phi + a/phi^2 + q/phi^3)
//                           / (1 + 1/phi + 1/phi^2 + 1/phi^3)
//   All 5s -> 5.0000. All 10s -> 10.0000. All 0s -> 0.
(function () {
  'use strict';

  var PHI = (1 + Math.sqrt(5)) / 2;                 // 1.618033988749895
  var PHI_INV = 1 / PHI;                            // 0.6180339887498949
  var GOLDEN_ANGLE = 360 / (PHI * PHI);             // 137.5077640500378

  function fibs(count) {
    var seq = [];
    var a = 0, b = 1;
    for (var i = 0; i < count; i++) { seq.push(a); var t = a + b; a = b; b = t; }
    return seq;
  }

  function nearestFib(value) {
    if (value <= 0) return 0;
    var a = 0, b = 1;
    while (b < value) { var t = a + b; a = b; b = t; }
    return (value - a <= b - value) ? a : b;
  }

  // The 240 E8 roots, projected 8D -> 3D on three fixed orthonormal axes.
  // 112 integer roots: permutations of (+-1, +-1, 0,0,0,0,0,0).
  // 128 half-integer roots: (+-1/2, ..., +-1/2) with an even number of minus signs.
  function e8Vertices() {
    var roots = [];
    var i, j, k, s;
    for (i = 0; i < 8; i++) {
      for (j = i + 1; j < 8; j++) {
        for (s = 0; s < 4; s++) {
          var r = [0, 0, 0, 0, 0, 0, 0, 0];
          r[i] = (s & 1) ? 1 : -1;
          r[j] = (s & 2) ? 1 : -1;
          roots.push(r);
        }
      }
    }
    for (k = 0; k < 256; k++) {
      var minus = 0;
      var h = [0, 0, 0, 0, 0, 0, 0, 0];
      for (i = 0; i < 8; i++) {
        var bit = (k >> i) & 1;
        if (bit) minus++;
        h[i] = bit ? -0.5 : 0.5;
      }
      if (minus % 2 === 0) roots.push(h);
    }
    // Three fixed orthonormal directions in 8D.
    var u1 = [1, 1, 1, 1, 1, 1, 1, 1].map(function (v) { return v / Math.sqrt(8); });
    var u2 = [1, -1, 1, -1, 1, -1, 1, -1].map(function (v) { return v / Math.sqrt(8); });
    var u3 = [1, 1, -1, -1, 1, 1, -1, -1].map(function (v) { return v / Math.sqrt(8); });
    function dot(r, u) {
      var d = 0;
      for (var i = 0; i < 8; i++) d += r[i] * u[i];
      return d;
    }
    return roots.map(function (r) {
      return { x: dot(r, u1), y: dot(r, u2), z: dot(r, u3) };
    });
  }

  function eudaimonia(body) {
    var h = (parseFloat(body.harmonic_resonance) || 0) / 10;
    var e = (parseFloat(body.e8_symmetry) || 0) / 10;
    var a = (parseFloat(body.ai_human_synergy) || 0) / 10;
    var q = (parseFloat(body.quantum_entanglement) || 0) / 10;
    var w = 1 + PHI_INV + PHI_INV * PHI_INV + PHI_INV * PHI_INV * PHI_INV;
    var index = 10 * (h + e * PHI_INV + a * PHI_INV * PHI_INV + q * PHI_INV * PHI_INV * PHI_INV) / w;
    return {
      eudaimonia_index: index,
      phi_harmonic_resonance: h * PHI,
      quantum_amplification: q * PHI,
      ai_human_synergy_score: a * PHI,
      dimensional_coherence: e * PHI,
      explanation: 'Eudaimonia index ' + index.toFixed(4) + ' from harmonic resonance ' + h.toFixed(1) +
        ', E8 symmetry ' + e.toFixed(1) + ', AI-human synergy ' + a.toFixed(1) +
        ' and quantum entanglement ' + q.toFixed(1) +
        ', weighted by phi, 1/phi, 1/phi^2, 1/phi^3.'
    };
  }

  function phiCalculator(body) {
    var value = parseFloat(body.value);
    var op = body.operation;
    var result, explanation;
    if (op === 'phi_times') {
      result = value * PHI;
      explanation = value + ' x phi = ' + result;
    } else if (op === 'phi_divide') {
      result = value / PHI;
      explanation = value + ' / phi = ' + result;
    } else if (op === 'phi_power') {
      result = Math.pow(PHI, value);
      explanation = 'phi^' + value + ' = ' + result;
    } else if (op === 'fibonacci_nearest') {
      result = nearestFib(value);
      explanation = 'Nearest Fibonacci number to ' + value + ' is ' + result;
    } else {
      result = value * PHI;
      explanation = value + ' x phi = ' + result;
    }
    return { result: result, explanation: explanation };
  }

  // Route a request URL + parsed body to a local answer, or null to pass through.
  function answer(url, method, body) {
    var path = url.split('?')[0];
    if (path.indexOf('/api/') === -1) return null;
    var tail = path.slice(path.indexOf('/api/'));
    if (method === 'GET' && tail === '/api/phi') {
      return { phi: PHI, phi_inverse: PHI_INV, phi_squared: PHI * PHI, golden_angle: GOLDEN_ANGLE };
    }
    if (method === 'GET' && tail === '/api/e8-symmetry') {
      return { vertices: e8Vertices() };
    }
    if (method === 'POST' && tail === '/api/fibonacci') {
      var count = (body && body.count) || 20;
      var full = fibs(count + 1);
      var sequence = full.slice(0, count);
      // ratios[i] = F(i+1)/F(i); index 0 is never rendered by the page.
      var ratios = sequence.map(function (v, i) {
        if (i === 0) return 0;
        return full[i + 1] / full[i];
      });
      return { sequence: sequence, ratios: ratios };
    }
    if (method === 'POST' && tail === '/api/phi-calculator') {
      return phiCalculator(body || {});
    }
    if (method === 'POST' && tail === '/api/eudaimonia') {
      return eudaimonia(body || {});
    }
    return null;
  }

  function parseBody(raw) {
    if (!raw) return {};
    if (typeof raw === 'string') {
      try { return JSON.parse(raw); } catch (e) { return {}; }
    }
    return {};
  }

  // --- Intercept XMLHttpRequest (the app's HTTP client uses it) ---
  var origOpen = XMLHttpRequest.prototype.open;
  var origSend = XMLHttpRequest.prototype.send;
  XMLHttpRequest.prototype.open = function (method, url) {
    this.__phiMethod = method;
    this.__phiUrl = String(url);
    return origOpen.apply(this, arguments);
  };
  XMLHttpRequest.prototype.send = function (body) {
    var xhr = this;
    var payload = answer(xhr.__phiUrl || '', xhr.__phiMethod || 'GET', parseBody(body));
    if (payload === null) return origSend.apply(this, arguments);
    var text = JSON.stringify(payload);
    function deliver() {
      Object.defineProperty(xhr, 'readyState', { value: 4, configurable: true });
      Object.defineProperty(xhr, 'status', { value: 200, configurable: true });
      Object.defineProperty(xhr, 'statusText', { value: 'OK', configurable: true });
      Object.defineProperty(xhr, 'responseText', { value: text, configurable: true });
      Object.defineProperty(xhr, 'response', { value: text, configurable: true });
      xhr.getResponseHeader = function () { return 'application/json'; };
      xhr.getAllResponseHeaders = function () { return 'content-type: application/json'; };
      var ev;
      if (typeof Event === 'function') {
        ev = new Event('readystatechange');
        xhr.dispatchEvent(ev);
        ev = new Event('load');
        xhr.dispatchEvent(ev);
        ev = new Event('loadend');
        xhr.dispatchEvent(ev);
      }
      if (typeof xhr.onreadystatechange === 'function') xhr.onreadystatechange();
      if (typeof xhr.onload === 'function') xhr.onload();
      if (typeof xhr.onloadend === 'function') xhr.onloadend();
    }
    setTimeout(deliver, 0);
  };

  // --- Intercept fetch as well, same routes only ---
  if (typeof window.fetch === 'function') {
    var origFetch = window.fetch;
    window.fetch = function (input, init) {
      var url = typeof input === 'string' ? input : (input && input.url) || '';
      var method = (init && init.method) || 'GET';
      var payload = answer(url, method, parseBody(init && init.body));
      if (payload === null) return origFetch.apply(this, arguments);
      return Promise.resolve(new Response(JSON.stringify(payload), {
        status: 200,
        headers: { 'Content-Type': 'application/json' }
      }));
    };
  }
})();
