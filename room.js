(()=>{
const viewport=document.getElementById('roomViewport'),room=document.getElementById('room'),page=viewport.parentElement;
const knobTouch=document.getElementById('knobTouch'),hatchTouch=document.getElementById('hatchTouch');
function fit(){const scale=Math.min(page.clientWidth/1600,page.clientHeight/900);viewport.style.width=`${1600*scale}px`;viewport.style.height=`${900*scale}px`;room.style.transform=`scale(${scale})`;knobTouch.style.left=`${690.4*scale}px`;knobTouch.style.top=`${532.1*scale}px`;hatchTouch.style.left=`${690.4*scale}px`;hatchTouch.style.top=`${685*scale}px`;}
fit();window.addEventListener('resize',fit);if(window.ResizeObserver)new ResizeObserver(fit).observe(page);
knobTouch.onclick=()=>{const slot=document.getElementById('coinSlot');if(!slot.disabled)slot.click();else document.getElementById('knob').click();};hatchTouch.onclick=()=>document.getElementById('hatch').click();
const hatch=document.getElementById('hatch');new MutationObserver(()=>{hatchTouch.style.display=hatch.disabled?'none':'block';}).observe(hatch,{attributes:true,attributeFilter:['disabled']});hatchTouch.style.display=hatch.disabled?'none':'block';
const poster=document.getElementById('posterDialog');document.getElementById('posterBtn').onclick=()=>poster.showModal();document.getElementById('closePoster').onclick=()=>poster.close();poster.onclick=e=>{if(e.target===poster)poster.close();};
})();
