<script>
 import {onMount} from 'svelte';
 import SourceTask from './SourceTask.svelte';
 let {api,game,back}=$props();
 let task=$state(null),busy=$state(false),error=$state(''),number=$state(1),revision=$state(0);
 async function open(position,submission){
  if(busy)return;
  busy=true;error='';
  try{
   task=await api('practice',{game,position,id:task?.id,submission});
   number=task.position+1;
   revision++;
  }catch(e){error=e.message}finally{busy=false}
 }
 onMount(()=>{void open()});
</script>
<button disabled={busy} onclick={back}>← Return to trail</button>
{#if error}<p role="alert">{error}</p>{/if}
{#if task}
 <p>Private practice · {task.done} / {task.total} finished · No campaign credit</p>
 <form onsubmit={e=>{e.preventDefault();open(number-1)}}>
  <label>Case <input type="number" min="1" max={task.total} required bind:value={number}/></label>
  <button disabled={busy}>Go</button>
  <button type="button" disabled={busy} onclick={()=>open()}>Resume unfinished</button>
 </form>
 {#key revision}
 <h2>{task.location}</h2>
 {#if task.open}<p>Independent investigation · Source links are starting points. Check the original record before drawing a conclusion.</p>{/if}
 {#if task.action}<p>{task.action}</p>{/if}
 {#if task.cue}<p>{task.cue}</p>{/if}
 <p dir="auto"><b>{task.question}</b></p>
 {#if task.evidence}<p dir="auto">{task.evidence}</p>{/if}
 {#if task.feedback}
 <h3>{task.open?'Finding saved':task.feedback.correct?'Correct':'Try again'}</h3>
 <p dir="auto">{task.feedback.answer}</p>
 {#if task.feedback.why}<p>{task.feedback.why}</p>{/if}
 {#if task.feedback.transfer}<p>{task.feedback.transfer}</p>{/if}
 <button onclick={()=>task.feedback=null}>Practise again</button>
 {:else if task.open}
 <SourceTask {task} {busy} personal submit={fields=>open(task.position,fields)}/>
 {:else}
 {#each task.options as answer,i}
 <button disabled={busy} onclick={()=>open(task.position,{answer})}>{i+1} · <bdi>{answer}</bdi></button>
 {/each}
 {/if}
 {#if task.rubric?.length}<h3>Check your finding</h3><ul>{#each task.rubric as line}<li>{line}</li>{/each}</ul>{/if}
 <button disabled={busy||!task.position} onclick={()=>open(task.position-1)}>← Previous</button>
 <button disabled={busy} onclick={()=>open((task.position+1)%task.total)}>{task.position+1===task.total?'First case':'Next case'} →</button>
 {/key}
{:else if busy}<p>Opening your workbook…</p>{/if}
<style>
button,input{padding:10px;border:1px solid #76562b;border-radius:10px;background:#ffe5a7;color:#38261f;font:700 16px Georgia;margin:4px;cursor:pointer}
input{width:5em;background:#fffdf4}
button:disabled{opacity:.5}
h2,h3{color:#264c39}
</style>
