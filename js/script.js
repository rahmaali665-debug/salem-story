const $=id=>document.getElementById(id);
// Salem with his backpack: two standing looks and a four-step walk cycle
const SF={};['look','down','w1','w2','w3','w4','f0','f1','f2','f3','f4','take','hold'].forEach(n=>{SF[n]='assets/images/salem/'+n+'.webp';new Image().src=SF[n]});
const TF={};['point','wait','w1','w2','w3','w4','f0','f1','f2','f3','f4','pick','c1','c2','c3','c4','give','gave'].forEach(n=>{TF[n]='assets/images/teacher/'+n+'.webp'+(n==='pick'?'?v=2':'');new Image().src=TF[n]});
const IMG={salem:SF.look,reach:'assets/images/salem-reach.webp',teacher:'assets/images/teacher.webp'};
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
function fit(){const s=Math.min(innerWidth/1280,innerHeight/720)*0.98;$('stage').style.transform=`translate(-50%,-50%) scale(${s})`}
addEventListener('resize',fit);fit();
const S={t:$('teacher'),s:$('salem'),bg:$('bg'),c1:$('car1'),c2:$('car2'),c3:$('car3'),bus:$('bus'),ball:$('ball')};
function place(el,x,y){el.style.left=x+'px';el.style.top=y+'px'}
// real steps for both: each one changes walk frames while moving, then stands again
function walker(el,F,stand){let t=0;const f=on=>{clearInterval(t);t=0;f.on=!!on;if(on){let i=0;const W=['w1','w2','w3','w4'];el.src=F.w1;t=setInterval(()=>{el.src=F[W[++i%4]]},150)}else el.src=F[stand]};return f}
const salemWalk=walker(S.s,SF,'look'),teacherWalk=walker(S.t,TF,'point');
// crossing the zebra: they turn toward us and walk across the stripes
const front=F=>({w1:F.f1,w2:F.f2,w3:F.f3,w4:F.f4,f0:F.f0});
const salemFront=walker(S.s,front(SF),'f0'),teacherFront=walker(S.t,front(TF),'f0');
function crossPair(on){pairOn=on;salemFront(on);teacherFront(on)}S.t.src=TF.point;
let pairOn=false;
function feet(el,x,footY){const h=el===S.t?430:325;
  // Salem always stays a step behind his teacher, never inside him
  if(el===S.s&&S.t.style.left){const tx=parseFloat(S.t.style.left),tFoot=parseFloat(S.t.style.top)+430;if(Math.abs(footY-tFoot)<90)x=Math.min(x,tx-115)}
  if((el===S.s||el===S.t)&&!pairOn&&el.style.transition!=='none'&&el.style.left){const dx=x-parseFloat(el.style.left),dy=footY-h-parseFloat(el.style.top);
    if(Math.abs(dx)+Math.abs(dy)>20){const w=el===S.s?salemWalk:teacherWalk;el.classList.toggle('back',dx<-60);w(true);clearTimeout(el._ft);el._ft=setTimeout(()=>{w(false);el.classList.remove('back')},el===S.t?1700:1300)}}
  place(el,x,footY-h)}
// where they look follows the story: down at the road when something happens there, up and explaining when the teacher speaks
function look(where){const d=where==='down';if(!salemWalk.on)S.s.src=SF[d?'down':'look'];if(!teacherWalk.on)S.t.src=TF[d?'wait':'point']}
function bob(on){pairOn=on;S.t.classList.remove('bob');S.s.classList.remove('bob');salemWalk(on);teacherWalk(on)}
// whenever the teacher walks, Salem walks beside him with the same steps
// when they move backwards they first turn round, walk, then turn back to face the way they were going
let walkT=0;function walkPair(ms,back){clearTimeout(walkT);[S.t,S.s].forEach(e=>e.classList.toggle('back',!!back));bob(true);walkT=setTimeout(()=>{bob(false);[S.t,S.s].forEach(e=>e.classList.remove('back'))},ms)}
function noAnim(f){S&&S.s&&S.s.classList.remove('wig');document.querySelectorAll('#stage *').forEach(e=>e.style.transition='none');f();void document.body.offsetHeight;document.querySelectorAll('#stage *').forEach(e=>e.style.transition='')}
let holdRaf=0;
const handSpot=()=>[S.t.offsetLeft+(S.t.offsetWidth||248)*0.8,S.t.offsetTop+172];
function holdBall(){S.ball.classList.add('held');const step=()=>{place(S.ball,...handSpot());holdRaf=requestAnimationFrame(step)};step()}
function dropBall(){cancelAnimationFrame(holdRaf);holdRaf=0;S.ball.classList.remove('held','pick');S.t.style.zIndex='';S.ball.style.zIndex=''}
function pupils(ok){const box=$('pupils');box.innerHTML='';box.className=ok===undefined?'':ok?'all':'one';if(ok===undefined)return;
  for(let i=0;i<(ok?6:1);i++){const m=document.createElement('img');m.src='assets/images/kid-'+(ok?'yes':'no')+'.webp?v=2';m.alt=ok?'تلميذ يرفع علامة صح':'تلميذ يرفع علامة خطأ';m.style.animationDelay=(i*.18)+'s';box.appendChild(m)}}
function freeze(on=true){$('stage').classList.toggle('freeze',on)}
// Salem and his teacher hand in hand: one picture takes the place of the two sprites
// side=true: both walking to the right in profile; otherwise facing the children
const PAIR={front:['assets/images/pair-front.webp',500/860,.69],side:['assets/images/pair-side.webp',789/860,.64]};Object.values(PAIR).forEach(v=>{new Image().src=v[0]});
function handHold(on,side){const P=$('pair');if(!on){P.style.display='none';P.classList.remove('bob');S.s.style.visibility='';S.t.style.visibility='';return}
  const [src,ar,cx]=PAIR[side?'side':'front'];P.src=src;
  const tw=S.t.offsetWidth||250,x=parseFloat(S.t.style.left)+tw/2-430*ar*cx,y=parseFloat(S.t.style.top);
  P.style.transition='none';place(P,x,y);P.style.display='block';void P.offsetWidth;P.style.transition='';S.s.style.visibility='hidden';S.t.style.visibility='hidden'}
function hideUI(){handHold(false);S.s.style.opacity='';S.s.style.transform='';$('bstop').style.display='none';$('stage').classList.remove('busq','crossq','freeze');S.c3.style.left='1600px';S.s.classList.remove('flip');pupils();dropBall();['bubble','choices','vote','panel','tap','mission','hunt','story'].forEach(i=>$(i).style.display='none')}
function stepAside(maxRight){let left=parseFloat(S.t.style.left);const w=S.t.offsetWidth||279;
  if(left+w>maxRight&&parseFloat(S.t.style.top)<300){const d=left+w-maxRight;left-=d;walkPair(800,true);[S.t,S.s].forEach(e=>{e.style.transition='left .8s ease-in-out';void e.offsetWidth;e.style.left=(parseFloat(e.style.left)-d)+'px'})}
  return left+w}
function besideTeacher(right){$('bubble').classList.remove('wide');$('bubble').style.top='';$('bubble').style.fontSize='';const b=$('bubble'),x=right+30,room=1262-x;b.classList.toggle('talk',room>=300);
  if(room>=300){b.style.left=x+'px';b.style.width=Math.min(450,room)+'px';b.style.setProperty('--tail',Math.max(40,parseFloat(S.t.style.top)+70-90)+'px')}else{b.style.left=b.style.width=''}}
function say(t,who){$('who').textContent=who||'المعلم علي';$('btext').textContent=t;$('bubble').style.display='block';besideTeacher(parseFloat(S.t.style.left)+(S.t.offsetWidth||279))}
function ask(q,a,b){$('who').textContent='المعلم علي';$('btext').textContent=q;$('bubble').style.display='block';
  if($('stage').classList.contains('busq')){besideTeacher(parseFloat(S.t.style.left)+(S.t.offsetWidth||279));const u=$('bubble');u.classList.add('wide');u.style.width='auto';u.style.fontSize='38px';u.style.left=(1272-u.offsetWidth)+'px';u.style.top='170px'}else besideTeacher(stepAside(790));$('chA').querySelector('span').textContent=a;$('chB').querySelector('span').textContent=b;$('choices').style.display='flex';$('vote').style.display='block'}
function waitTap(label){return new Promise(r=>{const b=$('tap');b.textContent=label||'التالي';b.style.display='block';b.onclick=()=>{b.style.display='none';r()}})}
// success: a talking cloud on the teacher's side (the pair steps left if there is no room)
function talkFromTeacher(p,ok){p.classList.remove('talk');p.style.left=p.style.top=p.style.width='';
  if(ok&&$('stage').classList.contains('busq')){p.style.left='770px';p.style.top='60px';p.style.width='490px';return}
  let left=parseFloat(S.t.style.left),top=parseFloat(S.t.style.top);const w=S.t.offsetWidth||253;
  if(ok&&left+w>825&&top<300){const d=left+w-800;left-=d;walkPair(900,true);S.t.style.transition='left .9s ease-in-out';S.s.style.transition='left .9s ease-in-out';void S.t.offsetWidth;S.t.style.left=left+'px';S.s.style.left=(parseFloat(S.s.style.left)-d)+'px'}
  const x=left+w+(left+w>860?6:34);if(!ok&&1262-x<330)return;p.classList.add('talk');p.style.left=x+'px';p.style.top='86px';p.style.width=Math.min(450,1262-x)+'px';
  p.style.setProperty('--tail',Math.max(40,Math.min(top+64-86,300))+'px')}
// ---------- varied praise: a different cheer, sound and moving emoji each time ----------
let AC=null;function ac(){try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();if(AC.state==='suspended')AC.resume()}catch(e){}return AC}
function tone(f,t0,d,type,vol){const a=ac();if(!a)return;const o=a.createOscillator(),g=a.createGain();o.type=type||'sine';o.frequency.value=f;g.gain.setValueAtTime(0,a.currentTime+t0);g.gain.linearRampToValueAtTime(vol||.18,a.currentTime+t0+.02);g.gain.exponentialRampToValueAtTime(.001,a.currentTime+t0+d);o.connect(g).connect(a.destination);o.start(a.currentTime+t0);o.stop(a.currentTime+t0+d+.05)}
function clap(t0){const a=ac();if(!a)return;const n=a.sampleRate*.12,b=a.createBuffer(1,n,a.sampleRate),d=b.getChannelData(0);for(let i=0;i<n;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/n,4);const s=a.createBufferSource(),f=a.createBiquadFilter(),g=a.createGain();f.type='bandpass';f.frequency.value=1500;g.gain.value=.9;s.buffer=b;s.connect(f).connect(g).connect(a.destination);s.start(a.currentTime+t0)}
const SOUND={
 clap(){for(let i=0;i<10;i++)clap(i*.16+Math.random()*.05)},
 gift(){tone(330,0,.12,'square',.08);tone(392,.1,.12,'square',.08);[523,659,784,1047].forEach((f,i)=>tone(f,.35+i*.09,.35,'triangle',.16))},
 star(){[1047,1319,1568,2093].forEach((f,i)=>tone(f,i*.12,.5,'sine',.12))},
 win(){[[523,0],[523,.15],[523,.3],[659,.45],[784,.75],[659,.95],[784,1.1]].forEach(([f,t])=>tone(f,t,.28,'triangle',.15))},
 party(){[392,523,659,784,1047].forEach((f,i)=>tone(f,i*.07,.25,'sawtooth',.06));for(let i=0;i<5;i++)clap(.5+i*.15)}};
const CHEERS=[
 {t:'👏 أَحْسَنْتُمْ!',fx:'clap',e:['👏','👏','👏']},
 {t:'🎁 رائِعٌ جِدًّا!',fx:'gift',e:['🎁'],burst:['⭐','🎉','🌟','✨','🎈']},
 {t:'🌟 بارَكَ اللّهُ فيكُمْ!',fx:'star',e:['🌟','✨','🌟']},
 {t:'🏆 مُمْتازٌ يا أَبْطالُ!',fx:'win',e:['🏆']},
 {t:'🎉 أَنْتُمْ رائِعونَ!',fx:'party',e:['🎉','🥳','🎉'],burst:['🎊','🎈','⭐','🎉']}];
// after a wrong answer: short, kind hints for an 8-year-old, a different one each time
const HINTS=[
 {t:'🤝 اِسْتَعِنْ بِزَميلِكَ!',e:['🤝']},
 {t:'📖 أَعِدْ قِراءَةَ السُّؤالِ!',e:['📖']},
 {t:'👀 اُنْظُرْ إِلى الصّورَةِ جَيِّدًا!',e:['👀']},
 {t:'👥 تَشاوَرْ مَعَ مَجْموعَتِكَ!',e:['👥']},
 {t:'🛑 تَذَكَّرْ: قِفْ وَانْظُرْ!',e:['🛑']},
 {t:'💭 فَكِّرْ مَرَّةً أُخْرى، أَنْتَ قَريبٌ!',e:['💭']}];
SOUND.soft=()=>{tone(523,0,.25,'sine',.12);tone(440,.22,.35,'sine',.12)};
let cheerI=0,hintI=0;
function cheer(c){const box=$('cheer');box.innerHTML='';box.className='';void box.offsetWidth;
  c.e.forEach((x,i)=>{const s=document.createElement('span');s.textContent=x;s.className='ce';s.style.setProperty('--i',i);s.style.setProperty('--n',c.e.length);box.appendChild(s)});
  if(c.fx==='gift')box.className='gift';
  (c.burst||[]).forEach((x,i)=>{for(let k=0;k<3;k++){const s=document.createElement('span');s.textContent=x;s.className='cb';const ang=(i*3+k)/((c.burst.length)*3)*Math.PI*2;s.style.setProperty('--dx',Math.cos(ang)*(220+k*60)+'px');s.style.setProperty('--dy',Math.sin(ang)*(160+k*40)-60+'px');s.style.animationDelay=(c.fx==='gift'?.75:.1)+k*.05+'s';box.appendChild(s)}});
  box.classList.add('go');try{SOUND[c.fx]()}catch(e){}clearTimeout(cheer.t);cheer.t=setTimeout(()=>{box.innerHTML='';box.className=''},2600)}
function panel(ok,text,book){return new Promise(r=>{const p=$('panel');if(ok&&!salemWalk.on&&S.s.src.includes('/down.webp'))S.s.src=SF.look;p.className=ok?'ok':'no';talkFromTeacher(p,ok);const c=ok?CHEERS[cheerI++%CHEERS.length]:{...HINTS[hintI++%HINTS.length],fx:'soft'};cheer(c);$('pmark').textContent=c.t;$('ptext').textContent=text;const bk=$('book');if(book){bk.innerHTML=book;bk.style.display='block'}else bk.style.display='none';$('pbtn').textContent=ok?'التالي':'نعيد المشهد';p.style.display='block';$('pbtn').onclick=()=>{p.style.display='none';r()}})}
let stars=[],ci=0,si=0;
function drawStars(n){$('stars').style.display=n?'flex':'none';$('stars').innerHTML='';for(let i=0;i<n;i++){const d=document.createElement('span');d.className='star'+(stars[i]?' on':'');d.textContent='★';$('stars').appendChild(d)}}
// ---------- scenes ----------
const SIDE=500, EDGE=548, ROADY=640; // foot lines
const scenes={
 walk:{
  setup(){noAnim(()=>{S.bg.style.transform='translateX(0)';feet(S.t,760,SIDE);feet(S.s,640,SIDE);S.s.src=IMG.salem;$('zebra').style.display='none';place(S.c1,1500,590);S.c2.style.left='1500px';S.bus.style.left='1500px';S.ball.style.display='none';$('gline').style.display='none';$('stop').style.display='none'})},
  async intro(){bob(true);S.bg.style.transform='translateX(-700px)';await sleep(2300);bob(false)},
  q:['يَمْشي سالِمٌ مَعي إِلى المَدْرَسَةِ. أَيْنَ يَمْشي سالِمٌ؟','بَعيدًا عَنْ حافَةِ الرَّصيفِ','عَلى حافَةِ الرَّصيفِ'],
  good:0,
  async wrong(){feet(S.s,560,EDGE);await sleep(900);S.c1.style.transition='left 1.6s ease-out';place(S.c1,820,590);await sleep(1600);freeze();return 'نَتَوَقَّفُ هُنا… ماذا كانَ سَيَحْدُثُ لَوْ زَلَّتْ قَدَمُ سالِمٍ؟ الحافَةُ قَريبَةٌ مِنَ السَّيّاراتِ، فَنَمْشي بَعيدًا عَنْها.'},
  async right(){feet(S.s,600,SIDE-30);bob(true);S.bg.style.transform='translateX(-1300px)';await sleep(2300);bob(false);
   // a car is parked at the kerb: we do not cross in front of it
   noAnim(()=>place(S.c3,140,545));look('up');
   say('سَيّارَةٌ واقِفَةٌ عِنْدَ الرَّصيفِ. لا نَعْبُرُ مِنْ أَمامِها؛ السّائِقُ لا يَرانا، وَنَحْنُ لا نَرى السَّيّاراتِ القادِمَةَ.');await sleep(4200);
   say('نَعْبُرُ مِنْ خُطوطِ المُشاةِ مَعَ الكَبيرِ.');await sleep(2200);
   // Salem holds his teacher's hand and they walk on together to the zebra crossing
   feet(S.s,630,SIDE);await sleep(700);handHold(true,true);say('أَمْسَكَ سالِمٌ يَدَ مُعَلِّمِهِ، وَمَشَيا مَعًا إِلى خُطوطِ المُشاةِ.');await sleep(1800);$('bubble').style.display='none';
   const P=$('pair');S.c3.style.transition='left 2.2s ease-in-out';P.classList.add('bob');S.bg.style.transform='translateX(-1500px)';S.c3.style.left='-60px';await sleep(2300);P.classList.remove('bob');
   return 'سالِمٌ يَمْشي بَعيدًا عَنْ حافَةِ الرَّصيفِ، بِجانِبِ المُعَلِّمِ عَلِيٍّ، وَلا يَعْبُرُ مِنْ أَمامِ السَّيّارَةِ الواقِفَةِ.'}
 },
 ball:{
  setup(){noAnim(()=>{S.bg.style.transform='translateX(-1300px)';feet(S.t,760,SIDE);feet(S.s,620,SIDE);S.s.src=IMG.salem;place(S.c1,1500,590);S.ball.style.display='block';place(S.ball,600,455);S.ball.style.transform='rotate(0)'})},
  async intro(){await sleep(300);place(S.ball,648,600);S.ball.style.transform='rotate(-360deg)';await sleep(1300)},
  q:['تَدَحْرَجَتْ كُرَةُ سالِمٍ إِلى الشّارِعِ! ماذا يَفْعَلُ سالِمٌ؟','يَجْري خَلْفَ الكُرَةِ','يَبْقى عَلى الرَّصيفِ، وَيَطْلُبُ مِنَ المُعَلِّمِ إِحْضارَها'],
  good:1,
  async wrong(){S.s.src=IMG.salem;S.s.classList.add("wig");feet(S.s,560,ROADY);await sleep(700);S.c1.style.transition='left 1.4s ease-out';place(S.c1,760,590);await sleep(1500);freeze();return 'نَتَوَقَّفُ هُنا… ماذا كانَ سَيَحْدُثُ لِسالِمٍ؟ السّائِقُ قَدْ لا يَراهُ، وَقَدْ لا يَقْدِرُ أَنْ يَقِفَ. لا نَجْري خَلْفَ الكُرَةِ إِلى الشّارِعِ.'},
  async right(){S.s.src=IMG.salem;
   // Salem stays on the pavement and asks his teacher for the ball
   say('«يا أُسْتاذُ، كُرَتي! لَنْ أَنْزِلَ إِلى الشّارِعِ».','سالم');look('up');await sleep(2200);
   say('أَحْسَنْتَ يا سالِمُ! نَنْتَظِرُ حَتّى يَصيرَ الشّارِعُ خالِيًا مِنَ السَّيّاراتِ.');look('up');await sleep(900);S.c1.style.transition='left 2.4s linear';place(S.c1,-500,590);await sleep(2500);
   say('صارَ الشّارِعُ خالِيًا، فَيُحْضِرُ المُعَلِّمُ الكُرَةَ.');
   // 1) the teacher walks to the ball, bends and picks it up
   const bw=S.ball.offsetWidth||80,bcx=parseFloat(S.ball.style.left)+bw/2,bfoot=parseFloat(S.ball.style.top)+bw+6;
   S.t.style.zIndex='3';feet(S.t,bcx-0.70*(S.t.offsetWidth||245),bfoot);await sleep(1800);
   S.t.classList.remove('back');S.t.src=TF.pick;S.ball.style.display='none';await sleep(1000);
   // 2) he carries it in both hands back to the pavement, next to Salem
   const carry=walker(S.t,{w1:TF.c1,w2:TF.c2,w3:TF.c3,w4:TF.c4,c:TF.c1},'c');
   const sl=parseFloat(S.s.style.left),tx=sl+175;pairOn=true;S.t.classList.toggle('back',tx<parseFloat(S.t.style.left)-60);
   S.t.style.transition='left 1.8s ease-in-out,top 1.8s ease-in-out';carry(true);feet(S.t,tx,SIDE);await sleep(1850);carry(false);
   // 3) he turns to Salem and hands him the ball; Salem takes it and hugs it
   S.t.classList.add('back');S.t.src=TF.give;S.s.src=SF.take;say('تَفَضَّلْ يا سالِمُ كُرَتَكَ. نَلْعَبُ بِها بَعيدًا عَنِ الشّارِعِ.');await sleep(1400);
   S.t.src=TF.gave;S.s.src=SF.hold;await sleep(1500);
   S.t.classList.remove('back');S.t.src=TF.point;pairOn=false;S.t.style.zIndex='';$('bubble').style.display='none';
   return 'انْتَظَرَ المُعَلِّمُ حَتّى صارَ الشّارِعُ خالِيًا، ثُمَّ الْتَقَطَ الكُرَةَ وَحَمَلَها، وَسَلَّمَها لِسالِمٍ عَلى الرَّصيفِ.'}
 },
 cross:{
  setup(){noAnim(()=>{S.bg.style.transform='translateX(-1500px)';$('zebra').style.display='block';S.ball.style.display='none';$('stage').classList.add('crossq');$('pedsig').classList.remove('go');feet(S.t,600,500);feet(S.s,470,500);S.s.src=IMG.salem;place(S.c1,1500,548);place(S.c2,-480,572);place(S.c3,1900,548)})},
  async intro(){S.c1.style.transition='left 3s linear';S.c2.style.transition='left 3.2s linear';void S.c1.offsetWidth;place(S.c1,-500,548);place(S.c2,1400,572);await sleep(1800)},
  q:['وَصَلْنا إِلى حافَةِ الرَّصيفِ، وَالسَّيّاراتُ تَتَحَرَّكُ. ماذا يَفْعَلُ سالِمٌ؟','يَقِفُ وَيَنْتَظِرُ مَعَ المُعَلِّمِ','يَعْبُرُ الآنَ بِسُرْعَةٍ'],
  good:0,
  async wrong(){pairOn=true;salemFront(true);S.s.style.transition='top 1s ease-in,left 1s';feet(S.s,470,ROADY+40);setTimeout(()=>{salemFront(false);pairOn=false},1000);await sleep(500);S.c2.style.transition='none';place(S.c2,-480,572);void S.c2.offsetWidth;S.c2.style.transition='left 1.5s ease-out';S.c2.style.left='-10px';await sleep(1600);freeze();return 'نَتَوَقَّفُ هُنا… ماذا كانَ سَيَحْدُثُ لَوْ لَمْ تَقِفِ السَّيّارَةُ؟ لا نَعْبُرُ وَالسَّيّاراتُ تَتَحَرَّكُ وَضَوْءُ المُشاةِ أَحْمَرُ، وَنَنْتَظِرُ الكَبيرَ.'},
  async right(){look('up');say('نَنْتَظِرُ حَتّى تَقِفَ السَّيّاراتُ تَمامًا، وَيَصيرَ ضَوْءُ المُشاةِ أَخْضَرَ.');
   // three cars come and stop before the zebra: one from the left, two from the right
   [S.c1,S.c2,S.c3].forEach(c=>{c.style.transition='none'});place(S.c1,1500,548);place(S.c3,1950,548);place(S.c2,-480,572);void S.c1.offsetWidth;
   S.c1.style.transition='left 2.4s cubic-bezier(.2,.7,.3,1)';S.c3.style.transition='left 2.9s cubic-bezier(.2,.7,.3,1)';S.c2.style.transition='left 2.6s cubic-bezier(.2,.7,.3,1)';
   S.c1.style.left='858px';S.c3.style.left='1168px';S.c2.style.left='-22px';await sleep(3000);
   $('pedsig').classList.add('go');say('وَقَفَتِ السَّيّاراتُ، وَصارَ ضَوْءُ المُشاةِ أَخْضَرَ.');await sleep(2000);
   // before stepping off: look left, right and left again, then take the teacher's hand
   const turn=b=>[S.t,S.s].forEach(e=>e.classList.toggle('back',b));
   S.s.src=SF.look;S.t.src=TF.point;
   say('نَنْظُرُ يَسارًا…');turn(true);await sleep(1100);
   say('ثُمَّ يَمينًا…');turn(false);await sleep(1100);
   say('ثُمَّ يَسارًا مَرَّةً أُخْرى… الطَّريقُ آمِنٌ.');turn(true);await sleep(1300);turn(false);await sleep(300);
   // Salem holds his teacher's hand, and they walk across on the zebra hand in hand
   handHold(true);say('أَمْسَكَ سالِمٌ يَدَ مُعَلِّمِهِ، وَعَبَرا مَعًا مِنْ خُطوطِ المُشاةِ.');await sleep(2000);
   const P=$('pair');P.style.transition='top 2.6s ease-in-out,left 2.6s';P.classList.add('bob');P.style.top=(712-430)+'px';await sleep(2700);P.classList.remove('bob');$('bubble').style.display='none';
   noAnim(()=>{feet(S.t,600,712);feet(S.s,480,706)});
   return 'وَقَفَ سالِمٌ وَنَظَرَ، وَانْتَظَرَ حَتّى وَقَفَتِ السَّيّاراتُ تَمامًا وَصارَ ضَوْءُ المُشاةِ أَخْضَرَ، ثُمَّ عَبَرَ مَعَ المُعَلِّمِ عَلِيٍّ مِنْ خُطوطِ المُشاةِ.'},
  book:'«لَا أَقْطَعُ الشَّارِعَ وَالسَّيَارَاتُ تَتَحَرَّكُ.»<small>كتاب التربية للمواطنة، الصف الثاني، ص 43</small>'
 },
 bus:{
  setup(){noAnim(()=>{S.bg.style.transform='translateX(-1000px)';$('zebra').style.display='none';S.ball.style.display='none';$('bstop').style.display='flex';$('gline').style.display='none';feet(S.t,330,478);feet(S.s,190,478);S.s.classList.add('flip');$('stage').classList.add('busq');S.s.src=IMG.salem;S.bus.style.left='1500px';S.bus.style.height='270px';S.bus.style.top='452px';place(S.c1,1500,590);S.c2.style.left='1500px'})},
  async intro(){S.bus.style.transition='left 3s ease-out';void S.bus.offsetWidth;S.bus.style.left='860px';await sleep(3000)},
  q:['الحافِلَةُ قادِمَةٌ. أَيْنَ يَنْتَظِرُ سالِمٌ؟','يَرْكُضُ إِلى الشّارِعِ، وَيُلَوِّحُ لِلسّائِقِ لِيَقِفَ','يَنْتَظِرُ بِجانِبِ مَوْقِفِ الحافِلَةِ'],
  good:1,
  async wrong(){S.s.src=IMG.salem;S.s.classList.add("wig");feet(S.s,270,ROADY-20);await sleep(700);S.bus.style.transition='left 1.6s ease-out';void S.bus.offsetWidth;S.bus.style.left='392px';await sleep(1700);freeze();return 'نَتَوَقَّفُ هُنا… ماذا كانَ سَيَحْدُثُ لِسالِمٍ في الشّارِعِ أَمامَ الحافِلَةِ؟ السّائِقُ قَدْ لا يَراهُ. نَنْتَظِرُ بِجانِبِ مَوْقِفِ الحافِلَةِ حَتّى تَقِفَ الحافِلَةُ تَمامًا.'},
  async right(){S.t.classList.add('back');teacherWalk(true);salemWalk(true);S.t.style.transition=S.s.style.transition='left 1.8s ease-in-out';void S.s.offsetWidth;S.t.style.left='70px';S.s.style.left='428px';await sleep(1900);teacherWalk(false);salemWalk(false);S.t.classList.remove('back');S.bus.style.transition='left 2.6s ease-out';void S.bus.offsetWidth;S.bus.style.left='660px';await sleep(2900);
   // the bus has stopped: Salem walks to its door and climbs in
   salemWalk(true);S.s.style.transition='left 1.6s linear';S.s.style.left='660px';await sleep(1650);salemWalk(false);
   S.s.style.transition='opacity .8s ease-in,transform .8s ease-in';S.s.style.transform='translateY(-18px) scale(.94)';S.s.style.opacity='0';await sleep(900);
   return 'انْتَظَرَ سالِمٌ بِجانِبِ مَوْقِفِ الحافِلَةِ حَتّى وَقَفَتِ الحافِلَةُ تَمامًا، ثُمَّ صَعِدَ إِلَيْها بِهُدوءٍ.'}
 }
};
// ---------- station three: find the dangers in one painting of the neighbourhood ----------
const HUNT=[
 {x:620,y:410,r:58,bad:true,t:'يَرْكُضُ أَمامَ السَّيّارَةِ!',s:'هذا خَطَرٌ. نَعْبُرُ مِنْ خُطوطِ المُشاةِ، بَعْدَ أَنْ نَقِفَ وَنَنْظُرَ.'},
 {x:806,y:374,r:52,bad:true,t:'يَلْعَبُ بِالدَّرّاجَةِ وَسَطَ الشّارِعِ!',s:'هذا خَطَرٌ. نَلْعَبُ بِالدَّرّاجَةِ في السّاحَةِ، بَعيدًا عَنِ السَّيّاراتِ.'},
 {x:1190,y:306,r:46,bad:true,t:'يُخْرِجُ رَأْسَهُ مِنْ نافِذَةِ الحافِلَةِ!',s:'هذا خَطَرٌ. نَجْلِسُ في مَقاعِدِنا، وَلا نُخْرِجُ رُؤوسَنا وَلا أَيْدِيَنا.'},
 {x:388,y:608,r:66,bad:true,t:'يَجْري خَلْفَ الكُرَةِ نَحْوَ الشّارِعِ!',s:'هذا خَطَرٌ. نَتْرُكُ الكُرَةَ، وَنَطْلُبُ مِنْ شَخْصٍ كَبيرٍ أَنْ يُحْضِرَها.'},
 {x:1138,y:548,r:72,bad:false,t:'هذا آمِنٌ ✔',s:'يُمْسِكُ يَدَ الكَبيرِ، وَيَنْتَظِرُ عِنْدَ خُطوطِ المُشاةِ.'},
 {x:156,y:330,r:62,bad:false,t:'هذا آمِنٌ ✔',s:'يَنْتَظِرانِ الحافِلَةَ عَلى الرَّصيفِ بِهُدوءٍ.'},
 {x:932,y:306,r:42,bad:false,t:'هذا آمِنٌ ✔',s:'يَمْشي عَلى الرَّصيفِ، بَعيدًا عَنِ السَّيّاراتِ.'}];
let hfbT;function huntSay(kind,t,s,btn,y){const f=$('hfb');clearTimeout(hfbT);f.className=kind+(y>380?' up':'');f.querySelector('h3').textContent=t;f.querySelector('p').textContent=s;
  const b=$('hbtn');b.style.display=btn?'inline-block':'none';if(btn)b.textContent=btn;f.style.display='flex';void f.offsetWidth;f.classList.add('show');if(!btn)hfbT=setTimeout(()=>f.classList.remove('show'),6000)}
async function roadHunt(){
 S.t.style.visibility=S.s.style.visibility='hidden';
 const H=$('hunt'),box=$('spots');box.innerHTML='';H.style.display='block';$('hfb').style.display='none';$('hbar').style.display='none';
 // 1) a moment to predict, then the task alone on the painting
 await guess(TELL.mission.guess);
 const m=$('mission');m.querySelector('p').innerHTML='قالَ المُعَلِّمُ عَلِيٌّ: «في الصّورَةِ <b>4</b> تَلاميذَ في خَطَرٍ.<br>اِبْحَثوا عَنْهُمْ، وَأَخْبِروني: لِماذا هُوَ خَطَرٌ؟»<br>اِضْغَطْ عَلى كُلِّ تِلْميذٍ في خَطَرٍ.';
 m.style.display='block';await new Promise(r=>$('mbtn').onclick=r);m.style.display='none';
 // 2) the search
 stars=[];drawStars(4);$('hbar').style.display='flex';let found=0;const N=HUNT.filter(h=>h.bad).length;$('hcount').textContent='0 مِنْ '+N;
 await new Promise(done=>{
  HUNT.forEach(h=>{const d=document.createElement('button');d.className='spot';d.style.cssText=`left:${h.x-h.r}px;top:${h.y-h.r}px;width:${2*h.r}px;height:${2*h.r}px`;
   d.setAttribute('aria-label','اضغط هنا');box.appendChild(d);
   d.onclick=e=>{e.stopPropagation();if(d.classList.contains('hit'))return;
    if(h.bad){d.classList.add('hit','bad');stars[found]=true;found++;drawStars(N);$('hcount').textContent=found+' مِنْ '+N;
      if(found<N)huntSay('bad',h.t,h.s,0,h.y);else{huntSay('bad',h.t,h.s,'التّالي',h.y);$('hbtn').onclick=()=>{huntSay('win','أَحْسَنْتُمْ يا مُفَتِّشي الطَّريقِ!','وَجَدْتُمُ الأَخْطارَ الأَرْبَعَةَ. هَيّا نَعودُ مَعَ سالِمٍ إِلى البَيْتِ.','نَعودُ إِلى البَيْتِ');$('hbtn').onclick=done}}}
    else{d.classList.add('ok');setTimeout(()=>d.classList.remove('ok'),1800);huntSay('good',h.t,h.s,0,h.y)}}});
  $('hunt').onclick=e=>{if(e.target.closest('#hfb,#hbar'))return;const st=$('stage').getBoundingClientRect(),yy=(e.clientY-st.top)*720/st.height;huntSay('miss','اِبْحَثْ جَيِّدًا','هذا المَكانُ لَيْسَ فيهِ خَطَرٌ. اُنْظُرْ إِلى التَّلاميذِ في الشّارِعِ.',0,yy)};
 });
 H.onclick=null;H.style.display='none';$('hfb').style.display='none';S.t.style.visibility=S.s.style.visibility='';
}
// ---------- story pages: time, place and the link between the stations ----------
const STORY={
 open:[{img:'home-am',when:'☀️ صَباحُ يَوْمٍ دِراسِيٍّ',where:'📍 أَمامَ بَيْتِ سالِمٍ',p:'في صَباحِ يَوْمٍ دِراسِيٍّ جَميلٍ، أَشْرَقَتِ الشَّمْسُ عَلى الحَيِّ.<br>حَمَلَ سالِمٌ حَقيبَتَهُ، وَوَدَّعَ والِدَتَهُ عِنْدَ البابِ.<br>قالَتْ لَهُ: «قَبْلَ أَنْ تَعْبُرَ الطَّريقَ، قِفْ وَانْظُرْ يا سالِمُ!»'},
   {img:'home-am',when:'☀️ صَباحُ يَوْمٍ دِراسِيٍّ',where:'📍 أَوَّلُ الشّارِعِ',p:'خَرَجَ سالِمٌ مِنْ مَنْزِلِهِ، فَرَأى مُعَلِّمَهُ عَلِيًّا في أَوَّلِ الشّارِعِ.<br>أَلْقى عَلَيْهِ التَّحِيَّةَ، فَابْتَسَمَ المُعَلِّمُ وَقالَ:<br>«هَيّا نَمْشي مَعًا إِلى المَدْرَسَةِ».'}],
 pre:[
  [],
  [{img:'street',when:'🕘 الضُّحى',where:'📍 أَمامَ بَوّابَةِ المَدْرَسَةِ',p:'اليَوْمَ رِحْلَةٌ مَدْرَسِيَّةٌ إِلى الحَديقَةِ!<br>خَرَجَ سالِمٌ مَعَ المُعَلِّمِ عَلِيٍّ، يَنْتَظِرانِ حافِلَةَ المَدْرَسَةِ.',btn:'هَيّا نَنْتَظِرُ'}],
  [{img:'road-hunt',when:'🔔 الحِصَّةُ الأَخيرَةُ',where:'📍 في الصَّفِّ',p:'قَبْلَ جَرَسِ الانْصِرافِ، عَرَضَ المُعَلِّمُ عَلِيٌّ عَلى السَّبّورَةِ صورَةً لِحَيِّ المَدْرَسَةِ.<br>وَقالَ: «قَبْلَ أَنْ نَعودَ إِلى بُيوتِنا، أَنْتُمُ اليَوْمَ مُفَتِّشو الطَّريقِ!»'}]],
 post:[
  [{img:'street',when:'☀️ الصَّباحُ',where:'📍 المَدْرَسَةُ',p:'مَشى سالِمٌ بَعيدًا عَنْ حافَةِ الرَّصيفِ، وَعَبَرَ مَعَ المُعَلِّمِ.<br>وَصَلَ إِلى المَدْرَسَةِ سالِمًا، وَبَدَأَ يَوْمُهُ الدِّراسِيُّ.'}],
  [{img:'street',when:'🕘 الضُّحى',where:'📍 حافِلَةُ المَدْرَسَةِ',p:'وَقَفَتِ الحافِلَةُ تَمامًا، فَصَعِدَ سالِمٌ بِهُدوءٍ،<br>وَجَلَسَ في مَقْعَدِهِ، وَانْطَلَقَتِ الرِّحْلَةُ.'}],
  [{img:'home-pm',when:'🌇 العَصْرُ',where:'📍 بَيْتُ سالِمٍ',p:'مَشى سالِمٌ عَلى الرَّصيفِ، وَعَبَرَ مِنْ خُطوطِ المُشاةِ.<br>وَصَلَ إِلى البَيْتِ، فَاسْتَقْبَلَتْهُ أُمُّهُ: «الحَمْدُ لِلّهِ عَلى سَلامَتِكَ!»'},
   {img:'home-pm',when:'🌇 العَصْرُ',where:'📍 بَيْتُ سالِمٍ',p:'<b class="big">سالِمٌ وَصَلَ بِسَلامٍ!</b>'}]]};
// the storyteller pauses inside a scene: first the event, then "what do you expect?", then the question
const TELL={
 walk:{tell:'مَشى سالِمٌ مَعَ المُعَلِّمِ عَلِيٍّ عَلى الرَّصيفِ، وَالسَّيّاراتُ تَمُرُّ مُسْرِعَةً بِجانِبِهِما.<br>رَأى سالِمٌ حافَةَ الرَّصيفِ، فَقالَ في نَفْسِهِ:<br>«سَأَمْشي عَلَيْها كَأَنَّني أَمْشي عَلى حَبْلٍ!»',
  guess:'لَوْ مَشى سالِمٌ عَلى حافَةِ الرَّصيفِ،<br>ماذا تَتَوَقَّعُ أَنْ يَحْدُثَ؟'},
 ball:{tell:'أَخْرَجَ سالِمٌ كُرَتَهُ الجَديدَةَ، وَأَخَذَ يُدَحْرِجُها بِقَدَمِهِ وَهُوَ يَمْشي…<br>وَفَجْأَةً… أَفْلَتَتِ الكُرَةُ مِنْهُ!',
  guess:'تَدَحْرَجَتِ الكُرَةُ إِلى الشّارِعِ!<br>ماذا تَتَوَقَّعُ أَنْ يَفْعَلَ سالِمٌ؟<br>وَماذا قَدْ يَحْدُثُ لَوْ جَرى خَلْفَها؟'},
 cross:{tell:'اِقْتَرَبا مِنَ المَدْرَسَةِ، فَسَمِعَ سالِمٌ صَوْتَ الجَرَسِ مِنْ بَعيدٍ!<br>خافَ أَنْ يَتَأَخَّرَ عَنِ الطّابورِ،<br>وَالمَدْرَسَةُ في الجِهَةِ الأُخْرى مِنَ الشّارِعِ.',
  guess:'السَّيّاراتُ ما زالَتْ تَتَحَرَّكُ، وَسالِمٌ مُسْتَعْجِلٌ.<br>ماذا تَتَوَقَّعُ أَنْ يَفْعَلَ؟'},
 bus:{tell:'رَأى سالِمٌ الحافِلَةَ الصَّفْراءَ مِنْ بَعيدٍ، فَقَفَزَ قَلْبُهُ مِنَ الفَرَحِ!<br>أَرادَ أَنْ يَكونَ أَوَّلَ مَنْ يَصْعَدُ إِلَيْها.',
  guess:'الحافِلَةُ تَقْتَرِبُ مِنَ الرَّصيفِ، وَسالِمٌ مُتَحَمِّسٌ.<br>أَيْنَ تَتَوَقَّعُ أَنْ يَقِفَ؟ وَلِماذا؟'},
 mission:{guess:'اُنْظُروا إِلى صورَةِ الحَيِّ عَلى السَّبّورَةِ…<br>هَلْ تَتَوَقَّعونَ أَنَّ كُلَّ التَّلاميذِ فيها يَنْتَبِهونَ لِلطَّريقِ؟'}};
const tell=p=>storyPages([{over:'tell',when:'📖 القِصَّةُ',where:'',p}]);
const guess=p=>storyPages([{over:'guess',when:'🤔 تَوَقَّعْ',where:'',p:p+'<small>فَكِّرْ… وَشارِكْ زُمَلاءَكَ تَوَقُّعَكَ.</small>',btn:'لِنَرَ ماذا حَدَثَ'}]);
async function storyPages(list){const st=$('story');
 for(const pg of list||[]){st.classList.remove('tell','guess');if(pg.over)st.classList.add(pg.over);else st.querySelector('.pic').src='assets/images/'+pg.img+(pg.img==='street'?'.jpg':'.webp');
  st.querySelector('.when').textContent=pg.when;st.querySelector('.where').textContent=pg.where;st.querySelector('.page p').innerHTML=pg.p;
  st.classList.toggle('dim',pg.img==='street'||pg.img==='road-hunt');$('sbtn').textContent=pg.btn||'التّالي';
  st.style.display='block';st.classList.remove('in');void st.offsetWidth;st.classList.add('in');
  await new Promise(r=>$('sbtn').onclick=r)}
 st.style.display='none'}
const chapters=[
 {title:'المحطة الأولى: الرصيف',list:['walk','ball','cross'],end:{stamp:'خُتِمَتْ بِطاقَةُ رِحْلَتي الآمِنَةِ: الرَّصيفُ',rhyme:'قَبْلَ أَنْ تَعْبُرَ الطَّريقْ، قِفْ وَانْظُرْ يا سالِمْ<br>أَمْشي وَلا أَرْكُضْ… وَأَعْبُرُ مَعَ الكِبارْ'}},
 {title:'المحطة الثانية: الحافلة',list:['bus'],end:{stamp:'أَحْسَنْتُمْ! نَنْتَظِرُ الحافِلَةَ بِجانِبِ مَوْقِفِها',rhyme:'قَبْلَ أَنْ تَعْبُرَ الطَّريقْ، قِفْ وَانْظُرْ يا سالِمْ'}},
 {title:'المحطة الثالثة: طريق العودة',list:['mission'],end:{stamp:'أَحْسَنْتُمْ يا مُفَتِّشي الطَّريقِ!',rhyme:'قَبْلَ أَنْ تَعْبُرَ الطَّريقْ، قِفْ وَانْظُرْ يا سالِمْ'}}
];
async function runScene(key){
 hideUI();
 if(key==='mission'){await roadHunt();return;}
 const sc=scenes[key];sc.setup();await sleep(50);
 if(TELL[key])await tell(TELL[key].tell);
 await sc.intro();look('down');
 if(TELL[key])await guess(TELL[key].guess);
 look('up');
 while(true){
  ask(...sc.q);
  const pick=await new Promise(r=>{$('chA').onclick=()=>r(0);$('chB').onclick=()=>r(1)});
  $('choices').style.display='none';$('vote').style.display='none';$('bubble').style.display='none';pupils(pick===sc.good);
  if(pick===sc.good){const t=await sc.right();stars[si]=true;drawStars(chapters[ci].list.length);await panel(true,t,sc.book);return}
  const t=await sc.wrong();await panel(false,t);freeze(false);pupils();sc.setup();await sleep(60);
  if(sc.intro&&key==='ball'){await sc.intro()}
 }
}
async function runChapter(i){
 ci=i;stars=[];$('menu').style.display='none';$('end').style.display='none';$('title').textContent=chapters[i].title;
 const L=chapters[i].list;drawStars(L[0]==='mission'?0:L.length);
 hideUI();await storyPages(STORY.pre[i]);
 for(si=0;si<L.length;si++){await runScene(L[si])}
 hideUI();await storyPages(STORY.post[i]);const e=chapters[i].end;
 if(e){$('end').querySelector('.stamp').textContent=e.stamp;$('end').querySelector('.rhyme').innerHTML=e.rhyme.replace('، ','،<br>').replace('… ','…<br>');$('end').style.display='flex'}else{$('menu').style.display='flex'}
}
document.querySelectorAll('#menu .chap').forEach(b=>b.onclick=()=>{if(b.classList.contains('locked')){b.classList.remove('nope');void b.offsetWidth;b.classList.add('nope');return}runChapter(+b.dataset.c)});
// ---------- safe journey passport: one stamp per finished chapter, kept on this device ----------
const PKEY='salemPassport';
let done=[false,false,false];
// one shared class computer: every refresh starts the story fresh; only the menu button carries the stamps over its own reload
try{localStorage.removeItem(PKEY);const v=JSON.parse(sessionStorage.getItem('salemHome'));sessionStorage.removeItem('salemHome');if(Array.isArray(v)&&v.length===3)done=v.map(Boolean)}catch(e){}
// stations open one after another; the safe-journey card appears only when the whole story is done
// the teacher's key opens every station directly, so each class session can start at its own station
let teach=false;try{teach=sessionStorage.getItem('salemTeach')==='1';sessionStorage.removeItem('salemTeach')}catch(e){}
function markMenu(){document.querySelectorAll('#menu .chap').forEach(c=>{const i=+c.dataset.c;c.classList.toggle('done',done[i]);c.classList.toggle('locked',!teach&&i>0&&!done[i-1])});
  const end=done[2]||teach;$('passbtn').style.display=end?'':'none';$('menulearn').style.display=end?'':'none';$('menu').classList.toggle('complete',end);
  const k=$('teach');k.classList.toggle('on',teach);k.textContent=teach?'🔓 المَحَطّاتُ مَفْتوحَةٌ':'🔑 لَوْحَةُ المُعَلِّمِ'}
$('teach').onclick=()=>{teach=!teach;markMenu()};
markMenu();
function savePass(){markMenu()}
function showPass(fresh){
  if(fresh!==undefined){done[fresh]=true;savePass()}
  $('end').style.display='none';$('menu').style.display='none';$('passport').style.display='flex';
  document.querySelectorAll('#passport .stn').forEach((el,i)=>{el.classList.toggle('done',done[i]);el.classList.remove('fresh');if(i===fresh){void el.offsetWidth;el.classList.add('fresh')}});
  const n=done.filter(Boolean).length,all=n===3;
  $('passport').classList.toggle('all',all);
  $('learnbtn').style.display=all?'':'none';$('passnext').style.display=all?'none':'';
  $('passmsg').textContent=all?'اِكْتَمَلَتْ رِحْلَةُ سالِمٍ: وَصَلَ بِسَلامٍ! أَحْسَنْتُمْ يا أَبْطالَ الطَّريقْ!':n===0?'أَكْمِلوا المَحَطّاتِ لِتَخْتِموا البِطاقَةَ':(n===2?'بَقِيَ خَتْمٌ واحِدٌ':'بَقِيَ خَتْمانِ')+' لِتَنالوا الوِسامَ';
  const r=$('passreset');r.dataset.sure='';r.textContent='صَفٌّ جَديدٌ (مَسْحُ الأَخْتامِ)';
}
$('ebtn').onclick=()=>showPass(ci);
$('passbtn').onclick=()=>showPass();
$('passnext').onclick=()=>{const i=done.indexOf(false);$('passport').style.display='none';if(i<0){$('menu').style.display='flex';return}runChapter(i)};
$('passback').onclick=()=>{$('passport').style.display='none';$('menu').style.display='flex'};
$('passreset').onclick=()=>{const r=$('passreset');if(!r.dataset.sure){r.dataset.sure='1';r.textContent='اضْغَطْ مَرَّةً أُخْرى لِلتَّأْكيدِ';return}done=[false,false,false];savePass();showPass()};
// the menu button returns straight to the stations, not to the cover
$('home').onclick=()=>{try{sessionStorage.setItem('salemMenu','1');sessionStorage.setItem('salemHome',JSON.stringify(done));if(teach)sessionStorage.setItem('salemTeach','1')}catch(e){}location.reload()};
const pg=i=>{['p1','p2','p3'].forEach((k,j)=>$(k).style.display=(j===i?'block':'none'))};
let toMenu=false;try{toMenu=sessionStorage.getItem('salemMenu')==='1';sessionStorage.removeItem('salemMenu')}catch(e){}
pg(toMenu?-1:0);
// first the class predicts the title from a picture, then the cover reveals it
if(!toMenu){$('p0').style.display='block'}
$('go0').onclick=()=>{const p=$('p0');p.classList.add('out');$('p1').classList.add('reveal');setTimeout(()=>{p.style.display='none';p.classList.remove('out')},700)};$('go1').onclick=async()=>{pg(-1);$('menu').style.display='none';await storyPages(STORY.open);$('menu').style.display='';pg(1)};$('go2').onclick=()=>pg(2);$('go3').onclick=()=>{pg(-1)};

// ---------- end of the story: what did we learn and the scroll ----------
(function(){
 const L=$('learn'),views={q:$('lq'),s:$('ls')};
 function show(v){Object.values(views).forEach(x=>x.classList.remove('on'));views[v].classList.add('on')}
 function openLearn(){$('passport').style.display='none';$('menu').style.display='none';L.style.display='block';show('q')}
 $('learnbtn').onclick=openLearn;$('menulearn').onclick=openLearn;
 $('openscroll').onclick=()=>{show('s');try{SOUND.star()}catch(e){}};
 // back to the cover with the title and the motto
 function toStart(){L.style.display='none';$('passport').style.display='none';$('end').style.display='none';$('menu').style.display='none';hideUI();pg(0);const c=$('p1');c.classList.remove('reveal');void c.offsetWidth;c.classList.add('reveal')}
 $('toact').onclick=toStart;$('passstart').onclick=toStart;
})();
