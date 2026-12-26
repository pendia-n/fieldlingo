<script>
 let {api,user}=$props();
 let name=$state(''),current=$state(''),next=$state(''),confirm=$state(''),code=$state(''),busy=$state(false),message=$state(''),shown=$state('');
 async function save(reveal=false){
  if(busy)return;
  shown='';message='';
  if(!reveal&&next!==confirm){message='Passwords do not match.';return}
  busy=true;
  try{
   const result=await api(reveal?'showCode':user?'changePassword':'resetPassword',{name,current,next,code});
   if(reveal){shown=result.code;current='';return}
   location.assign('/login?changed=1');
  }catch(e){message=e.message}finally{busy=false}
 }
</script>
<section>
 <small>ACCOUNT SECURITY</small>
 <h2>{user?'Password & recovery':'Forgot password?'}</h2>
 <p>Linked accounts share one password across Fieldlingo, Neu and Jothable. Changing it signs you out and replaces your recovery code.</p>
 <form onsubmit={e=>{e.preventDefault();save()}}>
 {#if user}
 <label>Current password<input type="password" autocomplete="current-password" required bind:value={current}/></label>
 <button type="button" disabled={!current||busy} onclick={()=>save(true)}>View recovery code</button>
 {#if shown}<p>Store this case-sensitive code somewhere private.</p><strong>{shown}</strong> <button type="button" onclick={()=>shown=''}>Hide</button>{/if}
 {:else}
 <label>Username<input required autocomplete="username" autocapitalize="none" bind:value={name}/></label>
 <label>Recovery code · 4 characters, case-sensitive<input required minlength="4" maxlength="4" autocomplete="one-time-code" autocapitalize="none" bind:value={code}/></label>
 <p>Five attempts per account per 24 hours. If you enabled two-factor authentication, use <a href="https://jothable.online/security">Jothable security</a>.</p>
 {/if}
 <label>New password · 6+ characters with a digit<input type="password" required autocomplete="new-password" bind:value={next}/></label>
 <label>Confirm password<input type="password" required autocomplete="new-password" bind:value={confirm}/></label>
 <button disabled={busy}>{user?'Change password':'Reset password'}</button>
 <p role="status">{message}</p>
 </form>
</section>
<style>
section{padding:24px;margin:26px 0;background:#fffcf3;border:1px solid #d5c6a9;border-radius:20px;max-width:620px}
small{font-weight:bold;color:#934521;letter-spacing:2px}
h2{font: bold 32px Georgia;margin:10px 0}
label,input{display:block;margin:10px 0}
input{padding:12px;width:100%;box-sizing:border-box;font:16px system-ui;border-radius:9px;border:1px solid #997658}
button{background:#234c40;border:none;border-radius:10px;padding:12px 18px;font:600 16px Georgia;color:white;cursor:pointer}
button:disabled{opacity:.55}
strong{font:26px monospace;letter-spacing:4px}a{color:#924418}
</style>
