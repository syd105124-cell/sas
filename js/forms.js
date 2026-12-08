import {L,V} from './i18n.js';
import {AREAS,PSTAT,PRI,STAGES} from './config.js';
import {K,add,upd,del,byId} from './data.js';
import {formModal,toast} from './ui.js';
const opts=(a)=>a.map(v=>[v,v,V(v)]);
const dow=[["sat","السبت","Saturday"],["sun","الأحد","Sunday"],["mon","الاثنين","Monday"],["tue","الثلاثاء","Tuesday"],["wed","الأربعاء","Wednesday"],["thu","الخميس","Thursday"],["fri","الجمعة","Friday"]];
export const DOW=dow;
const T=(k,ar,en,x={})=>({k,l:[ar,en],t:"text",...x});
const S=(k,ar,en,o,x={})=>({k,l:[ar,en],t:"select",o,...x});
// kind -> {name, fields(), load(row)->values, save(vals,old)->{title,data}}
export const FORMS={
 task:{n:["مهمة","Task"],f:()=>[T("title","المهمة","Task",{req:1}),S("area","المجال","Area",opts(AREAS),{w:"half"}),S("pri","الأولوية","Priority",opts(PRI),{w:"half",d:"عادية"}),S("pid","المشروع","Project",[["","بدون","None"],...K("project").map(p=>[p.id,p.title,p.title])]),{k:"due",l:["الموعد","Due date"],t:"date",w:"half"},{k:"tm",l:["الساعة","Time"],t:"time",w:"half"}],
  load:r=>({title:r.title,...r.data,pid:r.data.pid||"",due:String(r.data.due||"").slice(0,10),tm:String(r.data.due||"").slice(11,16)}),
  save:(v,o)=>({title:v.title,data:{...(o?.data||{}),area:v.area,pri:v.pri,pid:v.pid||null,done:o?.data?.done||false,due:v.due?(v.tm?v.due+"T"+v.tm:v.due):""}})},
 project:{n:["مشروع","Project"],f:()=>[T("title","اسم المشروع","Name",{req:1}),S("area","المجال","Area",[...opts(AREAS),["ذكاء اصطناعي","ذكاء اصطناعي","AI"]],{w:"half"}),S("status","الحالة","Status",opts(PSTAT),{w:"half"}),{k:"due",l:["التسليم","Due"],t:"date"},{k:"desc",l:["الوصف","Description"],t:"textarea",rows:3}],
  load:r=>({title:r.title,...r.data}),save:(v,o)=>({title:v.title,data:{...(o?.data||{}),area:v.area,status:v.status,due:v.due,desc:v.desc}})},
 client:{n:["عميل","Client"],f:()=>[T("title","الاسم","Name",{req:1}),S("stage","المرحلة","Stage",opts(STAGES)),T("phone","الهاتف","Phone",{t:"tel",w:"half"}),T("email","الإيميل","Email",{t:"email",w:"half"}),{k:"note",l:["ملاحظات","Notes"],t:"textarea",rows:3}],
  load:r=>({title:r.title,...r.data}),save:(v,o)=>({title:v.title,data:{...(o?.data||{}),stage:v.stage,phone:v.phone,email:v.email,note:v.note}})},
 income:{n:["دخل","Income"],f:()=>[T("title","المصدر","Source",{req:1}),{k:"amount",l:["المبلغ","Amount"],t:"number",req:1,min:0,step:"any"}],
  load:r=>({title:r.title,amount:r.data.amount}),save:(v,o)=>({title:v.title,data:{...(o?.data||{}),amount:+v.amount||0}})},
 goal:{n:["هدف","Goal"],f:()=>[T("title","الهدف","Goal",{req:1}),{k:"target",l:["المستهدف","Target"],t:"number",req:1,min:1,step:"any",w:"half",d:100},{k:"progress",l:["المنجز","Done so far"],t:"number",min:0,step:"any",w:"half",d:0},T("unit","الوحدة (مثلاً كتاب، ساعة)","Unit (e.g. books, hours)",{w:"half"}),S("area","المجال","Area",opts(AREAS),{w:"half"}),{k:"due",l:["الموعد النهائي","Deadline"],t:"date"},{k:"note",l:["ملاحظات","Notes"],t:"textarea",rows:2}],
  load:r=>({title:r.title,...r.data}),save:(v,o)=>({title:v.title,data:{...(o?.data||{}),target:+v.target||1,progress:+v.progress||0,unit:v.unit,area:v.area,due:v.due,note:v.note}})},
 routine:{n:["روتين","Routine"],f:()=>[T("title","الروتين","Routine",{req:1}),{k:"time",l:["الوقت","Time"],t:"time",w:"half"},S("freq","التكرار","Repeat",[["daily","يومي","Daily"],["weekdays","أيام الدراسة/العمل","Weekdays"],["weekend","نهاية الأسبوع","Weekend"]],{w:"half"}),{k:"note",l:["ملاحظات","Notes"],t:"textarea",rows:2}],
  load:r=>({title:r.title,...r.data}),save:(v,o)=>({title:v.title,data:{...(o?.data||{log:[]}),time:v.time,freq:v.freq,note:v.note}})},
 habitdef:{n:["عادة","Habit"],f:()=>[T("title","اسم العادة","Habit name",{req:1}),{k:"pts",l:["النقاط","Points"],t:"number",min:1,d:5}],
  load:r=>({title:r.title.replace("habitdef:",""),pts:r.data.pts}),save:(v)=>({title:"habitdef:"+v.title,data:{pts:+v.pts||5}})},
 meeting:{n:["اجتماع","Meeting"],f:()=>[T("title","الموضوع","Subject",{req:1}),{k:"when",l:["الموعد","When"],t:"datetime-local",req:1},T("with","مع منو","With whom"),{k:"notes",l:["ملاحظات","Notes"],t:"textarea",rows:3}],
  load:r=>({title:r.title,...r.data}),save:(v,o)=>({title:v.title,data:{...(o?.data||{done:false}),when:v.when,with:v.with,notes:v.notes}})},
 doc:{n:["مستند","Document"],f:()=>[T("title","اسم المستند","Name",{req:1}),{k:"url",l:["الرابط","Link"],t:"url",ph:"https://"},T("type","النوع (عقد، عرض...)","Type (contract, offer...)"),{k:"note",l:["ملاحظات","Notes"],t:"textarea",rows:2}],
  load:r=>({title:r.title,...r.data}),save:(v,o)=>({title:v.title,data:{...(o?.data||{}),url:v.url,type:v.type,note:v.note}})},
 fcourse:{n:["كورس","Course"],f:()=>[T("title","اسم الكورس","Course name",{req:1}),T("ins","المدرب","Instructor"),{k:"tot",l:["عدد المحاضرات","Lectures"],t:"number",req:1,min:1,w:"half"},{k:"done",l:["المنتهي","Completed"],t:"number",min:0,w:"half",d:0},T("hrs","المدة","Duration")],
  load:r=>({title:r.title.replace("fcourse:",""),...r.data}),save:(v,o)=>({title:"fcourse:"+v.title,data:{...(o?.data||{}),ins:v.ins,tot:+v.tot||1,done:Math.min(+v.done||0,+v.tot||1),hrs:v.hrs}})},
 skill:{n:["مهارة","Skill"],f:()=>[T("title","المهارة","Skill",{req:1}),{k:"level",l:["المستوى (0 إلى 100)","Level (0-100)"],t:"number",min:0,d:10},{k:"note",l:["خطة التطوير","Plan"],t:"textarea",rows:2}],
  load:r=>({title:r.title,...r.data}),save:(v,o)=>({title:v.title,data:{...(o?.data||{}),level:Math.max(0,Math.min(100,+v.level||0)),note:v.note}})},
 book:{n:["كتاب","Book"],f:()=>[T("title","العنوان","Title",{req:1}),T("author","المؤلف","Author"),{k:"pages",l:["عدد الصفحات","Pages"],t:"number",min:1,w:"half"},{k:"read",l:["المقروء","Pages read"],t:"number",min:0,w:"half",d:0}],
  load:r=>({title:r.title,...r.data}),save:(v,o)=>({title:v.title,data:{...(o?.data||{}),author:v.author,pages:+v.pages||0,read:Math.min(+v.read||0,+v.pages||0)}})},
 event:{n:["موعد","Event"],f:()=>[T("title","العنوان","Title",{req:1}),{k:"date",l:["التاريخ","Date"],t:"date",req:1},{k:"st",l:["من","From"],t:"time",w:"half"},{k:"en",l:["إلى","To"],t:"time",w:"half"},T("note","ملاحظة","Note")],
  load:r=>({title:r.title.replace(/^event:/,""),...r.data}),save:(v,o)=>({title:"event:"+v.title,data:{...(o?.data||{}),date:v.date,st:v.st,en:v.en,note:v.note}})},
 study:{n:["حصة مذاكرة","Study slot"],f:()=>[T("title","الموضوع","Subject",{req:1}),S("day","اليوم","Day",dow.map(d=>[d[0],d[1],d[2]]),{w:"half"}),{k:"time",l:["الساعة","Time"],t:"time",w:"half"},T("note","ملاحظة","Note")],
  load:r=>({title:r.title,...r.data}),save:(v,o)=>({title:v.title,data:{...(o?.data||{}),day:v.day,time:v.time,note:v.note}})},
 note:{n:["ملاحظة","Note"],f:()=>[T("title","العنوان","Title",{req:1}),S("type","النوع","Type",[["note","ملاحظة","Note"],["idea","فكرة","Idea"],["research","بحث","Research"],["ref","مرجع","Reference"]],{w:"half"}),T("tag","وسم","Tag",{w:"half"}),{k:"url",l:["رابط (اختياري)","Link (optional)"],t:"url",ph:"https://"},{k:"body",l:["المحتوى","Content"],t:"textarea",rows:6}],
  load:r=>({title:r.title,type:"note",...r.data}),save:(v,o)=>({title:v.title,data:{...(o?.data||{}),type:v.type,tag:v.tag,url:v.url,body:v.body}})},
 workflow:{n:["سير أتمتة","Workflow"],f:()=>[T("title","الاسم","Name",{req:1}),T("trigger","المحفز (متى يبدأ)","Trigger"),T("action","الإجراء","Action"),S("status","الحالة","Status",[["draft","مسودة","Draft"],["ready","جاهز للربط","Ready to connect"],["paused","متوقف","Paused"]])],
  load:r=>({title:r.title,...r.data}),save:(v,o)=>({title:v.title,data:{...(o?.data||{}),trigger:v.trigger,action:v.action,status:v.status}})},
 prompt:{n:["برومبت","Prompt"],f:()=>[T("title","العنوان","Title",{req:1}),T("tag","وسم","Tag"),{k:"text",l:["نص البرومبت","Prompt text"],t:"textarea",rows:7,req:1}],
  load:r=>({title:r.title,...r.data}),save:(v,o)=>({title:v.title,data:{...(o?.data||{}),tag:v.tag,text:v.text}})}
};
// kind in the table
const TABLE={fcourse:"setting",habitdef:"setting",event:"setting"};
export function openEntity(form,id,preset={}){
  const F=FORMS[form],old=id?byId(id):null,kind=TABLE[form]||form;
  formModal({title:(old?L("تعديل ","Edit "):L("إضافة ","Add "))+L(F.n[0],F.n[1]),fields:F.f(),values:old?F.load(old):preset,
   submit:async v=>{const {title,data}=F.save(v,old);const r=old?await upd(old.id,data,title):await add(kind,title,data);if(r){toast(L("اتحفظ ✓","Saved ✓"))}return !!r},
   del:old?()=>del(old.id):null});
}
