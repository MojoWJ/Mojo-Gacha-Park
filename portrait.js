(()=>{
const $=id=>document.getElementById(id),scene=$('portraitScene'),tip=$('stepTip'),arrow=$('stepArrow');let step='coin';
const labels={coin:'领取扭蛋币',insert:'点这里投币',turn:'点击旋钮 ↻',waiting:'正在出蛋…',capsule:'点击扭蛋，打开惊喜'};
window.updateGameGuide=({phase,coin,pending})=>{
 step=phase==='turning'?'waiting':phase==='ready'?'capsule':coin==='held'?'insert':coin==='inserted'?'turn':'coin';
 scene.dataset.step=step;
 if(pending&&window.PRIZES){const p=window.PRIZES.find(p=>p.id===pending);if(p)$('capsuleMotion').innerHTML=capsuleTag(p);}tip.textContent=labels[step];tip.disabled=step==='waiting';
 $('pickCoin').disabled=step!=='coin';$('takeCapsule').hidden=step!=='capsule';
 $('turnCoin').disabled=!['insert','turn'].includes(step);
 tip.style.left=step==='coin'?'44%':'43%';tip.style.top=step==='coin'?'56.4%':step==='capsule'?'76%':'61%';
 arrow.hidden=step==='waiting';
 requestAnimationFrame(placeArrow);
 $('turnCoin').setAttribute('aria-label',step==='insert'?'将扭蛋币投入旋钮':'转动旋钮一圈');
};
function placeArrow(){
 const r=scene.getBoundingClientRect(),t=tip.getBoundingClientRect();
 if(!r.width||!r.height)return;
 arrow.setAttribute('viewBox',`0 0 ${r.width} ${r.height}`);
 const end={x:r.width*(step==='coin'?.582:.392),y:r.height*(step==='coin'?.591:step==='capsule'?.756:.61)};
 let a,b;
 if(step==='coin'){
 const x=Math.max(t.left-r.left+12,Math.min(end.x-8,t.right-r.left-12));
 a={x:x-5,y:t.bottom-r.top-1};b={x:x+5,y:a.y};
 }else{
 const y=Math.max(t.top-r.top+9,Math.min(end.y,t.bottom-r.top-9));
 a={x:t.left-r.left+1,y:y-5};b={x:a.x,y:y+5};
 }
 $('stepArrowPath').setAttribute('d',`M ${a.x} ${a.y} L ${end.x} ${end.y} L ${b.x} ${b.y}`);
}
window.addEventListener('resize',()=>requestAnimationFrame(placeArrow));
if(window.ResizeObserver)new ResizeObserver(()=>requestAnimationFrame(placeArrow)).observe(scene);
$('pickCoin').onclick=()=>$('coinBtn').click();
$('turnCoin').onclick=()=>{if(step==='insert')$('coinSlot').click();else if(step==='turn')$('knob').click();};
$('takeCapsule').onclick=()=>$('hatch').click();
tip.onclick=()=>{if(step==='coin')$('pickCoin').click();else if(step==='capsule')$('takeCapsule').click();else $('turnCoin').click();};
window.animatePortraitTurn=()=>{$('visualKnob').animate([{transform:'rotate(0deg)'},{transform:'rotate(360deg)'}],{duration:1000,easing:'ease-in-out'});};
$('viewPoster').onclick=()=>$('posterDialog').showModal();$('closePoster').onclick=()=>$('posterDialog').close();
$('posterDialog').addEventListener('click',e=>{if(e.target!==$('posterDialog'))return;const r=e.target.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)e.target.close();});
function capsuleTag(p){return `<span class="tag-card" style="--tag-color:${p.color};--tag-accent:${p.accent}"><svg viewBox="0 0 100 140" preserveAspectRatio="none" aria-hidden="true"><path d="M0 58 Q50 68 100 58 L100 100 Q50 110 0 100Z" fill="#fff5"/><path d="M4 61 Q50 70 96 61 M4 97 Q50 106 96 97" fill="none" stroke="#59626455" stroke-width="1" stroke-dasharray="2 2"/><text x="50" y="61" text-anchor="middle" textLength="88" lengthAdjust="spacingAndGlyphs" fill="${p.accent}" font-family="Arial,sans-serif" font-size="60" font-weight="950">STAYREAL</text><text x="12" y="89" fill="${p.accent}" font-family="Arial,sans-serif" font-size="8" font-weight="600">NAME</text><path d="M5 10 Q50 0 95 10 M5 130 Q50 139 95 130" fill="none" stroke="#0002" stroke-width="4"/></svg></span>`;}
window.addEventListener('DOMContentLoaded',()=>{
 const chamber=$('ballChamber');
 for(let i=0;i<26;i++){
 const p=window.PRIZES[i%6],ball=document.createElement('span');ball.className='portrait-ball';
 const row=Math.floor(i/7),col=i%7;
 ball.style.cssText=`left:${8+col*11.5+(row%2)*3}%;top:${65+row*5.5}%;--spin:${i*61%180-90}deg;--shift:${i%2?7:-7}px;--delay:-${i*.09}s`;
 ball.innerHTML=capsuleTag(p);chamber.append(ball);
 }
});
// Warm each small prize image so opening a capsule does not start a cold download.
window.addEventListener('load',()=>{let i=0;function next(){const p=window.PRIZES?.[i++];if(!p)return;const im=new Image();im.onload=im.onerror=()=>setTimeout(next,150);im.src=p.image;}setTimeout(next,500);});
})();
