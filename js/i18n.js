import {enMap} from './config.js';
let lang=localStorage.getItem("lang2")||"ar";
export const getLang=()=>lang;
export const isAr=()=>lang==="ar";
export function applyLang(l){lang=l==="en"?"en":"ar";localStorage.setItem("lang2",lang);const h=document.documentElement;h.lang=lang;h.dir=lang==="ar"?"rtl":"ltr"}
// L(arabic, english): every label carries both languages.
export const L=(a,e)=>lang==="ar"?a:(e??a);
// Stored values (priority, stage...) stay in their original Arabic form; show them in the active language.
export const V=v=>lang==="ar"?v:(enMap[v]??v);
export const num=n=>new Intl.NumberFormat("en-US").format(n);
