import {L} from './i18n.js';
export const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
export const $=(s,r=document)=>r.querySelector(s);
export const $$=(s,r=document)=>[...r.querySelectorAll(s)];
const P={
 arrow:'<path d="M5 12h14M13 6l6 6-6 6"/>',bell:'<path d="M6 17V11a6 6 0 1 1 12 0v6l1.5 2h-15zM10 21h4"/>',full:'<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>',out:'<path d="M9 4H5v16h4M16 8l4 4-4 4M20 12H9"/>',
 eye:'<path d="M2 12s3.5-6.5 10-6.5S22 12 22 12s-3.5 6.5-10 6.5S2 12 2 12z"/><circle cx="12" cy="12" r="2.8"/>',
 home:'<path d="M4 11.5 12 5l8 6.5"/><path d="M6.5 10.5V19h11v-8.5"/>',
 life:'<circle cx="12" cy="12" r="8"/><path d="M12 7v5l3 2"/>',
 work:'<rect x="4" y="8" width="16" height="11" rx="2"/><path d="M9 8V6h6v2M4 13h16"/>',
 learn:'<path d="M3 9l9-4 9 4-9 4-9-4Z"/><path d="M7 11.5V16c0 1 2.2 2.5 5 2.5s5-1.5 5-2.5v-4.5"/>',
 know:'<path d="M12 4 4 8l8 4 8-4-8-4Z"/><path d="m4 12 8 4 8-4M4 16l8 4 8-4"/>',
 ai:'<rect x="6" y="6" width="12" height="12" rx="3"/><path d="M9 3v3M15 3v3M9 18v3M15 18v3M3 9h3M3 15h3M18 9h3M18 15h3"/><circle cx="12" cy="12" r="1.6"/>',
 stats:'<path d="M5 19V11M12 19V5M19 19v-6"/>',
 gear:'<circle cx="12" cy="12" r="3"/><path d="M12 3v2.5M12 18.5V21M3 12h2.5M18.5 12H21M5.6 5.6l1.8 1.8M16.6 16.6l1.8 1.8M18.4 5.6l-1.8 1.8M7.4 16.6l-1.8 1.8"/>',
 plus:'<path d="M12 5v14M5 12h14"/>', check:'<path d="m5 12.5 4.5 4.5L19 7.5"/>', trash:'<path d="M5 7h14M10 7V5h4v2M7 7l1 12h8l1-12"/>',
 edit:'<path d="M5 19l1-4L16.5 4.5a2 2 0 0 1 3 3L9 18l-4 1Z"/>', search:'<circle cx="11" cy="11" r="6"/><path d="m16 16 4 4"/>',
 menu:'<path d="M4 7h16M4 12h16M4 17h16"/>', sun:'<circle cx="12" cy="12" r="4"/><path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6 7 7M17 17l1.4 1.4M18.4 5.6 17 7M7 17l-1.4 1.4"/>',
 moon:'<path d="M20 14.5A8 8 0 0 1 9.5 4 8 8 0 1 0 20 14.5Z"/>', more:'<circle cx="6" cy="12" r="1.3"/><circle cx="12" cy="12" r="1.3"/><circle cx="18" cy="12" r="1.3"/>',
 close:'<path d="m6 6 12 12M18 6 6 18"/>', link:'<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1"/><path d="M14 10a4 4 0 0 0-5.7 0l-3 3A4 4 0 0 0 11 18.700l1-1"/>',
 copy:'<rect x="8" y="8" width="11" height="11" rx="2"/><path d="M5 15V6a2 2 0 0 1 2-2h9"/>', up:'<path d="M12 19V5M6 11l6-6 6 6"/>',
 goal:'<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="4"/><circle cx="12" cy="12" r=".8"/>', note:'<path d="M6 4h9l4 4v12H6Z"/><path d="M15 4v4h4M9 12h7M9 16h7"/>',
 users:'<circle cx="9" cy="9" r="3"/><path d="M3.500 19c.5-3 2.800-4.500 5.500-4.500s5 1.500 5.500 4.500M16 6.500a3 3 0 0 1 0 5.500M17.500 14.800c1.800.6 3 2 3.300 4.200"/>',
 cal:'<rect x="4" y="5" width="16" height="15" rx="2"/><path d="M4 10h16M9 3v4M15 3v4"/>', folder:'<path d="M4 7a2 2 0 0 1 2-2h4l2 2h6a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2Z"/>',
 book:'<path d="M5 5a2 2 0 0 1 2-2h12v16H7a2 2 0 0 0-2 2Z"/><path d="M5 19V5M9 7h6"/>', spark:'<path d="M12 3l1.800 5.200L19 10l-5.200 1.800L12 17l-1.800-5.200L5 10l5.200-1.800Z"/>',
 flame:'<path d="M12 3c1 3 4 4.500 4 8.500a4 4 0 0 1-8 0c0-1.500.7-2.500 1.500-3.500C10 9 11.500 7 12 3Z"/>', out:'<path d="M14 5h5v14h-5M10 8l-4 4 4 4M6 12h10"/>',
 dl:'<path d="M12 4v10M7.500 10 12 14.500 16.500 10M5 19h14"/>', globe:'<circle cx="12" cy="12" r="8"/><path d="M4 12h16M12 4c2.500 2.500 2.500 13.500 0 16M12 4c-2.500 2.500-2.500 13.500 0 16"/>',
 bolt:'<path d="M13 3 5 13h6l-1 8 8-10h-6Z"/>', play:'<path d="M8 5v14l11-7Z"/>', minus:'<path d="M5 12h14"/>', trophy:'<path d="M8 4h8v5a4 4 0 0 1-8 0Z"/><path d="M8 6H5v2a3 3 0 0 0 3 3M16 6h3v2a3 3 0 0 1-3 3M12 13v4M9 20h6"/>'
};
export const ic=(n,s=20)=>`<svg class="i" width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${P[n]||""}</svg>`;
export const LOGO=`<img class="logo" src="icons/logo-w.png" alt="SAS" draggable="false">`;
export function toast(m){let t=$("#toast");if(!t)return;t.textContent=m;t.classList.add("on");clearTimeout(toast.t);toast.t=setTimeout(()=>t.classList.remove("on"),3200)}
export const pbar=(p,cls="")=>`<div class="pb ${cls}" role="progressbar" aria-valuenow="${p}" aria-valuemin="0" aria-valuemax="100"><i style="width:${Math.max(0,Math.min(100,p))}%"></i></div>`;
export function ring(p,size=84,label=""){const r=size/2-7,c=2*Math.PI*r,o=c*(1-Math.max(0,Math.min(100,p))/100);return `<div class="ring" style="width:${size}px;height:${size}px"><svg width="${size}" height="${size}" viewBox="0 0 ${size} ${size}"><circle cx="${size/2}" cy="${size/2}" r="${r}" class="rt"/><circle cx="${size/2}" cy="${size/2}" r="${r}" class="rv" stroke-dasharray="${c}" stroke-dashoffset="${o}" transform="rotate(-90 ${size/2} ${size/2})"/></svg><b class="num">${label||p+"%"}</b></div>`}
export const empty=(icn,msg,sub="")=>`<div class="empty">${ic(icn,28)}<b>${esc(msg)}</b>${sub?`<span>${esc(sub)}</span>`:""}</div>`;
// Bar chart: values [{k,v}], responsive svg
export function bars(items,{h=120,color="var(--blue)"}={}){const mx=Math.max(1,...items.map(i=>i.v)),w=items.length*40;return `<svg class="chart" viewBox="0 0 ${w} ${h+22}" preserveAspectRatio="xMidYMid meet" role="img">${items.map((it,i)=>{const bh=Math.round(it.v/mx*h);return `<g><rect x="${i*40+7}" y="${h-bh}" width="26" height="${Math.max(bh,it.v?2:0)}" rx="4" fill="${color}" opacity="${it.v?1:.2}"/><text x="${i*40+20}" y="${h+14}" text-anchor="middle" class="ct">${esc(it.k)}</text>${it.v?`<text x="${i*40+20}" y="${h-bh-4}" text-anchor="middle" class="cv">${it.v}</text>`:""}</g>`}).join("")}</svg>`}
// ---- modal / forms ----
let mroot;
const root=()=>mroot||(mroot=$("#modals"));
export function closeModal(){root().innerHTML="";document.body.classList.remove("mopen")}
export function openModal(html,cls=""){root().innerHTML=`<div class="mbk" data-a="mclose"></div><div class="modal ${cls}" role="dialog" aria-modal="true">${html}</div>`;document.body.classList.add("mopen");const f=root().querySelector("input,textarea,select");if(f&&matchMedia("(hover:hover)").matches)f.focus()}
const fld=(f,v)=>{const lab=L(f.l[0],f.l[1]),val=v??f.d??"",id="f_"+f.k;let inp;
 if(f.t==="textarea")inp=`<textarea id="${id}" name="${f.k}" rows="${f.rows||4}" placeholder="${esc(f.ph||"")}">${esc(val)}</textarea>`;
 else if(f.t==="select")inp=`<select id="${id}" name="${f.k}">${f.o.map(o=>`<option value="${esc(o[0])}" ${String(o[0])===String(val)?"selected":""}>${esc(L(o[1],o[2]))}</option>`).join("")}</select>`;
 else inp=`<input id="${id}" name="${f.k}" type="${f.t||"text"}" value="${esc(val)}" placeholder="${esc(f.ph||"")}" ${f.req?"required":""} ${f.min!=null?`min="${f.min}"`:""} ${f.step?`step="${f.step}"`:""} ${f.t==="url"||f.t==="number"||f.t==="time"?'dir="ltr"':""}>`;
 return `<label class="fl ${f.w==="half"?"half":""}"><span>${esc(lab)}${f.req?" *":""}</span>${inp}</label>`};
export function formModal({title,fields,values={},submit,del}){
  openModal(`<div class="mh"><h3>${esc(title)}</h3><button class="ib" data-a="mclose" aria-label="${L("إغلاق","Close")}">${ic("close")}</button></div><form id="mform" class="mf">${fields.map(f=>fld(f,values[f.k])).join("")}<div class="mbtns">${del?`<button type="button" class="btn danger" id="mdel">${ic("trash",16)} ${L("حذف","Delete")}</button>`:"<span></span>"}<span class="grow"></span><button type="button" class="btn ghost" data-a="mclose">${L("إلغاء","Cancel")}</button><button class="btn pri" type="submit">${L("حفظ","Save")}</button></div></form>`);
  const fm=$("#mform");fm.onsubmit=async e=>{e.preventDefault();const o={};new FormData(fm).forEach((v,k)=>o[k]=typeof v==="string"?v.trim():v);const b=fm.querySelector(".pri");b.disabled=true;const ok=await submit(o);if(ok!==false)closeModal();else b.disabled=false};
  if(del)$("#mdel").onclick=async()=>{if(await confirmBox(L("متأكد تمسح؟ ما في رجعة.","Delete this? It can't be undone."))){await del();closeModal()}};
}
export function confirmBox(msg){return new Promise(res=>{const d=document.createElement("div");d.className="cfm";d.innerHTML=`<div class="mbk"></div><div class="modal sm" role="alertdialog"><p>${esc(msg)}</p><div class="mbtns"><span class="grow"></span><button class="btn ghost" id="cn">${L("لا","No")}</button><button class="btn danger" id="cy">${L("نعم","Yes")}</button></div></div>`;document.body.appendChild(d);const done=v=>{d.remove();res(v)};$("#cy",d).onclick=()=>done(true);$("#cn",d).onclick=()=>done(false);$(".mbk",d).onclick=()=>done(false);$("#cn",d).focus()})}
export const fmtDate=s=>{if(!s)return"";const d=new Date(String(s).length<=10?s+"T12:00:00":s);return isNaN(d)?s:d.toLocaleDateString(L("ar-EG-u-nu-latn","en-GB"),{day:"numeric",month:"short"})};
export const fmtDT=s=>{if(!s)return"";const d=new Date(s);return isNaN(d)?s:d.toLocaleString(L("ar-EG-u-nu-latn","en-GB"),{day:"numeric",month:"short",hour:"2-digit",minute:"2-digit"})};
