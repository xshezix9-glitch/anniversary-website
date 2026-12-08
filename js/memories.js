* memories.js — scrapbook + timeline. EDIT THE LIST BELOW (these are placeholders, not real memories). */
const MEMORIES=[
  {date:'[ADD DATE HERE]',title:'[ADD MEMORY TITLE HERE]',text:'[ADD YOUR MESSAGE HERE]',photo:''}, // photo example: 'assets/images/memory1.jpg'
  {date:'[ADD DATE HERE]',title:'[ADD MEMORY TITLE HERE]',text:'[ADD YOUR MESSAGE HERE]',photo:''},
  {date:'[ADD DATE HERE]',title:'[ADD MEMORY TITLE HERE]',text:'[ADD YOUR MESSAGE HERE]',photo:''},
  {date:'[ADD DATE HERE]',title:'[ADD MEMORY TITLE HERE]',text:'[ADD YOUR MESSAGE HERE]',photo:''}
];
(function(){
  const root=$('#memories-body');
  const placeholder='<span>📷<br><small>[ADD PHOTO PATH HERE]</small></span>';
  function photoBox(m,cls){
    const box=el('span','photo '+cls);
    if(m.photo){const img=new Image();img.alt=m.title;img.src=m.photo;img.onerror=()=>{img.remove();box.innerHTML=placeholder};box.append(img)}
    else box.innerHTML=placeholder;
    return box;
  }
  function openMemory(m){
    const view=el('div');view.append(photoBox(m,'big'),el('h3','',esc(m.title)),el('p','',esc(m.date)),el('p','',esc(m.text)));
    Modal.open(view);
  }
  function scrapbook(){
    const grid=el('div','scrap');
    MEMORIES.forEach((m,i)=>{
      const card=el('button','polaroid tilt'+(i%4));
      card.append(photoBox(m,''),el('span','cap',esc(m.title)),el('small','',esc(m.date)),el('i','sticker',['🌸','⭐','💗','🎀'][i%4]));
      card.onclick=()=>openMemory(m);grid.append(card);
    });
    return grid;
  }
  function timeline(){
    const list=el('ol','timeline');
    MEMORIES.forEach(m=>{
      const item=el('li','tl-item');
      item.append(el('time','',esc(m.date)),el('h3','',esc(m.title)),el('p','',esc(m.text)));
      if(m.photo)item.append(photoBox(m,'small'));
      list.append(item);
    });
    return list;
  }
  function render(mode){
    document.querySelectorAll('.tab').forEach(t=>{const on=t.dataset.mode===mode;t.classList.toggle('on',on);t.setAttribute('aria-pressed',on)});
    root.replaceChildren(mode==='scrap'?scrapbook():timeline());
  }
  document.querySelectorAll('.tab').forEach(t=>t.onclick=()=>render(t.dataset.mode));
  render('scrap');
})();

