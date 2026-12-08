import {L,V} from '../i18n.js';
import {esc,ic,ring,pbar,empty,fmtDate} from '../ui.js';
import {K,state,openTasks,dueDate,ld,levelInfo,pointsOn,streak,goalPct,courses,pct,projectTasks} from '../data.js';
import {POINTS,GOAL} from '../config.js';
import {taskRow,sortTasks,goalCard,sect,habitChips} from './shared.js';
const SHT={"مهام اليوم":"المهام","تقدم الأهداف":"الأهداف","تقدم التعلم":"التعلم","Today's tasks":"Tasks","Goals progress":"Goals","Learning progress":"Learning"};
export default {id:"home",ic:"home",name:["الرئيسية","Home"],tabs:[],
 view(){
  const greet=L("أهلاً","Hello");
  const name=(K("setting").find(r=>r.title==="profile:name")?.data?.name)||(state.user?.email||"").split("@")[0];
  const open=openTasks(),today=ld(),dueT=open.filter(t=>dueDate(t)&&dueDate(t)<=today),pts=pointsOn(today),lv=levelInfo();
  const goals=K("goal").filter(g=>goalPct(g)<100),gAvg=goals.length?Math.round(goals.reduce((s,g)=>s+goalPct(g),0)/goals.length):null;
  const cs=courses();let ct=0,cd=0;cs.forEach(c=>{ct+=+c.data.tot||0;cd+=Math.min(+c.data.done||0,+c.data.tot||0)});
  const dt=new Date().toLocaleDateString(L("ar-EG-u-nu-latn","en-GB"),{weekday:"long",day:"numeric",month:"long"});
  const dstr=d=>{const x=new Date(d);return x.getFullYear()+"-"+String(x.getMonth()+1).padStart(2,"0")+"-"+String(x.getDate()).padStart(2,"0")};
  const doneAt=K("task").filter(t=>t.data?.done&&t.data?.done_at).map(t=>dstr(t.data.done_at));
  const days=[...Array(14)].map((_,i)=>dstr(Date.now()-(13-i)*864e5)),cnt=days.map(d=>doneAt.filter(x=>x===d).length),w1=cnt.slice(7),w0=cnt.slice(0,7),s1=w1.reduce((a,b)=>a+b,0),s0=w0.reduce((a,b)=>a+b,0);
  const mx=Math.max(1,...w1),pts7=w1.map((v,i)=>[Math.round(6+i*(248/6)),Math.round(84-v/mx*66)]),line=pts7.map(q=>q.join(",")).join(" ");
  const trend=s0>0?Math.round((s1-s0)/s0*100):null;
  const dueTodayAll=K("task").filter(t=>!t.data?.done&&dueDate(t)&&dueDate(t)<=today).length,doneToday=doneAt.filter(x=>x===today).length,totT=dueTodayAll+doneToday;
  const pri=t=>{const p=t.data?.pri;return p==="عالية"?["High","hi"]:p==="منخفضة"?["Low","lo"]:["Medium","md"]};
  const top=sortTasks(K("task")).slice(0,4);
  const prj=K("project").filter(p=>p.data?.area!=="ذكاء اصطناعي"&&p.data?.status!=="خلص").slice(0,3);
  let pr_i=0;const lateN=K("task").filter(t=>!t.data?.done&&dueDate(t)&&dueDate(t)<today).length;
  const initial=(name||"S")[0].toUpperCase();
  const mount=`<svg class="mnt" viewBox="0 0 420 150" fill="none" aria-hidden="true"><path d="M0 150 90 70l40 36 70-86 60 70 40-30 120 90z" fill="rgba(8,120,249,.28)"/><path d="M60 150 160 60l50 45 80-95 70 90 70 50z" fill="rgba(32,213,232,.14)"/><path d="M20 140C110 130 250 100 300 30" stroke="#FF7900" stroke-width="3.5" stroke-linecap="round" stroke-dasharray="1 9"/><path d="M300 30v-26l22 8-22 8" fill="#FF7900"/></svg>`;
  const kp=(t,v,sub,ringv,ico,cl)=>`<div class="card kpi k-${cl}"><img class="kic3" src="art/ic-${ico}.svg" alt="" draggable="false"><div class="kt"><small><span class="lf">${t}</span><span class="sh">${SHT[t]||t}</span></small><b class="num">${v}</b>${sub}</div>${ringv}</div>`;
  return `<div class="hh"><span class="av lg">${esc(initial)}</span><div class="hl"><h1>${greet}${name?(L("، ","," )+" "+esc(name)):""}</h1><p class="mu">${L("كمّل، إنت ماشي صاح.","Keep going! You're on the right track.")}</p></div><a class="ib bell mb" href="#/workspace/tasks" aria-label="notifications">${ic("bell",22)}${lateN?`<i class="bdg">${lateN}</i>`:""}</a><div class="hdt"><b>${esc(dt)}</b><small>${L("يوم جميل للإنجاز","Today is a great day!")}</small><i></i></div></div>
  <div class="kpis">${kp(L("مهام اليوم","Today's tasks"),totT?doneToday+"/"+totT:"-",`<div class="pb"><i style="width:${totT?pct(doneToday,totT):0}%"></i></div>`,"","check","b")}${kp(L("تقدم الأهداف","Goals progress"),gAvg==null?"-":gAvg+"%","",ring(gAvg||0,76,gAvg==null?"-":""),"target","c")}${kp(L("تقدم التعلم","Learning progress"),ct?pct(cd,ct)+"%":"-","",ring(ct?pct(cd,ct):0,76,ct?"":"-"),"star","p")}</div>
  <div class="hgrid">
   <div class="card hc"><div class="rowh"><b>${ic("flame",18)} <span class="lf">${L("أهم الأولويات","Top priorities")}</span><span class="sh">${L("أولويات اليوم","Today's Priorities")}</span></b><a class="lnk" href="#/workspace/tasks">${L("الكل","View all")}</a></div>${top.length?top.map(t=>`<div class="pr ${t.data?.done?"dn":""}"><button class="ck ${t.data?.done?"on":""}" data-a="tdone" data-id="${t.id}" aria-label="done">${t.data?.done?ic("check",14):""}</button><span class="grow">${esc(t.title)}</span><i class="bd ${pri(t)[1]}">${esc(V(t.data?.pri||"متوسطة"))}</i></div>`).join(""):empty("check",L("ما في مهام مفتوحة","No open tasks"))}</div>
   <div class="card hc hp"><div class="rowh"><b>${ic("folder",18)} ${L("مشاريعي","My projects")}</b><a class="lnk" href="#/workspace/projects">${L("الكل","View all")}</a></div>${prj.length?prj.map(p=>{const ts=projectTasks(p.id),d=ts.filter(t=>t.data?.done).length,pc=pct(d,ts.length);return `<div class="pj"><span class="pi c${pr_i++%3}">${ic("folder",18)}</span><div class="grow"><b>${esc(p.title)}</b><small class="mu">${esc(p.data?.area||"")}</small><div class="pb"><i style="width:${pc}%"></i></div></div><span class="num mu">${pc}%</span></div>`}).join(""):empty("folder",L("ما في مشاريع","No projects yet"),L("ضيف مشروع من مساحة عملي","Add one in Workspace"))}</div>
   <div class="card hc hp aic"><div class="rowh"><b>${ic("ai",18)} ${L("المساعد الذكي","AI assistant")}</b>${navigator.onLine?`<span class="onl"><i></i>${L("متصل","Online")}</span>`:""}</div><div class="bot"><img src="art/robot.png" alt="" draggable="false"></div><p class="mu c">${L("اكتب طلبك وبنفذه ليك","How can I help you today?")}</p><div class="ask"><input id="ar_mgr" placeholder="${L("اسأل أي شي...","Ask anything...")}"><button class="ib sm go" data-a="aadd" data-v="mgr" aria-label="send">${ic("arrow",18)}</button></div></div>
   <div class="card hc"><div class="rowh"><b>${ic("stats",18)} ${L("إحصائيات سريعة","Quick stats")}</b></div><svg class="spk" viewBox="0 0 260 100" aria-hidden="true"><defs><linearGradient id="sa" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1f8fff" stop-opacity=".45"/><stop offset="1" stop-color="#1f8fff" stop-opacity="0"/></linearGradient></defs><g stroke="rgba(150,175,220,.16)" stroke-width="1"><path d="M0 15H260M0 40H260M0 65H260M0 90H260"/></g><polygon points="0,100 ${line} 260,100" fill="url(#sa)"/><polyline points="${line}" stroke="#1f8fff" stroke-width="2.5" fill="none" stroke-linejoin="round" stroke-linecap="round"/>${pts7.map(q=>`<circle cx="${q[0]}" cy="${q[1]}" r="4" fill="#FF7900" stroke="#ffb066" stroke-width="1.5"/>`).join("")}</svg><div class="rowh"><b class="num big">${trend==null?s1:(trend>=0?"+":"")+trend+"%"} <em>${trend==null||trend>=0?"↑":"↓"}</em></b><span class="mu">${trend==null?L("مهمة خلصت آخر ٧ أيام","tasks done, last 7 days"):L("إنتاجية آخر ٧ أيام","productivity, last 7 days")}</span></div></div>
  </div>
  <div class="cols"><div>
   ${sect(L("الأولويات والمهام","Priorities & tasks"),open.length?`<div class="card list">${sortTasks(open).slice(0,6).map(t=>taskRow(t)).join("")}</div>`:`<div class="card">${empty("check",L("ما في مهام مفتوحة","No open tasks"),L("اضغط + لإضافة أول مهمة","Press + to add your first task"))}</div>`,`<a class="lnk" href="#/workspace/tasks">${L("كل المهام","All tasks")}</a>`)}
   ${sect(L("عادات اليوم","Today's habits"),`<div class="card"><div class="mu" style="margin-bottom:8px">${L("اضغط للتسجيل. كل عادة بتدي نقاط.","Tap to log. Each habit earns points.")}</div>${habitChips()}</div>`)}
  </div><div>
   ${sect(L("الأهداف","Goals"),goals.length?goals.slice(0,3).map(goalCard).join(""):`<div class="card">${empty("goal",L("ما في أهداف نشطة","No active goals"),L("ضيف هدف من حياتي","Add one in My Life"))}</div>`,`<a class="lnk" href="#/life/goals">${L("كل الأهداف","All goals")}</a>`)}
   ${sect(L("إجراءات سريعة","Quick actions"),`<div class="qa">${[["task","check",L("مهمة","Task")],["note","note",L("ملاحظة","Note")],["goal","goal",L("هدف","Goal")],["project","folder",L("مشروع","Project")],["meeting","cal",L("اجتماع","Meeting")],["book","book",L("كتاب","Book")]].map(q=>`<button class="qb" data-a="add" data-v="${q[0]}">${ic(q[1],22)}<span>${q[2]}</span></button>`).join("")}</div>`)}
  </div></div>`}
};
