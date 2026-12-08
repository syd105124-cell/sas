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
export async function getSession(){const {data}=await sb.auth.getSession();state.user=data?.session?.user||null;return state.user}
export async function login(email,password){const {error}=await sb.auth.signInWithPassword({email,password});if(error)throw error;await getSession()}
export async function logout(){await sb.auth.signOut();state.user=null;state.rows=[];state.loaded=false;try{localStorage.removeItem(CK)}catch(e){}}
export async function load(){
  const {data,error}=await sb.from("entries").select("*").order("created_at",{ascending:false}).limit(5000);
  if(error){toastFn(error.message);try{const c=JSON.parse(localStorage.getItem(CK)||"null");if(c&&c.u===state.user?.email){state.rows=c.rows;}}catch(e){}}
  else{state.rows=data||[];try{localStorage.setItem(CK,JSON.stringify({u:state.user?.email,rows:state.rows}))}catch(e){}}
  state.loaded=true;emit();
}
function guard(){if(!navigator.onLine){toastFn("أنت بدون إنترنت. التعديل ما بيتحفظ / You are offline. Changes can't be saved");return false}return true}
export async function add(kind,title,data={}){
  if(!guard())return null;
  const {data:row,error}=await sb.from("entries").insert({kind,title,data,day:ld()}).select().single();
  if(error){toastFn(error.message);return null}
  state.rows.unshift(row);emit();return row;
}
export async function upd(id,data,title){
  if(!guard())return false;
  const r=byId(id);if(!r)return false;
  const prev={data:r.data,title:r.title};
  r.data=data;if(title!==undefined)r.title=title;emit();
  const p={data};if(title!==undefined)p.title=title;
  const {error}=await sb.from("entries").update(p).eq("id",id);
  if(error){r.data=prev.data;r.title=prev.title;emit();toastFn(error.message);return false}
  return true;
}
export const patch=(id,d)=>{const r=byId(id);return upd(id,{...(r?.data||{}),...d})};
export async function del(id){
  if(!guard())return false;
  const i=state.rows.findIndex(r=>String(r.id)===String(id));if(i<0)return false;
  const [old]=state.rows.splice(i,1);emit();
  const {error}=await sb.from("entries").delete().eq("id",id);
  if(error){state.rows.splice(i,0,old);emit();toastFn(error.message);return false}
  return true;
}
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
