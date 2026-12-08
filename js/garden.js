/* garden.js — one flower per message. ADD MORE MESSAGES by adding lines to the list. */
const APPRECIATIONS=[
  '[ADD YOUR MESSAGE HERE] (appreciation 1)',
  '[ADD YOUR MESSAGE HERE] (appreciation 2)',
  '[ADD YOUR MESSAGE HERE] (appreciation 3)',
  '[ADD YOUR MESSAGE HERE] (appreciation 4)',
  '[ADD YOUR MESSAGE HERE] (appreciation 5)',
  '[ADD YOUR MESSAGE HERE] (appreciation 6)',
  '[ADD YOUR MESSAGE HERE] (appreciation 7)'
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
      flower.classList.add('read');note.textContent=message;
      note.classList.remove('pop');void note.offsetWidth;note.classList.add('pop');
    };
    garden.append(flower);
  });
})();

