// Udta Teer: premium UI add-on. Gameplay code ko nahi chhedta.
(() => {
const css = document.createElement("style");
css.textContent = `
button{-webkit-tap-highlight-color:transparent;transition:scale .35s cubic-bezier(.34,1.8,.5,1),filter .2s}
button:active{scale:.91;filter:brightness(1.15);transition-duration:.08s}
button:focus-visible{outline:4px solid #fff;outline-offset:3px}
button:disabled{filter:grayscale(1) brightness(.8);opacity:.65;pointer-events:none}
@media(hover:hover){button:hover{scale:1.05;filter:drop-shadow(0 0 10px #ffd23f)}}
#go{overflow:hidden}
#go::before{content:"";position:absolute;top:0;bottom:0;width:40px;left:-70px;background:#fff8;transform:skewX(-20deg);animation:shine 2.6s infinite}
@keyframes shine{40%,100%{left:120%}}
#title{animation:float 2s ease-in-out infinite alternate}
@keyframes float{to{margin-top:8px}}
#panel,#tap{animation:fadeIn .35s}
@keyframes fadeIn{from{opacity:0}}
#modal>*{animation:popIn .4s cubic-bezier(.34,1.5,.5,1) backwards}
#modal>:nth-child(2){animation-delay:.05s}#modal>:nth-child(3){animation-delay:.1s}
#modal>:nth-child(4){animation-delay:.15s}#modal>:nth-child(n+5){animation-delay:.2s}
@keyframes popIn{from{opacity:0;scale:.7}}
.rip{position:fixed;z-index:98;width:24px;height:24px;margin:-12px;border-radius:50%;border:3px solid #fff;pointer-events:none}
/* index.html ke andar extra <style> tag ki wajah se ye 2 rules kaam nahi kar rahe the */
#modal.show{padding:10px!important;gap:6px!important;background:linear-gradient(#5cc8ffaa,#0000 18%,#0000 48%,#1266c9 60%)!important}
#panel:has(.stats) #nav button:nth-child(1),#panel:has(.stats) #nav button:nth-child(2){display:none}
@media(prefers-reduced-motion:reduce){#title,#go,#go::before,#panel,#tap,#modal,#modal>*{animation:none!important}button{transition:none}.rip{display:none}}
`;
document.head.append(css);

// tap par ripple
addEventListener("pointerdown", e => {
  if (!e.target.closest("button:not(:disabled)")) return;
  const r = document.createElement("div");
  r.className = "rip"; r.style.left = e.clientX + "px"; r.style.top = e.clientY + "px";
  document.body.append(r);
  r.animate([{scale:.4, opacity:1}, {scale:4, opacity:0}], {duration:420, easing:"ease-out"}).onfinish = () => r.remove();
}, true);

// click sound + halka vibration (mute button ka icon dekhkar)
let ac;
addEventListener("click", e => {
  if (!e.target.closest("button")) return;
  if (document.getElementById("mute")?.textContent.includes("🔇")) return;
  const A = window.AudioContext || window.webkitAudioContext;
  if (!A) return;
  ac = ac || new A(); ac.resume();
  const o = ac.createOscillator(), g = ac.createGain(), t = ac.currentTime;
  o.frequency.setValueAtTime(520, t); o.frequency.exponentialRampToValueAtTime(880, t + .07);
  g.gain.setValueAtTime(.12, t); g.gain.exponentialRampToValueAtTime(.001, t + .1);
  o.connect(g).connect(ac.destination); o.start(t); o.stop(t + .1);
  navigator.vibrate?.(10);
}, true);

// coin milne par counter uchhalta hai
const coins = document.getElementById("coins");
if (coins) {
  let last = coins.textContent;
  new MutationObserver(() => {
    if (coins.textContent === last) return;
    last = coins.textContent;
    if (!matchMedia("(prefers-reduced-motion:reduce)").matches)
      coins.animate([{scale:1}, {scale:1.3}, {scale:1}], {duration:250});
  }).observe(coins, {childList:true, characterData:true, subtree:true});
}
})();
