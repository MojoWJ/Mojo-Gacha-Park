(()=>{
let panel;
window.showCompletionSurprise=()=>{
 const reveal=document.getElementById('reveal');
 if(!panel){
 panel=document.createElement('dialog');panel.className='completion-surprise';panel.setAttribute('aria-label','十款已集齐');panel.setAttribute('aria-live','polite');
 panel.innerHTML=`<div class="completion-bubble" role="status">恭喜！集齐啦！</div><img class="completion-bubu" src="../shared-images/1fcfe05897be4b5b.webp" alt="跳出来庆祝的卜卜"><p>十款小惊喜，全部遇见了！</p><button type="button" class="completion-dismiss">开心收下</button>`;
 document.body.append(panel);
 panel.querySelector('button').onclick=()=>{panel.close();document.getElementById('again')?.focus();};
 panel.addEventListener('close',()=>panel.hidden=true);
 }
 panel.hidden=false;
 if(!panel.open)panel.showModal();
 // Restart the pop-in animation for a new collection after the user clears records.
 panel.classList.remove('celebrating');void panel.offsetWidth;panel.classList.add('celebrating');
 panel.querySelector('button').focus({preventScroll:true});
 return true;
};
})();
