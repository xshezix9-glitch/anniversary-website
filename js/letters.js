/* letters.js — edit or add letters. Line breaks inside the backticks are kept. */
const LETTERS=[
  {title:"Open When You Need a Smile",date:"For the heavy days",body:`My love,

If you are reading this, today might be a little heavy. So here is a reminder: you are more loved than you know, and you do not have to carry everything alone.

Take a slow breath. Be as gentle with yourself as you always are with others. I am right here, cheering for you, always.

With all my heart.`},
  {title:"To the One I Adore",date:"Read me slowly",body:`Dear you,

There are so many things I never say out loud, so let me write them here. I love how you make me feel calm and excited at the very same time. I love your kindness, your warmth, and the way you make a room feel softer just by being in it.

You are my favourite part of every day.

Always yours.`},
  {title:"Thank You",date:"A little note of gratitude",body:`Thank you for the patience, the laughter, and the comfort.

Thank you for staying on the good days and especially on the harder ones.

Thank you for making me feel understood, and for helping me grow into someone I am proud to be.

I do not say it enough: I am so grateful for you.`},
  {title:"For Our Next Year",date:"A promise",body:`Here is what I promise for the year ahead:

To keep choosing you.
To keep laughing with you.
To listen well, to love loudly, and to keep making little memories with you.

One year down, and I cannot wait to see what comes next for us.`}
];
(function(){
  const root=$('#letters-body');
  LETTERS.forEach(letter=>{
    const envelope=el('button','envelope',`<strong>${esc(letter.title)}</strong><small>${esc(letter.date)}</small>`);
    envelope.onclick=e=>{Effects.burst(e.clientX||innerWidth/2,e.clientY||innerHeight/2,8,['💌','💗','✨']);
      const paper=el('article','paper');
      paper.append(el('h3','',esc(letter.title)));
      if(letter.date)paper.append(el('p','date',esc(letter.date)));
      paper.append(el('p','',esc(letter.body)));
      Modal.open(paper);
    };
    root.append(envelope);
  });
})();
