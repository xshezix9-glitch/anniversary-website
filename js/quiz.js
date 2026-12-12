/* quiz.js — edit questions here. "answer" is the position of the right option (0 = first, 1 = second, 2 = third). */
const QUIZ_QUESTIONS=[
  {q:"Who is the luckiest person in this little world?",options:["You","Me","The pigeons outside"],answer:1},
  {q:"What is the best way to spend a free day?",options:["Alone with a very long to-do list","Anywhere, as long as it's with you","Doing laundry"],answer:1},
  {q:"How many times a day do I smile thinking about you?",options:["A few","Loads","Too many to count"],answer:2},
  {q:"Who gets the last bite of dessert?",options:["Me, obviously","You, always","We split it"],answer:1},
  {q:"Where would I choose to spend the next year?",options:["Right next to you","On a quiet mountain, alone","Stuck in traffic"],answer:0}
];
/* The last result whose "min" (share of correct answers, 0 to 1) is reached is shown. */
const QUIZ_RESULTS=[
  {min:0,message:"A few slipped past you, but you still have the whole year ahead to learn me. 💗"},
  {min:0.6,message:"Very nicely done! You know me well, and I love being known by you. ✨"},
  {min:1,message:"Perfect score! Of course it is. You are my favourite person and my favourite quiz champion. 🏆💖"}
];
(function(){
  const root=$('#quiz-body');let index=0,score=0;
  function ask(){
    const item=QUIZ_QUESTIONS[index];
    root.replaceChildren();
    root.append(el('p','',`Question ${index+1} of ${QUIZ_QUESTIONS.length}`),
      el('div','progress',`<span style="width:${index/QUIZ_QUESTIONS.length*100}%"></span>`),
      el('p','quiz-q',esc(item.q)));
    const buttons=item.options.map((text,i)=>{
      const b=el('button','opt',esc(text));
      b.onclick=()=>choose(i,buttons,item);return b;
    });
    root.append(...buttons);
  }
  function choose(i,buttons,item){
    buttons.forEach((b,n)=>{b.disabled=true;if(n===item.answer)b.classList.add('right')});
    if(i===item.answer)score++;else buttons[i].classList.add('wrong');
    const last=index===QUIZ_QUESTIONS.length-1;
    const next=el('button','btn',last?'See my results':'Next question');
    next.onclick=()=>{index++;last?finish():ask()};
    root.append(el('p','',i===item.answer?'Yes! 💖':'Not quite 💭'),next);
    next.focus();
  }
  function finish(){
    const ratio=score/QUIZ_QUESTIONS.length;
    const result=QUIZ_RESULTS.filter(r=>ratio>=r.min).pop();
    root.replaceChildren(el('p','big-score',`${score} / ${QUIZ_QUESTIONS.length}`),el('p','',esc(result.message)));
    const again=el('button','btn','Play again');again.onclick=()=>{index=0;score=0;ask()};
    root.append(again);
    if(ratio===1)Effects.burst(innerWidth/2,innerHeight/3,24);
  }
  ask();
})();
