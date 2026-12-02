// Runs the topographic background (topo.js topoCore) on an OffscreenCanvas, off the page's main thread (3 Dec 2026).
import { topoCore } from './topo.js';
let api = null, css = [1, 1, 1];
const raf = self.requestAnimationFrame ? (f) => self.requestAnimationFrame(f) : (f) => setTimeout(() => f(performance.now()), 33);
const caf = self.cancelAnimationFrame ? (r) => self.cancelAnimationFrame(r) : (r) => clearTimeout(r);
self.onmessage = ({ data: { k, v, canvas, opts, css: c } }) => {
  if (k === 'init') {
    css = c; const gl = canvas.getContext('webgl', { antialias: false, alpha: false, premultipliedAlpha: false });
    if (!gl || !gl.getExtension('OES_standard_derivatives')) return;
    api = topoCore(canvas, opts, { css: () => css, raf, caf, gl }); return;
  }
  if (!api) return;
  if (k === 'css') { css = v; api.resize(); }
  else if (k === 'visible') api.setVisible(v);
  else if (k === 'paused') api.setPaused(v);
  else if (k === 'mode') api.setMode(v);
  else if (k === 'scroll') api.setScroll(v);
  else if (k === 'scale') api.setScale(v);
  else if (k === 'stop') api.stop();
};
