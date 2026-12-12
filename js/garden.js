/* garden.js — one flower per message. Add more messages by adding lines to the list. */
const APPRECIATIONS=[
  "Thank you for being so wonderfully yourself.",
  "You make even the quiet moments feel full.",
  "I appreciate the way you care, even about the small things.",
  "Your laugh is one of my favourite sounds.",
  "Thank you for being patient with me.",
  "You make me feel like I can do anything.",
  "I love how thoughtful you are, even when you don't realise it.",
  "Thank you for every single time you listened.",
  "You bring colour into my days.",
  "I admire your strength, even on the days you doubt it.",
  "Being with you feels like the safest kind of happy.",
  "Thank you for choosing me, again and again.",
  "You are proof that gentle people are the strongest ones."
];
(function(){
  const garden=$('#garden'),note=$('#garden-note');
  const plants=['🌸','🌷','🌻','🌼','🌹','🪻','🌺','🌱'];
  APPRECIATIONS.forEach((message,i)=>{
    const flower=el('button','flower',plants[i%plants.length]);
    flower.style.setProperty('--d',(i*0.35)+'s');
    flower.style.setProperty('--lift',((i*37)%5)*14+'px'); // varied heights
    flower.setAttribute('aria-label','Flower '+(i+1)+': tap to read');
    flower.onclick=()=>{
      flower.classList.add('read');const fr=flower.getBoundingClientRect();Effects.burst(fr.left+fr.width/2,fr.top,7,['🌸','✨','💗']);note.textContent=message;
      note.classList.remove('pop');void note.offsetWidth;note.classList.add('pop');
    };
    garden.append(flower);
  });
})();
