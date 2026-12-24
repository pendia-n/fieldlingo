import {env} from 'cloudflare:workers';
import {createHash} from 'node:crypto';
import {offer} from '#lib/handoff';
const handle=({request,cookies})=>offer(request,async()=>{
  const sid=createHash('sha256').update(cookies.get('fl_session')||'').digest('hex');
  return env.DB.prepare('SELECT p.name AS username,p.salt AS marker FROM players p JOIN sessions s ON p.name=s.name WHERE s.id=? AND s.expires>?').bind(sid,Date.now()).first();
},(marker,target)=>env.ACCOUNTS.issue(marker,target));
export {handle as GET,handle as POST,handle as OPTIONS};
