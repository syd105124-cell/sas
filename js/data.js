import {SB_URL,SB_KEY,POINTS} from './config.js';
export const sb=window.supabase.createClient(SB_URL,SB_KEY);
export const state={rows:[],user:null,loaded:false,online:navigator.onLine};
const CK="sas:cache:v1";
const p2=n=>String(n).padStart(2,"0");
export const ld=(d=new Date())=>d.getFullYear()+"-"+p2(d.getMonth()+1)+"-"+p2(d.getDate());
export const addD=(d,n)=>{const x=new Date(d);x.setDate(x.getDate()+n);return x};
export const lastDays=n=>[...Array(n)].map((_,i)=>ld(addD(new Date(),-(n-1-i))));
export const K=k=>state.rows.filter(r=>r.kind===k);
export const byId=id=>state.rows.find(r=>String(r.id)===String(id));
export const setting=prefix=>state.rows.filter(r=>r.kind==="setting"&&r.title.startsWith(prefix));
let listeners=[];export const onChange=f=>listeners.push(f);const emit=()=>listeners.forEach(f=>f());
let toastFn=m=>console.warn(m);export const bindToast=f=>toastFn=f;
const OK="sas:outbox:v1";
const rd=(k,d)=>{try{return JSON.parse(localStorage.getItem(k)||"null")??d}catch(e){return d}};
let outbox=rd(OK,[]);
const saveOb=()=>{try{localStorage.setItem(OK,JSON.stringify(outbox))}catch(e){}};
let pt=0;const persist=()=>{clearTimeout(pt);pt=setTimeout(()=>{try{localStorage.setItem(CK,JSON.stringify({u:state.user?.email,rows:state.rows}))}catch(e){}},150)};
export const pending=()=>outbox.length;
const isNet=e=>!navigator.onLine||/fetch|network|load failed|timeout/i.test(String(e?.message||e||""));
const isTmp=id=>String(id).startsWith("tmp-");
export async function getSession(){
  let u=null;
  try{const {data}=await sb.auth.getSession();u=data?.session?.user||null}catch(e){}
  if(!u&&!navigator.onLine){const c=rd(CK,null);if(c&&c.u)u={email:c.u,offline:true}}
  state.user=u;return u}
export async function login(email,password){const {error}=await sb.auth.signInWithPassword({email,password});if(error)throw error;await getSession()}
export async function logout(){if(outbox.length&&navigator.onLine)await flush();await sb.auth.signOut();state.user=null;state.rows=[];state.loaded=false;outbox=[];try{localStorage.removeItem(CK);localStorage.removeItem(OK)}catch(e){}}
export async function load(){
  if(navigator.onLine&&outbox.length)await flush();
  let err=null,data=null;
  if(navigator.onLine){try{const r=await sb.from("entries").select("*").order("created_at",{ascending:false}).limit(5000);err=r.error;data=r.data}catch(e){err=e}}else err={message:"offline"};
  if(err){if(!isNet(err))toastFn(err.message);const c=rd(CK,null);if(c&&c.u===state.user?.email)state.rows=c.rows||[];state.online=false}
  else{state.rows=data||[];state.online=true;if(outbox.length)state.rows=applyOb(state.rows);persist()}
  state.loaded=true;emit();
}
// apply queued changes on top of server rows (used when a refresh lands while changes are still waiting)
function applyOb(rows){let r=[...rows];for(const o of outbox){
  if(o.t==="add")r.unshift({id:o.tmp,kind:o.kind,title:o.title,data:o.data,day:o.day,created_at:o.at});
  else if(o.t==="upd"){const x=r.find(y=>String(y.id)===String(o.id));if(x){x.data=o.p.data;if(o.p.title!==undefined)x.title=o.p.title}}
  else if(o.t==="del")r=r.filter(y=>String(y.id)!==String(o.id))}
  return r}
let flushing=false;
export async function flush(){
  if(flushing||!navigator.onLine||!outbox.length)return;flushing=true;let n=0;
  try{while(outbox.length){const o=outbox[0];let error=null;
    try{
      if(o.t==="add"){const r=await sb.from("entries").insert({kind:o.kind,title:o.title,data:o.data,day:o.day}).select().single();error=r.error;
        if(!error){const row=r.data,i=state.rows.findIndex(x=>x.id===o.tmp);if(i>=0)state.rows[i]=row;
          outbox.shift();outbox.forEach(q=>{if(q.id===o.tmp)q.id=row.id});
          state.rows.forEach(x=>{if(x.data&&x.data.pid===o.tmp){x.data={...x.data,pid:row.id};outbox.push({t:"upd",id:x.id,p:{data:x.data}})}});n++;saveOb();continue}}
      else if(o.t==="upd"){if(isTmp(o.id)){outbox.shift();continue}const r=await sb.from("entries").update(o.p).eq("id",o.id);error=r.error}
      else if(o.t==="del"){if(isTmp(o.id)){outbox.shift();continue}const r=await sb.from("entries").delete().eq("id",o.id);error=r.error}
    }catch(e){error=e}
    if(error){if(isNet(error))break;toastFn(error.message);outbox.shift();saveOb();continue}
    outbox.shift();n++;saveOb()}
  }finally{flushing=false}
  saveOb();persist();emit();
  if(n&&!outbox.length)toastFn("تمت مزامنة التغييرات / Changes synced");
}
function queue(o){outbox.push(o);saveOb();persist()}
let tc=0;
export async function add(kind,title,data={}){
  const day=ld();
  const local=()=>{const tmp="tmp-"+Date.now().toString(36)+(tc++);const row={id:tmp,kind,title,data,day,created_at:new Date().toISOString()};
    queue({t:"add",tmp,kind,title,data,day,at:row.created_at});state.rows.unshift(row);emit();toastFn("اتحفظ على الجهاز وبيتزامن لما يرجع النت / Saved on device, will sync online");return row};
  if(!navigator.onLine)return local();
  try{const {data:row,error}=await sb.from("entries").insert({kind,title,data,day}).select().single();
    if(error){if(isNet(error))return local();toastFn(error.message);return null}
    state.rows.unshift(row);persist();emit();return row}catch(e){return local()}
}
export async function upd(id,data,title){
  const r=byId(id);if(!r)return false;
  const prev={data:r.data,title:r.title};
  r.data=data;if(title!==undefined)r.title=title;persist();emit();
  const p={data};if(title!==undefined)p.title=title;
  const q=()=>{const t=outbox.find(o=>o.t==="add"&&o.tmp===id);if(t){t.data=data;if(title!==undefined)t.title=title}else queue({t:"upd",id,p});saveOb();return true};
  if(isTmp(id)||!navigator.onLine||outbox.length)return q();
  try{const {error}=await sb.from("entries").update(p).eq("id",id);
    if(error){if(isNet(error))return q();r.data=prev.data;r.title=prev.title;emit();toastFn(error.message);return false}return true}catch(e){return q()}
}
export const patch=(id,d)=>{const r=byId(id);return upd(id,{...(r?.data||{}),...d})};
export async function del(id){
  const i=state.rows.findIndex(r=>String(r.id)===String(id));if(i<0)return false;
  const [old]=state.rows.splice(i,1);persist();emit();
  const q=()=>{if(isTmp(id)){outbox=outbox.filter(o=>o.tmp!==id&&o.id!==id)}else queue({t:"del",id});saveOb();return true};
  if(isTmp(id)||!navigator.onLine||outbox.length)return q();
  try{const {error}=await sb.from("entries").delete().eq("id",id);
    if(error){if(isNet(error))return q();state.rows.splice(i,0,old);emit();toastFn(error.message);return false}return true}catch(e){return q()}
}
addEventListener("online",()=>{state.online=true;flush()});
document.addEventListener("visibilitychange",()=>{if(!document.hidden)flush()});
// ---- derived stats (all computed from real rows) ----
export const tasks=()=>K("task");
export const openTasks=()=>tasks().filter(t=>!t.data?.done);
export const dueDate=t=>{const d=t.data?.due;return d?String(d).slice(0,10):""};
export const ptsMap=()=>{const m={...POINTS};setting("habitdef:").forEach(r=>m[r.title.replace("habitdef:","")]=+r.data?.pts||0);return m};
export const levelInfo=()=>{const m=ptsMap(),t=K("habit").reduce((s,r)=>s+(m[r.title]||0),0);return{total:t,level:Math.floor(t/100)+1,xp:t%100}};
export const pointsOn=day=>{const m=ptsMap();return K("habit").filter(r=>r.day===day).reduce((s,r)=>s+(m[r.title]||0),0)};
export const streak=()=>{const has=new Set(K("habit").map(r=>r.day));let n=0,d=new Date();if(!has.has(ld(d)))d=addD(d,-1);while(has.has(ld(d))){n++;d=addD(d,-1)}return n};
export const pct=(a,b)=>b?Math.max(0,Math.min(100,Math.round(a/b*100))):0;
export const goalPct=g=>pct(+g.data?.progress||0,+g.data?.target||0);
export const courses=()=>setting("fcourse:");
export const learnDone=k=>state.rows.some(r=>r.kind==="setting"&&r.title==="learn:"+k);
export const projectTasks=id=>tasks().filter(t=>t.data?.pid===id||String(t.data?.pid)===String(id));
export const doneOnDay=day=>tasks().filter(t=>t.data?.done&&t.data?.done_at&&ld(new Date(t.data.done_at))===day).length;
