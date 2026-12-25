// Reuse each illustrated world's renderer, collision grid, NPCs and input bindings.
// All progression and answer keys remain on the server.
(() => {
 const game=location.pathname.split('/').pop().split('.')[0];
 const esc=s=>String(s??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
 const para=s=>'<p dir="auto">'+esc(s)+'</p>';
 let state,loading=false;
 const panel=(title,body,buttons=[],eyebrow='Field journal')=>dialog(esc(title),body,buttons,esc(eyebrow));
 const destination=()=>state.task?.location||'Field desk';
 const runTitle=()=>state.ending?'Exhibit ready':'Chapter '+state.round+' / '+state.rounds;
 const controls=()=>[['Walk to the marker',()=>go(focus)],['Fieldbook',()=>book()],['Story so far',story]];
 function story(){
  panel('The route so far',state.unlocked.map(para).join('')||para('Gather the first set of clues to uncover the next story event.'),state.ending?[['Prepare the exhibition',exhibit]]:[['Back to the trail',hide]]);
 }
 function exhibit(){
  if(!state.ending)return story();
  const events=state.unlocked;
  if(state.exhibited)return panel('Exhibition open',events.map(para).join(''),[['Read your fieldbook',()=>book()],['Revisit the trail',hide]]);
  let cursor=0;
  const place=()=>{
   if(cursor===events.length-1)return request('finish');
   const choices=events.slice(cursor,-1).map((text,index)=>[text,()=>{if(index===0){cursor++;place()}else toast('Check the order in your journal.') }]);
   panel('Arrange the exhibition',para('Choose the next discovery in story order. This does not consume any cases.'),choices.reverse(),'Display '+(cursor+1)+' of '+(events.length-1));
  };
  place();
 }
 function journal(page=0){
  const cleared=state.book;
  const chapters=[...new Set(cleared.map(c=>c.round))].reverse();
  const n=chapters[page];
  const cards=cleared.filter(c=>c.round===n).map(c=>'<details><summary>'+esc(c.location)+' · '+esc(c.id)+'</summary>'+para(c.question)+para(c.why)+para(c.locator)+'</details>');
  const buttons=[];
  if(page+1<chapters.length)buttons.push(['Earlier chapter',()=>journal(page+1)]);
  if(page)buttons.push(['Later chapter',()=>journal(page-1)]);
  buttons.push(['My notes',notes],['Story so far',story],['Back to the trail',hide]);
  panel('Fieldbook',cards.join('')||para('Solved cases appear here.'),buttons,n===undefined?'Field notes':'Chapter '+(n+1));
 }
 function notes(){
  panel('My notes','<textarea aria-label="Personal notes" id="journalText" rows="6" maxlength="2000" style="width:95%"></textarea>',[['Save notes',()=>request('note',{text:byId('journalText').value})],['Back',()=>journal()]]);
  const input=byId('journalText');input.value=state.note||'';input.onkeydown=e=>e.stopPropagation();input.focus()
 }
 function guideCase(){
  if(!state.task)return pause();
  const c=state.task;
  panel(c.location,para(c.action)+para(c.hint),[['Inspect the evidence',question],['Read your fieldbook',()=>journal()],['Explore',hide]],'Study · no cases used');
 }
 function pause(){
  if(state.ending)return exhibit();
  panel(state.waiting?'Evidence submitted':'Your field desk is closed',para(state.waiting?'A reviewer will check the evidence against the published rubric.':'Your chapter is saved. More cases become available at 00:00 UTC. Keep exploring or review your discoveries.'),[['Refresh desk',()=>request('journey')],['Read your fieldbook',()=>journal()],['Story so far',story],['Explore',hide]]);
 }
 function question(){
  const c=state.task;
  if(!c)return pause();
  const evidence=para(c.question)+para(c.evidence)+para(c.locator);
  if(c.options){
   panel(c.location,evidence,c.options.map(answer=>[answer,()=>panel('File this answer?',para(answer)+para('Filing uses one of your '+state.remaining+' remaining cases today.'),[['Confirm',()=>request('answer',{answer,appearance:c.appearance})],['Change choice',question]])]),runTitle());
  }else{
   panel(c.location,evidence+para(c.rubric.join(' · '))+'<textarea id="evidence" aria-label="Your evidence and source" maxlength="5000" rows="5" style="width:95%"></textarea>',[['Submit for review · 1 case',()=>request('answer',{response:byId('evidence').value,appearance:c.appearance})],['Study',guideCase]]);
   const field=byId('evidence');field.onkeydown=e=>e.stopPropagation();
  }
 }
 function populate(){
  stop();hide();
  room=Math.min(2,Math.floor(state.passed*3/state.total));p.ch=room;
  p.carried=null;objs=[];near=null;way=[];hits=[];stage=state.success;
  landscape();
  const lead=add(-.95,3,'npc','Field guide','lead',room,100,1.08);
  add(2.4,4,'npc','Archivist','book',3,95,1);
  add(-2.2,12,'npc','Story keeper','story',1,95,1);
  const k=(state.task?.index||0)%5;
  focus=state.task?add(k%2?-1.35:1.35,6.6+k*3.7,'npc',destination(),'case',room,100,1.08):lead;
  targets=[focus];
  hud.innerHTML='<small>'+runTitle()+' · '+state.success+'/'+state.required+'</small>'+state.passed+' / '+state.total+' filed';
  objective.innerHTML='<span class="taskText"><small>'+state.remaining+' / '+state.daily+' left today · '+state.returning+' returning</small><b>'+esc(destination())+'</b><span>Tap to walk there</span></span>';
  objective.onclick=()=>go(focus);
 }
 async function request(action,data={}){
  if(loading)return;
  loading=true;
  try{
   const res=await fetch('/api',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({game,action,...data})});
   const result=await res.json();
   if(!res.ok)throw Error(result.error||'Unable to sync');
   let before=state?.unlocked.length||0;
   state=result;
   populate();
   if(action==='finish')return exhibit();if(action==='note')return journal();
   if(state.feedback){
    const f=state.feedback;
    const buttons=[[state.task?'Follow the next clue':'Visit the desk',()=>go(focus)]];
    if(f.transfer)buttons.push(['Try it another way',()=>panel('Practice',para(f.transfer),[['Return to the trail',hide]],'No case charged')]);
    panel(f.ok?'Evidence filed':'This case will return',para(f.why)+state.unlocked.slice(before).map(para).join(''),buttons,runTitle());
   }else if(!state.task)pause();
   else panel(destination(),para(state.task.action)+para('Follow the gold marker. Use the goal button to walk there or move with WASD. Press E or P to inspect.'),controls(),runTitle());
  }catch(e){panel('Desk unavailable',para(e.message),[['Sync again',()=>request('journey')]])}
  finally{loading=false}
 }
 save=()=>{};setup=()=>{if(state)populate()};setHud=()=>{};
 inspect=o=>{if(!state||!sheet.hidden)return;if(o.role==='book')journal();else if(o.role==='story')story();else guideCase()};
 use=()=>{if(!state)return;near&&distance(near)<1.86?inspect(near):go(focus)};
 proceed=follow=()=>go(focus);help=guideCase;book=bag=journal;menu=route=()=>panel(runTitle(),para(destination()),controls());
 byId('menuBtn').onclick=menu;byId('bookBtn').onclick=()=>journal();byId('next').onclick=route;byId('lesson').onclick=help;
 const original=window.onkeydown;
 window.onkeydown=e=>{if(state)original(e)};
 request('journey');
})();
