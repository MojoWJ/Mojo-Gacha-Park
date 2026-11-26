(()=>{'use strict';
const $=id=>document.getElementById(id),KEY='capsule-landscape-preview-v1';let state={counts:{},total:0,pending:null,coin:'none'},phase='idle',sound=false,audio;
try{const s=JSON.parse(localStorage.getItem(KEY));if(s&&s.counts&&typeof s.counts==='object'){for(const p of PRIZES)state.counts[p.id]=Math.max(0,Math.floor(Number(s.counts[p.id])||0));state.total=Object.values(state.counts).reduce((a,b)=>a+b,0);state.pending=PRIZES.some(p=>p.id===s.pending)?s.pending:null;state.coin=['held','inserted'].includes(s.coin)?s.coin:'none';}}catch{}
function save(){try{localStorage.setItem(KEY,JSON.stringify(state));}catch{$('saveStatus').textContent='浏览器未允许存档，本次可继续试玩';$('saveStatus').hidden=false;}}
function tone(f=520){if(!sound)return;try{audio??=new(window.AudioContext||window.webkitAudioContext)();audio.resume();const o=audio.createOscillator(),g=audio.createGain();o.type='sine';o.frequency.setValueAtTime(f,audio.currentTime);g.gain.setValueAtTime(.06,audio.currentTime);g.gain.exponentialRampToValueAtTime(.001,audio.currentTime+.2);o.connect(g).connect(audio.destination);o.start();o.stop(audio.currentTime+.21);}catch{}}
for(let i=0;i<26;i++){const row=Math.floor(i/7),col=i%7,p=PRIZES[i%PRIZES.length],b=document.createElement('div');b.className='capsule';b.style.cssText=`left:${15+col*44+(row%2)*13}px;top:${210+row*31}px;--r:${i*51}deg;--dx:${i%2?16:-16}px;--delay:-${i*.07}s;--tag-bg:${p.color};--tag-ink:${p.accent}`;b.innerHTML='<i class="capsule-content">STAYREAL</i>';$('balls').append(b);}
function coinUI(){
const offering=phase==='idle'&&state.coin==='none';
$('staffImage').src=offering?'assets/coin-staff.webp':'assets/coin-staff-idle.webp';
$('staffImage').alt=offering?'举着银色扭蛋币的女生店员':'双手自然下垂、已递出扭蛋币的女生店员';
$('coinBtn').disabled=phase!=='idle'||state.coin==='inserted';$('coinBtn').draggable=phase==='idle'&&state.coin==='held';
$('coinLabel').textContent=phase==='turning'?'正在出蛋…':phase==='ready'?'点击扭蛋查看惊喜':state.coin==='none'?'领取一枚扭蛋币':state.coin==='held'?'点击扭蛋机金属旋钮上的投币口':'点击旋钮转一圈';
$('coinSlot').disabled=phase!=='idle'||state.coin!=='held';$('coinSlot').classList.toggle('accepting',phase==='idle'&&state.coin==='held');$('coinSlot').classList.toggle('loaded',state.coin==='inserted');
$('coinBtn').classList.toggle('held',state.coin==='held');
window.updateGameGuide?.({phase,coin:state.coin,pending:state.pending});
if(phase==='idle'){$('knob').disabled=false;}
}
function collectCoin(){if(phase!=='idle'||state.coin!=='none')return;state.coin='held';save();coinUI();tone(640);}
function insertCoin(){if(phase!=='idle'||state.coin!=='held')return;state.coin='inserted';save();coinUI();tone(700);}
function choose(){return PRIZES[Math.floor(Math.random()*PRIZES.length)];}
function styleCapsule(id){const p=PRIZES.find(p=>p.id===state.pending);if(p)$(id).style.cssText=`--tag-bg:${p.color};--tag-ink:${p.accent}`;}
function ready(){phase='ready';coinUI();styleCapsule('dropBall');$('dropBall').innerHTML='<i class="capsule-content">STAYREAL</i>';$('machine').classList.remove('mixing');$('hatch').classList.add('ready');$('hatch').disabled=false;tone(760);}
function draw(){if(phase!=='idle')return;if(state.coin!=='inserted'){coinUI();return;}phase='turning';state.pending=choose().id;state.coin='none';save();coinUI();$('knob').disabled=true;$('machine').classList.add('mixing');window.animatePortraitTurn?.();$('knobAssembly').animate([{transform:'rotate(0deg)'},{transform:'rotate(360deg)'}],{duration:1000,easing:'ease-in-out',fill:'none'});tone(380);setTimeout(()=>tone(460),350);setTimeout(ready,1500);}
function take(){if(phase!=='ready')return;phase='opening';open();$('reveal').showModal();}
function update(){let n=PRIZES.filter(p=>state.counts[p.id]>0).length;$('count').textContent=`${n} / ${PRIZES.length}`;$('galleryCount').textContent=`${n} / ${PRIZES.length}`;$('progress').style.width=`${n/PRIZES.length*100}%`;$('total').textContent=`已开启 ${state.total} 颗扭蛋 · ${n===PRIZES.length?'六款已集齐！':'每款概率 1/6 · 重复款保留数量'}`;$('grid').innerHTML=PRIZES.map(p=>{let c=state.counts[p.id]||0;return `<article class="card ${c?'':'locked'}"><span class="qty">${c?'× '+c:'未遇见'}</span>${prizeArt(p)}<h3>${p.name}</h3><small>概率 1/6 · 约16.67%</small></article>`}).join('');}
function open(){if(phase!=='opening'||!state.pending)return;const p=PRIZES.find(p=>p.id===state.pending),fresh=!state.counts[p.id];state.counts[p.id]=(state.counts[p.id]||0)+1;state.total++;state.pending=null;save();phase='revealed';update();tone(880);setTimeout(()=>tone(1100),140);$('revealContent').innerHTML=`<small>${fresh?'首次收集':'再次抽中'}</small><div class="prize-art">${prizeArt(p)}</div><span class="badge">概率 1/6 · ${fresh?'首次获得':'已拥有 × '+state.counts[p.id]}</span><h2>${p.name}</h2><p>${p.description}<br>已经放进你的收藏图鉴啦。</p><button class="primary" id="again">再转一次 <span>↻</span></button><p><button id="seeCollection" style="background:none;text-decoration:underline">去看看我的收藏</button></p>`;$('again').onclick=()=>{$('reveal').close();reset();$('coinBtn').focus();};$('seeCollection').onclick=()=>{$('reveal').close();$('gallery').showModal();};}
function reset(){phase='idle';$('hatch').classList.remove('ready');$('hatch').disabled=true;coinUI();}
$('reveal').addEventListener('close',()=>{if(phase==='revealed')reset();});
$('closeReveal').onclick=()=>$('reveal').close();$('closeGallery').onclick=()=>$('gallery').close();$('galleryBtn').onclick=()=>{update();$('gallery').showModal();};
$('coinBtn').onclick=collectCoin;$('coinSlot').onclick=insertCoin;
$('coinBtn').ondragstart=e=>{if(phase!=='idle'||state.coin!=='held'){e.preventDefault();return;}e.dataTransfer.setData('text/plain','stayreal-coin');e.dataTransfer.effectAllowed='move';};
$('coinSlot').ondragover=e=>{if(phase==='idle'&&state.coin==='held'){e.preventDefault();e.dataTransfer.dropEffect='move';}};
$('coinSlot').ondrop=e=>{e.preventDefault();if(e.dataTransfer.getData('text/plain')==='stayreal-coin')insertCoin();};
$('hatch').onclick=take;$('knob').onclick=draw;
$('soundBtn').onclick=()=>{sound=!sound;$('soundBtn').setAttribute('aria-pressed',sound);$('soundBtn').setAttribute('aria-label',sound?'关闭音效':'打开音效');$('soundBtn').textContent=sound?'♫':'♪';tone();};
update();if(state.pending){state.coin='none';$('knob').disabled=true;coinUI();ready();}else coinUI();
})();
