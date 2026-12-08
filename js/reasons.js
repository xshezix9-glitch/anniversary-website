* reasons.js — 365 reasons. Write your own in MY_REASONS (first = reason 1).
   Any reason you do not write stays as a [ADD REASON n HERE] placeholder, so there are always 365. */
const MY_REASONS=[
  'Example (replace me): [ADD YOUR REASON HERE]',
  'Example (replace me): [ADD YOUR REASON HERE]',
  'Example (replace me): [ADD YOUR REASON HERE]'
];
const REASONS=Array.from({length:365},(_,i)=>MY_REASONS[i]||`[ADD REASON ${i+1} HERE]`);
(function(){
  const root=$('#reasons-body');let current=0;
  const card=el('div','reason-card');card.setAttribute('aria-live','polite');
  const slider=el('input');slider.type='range';slider.min=1;slider.max=365;slider.value=1;slider.setAttribute('aria-label','Browse reasons');
  const prev=el('button','btn ghost','← Previous'),random=el('button','btn','Random reason ✨'),next=el('button','btn ghost','Next →');
  function show(n){
    current=(n+365)%365;slider.value=current+1;
    card.innerHTML=`<span class="reason-num">Reason ${current+1} of 365</span><span>${esc(REASONS[current])}</span>`;
    card.classList.remove('pop');void card.offsetWidth;card.classList.add('pop');
  }
  prev.onclick=()=>show(current-1);next.onclick=()=>show(current+1);
  random.onclick=()=>show(Math.floor(Math.random()*365));
  slider.oninput=()=>show(+slider.value-1);
  root.append(card,el('div','row'),slider);
  $('.row',root).append(prev,random,next);
  show(0);
})();

