/* main.js — startup: floating hearts, gift opening, sparkle bursts. Loaded last. */
const Effects={
  burst(x,y,count=18,symbols=['💖','✨','🌸','⭐']){
    for(let i=0;i<count;i++){
      const p=el('span','spark',symbols[i%symbols.length]);
      const angle=Math.random()*6.28,dist=60+Math.random()*130;
      p.style.cssText=`left:${x}px;top:${y}px;--dx:${Math.cos(angle)*dist}px;--dy:${Math.sin(angle)*dist}px`;
      document.body.append(p);setTimeout(()=>p.remove(),1200);
    }
  }
};
function makeFloaters(){
  const layer=$('#floaters'),symbols=['💗','✨','🌸','⭐','🤍'];
  for(let i=0;i<14;i++){
    const s=el('span','',symbols[i%symbols.length]);
    s.style.cssText=`left:${Math.random()*100}%;font-size:${14+Math.random()*16}px;animation:floatUp ${14+Math.random()*14}s linear ${-Math.random()*20}s infinite`;
    layer.append(s);
  }
}
document.addEventListener('DOMContentLoaded',()=>{
  Nav.init();makeFloaters();
  const screen=$('#gift-screen');let opened=false;
  function openGift(){
    if(opened)return;opened=true;
    screen.classList.add('opening');
    const r=$('#gift').getBoundingClientRect();
    Effects.burst(r.left+r.width/2,r.top+r.height/3,28);
    setTimeout(()=>{screen.hidden=true;Nav.show('home')},1300);
  }
  $('#open-gift').onclick=openGift;
  $('#gift').parentElement.addEventListener('click',e=>{if(e.target.closest('#gift'))openGift()});
});

