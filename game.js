(() => {
'use strict';
const $ = id => document.getElementById(id);
const cf = window.CF || null;
const school = !!cf;
const levels = {untimed:0, easy:150, medium:90, hard:45};
const none = 'No Shortcut';
const levelName = d => d[0].toUpperCase()+d.slice(1);
const time = s => Math.floor(s/60)+':'+String(Math.floor(s%60)).padStart(2,'0');
const icon = name => '<svg aria-hidden="true"><use href="#'+name+'"/></svg>';
const escape = text => String(text).replace(/[&<>"']/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
const badge = ed => '<span class="app '+ed+'" aria-hidden="true">'+EDITIONS[ed].badge+'</span>';
const img = (tool,ed=edition) => '<img draggable="false" alt="" src="'+TOOL_ART[ed+'/'+tool.id]+'">';
const shuffle = array => {
  const a=Array.from(array);
  for(let i=a.length-1;i>0;--i){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}
  return a;
};
const all = ed => EDITIONS[ed].groups.flatMap((g,slot)=>g.tools.map(t=>({...t,slot})));
const keyFor = tool => tool.key || none;
const slotId = n => 'slot'+n;
const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
const prefix='cf.shady.v1.'+(school?'school.':'local.');
let canStore=true;
function load(key,fallback){
  try{return JSON.parse(localStorage.getItem(prefix+key))??fallback;}catch{canStore=false;return fallback;}
}
function write(key,v){
  try{localStorage.setItem(prefix+key,JSON.stringify(v));}catch{canStore=false;}
}
let edition=load('program','photoshop'), level=load('level','easy');
if(!Object.hasOwn(EDITIONS,edition))edition='photoshop';
if(!Object.hasOwn(levels,level))level='easy';
const prefs=load('settings',{still:false,higher:false});
let nickname=school?'':load('nickname','Park Scout');
let local=school?[]:load('scores',[]);
if(!Array.isArray(local))local=[];
let round=null, clockStart=null, outerPause=false, panel='', backPanel='', inFlight=null;
const noMotion=()=>prefs.still||reduced.matches;
const scope=()=>({edition,mode:'park',difficulty:level});
const active=()=>round && !round.done;
const visible=()=>!$('popup').open && !document.hidden && !outerPause;
function refreshPrefs(){
  document.body.classList.toggle('still',!!prefs.still);
  document.body.classList.toggle('higher',!!prefs.higher);
  $('identityText').textContent='Playing as '+(school?cf.name:nickname);
  if(!school&&!active()){
    $('identityText').innerHTML='Playing as <button type="button" title="Change nickname">'+escape(nickname)+'</button>';
    $('identityText').firstElementChild.onclick=settings;
  }
  $('storage').textContent=school?'School leaderboard':canStore?'Scores saved on this browser':'Scores available in this tab only';
}
if(school){
  $('ranks').hidden=true;
  $('home').href='https://sites.google.com/apsb.org/curioforge-edu/home';
  cf.onBoard(()=>refreshPrefs());
}
// Occlusion edges trace objects in the 2021 × 778 illustration.
// A separate clipping polygon for each tool lets it emerge from its own hiding spot.
const spots=[
 [260,103,-12, [[139,174],[188,152],[253,134],[307,124],[338,130],[408,151]]],
 [635,331,8, [[455,371],[552,367],[726,362],[749,371]]],
 [1540,239,-9, [[1409,274],[1580,258],[1604,268]]],
 [1708,327,9, [[1566,440],[1621,383],[1666,360],[1693,353],[1710,353],[1741,361],[1798,360]]],
 [430,580,10, [[313,573],[356,574],[389,592],[407,590],[434,609],[510,626],[554,621]]],
 [1396,639,-10, [[1288,693],[1342,702],[1377,671],[1404,664],[1433,669],[1463,689],[1520,700]]],
 [1888,532,-12, [[1775,631],[1840,574],[1878,570],[1891,540],[1915,533],[1936,549],[1962,537],[2021,477]]],
 [502,257,10, [[380,309],[421,293],[458,283],[477,274],[509,289],[530,276],[561,292],[624,316]]],
 [1100,327,-8, [[990,370],[1021,362],[1075,344],[1110,341],[1147,345],[1194,363],[1249,380]]],
 [154,544,13, [[5,622],[74,570],[99,599],[148,595],[196,593],[228,603],[275,639]]],
 [303,392,-10, [[86,494],[269,467],[288,441],[315,457],[350,467],[405,473]]],
 [590,602,-7, [[449,702],[505,677],[551,646],[595,633],[620,635],[666,652],[715,686]]]
];
function hiding(tool,spot,wanted=false){
  const [x,y,angle,edge]=spots[spot], points=[[0,0],[2021,0],[2021,edge.at(-1)[1]],...edge.slice().reverse(),[0,edge[0][1]]];
  const clip=points.map(([a,b])=>(a/20.21)+'% '+(b/7.78)+'%').join(',');
  return '<div class="hideSpot" style="clip-path:polygon('+clip+')"><div class="token'+(wanted?' wanted':'')+
    '" style="left:'+x/20.21+'%;top:'+y/7.78+'%;--twist:'+angle+'deg;--delay:-'+(spot*.87)+'s">'+img(tool)+'</div></div>';
}
function showSetup(){
  round=null;
  document.body.classList.remove('playing');
  for(const id of ['hud','toolbox','task'])$(id).hidden=true;
  $('welcome').hidden=$('titleArt').hidden=false;
  $('programs').innerHTML=Object.entries(EDITIONS).map(([ed,cfg])=>'<button data-ed="'+ed+'" aria-pressed="'+(ed===edition)+'">'+badge(ed)+cfg.name+'</button>').join('');
  $('levels').innerHTML=Object.entries(levels).map(([d,s])=>'<button data-level="'+d+'" aria-pressed="'+(d===level)+'">'+levelName(d)+'<small>'+(s?time(s):'No limit')+'</small></button>').join('');
  selectSetup();
}
function selectSetup(){
  document.body.dataset.ed=edition;
  const cfg=EDITIONS[edition], tools=all(edition), n=levels[level];
  document.querySelectorAll('#programs button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.ed===edition));
  document.querySelectorAll('#levels button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.level===level));
  $('summary').innerHTML='<b>'+cfg.name+' · '+tools.length+' tools</b> &nbsp; '+(n?time(n)+' for the whole round':'Work at your own pace');
  const faces=cfg.groups.map(g=>g.tools.find(t=>t.id===g.parent)||g.tools[0]);
  const preview=[0,7,2,3,9,6];
  const picks=[0,Math.floor(faces.length*.36),Math.floor(faces.length*.65),faces.length-1,Math.floor(faces.length*.47),Math.floor(faces.length*.8)];
  $('hiding').innerHTML=preview.map((p,i)=>hiding(faces[picks[i]],p)).join('');
  if(cf)cf.scope(scope());
  refreshPrefs();
}
$('programs').onclick=e=>{const b=e.target.closest('button');if(b){edition=b.dataset.ed;write('program',edition);selectSetup();}};
$('levels').onclick=e=>{const b=e.target.closest('button');if(b){level=b.dataset.level;write('level',level);selectSetup();}};
$('start').onclick=()=>start();
function start(retry=null){
  closePanel(false);
  const cfg=EDITIONS[edition], deck=shuffle(retry||all(edition));
  // Open a full round with a familiar shortcut before introducing unassigned tools.
  if(!retry){
    const i=deck.findIndex(t=>/^[A-Z]$/.test(t.key)&&cfg.groups[t.slot].parent===t.id);
    if(i>0)[deck[0],deck[i]]=[deck[i],deck[0]];
  }
  const count=Math.min(8,deck.length);
  const locations=shuffle([0,1,2,3,5,6,8,9]);
  if(Math.random()<.5)locations[locations.indexOf(1)]=7;
  if(Math.random()<.5)locations[locations.indexOf(9)]=10;
  if(Math.random()<.5)locations[locations.indexOf(5)]=11;
  round={deck,index:0,correct:0,streak:0,best:0,used:0,limit:retry?0:levels[level]*1000,
    review:!!retry,records:[],phase:'question',done:false,id:cf?cf.id():null,
    locations:locations.slice(0,count),keys:[...new Set(all(edition).map(t=>t.key).filter(Boolean))]};
  document.body.classList.add('playing');
  $('welcome').hidden=$('titleArt').hidden=true;
  for(const id of ['hud','toolbox','task'])$(id).hidden=false;
  $('current').innerHTML=badge(edition)+'<span class="appname">'+cfg.name+'</span><span class="diff">'+(retry?'Retry':levelName(level))+'</span>';
  $('current').setAttribute('aria-label',cfg.name+' '+(retry?'Retry':levelName(level)));
  $('slots').style.setProperty('--cols',cfg.groups.length<=10?10:Math.ceil(cfg.groups.length/Math.ceil(cfg.groups.length/10)));
  $('slots').innerHTML=cfg.groups.map((g,i)=>'<div class="slot'+(g.tools.length>1?' more':'')+'" id="'+slotId(i)+'" title="'+escape(g.tools[0].name)+' group">'+img(g.tools.find(t=>t.id===g.parent)||g.tools[0])+'</div>').join('');
  $('collection').disabled=false;
  if(cf)cf.scope(scope());
  refreshPrefs();
  nextQuestion();
}
function drawPark(){
  const r=round, n=r.locations.length;
  // Successive tools stay in their original hiding place until they are called.
  $('hiding').innerHTML=r.deck.slice(r.index,r.index+n).map((t,i)=>hiding(t,r.locations[(i+r.index)%n],!i)).join('');
}
function options(tool){
  const correct=keyFor(tool);
  const other=shuffle(round.keys.filter(k=>k!==correct&&!tool.alt.includes(k))).slice(0,tool.key?2:3);
  return [...shuffle(tool.key?[correct,...other]:other),none];
}
function showCounts(){
  $('caught').textContent=round.correct;
  $('streak').textContent=round.streak;
  $('caught').setAttribute('aria-label',round.correct+' rescued');
}
function nextQuestion(){
  const r=round,tool=r.deck[r.index];
  r.phase='question';
  r.options=options(tool);
  drawPark();
  document.querySelectorAll('.slot.next').forEach(el=>el.classList.remove('next'));
  $(slotId(tool.slot)).classList.add('next');
  $('target').innerHTML=img(tool);
  $('step').textContent='Tool '+(r.index+1)+' of '+r.deck.length;
  $('question').innerHTML='What is the shortcut for the <strong>'+escape(tool.name)+'</strong> tool?';
  $('choices').innerHTML=r.options.map((key,i)=>'<button data-choice="'+i+'" class="'+(key.startsWith('Shift+')?'shift':'')+'"><small>'+(i+1)+'</small>'+escape(key.replace('Shift+','Shift + '))+'</button>').join('');
  $('info').className='';
  $('info').innerHTML=icon('keyboard')+'Choose an answer, press 1–4, or type the shortcut.';
  $('question').focus({preventScroll:true});
  showCounts();paintTime();syncClock();
}
function elapsed(){
  return round.used+(clockStart===null?0:Math.max(0,performance.now()-clockStart));
}
function stopClock(){
  if(clockStart!==null && round)round.used=elapsed();
  clockStart=null;
}
function syncClock(){
  if(active()&&round.phase==='question'&&visible()){
    if(clockStart===null)clockStart=performance.now();
  }else stopClock();
}
function paintTime(){
  const r=round, used=elapsed();
  const seconds=r.limit?Math.max(0,Math.ceil((r.limit-used)/1000)):Math.floor(used/1000);
  $('time').textContent=time(seconds);
  $('time').parentElement.classList.toggle('hot',r.limit>0&&seconds<=10);
}
setInterval(()=>{
  if(!active()||clockStart===null)return;
  paintTime();
  if(round.limit&&elapsed()>=round.limit)finish('timeout');
},80);
function land(tool){
  const slot=$(slotId(tool.slot));
  slot.innerHTML=img(tool);slot.classList.add('filled');slot.classList.remove('next');
  slot.title=round.records.filter(t=>t.right&&t.tool.slot===tool.slot).map(t=>t.tool.name+' · '+keyFor(t.tool)).join('\n');
}
function hop(tool){
  const r=round, source=document.querySelector('.wanted'),dest=$(slotId(tool.slot));
  if(!source||noMotion()||!source.animate){if(source)source.style.visibility='hidden';land(tool);return;}
  const a=source.getBoundingClientRect(),b=dest.getBoundingClientRect();
  const size=source.offsetWidth, x=a.left+a.width/2, y=a.top+a.height/2;
  const dx=b.left+b.width/2-x,dy=b.top+b.height/2-y;
  source.style.visibility='hidden';
  const fly=document.createElement('div');
  fly.className='flier';fly.innerHTML=img(tool);
  Object.assign(fly.style,{left:x-size/2+'px',top:y-size/2+'px',width:size+'px'});
  document.body.append(fly);
  const frames=[];
  for(let i=0;i<=36;i++){
    const t=i/36,arc=4*t*(1-t),lift=Math.min(145,Math.max(y-58,28));
    const up=Math.max(42-y,dy*t-arc*lift);
    frames.push({transform:'translate('+dx*t*t*(2-t)+'px,'+up+'px) rotate('+(-10*(1-t)+arc*18)+'deg) scale('+(1-(1-Math.min(b.width,b.height)/size)*t*t+.15*arc)+')'});
  }
  let ended=false;
  const complete=()=>{
    if(ended)return;
    ended=true;fly.remove();inFlight=null;
    if(round!==r)return;
    land(tool);
    if(noMotion())return;
    dest.animate([{transform:'scale(.84)'},{transform:'scale(1.18)'},{transform:'scale(1)'}],{duration:210});
    for(let j=0;j<8;j++){
      const s=document.createElement('i'),ang=j*Math.PI/4;
      s.className='spark';s.style.left=(b.left+b.width/2-5)+'px';s.style.top=(b.top+b.height/2-5)+'px';
      document.body.append(s);
      const anim=s.animate([{transform:'scale(.5)'},{opacity:1,offset:.38},{transform:'translate('+Math.sin(ang)*40+'px,'+Math.cos(ang)*40+'px) scale(1.2)',opacity:0}],{duration:330});
      anim.onfinish=()=>s.remove();
    }
  };
  inFlight=complete;
  fly.animate(frames,{duration:555,easing:'cubic-bezier(.22,.61,.63,.99)'}).onfinish=complete;
}
function answer(i){
  if(!active()||round.phase!=='question'||!visible()||!Number.isInteger(i)||i<0||i>3)return;
  stopClock();
  const r=round;
  if(r.limit&&r.used>=r.limit){paintTime();finish('timeout');return;}
  const tool=r.deck[r.index],pick=r.options[i],correct=keyFor(tool),ok=pick===correct;
  r.phase='feedback';
  r.records.push({tool,pick,right:ok});
  r.streak=ok?r.streak+1:0;r.best=Math.max(r.best,r.streak);
  if(ok)r.correct++;
  showCounts();paintTime();
  [...$('choices').children].forEach((b,j)=>{
    b.disabled=true;
    if(r.options[j]===correct)b.classList.add('yes');
    else if(j===i)b.classList.add('no');
  });
  $('info').className=ok?'good':'bad';
  $('info').innerHTML=icon(ok?'check':'cross')+escape((ok?'Correct! ':'Incorrect. ')+tool.name+' · '+correct);
  if(ok)hop(tool);
  r.wait=setTimeout(()=>{
    if(round!==r||r.done)return;
    if(inFlight)inFlight();
    r.index++;
    if(r.index===r.deck.length)finish('complete');
    else nextQuestion();
  },ok?740:1350);
}
$('choices').onclick=e=>{const b=e.target.closest('[data-choice]');if(b)answer(Number(b.dataset.choice));};
function closePanel(resume=true){
  panel='';backPanel='';
  if($('popup').open)$('popup').close();
  if(resume)syncClock();
}
function dialog(id,title,content,closable=true){
  stopClock();
  panel=id;
  $('inside').innerHTML='<div class="dlghead"><h2 id="dialogTitle">'+title+'</h2>'+
    (closable?'<button class="flat" data-action="close" aria-label="Close">'+icon('cross')+'</button>':'')+'</div>'+content;
  if(!$('popup').open)$('popup').showModal();
  const focus=$('inside').querySelector('.primary')||$('inside').querySelector('button');
  if(focus)focus.focus({preventScroll:true});
  $('popup').scrollTop=0;
}
function action(id,label,primary=false){
  return '<button data-action="'+id+'" class="'+(primary?'primary':'')+'">'+label+'</button>';
}
function leave(){
  if(panel==='summary'){toMenu();return;}
  if(backPanel==='summary'){backPanel='';results();return;}
  closePanel();
}
function toMenu(){
  closePanel(false);showSetup();$('start').focus({preventScroll:true});
}
function pause(end=false){
  if(!active())return;
  const count=round.records.length;
  const done=round.review?'Finish retry':count?'End &amp; save':'Leave round';
  dialog('pause',end?'End this round?':'Round paused',
   '<p>'+EDITIONS[edition].name+' · '+(round.review?'Retry':levelName(level))+' · '+round.correct+' rescued</p><p>'+
   (round.review?'This practice round stays off the leaderboard.':count?'You can finish now and save the answers you’ve given so far.':'Answer at least one question to record a score.')+
   '</p><div class="actions">'+action('finish',done)+action('close','Resume',true)+'</div>');
}
function help(){
  dialog('help','How to play',
    '<ol><li>Choose a <b>2025 program</b> and a difficulty. Untimed covers the full toolbar. Easy gives you <b>2:30</b>, Medium <b>1:30</b> and Hard <b>0:45</b> for the whole round.</li>'+
    '<li>Find the icon outlined in gold. Choose its <b>default shortcut</b> or press 1–4. You can also type a displayed shortcut, including Shift. Press 4 for <b>No Shortcut</b>.</li>'+
    '<li>Some tools share a key. In Photoshop, choose the letter for the tool group, even if you cycle through it with Shift. Use the English desktop defaults. A custom shortcut does not count.</li>'+
    '<li>Each correct match earns <b>one point</b>. Rescued tools hop into their group. Small triangles indicate flyouts. View tools shows the shortcuts you’ve found.</li>'+
    '<li>Play until time runs out, finish the deck, or choose <b>End round</b> after one answer. Ties favor fewer misses, then faster time in timed rounds. Feedback and pauses use no time.</li></ol>'+
    '<p>Retry missed tools for unranked practice. '+(school?'Ranked results use your school nickname.':'Use Settings to change your nickname before a round. Scores stay in this browser when storage is available.')+'</p><div class="actions">'+action('close','Got it',true)+'</div>');
}
function settings(){
  dialog('settings','Settings',
    (school?'<p>Use your nickname in the school bar to manage your profile.</p>':
      '<label class="formline">Player nickname<input id="nickname" type="text" maxlength="20" value="'+escape(nickname)+'" autocomplete="off" '+(active()?'disabled':'')+'></label><p class="small">'+(active()?'Finish the round to change players.':'Use a nickname. Leave out your real name and email.')+'</p>')+
    '<label class="row">Reduce motion<input type="checkbox" id="still" '+(prefs.still?'checked':'')+'></label>'+
    '<label class="row">Higher contrast<input type="checkbox" id="higher" '+(prefs.higher?'checked':'')+'></label>'+
    '<p class="small">Your device’s reduced motion preference also applies.</p><div class="actions">'+action('close','Cancel')+action('prefs','Save settings',true)+'</div>');
}
function list(records,missed=false){
  return '<div class="list">'+records.map(({tool,pick})=>'<div class="review">'+img(tool)+'<div>'+escape(tool.name)+
    '<small>'+(missed?'You chose '+escape(pick):escape(tool.use))+'</small></div><b>'+escape(keyFor(tool))+'</b></div>').join('')+'</div>';
}
function collection(){
  const tools=round.records.filter(t=>t.right).sort((a,b)=>a.tool.slot-b.tool.slot);
  dialog('tools','Rescued tools',tools.length?list(tools):'<p>Choose the correct shortcut to return your first tool.</p>');
}
const compare=(a,b)=>b.correct-a.correct||(a.total-a.correct)-(b.total-b.correct)||(a.difficulty==='untimed'?0:a.seconds-b.seconds);
function localBoard(ed,diff){
  const best=new Map();
  for(const a of local.filter(x=>x.edition===ed&&x.difficulty===diff).sort(compare)){
    const id=a.name.toLowerCase();
    if(!best.has(id))best.set(id,{...a,count:0});
    best.get(id).count++;
  }
  const rows=[...best.values()];
  rows.forEach((row,i)=>{row.rank=i&&!compare(rows[i-1],row)?rows[i-1].rank:i+1;});
  return rows;
}
function scores(){
  if(cf){cf.open();return;}
  if(panel==='summary')backPanel='summary';
  const filter=(id,items,selected)=>'<select id="'+id+'" aria-label="'+(id==='boardEd'?'Program':'Difficulty')+'">'+items.map(([key,label])=>'<option value="'+key+'" '+(key===selected?'selected':'')+'>'+label+'</option>').join('')+'</select>';
  dialog('board','Leaderboard','<p>Best score per nickname on this browser. Fewer misses break ties, then faster time in timed rounds.</p>'+
   '<div class="filters">'+filter('boardEd',Object.entries(EDITIONS).map(([k,c])=>[k,c.name]),edition)+
   filter('boardDiff',Object.keys(levels).map(d=>[d,levelName(d)]),level)+'</div><div id="boardTable"></div>');
  const render=()=>{
    const rows=localBoard($('boardEd').value,$('boardDiff').value);
    $('boardTable').innerHTML=rows.length?'<div class="list"><table><thead><tr><th>Rank</th><th>Player</th><th>Time</th><th>Misses</th><th>Points</th></tr></thead><tbody>'+
      rows.map(r=>'<tr><td>#'+r.rank+'</td><td>'+escape(r.name)+'</td><td>'+time(r.seconds)+'</td><td>'+(r.total-r.correct)+'</td><td>'+r.correct+'</td></tr>').join('')+
      '</tbody></table></div>':'<p>No scores here yet. Answer a question and finish the round to rank.</p>';
  };
  $('boardEd').onchange=$('boardDiff').onchange=render;render();
}
function finish(reason){
  if(!active())return;
  const r=round;
  clearTimeout(r.wait);stopClock();
  if(inFlight)inFlight();
  r.done=true;r.reason=r.records.length===r.deck.length?'complete':reason;
  if(r.limit&&r.used>=r.limit&&r.reason!=='complete')r.reason='timeout';
  r.seconds=r.reason==='timeout'?r.limit/1000:Math.min(r.limit?r.limit/1000:31536000,Math.round(r.used/1000));
  r.misses=r.records.filter(t=>!t.right);
  const count=r.records.length;
  if(!count&&reason!=='timeout'){toMenu();return;}
  if(!count)r.receipt='No answers this time. Try a longer round to record a score.';
  else if(r.review)r.receipt='Practice complete. Your earlier score stays the same.';
  else{
    const attempt={...scope(),id:r.id,score:r.correct,correct:r.correct,total:count,seconds:r.seconds,hints:0,ending:r.reason};
    if(cf){
      r.receipt='Saving your score… Check the school bar for updates.';
      try{cf.save(attempt);}catch{r.receipt='The school save could not start. Tell your teacher.';r.warn=true;}
    }else{
      local.push({...attempt,name:nickname,when:Date.now()});
      local=local.slice(-1000);write('scores',local);
      const me=localBoard(edition,level).find(row=>row.name.toLowerCase()===nickname.toLowerCase());
      r.receipt=(canStore?'Saved on this browser':'Saved for this tab only')+' · Best rank #'+me.rank+' · '+nickname;
    }
  }
  refreshPrefs();results();
}
function results(){
  const r=round;
  const title=r.reason==='timeout'?'Time’s up!':r.correct===r.deck.length?'All tools rescued!':r.review?'Practice complete':'Round complete';
  dialog('summary',title,'<p>'+EDITIONS[edition].name+' · '+(r.review?'Retry':levelName(level))+' · '+r.records.length+' of '+r.deck.length+' answered</p>'+
   '<div class="metrics"><div><b>'+r.correct+'</b>Rescued</div><div><b>'+r.misses.length+'</b>Misses</div><div><b>'+time(r.seconds)+'</b>Active time</div></div>'+
   '<p id="receipt" role="status" class="'+(r.warn?'warn':'')+'">'+escape(r.receipt)+'</p>'+
   (r.misses.length?'<h3>Missed tools · correct shortcuts</h3>'+list(r.misses,true):'')+
   '<div class="actions">'+action('menu','Main menu')+action('rank','Leaderboard')+(r.misses.length?action('retry','Retry missed'):'')+action('again','Play again',true)+'</div>',false);
}
$('inside').onclick=e=>{
  const a=e.target.closest('[data-action]')?.dataset.action;
  if(a==='close')leave();
  else if(a==='prefs'){
    prefs.still=$('still').checked;prefs.higher=$('higher').checked;
    if(!school&&!active()){nickname=$('nickname').value.trim().slice(0,20)||'Park Scout';write('nickname',nickname);}
    write('settings',prefs);refreshPrefs();leave();
  }else if(a==='finish')finish('stopped');
  else if(a==='menu')toMenu();
  else if(a==='rank')scores();
  else if(a==='retry')start(round.misses.map(x=>x.tool));
  else if(a==='again')start();
};
$('popup').oncancel=e=>{e.preventDefault();leave();};
$('help').onclick=help;$('settings').onclick=settings;$('ranks').onclick=scores;
$('hold').onclick=()=>pause();$('stop').onclick=()=>pause(true);$('collection').onclick=collection;
document.addEventListener('visibilitychange',()=>{
  if(document.hidden&&active()&&!$('popup').open&&!outerPause)pause();
  syncClock();
});
window.addEventListener('cf-pause',e=>{outerPause=!!e.detail;syncClock();refreshPrefs();});
window.addEventListener('cf-saved',e=>{
  if(!round?.done||e.detail.id!==round.id)return;
  round.warn=false;
  if($('receipt'))$('receipt').className='';
  round.receipt='Score saved'+(e.detail.rank?' · Best rank #'+e.detail.rank:'')+' · '+cf.name;
  if($('receipt'))$('receipt').textContent=round.receipt;
});
window.addEventListener('cf-save-error',e=>{
  if(!round?.done||e.detail.id!==round.id)return;
  round.receipt='Save unconfirmed. Keep this tab open and use Retry save in the school bar.';
  round.warn=true;
  if($('receipt')){$('receipt').textContent=round.receipt;$('receipt').className='warn';}
});
document.addEventListener('keydown',e=>{
  if(!active()||!visible()||e.ctrlKey||e.metaKey||e.altKey||e.isComposing)return;
  if(e.repeat){if(e.key==='Enter'||e.key===' ')e.preventDefault();return;}
  if(e.key==='Escape'){e.preventDefault();pause();return;}
  if(round.phase!=='question')return;
  const buttons=[...$('choices').children];
  if(['ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(e.key)){
    e.preventDefault();
    const current=buttons.indexOf(document.activeElement);
    const dir=e.key==='ArrowRight'||e.key==='ArrowDown'?1:-1;
    const step=e.key==='ArrowUp'||e.key==='ArrowDown'?window.innerWidth<=760?2:1:1;
    buttons[current===-1?0:(current+dir*step+4)%4].focus();return;
  }
  if(/^[1-4]$/.test(e.key)){e.preventDefault();answer(Number(e.key)-1);return;}
  if(e.key.length!==1||e.key===' ')return;
  let input=e.key.toUpperCase();
  if(e.shiftKey&&/^[A-Z]$/.test(input))input='Shift+'+input;
  if(e.code==='Backquote'&&e.shiftKey)input='Shift+`';
  const t=round.deck[round.index];
  if(t.alt.includes(input))input=t.key;
  const i=round.options.indexOf(input);
  if(i>=0){e.preventDefault();answer(i);}
});
showSetup();
})();
