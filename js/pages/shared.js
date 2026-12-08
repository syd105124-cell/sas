import {L,V} from '../i18n.js';
import {esc,ic,pbar,empty,fmtDate,fmtDT} from '../ui.js';
import {K,byId,dueDate,ld,projectTasks,pct} from '../data.js';
export const F={}; // per-list search/filter state
export const fs=k=>F[k]||(F[k]={q:"",f:"all"});
export const match=(q,...s)=>!q||s.some(x=>String(x||"").toLowerCase().includes(q.toLowerCase()));
export function toolbar(key,{add,addLabel,filters}={}){const s=fs(key);return `<div class="tb"><label class="srch"><span>${ic("search",16)}</span><input id="q_${key}" data-q="${key}" value="${esc(s.q)}" placeholder="${L("بحث...","Search...")}" autocomplete="off"></label>${filters?`<div class="chips">${filters.map(f=>`<button class="chip ${s.f===f[0]?"on":""}" data-a="filt" data-k="${key}" data-v="${f[0]}">${esc(L(f[1],f[2]))}</button>`).join("")}</div>`:""}${add?`<button class="btn pri" data-a="add" data-v="${add}">${ic("plus",16)} ${esc(addLabel)}</button>`:""}</div>`}
export const rowBtns=(form,id)=>`<button class="ib sm" data-a="edit" data-v="${form}" data-id="${id}" aria-label="${L("تعديل","Edit")}">${ic("edit",16)}</button>`;
export const priCls=p=>p==="عالية"?"hi":p==="منخفضة"?"lo":"";
export function taskRow(t,{showProj=true}={}){const d=t.data||{},due=dueDate(t),late=due&&!d.done&&due<ld(),pj=d.pid?byId(d.pid):null;
 return `<div class="row task ${d.done?"done":""}"><button class="ck ${d.done?"on":""}" data-a="tdone" data-id="${t.id}" aria-label="${L("إنجاز","Complete")}">${d.done?ic("check",14):""}</button><div class="grow"><b>${esc(t.title)}</b><small>${d.area?`<span class="tag">${esc(V(d.area))}</span>`:""}${d.pri?`<span class="tag ${priCls(d.pri)}">${esc(V(d.pri))}</span>`:""}${due?`<span class="tag ${late?"late":""}">${ic("cal",12)} ${fmtDate(due)}${String(d.due).length>10?" "+String(d.due).slice(11,16):""}</span>`:""}${showProj&&pj?`<span class="tag blue">${esc(pj.title)}</span>`:""}</small></div>${rowBtns("task",t.id)}</div>`}
export const sortTasks=a=>[...a].sort((x,y)=>{const o=p=>p==="عالية"?0:p==="منخفضة"?2:1;return (x.data?.done?1:0)-(y.data?.done?1:0)||o(x.data?.pri)-o(y.data?.pri)||(dueDate(x)||"9").localeCompare(dueDate(y)||"9")});
export const goalCard=g=>{const d=g.data||{},p=pct(+d.progress||0,+d.target||0);return `<div class="card goal"><div class="rowh"><b>${esc(g.title)}</b>${rowBtns("goal",g.id)}</div><div class="rowh mu"><span class="num">${+d.progress||0} / ${+d.target||0} ${esc(d.unit||"")}</span><span class="num">${p}%</span></div>${pbar(p,p>=100?"ok":"")}<div class="rowh"><div class="step"><button class="ib sm" data-a="gstep" data-id="${g.id}" data-v="-1" aria-label="-">${ic("minus",16)}</button><button class="ib sm" data-a="gstep" data-id="${g.id}" data-v="1" aria-label="+">${ic("plus",16)}</button></div>${d.due?`<span class="tag">${ic("cal",12)} ${fmtDate(d.due)}</span>`:""}</div></div>`};
export const sect=(t,body,right="")=>`<section class="sec"><div class="rowh"><h3>${t}</h3>${right}</div>${body}</section>`;
export const grid=(items,cls="g2")=>`<div class="${cls}">${items.join("")}</div>`;

import {POINTS} from '../config.js';
import {K as K2,setting as setting2,pointsOn as po} from '../data.js';
export function habitChips(){const today=ld(),done=K2("habit").filter(r=>r.day===today).map(r=>r.title);const defs=setting2("habitdef:").map(r=>[r.title.replace("habitdef:",""),+r.data.pts||0]);const all=[...Object.entries(POINTS),...defs];return `<div class="chips wrap">${all.map(([k,v])=>`<button class="chip ${done.includes(k)?"on":""}" data-a="hab" data-v="${esc(k)}">${esc(k)} <b class="num">+${v}</b></button>`).join("")}</div>`}
