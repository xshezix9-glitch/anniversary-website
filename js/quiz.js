/* quiz.js — EDIT QUESTIONS HERE. "answer" is the position of the right option (0 = first). Examples only. */
const QUIZ_QUESTIONS=[
  {q:'Example question 1: [ADD YOUR QUESTION HERE]',options:['[Answer A]','[Answer B]','[Answer C]'],answer:0},
  {q:'Example question 2: [ADD YOUR QUESTION HERE]',options:['[Answer A]','[Answer B]','[Answer C]'],answer:1},
  {q:'Example question 3: [ADD YOUR QUESTION HERE]',options:['[Answer A]','[Answer B]','[Answer C]'],answer:2}
];
/* Result messages: the last one whose "min" (share of correct answers, 0 to 1) is reached is shown. */
const QUIZ_RESULTS=[
  {min:0,message:'[ADD YOUR RESULT MESSAGE HERE] (low score)'},
  {min:0.5,message:'[ADD YOUR RESULT MESSAGE HERE] (medium score)'},
  {min:1,message:'[ADD YOUR RESULT MESSAGE HERE] (perfect score)'}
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

