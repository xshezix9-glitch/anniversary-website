/* navigation.js — shared helpers, home cards, view switching, shared popup (Modal). Loaded first. */
const SECTIONS=[
  {id:'memories',title:'Our Memories',desc:'Scrapbook & timeline',icon:'📸'},
  {id:'garden',title:'Garden of Appreciation',desc:'Tap a flower',icon:'🌷'},
  {id:'letters',title:'Letters for You',desc:'Open an envelope',icon:'💌'},
  {id:'quiz',title:'Our Little Quiz',desc:'Just for fun',icon:'🎀'},
  {id:'reasons',title:'365 Reasons',desc:'One for every day',icon:'⭐'},
  {id:'surprise',title:'One Last Surprise',desc:'Save me for last…',icon:'🎁'}
];
const $=(selector,root=document)=>root.querySelector(selector);
const el=(tag,className,html)=>{const e=document.createElement(tag);if(className)e.className=className;if(html!==undefined)e.innerHTML=html;return e};
const esc=text=>String(text).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));

const Nav={
  show(id){
    document.querySelectorAll('.view').forEach(v=>{
      const on=v.id==='view-'+id;v.hidden=!on;
      if(on){v.classList.remove('enter');void v.offsetWidth;v.classList.add('enter')}
    });
    window.scrollTo(0,0);
    document.dispatchEvent(new CustomEvent('view:'+id));
  },
  init(){
    const box=$('#cards');
    SECTIONS.forEach((s,i)=>{
      const card=el('button','card card-'+(i+1),`<span class="card-icon" aria-hidden="true">${s.icon}</span><strong>${s.title}</strong><small>${s.desc}</small>`);
      card.onclick=()=>Nav.show(s.id);box.append(card);
    });
    document.querySelectorAll('[data-home]').forEach(b=>b.onclick=()=>Nav.show('home'));
    $('#modal-close').onclick=Modal.close;
    $('#modal').addEventListener('click',e=>{if(e.target.id==='modal')Modal.close()});
    document.addEventListener('keydown',e=>{if(e.key==='Escape')Modal.close()});
  }
};

const Modal={
  lastFocus:null,
  open(node){Modal.lastFocus=document.activeElement;$('#modal-body').replaceChildren(node);$('#modal').hidden=false;$('#modal-close').focus()},
  close(){$('#modal').hidden=true;if(Modal.lastFocus)Modal.lastFocus.focus()}
};

