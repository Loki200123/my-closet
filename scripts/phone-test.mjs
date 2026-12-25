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
const ok = (name, pass, more = '') => { console.log(`${pass ? 'PASS' : 'FAIL'}  ${name} ${more}`); if (!pass) process.exitCode = 1; };
const start = async () => { sh(`adb shell am start -W -n ${ID}/.MainActivity`); await connect(); await js(`for(let i=0;i<80&&!document.querySelector('.pick');i++)await wait(250);await wait(1500)`); };
try {
  sh('adb install -r my-closet.apk'); await start();
  ok('opens with the closet', (await js(`return document.querySelectorAll('.pick').length`)) >= 15);
  console.log('INFO ', await js(`return navigator.userAgent+' | '+innerWidth+'x'+innerHeight+' | top inset '+getComputedStyle(document.body).paddingTop+' | overflow '+(document.documentElement.scrollWidth-innerWidth)`));
  ok('native plugins are ready', await js(`return document.documentElement.classList.contains('phone')&&!$('pic').hidden`));
  shot('1-open');
  ok('tapping wears a piece and the layer arrows move it', await js(`const names=()=>[...document.querySelectorAll('#layers .nm')].map(e=>e.textContent),tap=()=>document.querySelector('[data-id=s-leather]').click();tap();const a=names();document.querySelector('#layers [title="Move back"]').click();const b=names();tap();return a[0]==='Black leather jacket'&&b[1]===a[0]&&b[0]===a[1]&&!names().includes(a[0])`));
  await js(`const b=await(await fetch('jeans.webp')).blob(),t=new DataTransfer();t.items.add(new File([b],'test.webp',{type:'image/webp'}));$('file').files=t.files;$('file').dispatchEvent(new Event('change'));for(let i=0;i<60&&!$('dlg').open;i++)await wait(200);await wait(900)`);
  shot('2-add'); ok('a new photo opens in the editor', await js(`return $('dlg').open&&!$('ok').disabled`));
  await js(`$('fn').value='Phone test pants';$('ok').click();await wait(1500)`);
  sh(`adb shell am force-stop ${ID}`); await wait(1500); await start();
  ok('the piece is still there after closing the app', await js(`return [...document.querySelectorAll('.ed')].some(e=>e.textContent==='Phone test pants')`));
  const foc=()=>sh('adb shell dumpsys window | grep -E "mCurrentFocus|mFocusedApp|imeInputTarget"').trim().replace(/\s+/g,' ');
  await js(`window.capacitorExports.registerPlugin('App').addListener('backButton',()=>{window.__b=(window.__b||0)+1})`);
  await js(`$('bk').click();await wait(400)`); console.log('DIAG before', foc());
  for (let n = 1; n <= 3; n++) { sh('adb shell input keyevent 4'); await wait(2500); console.log('DIAG press', n, await js(`return 'open='+$('bkD').open+' events='+(window.__b||0)+' scroll='+scrollY+' active='+document.activeElement?.id+' vis='+document.visibilityState`), foc()); }
  console.log('DIAG log', sh('adb logcat -d -t 400 | grep -iE "ANR|not responding|Back|Capacitor|InputDispatcher" | tail -40'));
  await js(`$('bk').click();await wait(300);$('bkOut').click()`); await wait(7000); shot('3-backup');
  const top = sh('adb shell dumpsys activity activities').match(/(?:topResumedActivity|ResumedActivity).*/g)?.join(' ') || '';
  ok('backup opens the Android share sheet', /chooser|resolver|intentresolver/i.test(top), top.slice(0, 140));
  sh('adb shell input keyevent 4'); await wait(1500);
  ok('no errors in the app', !errors.length, errors.join(' | ').slice(0, 600));
} catch (e) { console.log('FAIL ', e.message); try { shot('fail'); console.log(sh('adb logcat -d -t 200 *:E').slice(-4000)); } catch {} process.exitCode = 1; }
ws?.close();
