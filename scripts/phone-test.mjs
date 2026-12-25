// Installs the APK on the running emulator and uses the app like a person would.
import { execSync } from 'node:child_process';
import { writeFileSync } from 'node:fs';
const ID = 'com.klein.mycloset', sh = (c, o = {}) => execSync(c, { encoding: 'utf8', maxBuffer: 5e7, ...o }), wait = ms => new Promise(r => setTimeout(r, ms));
const shot = n => writeFileSync(n + '.png', execSync('adb exec-out screencap -p', { maxBuffer: 5e7 }));
let ws, id = 0; const calls = new Map(), errors = [];
async function connect() {
  for (let i = 0; i < 60; i++) {
    try {
      const pid = sh(`adb shell pidof ${ID}`).trim();
      sh(`adb forward tcp:9333 localabstract:webview_devtools_remote_${pid}`);
      const page = (await (await fetch('http://127.0.0.1:9333/json')).json()).find(p => p.url.startsWith('https://localhost'));
      if (page) {
        ws = new WebSocket(page.webSocketDebuggerUrl); await new Promise((r, j) => { ws.onopen = r; ws.onerror = j; });
        ws.onmessage = m => { const d = JSON.parse(m.data); if (d.id) { calls.get(d.id)?.(d); calls.delete(d.id); } else if (d.method === 'Runtime.exceptionThrown') errors.push(d.params.exceptionDetails.exception?.description || d.params.exceptionDetails.text); };
        await send('Runtime.enable'); return;
      }
    } catch {}
    await wait(1000);
  }
  throw Error('The app did not open');
}
const send = (method, params = {}) => new Promise(r => { calls.set(++id, r); ws.send(JSON.stringify({ id, method, params })); });
const js = async e => { const d = await send('Runtime.evaluate', { expression: `(async()=>{const $=i=>document.getElementById(i),wait=ms=>new Promise(r=>setTimeout(r,ms));${e}})()`, awaitPromise: true, returnByValue: true, userGesture: true }); if (d.result.exceptionDetails) throw Error(d.result.exceptionDetails.exception?.description); return d.result.result.value; };
const focus = () => sh('adb shell dumpsys window').match(/mCurrentFocus=.*/)?.[0].trim() || '';
// The emulator's own home screen can hang and put a "not responding" box over the app, which swallows key presses. Close it, but never one about our app.
const clearBox = async () => { for (let i = 0; i < 10; i++) { const f = focus(), who = f.match(/Not Responding: ([\w.]+)/)?.[1]; if (f.includes(ID + '/')) return f; if (who && who !== ID) { console.log('NOTE  closing a box about', who); sh(`adb shell am force-stop ${who}`); } await wait(1000); } return focus(); };
const ok = (name, pass, more = '') => { console.log(`${pass ? 'PASS' : 'FAIL'}  ${name} ${more}`); if (!pass) process.exitCode = 1; };
const start = async () => { sh(`adb shell am start -W -n ${ID}/.MainActivity`); await connect(); await js(`for(let i=0;i<80&&!document.querySelector('.pick');i++)await wait(250);await wait(1500)`); };
try {
  sh('adb install -r my-closet.apk'); await start();
  ok('opens with the closet', (await js(`return document.querySelectorAll('.pick').length`)) >= 15);
  console.log('INFO ', await js(`return navigator.userAgent+' | '+innerWidth+'x'+innerHeight+' | top inset '+getComputedStyle(document.body).paddingTop+' | overflow '+(document.documentElement.scrollWidth-innerWidth)`));
  ok('native plugins are ready', await js(`return document.documentElement.classList.contains('phone')&&!$('pic').hidden`));
  shot('1-open');
  ok('tapping a piece wears it', await js(`document.querySelector('.pick[data-id=s-leather]').click();await wait(300);return document.querySelector('#layers .nm').textContent==='Black leather jacket'`));
  await js(`$('viewM').click();await wait(500)`);
  ok('the mannequin wears the outfit', await js(`return !$('doll').hidden&&document.querySelectorAll('.garment').length>=4`)); shot('1b-mannequin');
  // a real finger drag on the handle, so touch-action and pointer events are tested in the WebView
  const g = await js(`const g=document.querySelector('#layers .grip');g.scrollIntoView({block:'center'});await wait(400);const r=g.getBoundingClientRect();return[r.x+r.width/2,r.y+r.height/2]`);
  const touch = (type, y) => send('Input.dispatchTouchEvent', { type, touchPoints: type === 'touchEnd' ? [] : [{ x: g[0], y }] });
  await touch('touchStart', g[1]); for (let k = 1; k <= 12; k++) { await touch('touchMove', g[1] + k * 6); await wait(20); } await touch('touchEnd'); await wait(400);
  ok('dragging a layer moves it back and saves', await js(`return document.querySelectorAll('#layers .nm')[1].textContent==='Black leather jacket'&&JSON.parse(localStorage.getItem('fb-board')).at(-2).id==='s-leather'`));
  await js(`$('viewF').click();document.querySelector('[data-id=s-leather].pick').click();await wait(300)`);
  await js(`const b=await(await fetch('jeans.webp')).blob(),t=new DataTransfer();t.items.add(new File([b],'test.webp',{type:'image/webp'}));$('file').files=t.files;$('file').dispatchEvent(new Event('change'));for(let i=0;i<60&&!$('dlg').open;i++)await wait(200);await wait(900)`);
  shot('2-add'); ok('a new photo opens in the editor', await js(`return $('dlg').open&&!$('ok').disabled`));
  await js(`$('fn').value='Phone test pants';$('ok').click();await wait(1500)`);
  sh(`adb shell am force-stop ${ID}`); await wait(1500); await start();
  ok('the piece is still there after closing the app', await js(`return [...document.querySelectorAll('.ed')].some(e=>e.textContent==='Phone test pants')`));
  const front = await clearBox(); await js(`$('bk').click();await wait(400)`); sh('adb shell input keyevent 4');
  // a slow emulator can take a few seconds to deliver the key
  const shut = await js(`const t=Date.now();while($('bkD').open&&Date.now()-t<10000)await wait(100);return $('bkD').open?-1:Date.now()-t`);
  ok('the back button closes a window', shut >= 0, `after ${shut} ms, in front: ${front}`); if (shut < 0) shot('back-failed');
  await js(`$('bk').click();await wait(300);$('bkOut').click()`); await wait(7000); shot('3-backup');
  const top = sh('adb shell dumpsys activity activities').match(/(?:topResumedActivity|ResumedActivity).*/g)?.join(' ') || '';
  ok('backup opens the Android share sheet', /chooser|resolver|intentresolver/i.test(top), top.slice(0, 140));
  sh('adb shell input keyevent 4'); await wait(1500);
  ok('no errors in the app', !errors.length, errors.join(' | ').slice(0, 600));
} catch (e) { console.log('FAIL ', e.message); try { shot('fail'); console.log(sh('adb logcat -d -t 200 *:E').slice(-4000)); } catch {} process.exitCode = 1; }
ws?.close();
