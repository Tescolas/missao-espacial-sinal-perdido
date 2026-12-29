/* Funcionalidades sonoras implementadas com apoio técnico do ChatGPT (Plus), segundo relato do pesquisador. */
/* Ambiente sonoro espacial local, sem narração e sem arquivos externos. */
(()=>{'use strict';
const byId=id=>document.getElementById(id);
const button=byId('sound-start'),volume=byId('audio-volume');
const AudioContextType=window.AudioContext||window.webkitAudioContext;
let ctx=null,master=null,musicGain=null,nodes=[],timer=null,musicOn=false;
function initAudio(){if(ctx||!AudioContextType)return;ctx=new AudioContextType();master=ctx.createGain();master.gain.value=Number(volume.value)/100;master.connect(ctx.destination);musicGain=ctx.createGain();musicGain.gain.value=.22;musicGain.connect(master)}
function tone(freq,duration,level=.08,type='sine'){if(!ctx)return;const now=ctx.currentTime,o=ctx.createOscillator(),g=ctx.createGain();o.type=type;o.frequency.value=freq;g.gain.setValueAtTime(.0001,now);g.gain.exponentialRampToValueAtTime(level,now+.04);g.gain.exponentialRampToValueAtTime(.0001,now+duration);o.connect(g);g.connect(master);o.start(now);o.stop(now+duration+.04)}
function ambientStart(){if(!ctx)return;ambientStop();const chord=[110,164.81,220,329.63];for(let i=0;i<chord.length;i++){const o=ctx.createOscillator(),g=ctx.createGain();o.type=i%2?'sine':'triangle';o.frequency.value=chord[i];g.gain.value=.013;const lfo=ctx.createOscillator(),lg=ctx.createGain();lfo.frequency.value=.045+i*.015;lg.gain.value=.006;lfo.connect(lg);lg.connect(g.gain);o.connect(g);g.connect(musicGain);o.start();lfo.start();nodes.push(o,lfo,g,lg)}timer=setInterval(()=>{if(ctx&&ctx.state==='running')tone([440,493.88,659.25,587.33][Math.floor(Math.random()*4)],1.8,.012,'sine')},7500)}
function ambientStop(){if(timer){clearInterval(timer);timer=null}for(const n of nodes){try{if(n.stop)n.stop();n.disconnect()}catch(e){}}nodes=[]}
function updateButton(){button.setAttribute('aria-pressed',String(musicOn));button.textContent=musicOn?'♫ Som ligado':'♫ Ativar som'}
button.addEventListener('click',async()=>{if(!AudioContextType){alert('Este navegador não oferece áudio ambiente.');return}initAudio();await ctx.resume();musicOn=!musicOn;if(musicOn){ambientStart();tone(523.25,.32,.06)}else{ambientStop();tone(392,.24,.035)}updateButton()});
volume.addEventListener('input',()=>{if(master)master.gain.value=Number(volume.value)/100});
const heading=byId('heading');if(heading){new MutationObserver(()=>{if(musicOn&&ctx)tone(660,.22,.028,'sine')}).observe(heading,{childList:true,characterData:true,subtree:true})}
window.addEventListener('beforeunload',ambientStop);
updateButton();
})();
