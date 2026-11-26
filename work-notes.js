(()=>{
const button=document.getElementById('workNotesBtn');
const dialog=document.getElementById('workNotes');
const close=document.getElementById('closeWorkNotes');
button.addEventListener('click',()=>{if(!dialog.open)dialog.showModal();});
close.addEventListener('click',()=>dialog.close());
dialog.addEventListener('click',event=>{
 if(event.target!==dialog)return;
 const rect=dialog.getBoundingClientRect();
 if(event.clientX<rect.left||event.clientX>rect.right||event.clientY<rect.top||event.clientY>rect.bottom)dialog.close();
});
dialog.addEventListener('close',()=>button.focus({preventScroll:true}));
})();
