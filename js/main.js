import {L,V,getLang,applyLang} from './i18n.js';
import {$,$$,esc,ic,LOGO,toast,closeModal,openModal,confirmBox,formModal} from './ui.js';
import {state,sb,K,byId,add,upd,del,patch,load,login,logout,getSession,onChange,bindToast,ld,courses,setting,openTasks,dueDate} from './data.js';
import {openEntity,FORMS} from './forms.js';
import {F,fs} from './pages/shared.js';
import home from './pages/home.js';import life from './pages/life.js';import workspace from './pages/workspace.js';import learning,{ui as LUI,cal as CAL} from './pages/learning.js';
import knowledge from './pages/knowledge.js';import ai from './pages/ai.js';import analytics,{rep} from './pages/analytics.js';import settings from './pages/settings.js';
import {LEARN} from './content.js';
const PAGES=[home,life,workspace,learning,knowledge,ai,analytics,settings];
const BOTTOM=["home","life","*fab","learning","more"];
bindToast(toast);
// ---------- theme / lang ----------
function setTheme(t){document.documentElement.dataset.theme=t;localStorage.setItem("theme2",t);document.querySelector('meta[name=theme-color]')?.setAttribute("content",t==="light"?"#F3F7FF":"#07152F")}
setTheme(localStorage.getItem("theme2")==="light"?"light":"dark");applyLang(localStorage.getItem("lang2")||"ar");
if(localStorage.getItem("sbc")==="1")document.body.classList.add("sbc");
// ---------- routing ----------
const route=()=>{const [m,t]=(location.hash.replace(/^#\/?/,"")||"home").split("/");const p=PAGES.find(x=>x.id===m)||home;return{p,tab:p.tabs?.find(x=>x[0]===t)?t:(p.tabs?.[0]?.[0]||"")}};
const go=(m,t)=>{location.hash="#/"+m+(t?"/"+t:"")};
// ---------- shell ----------
const uname=()=>(K("setting").find(r=>r.title==="profile:name")?.data?.name)||(state.user?.email||"").split("@")[0];
const late=()=>openTasks().filter(t=>dueDate(t)&&dueDate(t)<ld()).length;
const SHORT={workspace:["مساحتي","Workspace"],learning:["التعلم","Learning"],knowledge:["المعرفة","Knowledge"],ai:["المساعد الذكي","AI Assistant"]};
function shell(){
 $("#app").innerHTML=`<aside class="side"><div class="brand">${LOGO}</div><nav id="snav">${PAGES.map(p=>`<a class="ni" data-id="${p.id}" href="#/${p.id}">${ic(p.ic)}<span>${esc(L(...(SHORT[p.id]||p.name)))}</span></a>`).join("")}</nav><button class="ni coll" data-a="collapse">${ic("menu")}<span>${L("طي القائمة","Collapse")}</span></button><div class="suser"><span class="av">${esc((uname()||"S")[0].toUpperCase())}</span><div class="grow"><b>${esc(uname())}</b><small>${esc(state.user?.email||"")}</small></div><button class="ib sm" data-a="logout" aria-label="logout">${ic("out",18)}</button></div></aside>
 <div class="mainw"><header class="top"><button class="ib mbtn" data-a="collapse" aria-label="menu">${ic("menu")}</button><div class="brand mbrand">${LOGO}</div><label class="gsearch">${ic("search",18)}<input id="gs" placeholder="${L("ابحث في كل النظام...","Search everything...")}" autocomplete="off"><div id="gsr" class="gsr"></div></label><span class="grow"></span><button class="btn pri qadd" data-a="quick" aria-label="${L("جديد","New")}">${ic("plus",18)}</button><a class="ib bell" href="#/workspace/tasks" aria-label="notifications">${ic("bell",20)}${late()?`<i class="bdg">${late()}</i>`:""}</a><button class="ib fsb" data-a="fs" aria-label="fullscreen">${ic("full",20)}</button><button class="tgl" data-a="theme" aria-label="theme"><span class="tk">${ic(document.documentElement.dataset.theme==="light"?"moon":"sun",14)}</span></button><button class="ib" data-a="lang" aria-label="language">${getLang()==="ar"?"EN":"ع"}</button></header><main id="view"></main></div>
 <nav class="bnav">${BOTTOM.map(id=>{if(id==="*fab")return `<button class="fab" data-a="quick" aria-label="${L("إضافة سريعة","Quick add")}">${ic("plus",26)}</button>`;if(id==="more")return `<button class="bi" data-a="more">${ic("more")}<span>${L("المزيد","More")}</span></button>`;const p=PAGES.find(x=>x.id===id);return `<a class="bi" data-id="${p.id}" href="#/${p.id}">${ic(p.ic)}<span>${esc(L(...p.name).replace("مساحة عملي","المساحة").replace("My Workspace","Workspace").replace("مركز التعلم","التعلم").replace("Learning Hub","Learning"))}</span></a>`}).join("")}</nav>`;
 $("#gs").addEventListener("input",e=>gsearch(e.target.value));
 $("#gs").addEventListener("blur",()=>setTimeout(()=>$("#gsr")&&($("#gsr").innerHTML=""),200));
}
function render(){
 if(!$("#view"))return;
 const a=document.activeElement,fid=a&&a.id,fsel=a&&a.selectionStart;
 const {p,tab}=route();
 $$(".ni[data-id],.bi[data-id]").forEach(e=>e.classList.toggle("on",e.dataset.id===p.id||(p.id==="home"&&false)));
 $$(".bi").forEach(e=>{if(e.dataset.a==="more")e.classList.toggle("on",["workspace","knowledge","ai","analytics","settings"].includes(p.id))});
 const tabs=p.tabs?.length?`<div class="tabs" role="tablist">${p.tabs.map(t=>`<a role="tab" class="tab ${t[0]===tab?"on":""}" href="#/${p.id}/${t[0]}">${esc(L(t[1],t[2]))}</a>`).join("")}</div>`:"";
 const html=`${p.id!=="home"?`<div class="mt"><button class="ib" data-a="back" aria-label="back">${ic("arrow",22)}</button><h2>${esc(L(...p.name))}</h2><button class="ib" data-a="quick" aria-label="add">${ic("plus",22)}</button></div><div class="ph"><h2>${ic(p.ic,22)} ${esc(L(...p.name))}</h2></div>`:""}${tabs}<div class="pg" data-pg="${p.id}-${tab}">${p.view(tab)}</div>`;
 $("#view").innerHTML=html;
 if(fid){const e=document.getElementById(fid);if(e){e.focus();try{e.setSelectionRange(fsel,fsel)}catch(_){}}}
}
let rt;const rerender=()=>{cancelAnimationFrame(rt);rt=requestAnimationFrame(render)};
addEventListener("hashchange",()=>{render();scrollTo(0,0);closeModal();$("#gsr")&&($("#gsr").innerHTML="")});
// ---------- global search ----------
const SRC=[["task","tasks","workspace","tasks","check"],["project","projects","workspace","projects","folder"],["client","crm","workspace","crm","users"],["meeting","meetings","workspace","meetings","cal"],["doc","docs","workspace","docs","folder"],["note","kh_all","knowledge","all","note"],["goal","goals","life","goals","goal"],["book","books","learning","books","book"],["prompt","pr","ai","prompts","copy"]];
function gsearch(q){const box=$("#gsr");q=q.trim().toLowerCase();if(!q){box.innerHTML="";return}
 const out=[];SRC.forEach(([kind,key,m,t,i])=>K(kind).forEach(r=>{if(out.length<10&&(r.title+" "+(r.data?.body||r.data?.desc||r.data?.note||"")).toLowerCase().includes(q))out.push(`<button class="gi" data-a="gs" data-m="${m}" data-t="${t}" data-k="${key}" data-q="${esc(q)}">${ic(i,16)}<span>${esc(r.title)}</span></button>`)}));
 box.innerHTML=out.length?out.join(""):`<div class="gi mu">${L("ما لقيت شي","Nothing found")}</div>`}
// ---------- sheets ----------
function quick(){openModal(`<div class="mh"><h3>${L("إضافة سريعة","Quick add")}</h3><button class="ib" data-a="mclose">${ic("close")}</button></div><div class="qbig"><button class="qb pri" data-a="add" data-v="task">${ic("check",26)}<span>${L("مهمة","Task")}</span></button><button class="qb pri" data-a="add" data-v="note">${ic("note",26)}<span>${L("ملاحظة","Note")}</span></button></div><div class="qa">${[["goal","goal",L("هدف","Goal")],["project","folder",L("مشروع","Project")],["meeting","cal",L("اجتماع","Meeting")],["client","users",L("عميل","Client")],["book","book",L("كتاب","Book")],["routine","life",L("روتين","Routine")]].map(q=>`<button class="qb" data-a="add" data-v="${q[0]}">${ic(q[1],22)}<span>${q[2]}</span></button>`).join("")}</div>`,"sheet")}
function more(){openModal(`<div class="mh"><h3>${L("المزيد","More")}</h3><button class="ib" data-a="mclose">${ic("close")}</button></div><div class="mlist">${["workspace","knowledge","ai","analytics","settings"].map(id=>{const p=PAGES.find(x=>x.id===id);return `<a class="ni" href="#/${id}">${ic(p.ic,22)}<span>${esc(L(...p.name))}</span></a>`}).join("")}<button class="ni" data-a="theme">${ic("sun",22)}<span>${L("تبديل الثيم","Toggle theme")}</span></button><button class="ni" data-a="lang">${ic("globe",22)}<span>${getLang()==="ar"?"English":"العربية"}</span></button></div>`,"sheet")}
// ---------- csv ----------
const csvEsc=v=>'"'+String(v??"").replace(/"/g,'""')+'"';
function dl(name,rows){const blob=new Blob(["\ufeff"+rows.map(r=>r.map(csvEsc).join(",")).join("\n")],{type:"text/csv;charset=utf-8"}),a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download=name;document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},500)}
function exportData(v){if(v==="report"){const w=rep(7),m=rep(30);dl("sas-report-"+ld()+".csv",[["metric","last_7_days","last_30_days"],["tasks_created",w.tc,m.tc],["tasks_completed",w.td,m.td],["habit_points",w.hp,m.hp],["new_notes",w.nn,m.nn],["new_clients",w.cl,m.cl],["income_recorded",w.inc,m.inc]]);return}
 const kinds=[...new Set(state.rows.map(r=>r.kind))];kinds.forEach((k,i)=>setTimeout(()=>dl(`sas-${k}-${ld()}.csv`,[["id","kind","title","day","created_at","data"],...K(k).map(r=>[r.id,r.kind,r.title,r.day,r.created_at,JSON.stringify(r.data)])]),i*250));toast(L("جاري التصدير...","Exporting..."))}
// ---------- actions ----------
const toggleSetting=async(title)=>{const r=state.rows.find(x=>x.kind==="setting"&&x.title===title);if(r)await del(r.id);else await add("setting",title,{done:1})};
const stepNum=async(id,key,dv,min,max)=>{const r=byId(id);if(!r)return;const n=Math.max(min,Math.min(max(r),(+r.data[key]||0)+dv));if(n!==(+r.data[key]||0))await patch(id,{[key]:n})};
const ACT={
 mclose:()=>closeModal(), quick, more, collapse:()=>{if(true){document.body.classList.toggle("sopen")}else{document.body.classList.toggle("sbc");localStorage.setItem("sbc",document.body.classList.contains("sbc")?1:0)}},
 theme:()=>{setTheme(document.documentElement.dataset.theme==="light"?"dark":"light");state.user?(shell(),render()):guestView();closeModal()},
 lang:()=>{applyLang(getLang()==="ar"?"en":"ar");state.user?(shell(),render()):guestView();closeModal()},
 add:({v,el})=>{closeModal();const pre={};if(el.dataset.pid)pre.pid=el.dataset.pid;if(el.dataset.area)pre.area=el.dataset.area;openEntity(v,null,pre)},
 edit:({v,id})=>openEntity(v,id),
 filt:({el})=>{fs(el.dataset.k).f=el.dataset.v;render()},
 tdone:({id})=>{const t=byId(id);return patch(id,{done:!t.data.done,done_at:t.data.done?null:new Date().toISOString()})},
 gstep:({id,v})=>{const r=byId(id),st=(+r.data.target>=100?5:1)*(+v);return stepNum(id,"progress",st,0,x=>+x.data.target||1e9)},
 hab:async({v})=>{const t=ld(),ex=K("habit").find(r=>r.day===t&&r.title===v);if(ex)await del(ex.id);else await add("habit",v)},
 rdone:({id})=>{const r=byId(id),t=ld(),log=r.data.log||[];return patch(id,{log:(log.includes(t)?log.filter(x=>x!==t):[...log,t]).slice(-120)})},
 pstat:({id})=>{const P=["تخطيط","شغّال","متوقف","خلص"],r=byId(id);return patch(id,{status:P[(P.indexOf(r.data.status)+1)%4]})},
 cstage:({id})=>{const S=["مهتم","تفاوض","شغّال","خلّص"],r=byId(id);return patch(id,{stage:S[(S.indexOf(r.data.stage)+1)%4]})},
 mdone:({id})=>patch(id,{done:!byId(id).data.done}),
 cstep:({id,v})=>stepNum(id,"done",+v,0,x=>+x.data.tot||0),
 sstep:({id,v})=>stepNum(id,"level",+v,0,()=>100),
 bstep:({id,v})=>stepNum(id,"read",+v,0,x=>+x.data.pages||0),
 ltog:({v})=>toggleSetting("learn:"+v),
 lsdone:({v})=>toggleSetting("lesson:"+LUI.course+":"+v),
 calsel:({v})=>{CAL.sel=v;render()}, calnav:({v})=>{CAL.m=new Date(CAL.m.getFullYear(),CAL.m.getMonth()+(+v),1);render()}, lopen:({v})=>{LUI.les=+v;render();scrollTo(0,0)}, copen:({v})=>{LUI.course=v;LUI.les=0;render();scrollTo(0,0)}, cback:()=>{LUI.course=null;render()},
 aadd:async({v})=>{const el=$("#ar_"+v),t=(el?.value||"").trim();if(!t)return toast(L("اكتب الطلب أول","Write the request first"));const r=await add("setting","agentreq:"+v,{agent:v,text:t,status:"new",result:""});if(r){toast(L("اتسجل الطلب ✓","Request logged ✓"))}},
 del:async({id})=>{if(await confirmBox(L("متأكد تمسح؟","Delete this?")))await del(id)},
 pcopy:async({id})=>{try{await navigator.clipboard.writeText(byId(id).data.text);toast(L("اتنسخ ✓","Copied ✓"))}catch(e){toast(L("النسخ ما اشتغل في المتصفح دا","Copy not supported here"))}},
 export:({v})=>exportData(v),
 back:()=>{history.length>1?history.back():(location.hash="#/home")},
 fs:()=>{document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen?.()},
 logout:async()=>{await logout();boot()},
 hardref:async()=>{toast(L("جاري التحديث...","Refreshing..."));try{const rs=await navigator.serviceWorker.getRegistrations();await Promise.all(rs.filter(r=>r.scope.includes("/sas/")).map(r=>r.unregister()));const ks=await caches.keys();await Promise.all(ks.filter(k=>k.startsWith("sas-")).map(k=>caches.delete(k)))}catch(e){}location.reload()},
 setname:()=>formModal({title:L("الاسم المعروض","Display name"),fields:[{k:"name",l:["الاسم","Name"],t:"text"}],values:{name:K("setting").find(r=>r.title==="profile:name")?.data?.name||""},submit:async v=>{const r=K("setting").find(x=>x.title==="profile:name");return r?upd(r.id,{name:v.name}):add("setting","profile:name",{name:v.name})}}),
 gs:({el})=>{fs(el.dataset.k).q=el.dataset.q;fs(el.dataset.k).f="all";$("#gs").value="";go(el.dataset.m,el.dataset.t)},
 install:async()=>{if(deferred){deferred.prompt();deferred=null}else toast(L("من قائمة المتصفح اختار: تثبيت التطبيق / إضافة للشاشة الرئيسية","Use the browser menu: Install app / Add to Home Screen"))}
};
let deferred=null;addEventListener("beforeinstallprompt",e=>{e.preventDefault();deferred=e});
document.addEventListener("click",async e=>{const el=e.target.closest("[data-a]");if(!el)return;const f=ACT[el.dataset.a];if(!f)return;e.preventDefault();try{await f({el,id:el.dataset.id,v:el.dataset.v,ev:e})}catch(err){console.error(err);toast(err.message||String(err))}});
document.addEventListener("input",e=>{const k=e.target.dataset?.q;if(k&&e.target.id==="q_"+k){fs(k).q=e.target.value;render()}});
document.addEventListener("keydown",e=>{if(e.key==="Escape")closeModal();if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==="k"){e.preventDefault();$("#gs")?.focus()}});
addEventListener("offline",()=>$("#offb").classList.add("on"));addEventListener("online",()=>$("#offb").classList.remove("on"));if(!navigator.onLine)$("#offb")?.classList.add("on");
// ---------- boot ----------
const guestView=()=>sessionStorage.getItem("sas:w")?loginView():welcomeView();
const GO=()=>{sessionStorage.setItem("sas:w","1");loginView()};
function welcomeView(){$("#login").classList.remove("hide");$("#app").classList.add("hide");
const tl=["home","life","work","learn","know","ai","stats","gear"],nm=[L("الرئيسية","Home"),L("حياتي","My Life"),L("مساحة عملي","Workspace"),L("التعلم","Learning"),L("المعرفة","Knowledge"),L("الذكاء","AI"),L("التحليلات","Analytics"),L("الإعدادات","Settings")];
$("#login").innerHTML=`<div class="wel"><svg class="wsv" viewBox="0 0 400 330" preserveAspectRatio="none" aria-hidden="true"><defs><filter id="gl"><feGaussianBlur stdDeviation="7"/></filter><linearGradient id="og" x1="0" y1="1" x2="1" y2="0"><stop offset="0" stop-color="#FF7900" stop-opacity="0"/><stop offset=".35" stop-color="#FF7900"/><stop offset="1" stop-color="#FFB15C"/></linearGradient></defs><path d="M-30 320C90 318 280 240 410 40" stroke="#FF7900" stroke-width="16" fill="none" filter="url(#gl)" opacity=".7"/><path d="M-30 320C90 318 280 240 410 40" stroke="url(#og)" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M-30 336C100 334 300 262 420 70" stroke="url(#og)" stroke-width="2" fill="none" opacity=".6"/></svg><div class="wsw"></div><div class="wtop"><button class="btn ghost sm" data-a="lang">${getLang()==="ar"?"English":"العربية"}</button><button class="btn ghost sm" data-a="theme" aria-label="theme">${ic("sun",14)}</button></div><div class="wc"><div class="lbrand">${LOGO}</div><p class="wtag"><bdi dir="ltr">Build Yourself.<br>Organize Your Life.</bdi></p><div class="wbar"></div></div><div class="wbt"><button class="btn pri wide wgo" id="wgo">${L("ابدأ الآن","Get Started")} ${ic("arrow",18)}</button><button class="btn ghost wsi" id="wsi">${L("تسجيل الدخول","Sign in")}</button></div></div>`;
$("#wgo").onclick=GO;$("#wsi").onclick=GO}
function loginView(){$("#login").classList.remove("hide");$("#app").classList.add("hide");
const mods=[["home",L("الرئيسية","Home")],["target",L("حياتي","My Life")],["briefcase",L("مساحة عملي","Workspace")],["book",L("التعلم","Learning")],["layers",L("المعرفة","Knowledge")],["spark",L("الذكاء الاصطناعي","AI")],["chart",L("التحليلات","Analytics")],["gear",L("الإعدادات","Settings")]];
const pts=[L("خطط أهدافك وعاداتك وروتينك","Plan goals, habits and routines"),L("نظّم مشاريعك ومهامك وعملاءك","Organize projects, tasks and clients"),L("تعلّم وابنِ معرفتك يوم بعد يوم","Learn and build knowledge daily")];
$("#login").innerHTML=`<div class="lwrap"><section class="lhero"><div class="lglow"></div><div class="lbrand">${LOGO}</div><h1>SAS</h1><p class="ltag"><bdi dir="ltr">Build Yourself.</bdi><bdi dir="ltr">Organize Your Life.</bdi></p><p class="lar">طور نفسك .. نظم حياتك</p><p class="lsub"><bdi dir="ltr">PERSONAL GROWTH OPERATING SYSTEM</bdi></p><ul class="lpts">${pts.map(x=>`<li><i></i>${esc(x)}</li>`).join("")}</ul><div class="lmods">${mods.map(m=>`<span>${esc(m[1])}</span>`).join("")}</div></section><section class="lform"><form class="lcard" id="lf"><div class="lmini">${LOGO}</div><h2>${L("أهلاً بيك","Welcome back")}</h2><p class="mu">${L("سجّل دخولك عشان تفتح نظامك","Sign in to open your system")}</p><label class="lfield"><span>${L("الإيميل","Email")}</span><input id="em" type="email" autocomplete="username" required dir="ltr" placeholder="you@email.com"></label><label class="lfield"><span>${L("كلمة السر","Password")}</span><div class="lpw"><input id="pw" type="password" autocomplete="current-password" required dir="ltr" placeholder="••••••••"><button type="button" class="ib sm" id="pwt" aria-label="show">${ic("eye",18)}</button></div></label><button class="btn pri wide" id="lbtn">${L("دخول","Sign in")}</button><div id="err" class="lerr" role="alert"></div><div class="lrow"><button type="button" class="btn ghost sm" data-a="lang">${getLang()==="ar"?"English":"العربية"}</button><button type="button" class="btn ghost sm" data-a="theme" aria-label="theme">${ic("sun",14)}</button></div></form></section></div>`;
$("#pwt").onclick=()=>{const i=$("#pw");i.type=i.type==="password"?"text":"password"};
$("#lf").onsubmit=async e=>{e.preventDefault();$("#err").textContent="";const bt=$("#lbtn");bt.disabled=true;bt.textContent=L("جاري الدخول...","Signing in...");try{await login($("#em").value.trim(),$("#pw").value);boot()}catch(er){$("#err").textContent=L("الإيميل أو كلمة السر غلط","Wrong email or password");bt.disabled=false;bt.textContent=L("دخول","Sign in")}}}async function boot(){const u=await getSession();document.getElementById("splash")?.classList.add("off");
 if(!u){guestView();return}
 $("#login").classList.add("hide");$("#app").classList.remove("hide");shell();state.loaded=false;$("#view").innerHTML=`<div class="skel"></div><div class="skel"></div>`;await load();render()}
onChange(rerender);
document.addEventListener("keydown",e=>{});
boot();
if("serviceWorker" in navigator)addEventListener("load",()=>navigator.serviceWorker.register("sw.js").catch(()=>{}));
export {};

document.body.classList.remove("sbc");document.addEventListener("click",e=>{if(document.body.classList.contains("sopen")&&!e.target.closest(".side,.mbtn"))document.body.classList.remove("sopen")});addEventListener("hashchange",()=>document.body.classList.remove("sopen"));
