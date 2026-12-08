/* surprise.js — tap the gift to reveal the final message. EDIT THE MESSAGE BELOW. */
const SURPRISE_MESSAGE='[ADD YOUR FINAL MESSAGE HERE]';
const SURPRISE_TAPS_NEEDED=3;
(function(){
  const root=$('#surprise-body');
  function sealed(){
    let taps=0;root.replaceChildren();
    const gift=el('button','mystery','🎁');gift.setAttribute('aria-label','Mysterious gift: tap it');
    const hint=el('p','',`Tap the gift ${SURPRISE_TAPS_NEEDED} times…`);
    gift.onclick=()=>{
      taps++;gift.classList.remove('shake');void gift.offsetWidth;gift.classList.add('shake');
      const r=gift.getBoundingClientRect();Effects.burst(r.left+r.width/2,r.top+r.height/2,6);
      hint.textContent=taps<SURPRISE_TAPS_NEEDED?`${SURPRISE_TAPS_NEEDED-taps} more…`:'';
      if(taps>=SURPRISE_TAPS_NEEDED)reveal();
    };
    root.append(gift,hint);
  }
  function reveal(){
    Effects.burst(innerWidth/2,innerHeight/2,40);
    const card=el('div','final');
    card.append(el('div','final-icon','💌'),el('h3','','Happy Anniversary'),el('p','',esc(SURPRISE_MESSAGE)),el('p','eyebrow','The end… and the beginning ♡'));
    const replay=el('button','btn ghost','Replay');replay.onclick=sealed;
    const home=el('button','btn','Back to our world');home.onclick=()=>Nav.show('home');
    root.replaceChildren(card,el('div','row'));$('.row',root).append(replay,home);
  }
  document.addEventListener('view:surprise',sealed);
  sealed();
})();

