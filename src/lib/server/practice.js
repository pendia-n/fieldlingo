import {count} from './progress.js';
import {evidenceCard,evidenceResponse} from './evidence.js';
import links from './practice-links.json' with {type:'json'};

// Personal workbook only. No campaign verdicts, scores, publication or approval writes.
export async function practice(query,name,game,b,now){
 const total=count(game);
 let position=b.position;
 if(position==null){
  const first=await query('SELECT e.position FROM field_editorial e LEFT JOIN field_practice p ON p.name=? AND p.game=e.game AND p.case_id=e.id WHERE e.game=? AND coalesce(p.completed,0)=0 ORDER BY e.position LIMIT 1',name,game).first();
  position=first?.position??0;
 }
 if(!Number.isInteger(position)||position<0||position>=total)throw Error('Unknown exercise.');
 const row=await query('SELECT draft FROM field_editorial WHERE game=? AND position=?',game,position).first();
 if(!row)throw Error('Exercise unavailable.');
 const c=JSON.parse(row.draft);
 const open=c.assessment==='evidence_submission';
 if(b.submission){
  if(b.id!==c.id)throw Error('Reopen this exercise.');
  const answer=open?evidenceResponse(c,b.submission):b.submission.answer;
  if(!open&&!c.answerOptions.includes(answer))throw Error('Choose an answer.');
  await query('INSERT INTO field_practice(name,game,case_id,response,completed,updated) VALUES(?,?,?,?,?,?) ON CONFLICT(name,game,case_id) DO UPDATE SET response=excluded.response,completed=max(field_practice.completed,excluded.completed),updated=excluded.updated',name,game,c.id,answer,Number(open||answer===c.correctAnswer),now).run();
 }
 const saved=await query('SELECT response FROM field_practice WHERE name=? AND game=? AND case_id=?',name,game,c.id).first();
 const {done}=await query('SELECT count(*) done FROM field_practice WHERE name=? AND game=? AND completed=1',name,game).first();
 const ids=c.sourceIds?.length?c.sourceIds:c.editorialLead?.candidateSourceIds??[];
 return {position,total,done,id:c.id,location:c.rpg_location,question:c.question,evidence:c.evidence,options:c.answerOptions,action:c.playerAction,open,...evidenceCard(c),sources:ids.map(id=>links[game]?.[id]).filter(Boolean),rubric:c.rubric,
 feedback:saved?{answer:open?JSON.parse(saved.response).finding:saved.response,correct:open?null:saved.response===c.correctAnswer,why:c.explanation,transfer:c.reinforcement}:null};
}
