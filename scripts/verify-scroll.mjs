import { spawn } from 'node:child_process';
import { mkdtemp, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { setTimeout as wait } from 'node:timers/promises';
import assert from 'node:assert/strict';

const profile = await mkdtemp(join(tmpdir(), 'portfolio-chrome-'));
const server = spawn(process.execPath, ['node_modules/vite/bin/vite.js', '--host', '127.0.0.1', '--port', '5174', '--strictPort'], { stdio: ['ignore', 'pipe', 'pipe'] });
let serverOutput = '';
server.stdout.on('data', chunk => { serverOutput += chunk.toString(); });
server.stderr.on('data', chunk => { serverOutput += chunk.toString(); });
const chrome = spawn(process.env.CHROME_PATH || 'C:/Program Files/Google/Chrome/Application/chrome.exe', [
  '--headless=new', '--no-first-run', '--no-default-browser-check', '--disable-background-networking',
  '--remote-debugging-port=0', '--user-data-dir=' + profile, 'about:blank',
], { stdio: ['ignore', 'ignore', 'pipe'] });
let socket;
try {
  let endpoint = '';
  chrome.stderr.on('data', chunk => { endpoint += chunk.toString(); });
  for (let i = 0; i < 100 && !endpoint.includes('DevTools listening on'); i++) await wait(100);
  const port = endpoint.match(/DevTools listening on ws:\/\/127\.0\.0\.1:(\d+)/)?.[1];
  if (!port) throw Error('Chrome did not start: ' + endpoint.slice(-1500));
  let serverReady = false;
  for (let i = 0; i < 300; i++) {
    try { if ((await fetch('http://127.0.0.1:5174')).ok) { serverReady = true; break; } } catch {}
    if (server.exitCode !== null) break;
    await wait(100);
  }
  if (!serverReady) throw Error('Vite did not start: ' + serverOutput);
  const pages = await (await fetch('http://127.0.0.1:' + port + '/json/list')).json();
  socket = new WebSocket(pages.find(p => p.type === 'page').webSocketDebuggerUrl);
  await new Promise((resolve, reject) => { socket.onopen = resolve; socket.onerror = reject; });
  let id = 0;
  const pending = new Map();
  const errors = [];
  socket.onmessage = ({ data }) => {
    const msg = JSON.parse(data);
    if (msg.id) {
      const entry = pending.get(msg.id);
      if (entry) {
        pending.delete(msg.id);
        if (msg.error) entry.reject(msg.error);
        else entry.resolve(msg.result);
      }
    } else if (msg.method === 'Runtime.exceptionThrown') errors.push(msg.params.exceptionDetails.text + ': ' + (msg.params.exceptionDetails.exception?.description || ''));
    else if (msg.method === 'Runtime.consoleAPICalled' && msg.params.type === 'error') errors.push(msg.params.args.map(a => a.description || a.value).join(' '));
    else if (msg.method === 'Log.entryAdded' && msg.params.entry.level === 'error') errors.push(msg.params.entry.text + ' ' + msg.params.entry.url);
  };
  const send = (method, params = {}) => new Promise((resolve, reject) => {
    const n = ++id; pending.set(n, { resolve, reject }); socket.send(JSON.stringify({ id: n, method, params }));
  });
  const evaluate = async expression => {
    const result = await send('Runtime.evaluate', { expression, returnByValue: true, awaitPromise: true });
    if (result.exceptionDetails) throw Error(result.exceptionDetails.text);
    return result.result.value;
  };
  await send('Runtime.enable'); await send('Page.enable'); await send('Log.enable');
  await send('Emulation.setDeviceMetricsOverride', { width: 1440, height: 900, deviceScaleFactor: 1, mobile: false });
  await send('Page.navigate', { url: 'http://127.0.0.1:5174/' });
  for (let i = 0; i < 75; i++) {
    if (await evaluate("!!document.querySelector('#contact') && !!document.querySelector('.pin-spacer')")) break;
    await wait(200);
  }
  await wait(1200);
  if (!(await evaluate("!!document.querySelector('#contact')"))) {
    throw Error('Page failed to render: ' + JSON.stringify(errors) + ' ' + await evaluate('document.body.innerText.slice(0, 1000)'));
  }
  const state = () => evaluate(`(() => {
    const rect = s => { const e = document.querySelector(s); if (!e) return null; const r = e.getBoundingClientRect(); const c = getComputedStyle(e); const exit = e.querySelector('[data-st-exit]'); const x = exit && getComputedStyle(exit); const opacity = Number((Number(c.opacity) * Number(x?.opacity ?? 1)).toFixed(4)); return [Math.round(r.top), Math.round(r.height), String(opacity), c.visibility === 'hidden' || x?.visibility === 'hidden' ? 'hidden' : 'visible']; };
    return { y: Math.round(scrollY), h: innerHeight, about: rect('#about [data-dissolve-content]'), work: rect('[data-cube-stage]'), rotor: document.querySelector('[data-cube-rotor]')?.style.transform, active: document.querySelector('[data-cube-track] [aria-current]')?.getAttribute('aria-label'), toolkit: rect('#toolkit [data-dissolve-content]'), experience: rect('#experience [data-dissolve-content]'), contact: rect('#contact [data-dissolve-content]'), pins: document.querySelectorAll('.pin-spacer:has([data-cube-stage])').length };
  })()`);
  const go = async (expr, delay = 1300) => { await evaluate('window.scrollTo({top:' + expr + ',behavior:"instant"})'); await wait(delay); console.log(JSON.stringify(await state())); };
  const pos = s => `(scrollY+document.querySelector('${s}').getBoundingClientRect().top)`;
  console.log('Initial', await state());
  await send('Input.dispatchMouseEvent', { type: 'mouseWheel', x: 700, y: 450, deltaY: 500, deltaX: 0 });
  await wait(600);
  console.log('Wheel from hero', await state());
  assert.ok((await state()).y > 0, 'Wheel should scroll the hero');
  for (let i = 0; i < 3; i++) {
    await send('Input.dispatchMouseEvent', { type: 'mouseWheel', x: 700, y: 450, deltaY: 450, deltaX: 0 });
    await wait(450);
  }
  console.log('Slow wheel into About', await state());
  const handoffPhase = async (progress) => {
    await evaluate(`(() => {
      const t = document.querySelector('[data-hero-handoff]');
      window.scrollTo({ top: scrollY + t.getBoundingClientRect().top + (t.offsetHeight - innerHeight) * ${progress}, behavior: 'instant' });
    })()`);
    await wait(2200);
    return evaluate("Object.fromEntries(['hero-portrait','hero-copy','about-header','about-bio','about-education','about-credentials'].map(k => [k, Number(getComputedStyle(document.querySelector('[data-' + k + ']')).opacity)]))");
  };
  const earlyHandoff = await handoffPhase(0.72);
  assert.ok(earlyHandoff['hero-portrait'] > 0 && earlyHandoff['hero-portrait'] < 1 && earlyHandoff['about-header'] === 0, 'Portrait should exit first');
  const stageTop = await evaluate("document.querySelector('[data-hero-stage]').getBoundingClientRect().top");
  assert.ok(Math.abs(stageTop) < 2, 'Hero stage should remain pinned during the zoom');
  const middleHandoff = await handoffPhase(0.85);
  assert.ok(middleHandoff['hero-portrait'] === 0 && middleHandoff['about-header'] > 0, 'Header should follow portrait');
  const boxPhase = async (progress) => {
    await evaluate(`(() => {
      const body = document.querySelector('[data-about-body]');
      window.scrollTo({ top: scrollY + body.getBoundingClientRect().top - innerHeight * (0.88 - 0.56 * ${progress}), behavior: 'instant' });
    })()`);
    await wait(2200);
    return evaluate("Array.from(document.querySelectorAll('[data-about-box]')).map(e => Number(getComputedStyle(e).opacity))");
  };
  const earlyBoxes = await boxPhase(0.15);
  assert.ok(earlyBoxes[0] > earlyBoxes[1] && earlyBoxes[1] === 0 && earlyBoxes[2] === 0, 'Bio should reveal first');
  const middleBoxes = await boxPhase(0.55);
  assert.ok(middleBoxes[0] > middleBoxes[1] && middleBoxes[1] > middleBoxes[2], 'Boxes should be staggered');
  const fullBoxes = await boxPhase(1.01);
  assert.ok(fullBoxes.every(value => value === 1), 'All boxes should be visible at the end');
  const reversedBoxes = await boxPhase(0.15);
  assert.ok(Math.abs(reversedBoxes[0] - earlyBoxes[0]) < 0.03 && reversedBoxes[2] === 0, 'Box reveal should reverse on scroll up');
  const finishedHandoff = await handoffPhase(1);
  assert.ok(finishedHandoff['about-header'] === 1 && finishedHandoff['about-bio'] === 1 && finishedHandoff['about-education'] === 1 && finishedHandoff['about-credentials'] === 1, 'Header and cards should remain visible after unpin');
  const afterHandoff = await handoffPhase(1.2);
  assert.equal(afterHandoff['about-credentials'], 1, 'Cards should remain visible on further scroll');
  await send('Input.dispatchMouseEvent', { type: 'mouseWheel', x: 700, y: 450, deltaY: 9000, deltaX: 0 });
  await wait(1500);
  const fastDown = await state();
  console.log('Fast wheel downward', fastDown);
  assert.equal(fastDown.contact[2], '1', 'Contact should remain visible at the bottom');
  await go(pos('#about'));
  await go(pos('#about') + '-innerHeight*0.3');
  for (const n of [0, 1, 2, 3, 4]) await go(pos('[data-cube-track]') + '+innerHeight*' + n);
  assert.equal((await state()).pins, 1, 'Desktop showcase should have one pin');
  for (const s of ['#toolkit', '#experience', '#contact', '#about']) {
    await go(pos(s), 2500);
    const key = s.slice(1);
    assert.equal((await state())[key][2], '1', key + ' should be visible in the viewport');
    if (key === 'toolkit') {
      const cardsVisible = await evaluate("Array.from(document.querySelectorAll('#toolkit [data-st-card]')).every(e => getComputedStyle(e).opacity === '1')");
      assert.ok(cardsVisible, 'Toolkit cards should finish their stagger at the anchor');
    }
  }
  await send('Page.navigate', { url: 'http://127.0.0.1:5174/?deep=1#experience' }); await wait(5000);
  console.log('Direct deep link', await state());
  await send('Page.reload'); await wait(5000);
  const reloaded = await state();
  console.log('Deep reload', reloaded);
  assert.ok(Math.abs(reloaded.experience[0]) < 250 && reloaded.experience[2] === '1', 'Deep link should land on visible experience');
  const lastFace = await evaluate("Array.from(document.querySelectorAll('[data-cube-track] button[aria-label^=Show]')).at(-1)?.getAttribute('aria-label')");
  assert.equal(reloaded.active, lastFace, 'Active cube face should match restored scroll');
  await send('Input.dispatchMouseEvent', { type: 'mouseWheel', x: 700, y: 450, deltaY: -9000, deltaX: 0 });
  await wait(1500);
  console.log('Fast wheel upward', await state());
  await send('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-reduced-motion', value: 'reduce' }] });
  await send('Page.reload'); await wait(2000);
  const reduced = await state();
  console.log('Reduced motion', reduced);
  assert.equal(reduced.pins, 0, 'Reduced motion should use the static showcase');
  assert.equal(reduced.experience[2], '1', 'Reduced motion content should be visible');
  console.log('Console errors', errors);
  if (errors.length) process.exitCode = 1;
} finally {
  socket?.close(); chrome.kill(); server.kill();
  await wait(500);
  assert.equal(dirname(resolve(profile)), resolve(tmpdir()), 'Only remove the temporary Chrome profile');
  await rm(profile, { recursive: true, force: true, maxRetries: 5, retryDelay: 300 }).catch(() => {});
}
