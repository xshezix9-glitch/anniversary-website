/* letters.js — add or edit letters below. Line breaks inside the text are kept. */
const LETTERS=[
  {title:'[ADD LETTER TITLE HERE]',date:'[ADD DATE HERE]',body:'[ADD YOUR MESSAGE HERE]'},
  {title:'[ADD LETTER TITLE HERE]',date:'[ADD DATE HERE]',body:'[ADD YOUR MESSAGE HERE]'},
  {title:'[ADD LETTER TITLE HERE]',date:'',body:'[ADD YOUR MESSAGE HERE]'}
];
(function(){
  const root=$('#letters-body');
  LETTERS.forEach(letter=>{
    const envelope=el('button','envelope',`<strong>${esc(letter.title)}</strong><small>${esc(letter.date)}</small>`);
    envelope.onclick=()=>{
      const paper=el('article','paper');
      paper.append(el('h3','',esc(letter.title)));
      if(letter.date)paper.append(el('p','date',esc(letter.date)));
      paper.append(el('p','',esc(letter.body)));
      Modal.open(paper);
    };
    root.append(envelope);
  });
})();

