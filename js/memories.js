/* memories.js — scrapbook + timeline. Edit the text freely; add photos by filling in photo:"assets/images/yourfile.jpg".
   Dates are chapter names for now: replace them with your real dates. */
const MEMORIES=[
  {date:"Chapter 1",title:"Where It All Began",text:"Every story has a first page, and ours is one I will always be glad I got to write with you.",photo:""},
  {date:"Chapter 2",title:"Getting to Know You",text:"Slowly finding out the little things that make you, you. I could keep learning them for a lifetime.",photo:""},
  {date:"Chapter 3",title:"Everyday Magic",text:"Ordinary days turned into favourite days the moment you were part of them.",photo:""},
  {date:"Chapter 4",title:"Growing Closer",text:"Somewhere along the way, you became my safe place and my best kind of excitement.",photo:""},
  {date:"Chapter 5",title:"Our Favourite Kind of Day",text:"No big plans needed. Just us, a little laughter, and time that goes by too quickly.",photo:""},
  {date:"Chapter 6",title:"One Year Together",text:"Twelve months, and I would choose every single one of them again.",photo:""}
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
      item.tabIndex=0;item.setAttribute('role','button');
      item.append(el('time','',esc(m.date)),el('h3','',esc(m.title)),el('p','',esc(m.text)),photoBox(m,'small'),el('small','tap-hint','Tap to open ✨'));
      item.onclick=()=>openMemory(m);
      item.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();openMemory(m)}};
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
