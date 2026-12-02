(function(){
  const cards=Array.from(document.querySelectorAll('.media-card[data-category]'));
  const filters=Array.from(document.querySelectorAll('[data-filter]'));
  filters.forEach(button=>button.addEventListener('click',()=>{
    filters.forEach(other=>{const active=other===button;other.classList.toggle('active',active);other.setAttribute('aria-pressed',String(active));});
    cards.forEach(card=>card.hidden=button.dataset.filter!=='all'&&card.dataset.category!==button.dataset.filter);
    const n=cards.filter(card=>!card.hidden).length;document.getElementById('resultCount').textContent=n+' projects';
  }));
  const dialog=document.getElementById('artworkDialog');
  if(dialog){
    const image=document.getElementById('artworkImage'),title=document.getElementById('artworkTitle'),count=document.getElementById('slideCount'),prev=document.getElementById('previousSlide'),next=document.getElementById('nextSlide'),download=document.getElementById('downloadArtwork');
    let pages=[],index=0,origin;
    function show(){image.src=pages[index];image.alt=title.textContent+(pages.length>1?' — slide '+(index+1):'');count.textContent=pages.length>1?'Slide '+(index+1)+' of '+pages.length:'Full artwork';prev.hidden=next.hidden=pages.length===1;prev.disabled=index===0;next.disabled=index===pages.length-1;}
    document.querySelectorAll('.media-thumb').forEach(button=>button.addEventListener('click',()=>{if(!dialog.showModal){window.location.href=button.dataset.source;return;}origin=button;pages=JSON.parse(button.dataset.pages);index=0;title.textContent=button.dataset.title;download.href=button.dataset.source;show();dialog.showModal();}));
    prev.addEventListener('click',()=>{if(index>0){index--;show();}});next.addEventListener('click',()=>{if(index<pages.length-1){index++;show();}});
    document.getElementById('closeArtwork').addEventListener('click',()=>dialog.close());
    dialog.addEventListener('keydown',event=>{if(event.key==='ArrowLeft'){event.preventDefault();prev.click();}if(event.key==='ArrowRight'){event.preventDefault();next.click();}});
    dialog.addEventListener('close',()=>{image.removeAttribute('src');if(origin)origin.focus();});
    dialog.addEventListener('click',event=>{if(event.target!==dialog)return;const r=dialog.getBoundingClientRect();if(event.clientX<r.left||event.clientX>r.right||event.clientY<r.top||event.clientY>r.bottom)dialog.close();});
  }
  const players=Array.from(document.querySelectorAll('.video-player video'));
  players.forEach(player=>{player.addEventListener('play',()=>players.forEach(other=>{if(other!==player)other.pause();}));function error(){player.nextElementSibling.hidden=false;}player.addEventListener('error',error);if(player.error)error();});
})();
