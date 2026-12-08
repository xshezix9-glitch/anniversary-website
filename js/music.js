/* music.js — optional music. Never autoplays; handles a missing mp3 gracefully. */
(function(){
  const audio=$('#audio'),button=$('#music-btn'),status=$('#music-status');
  let playing=false;
  function setStatus(text,on){status.textContent=text;button.classList.toggle('on',on);button.setAttribute('aria-pressed',on)}
  audio.addEventListener('error',()=>{playing=false;setStatus('No music file yet',false)});
  button.onclick=async()=>{
    if(playing){audio.pause();playing=false;setStatus('Music off',false);return}
    try{await audio.play();playing=true;setStatus('Music on',true)}
    catch(err){playing=false;setStatus('Music unavailable',false)} // missing/blocked file
  };
})();

