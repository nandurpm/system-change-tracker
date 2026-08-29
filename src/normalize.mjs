/*
 * ============================================================
 * FILE: normalize.mjs
 * PURPOSE: Normalizes platform-specific observations into System Change Tracker's stable records and derives summaries or recommendations.
 * ============================================================
 */

const SENSITIVE = /(pass(word)?|secret|token|api[_-]?key|credential|cookie|auth)/i;
export const DEFAULT_CATEGORIES=["environment","network","configuration"];
export function maskValue(key,value){return SENSITIVE.test(String(key))?"[masked]":String(value??"");}
export function normalizeEntries(entries,{ignore=[]}={}){const patterns=ignore.filter(Boolean).map(pattern=>new RegExp(pattern.replace(/[.+^${}()|[\]\\]/g,"\\$&").replace(/\*/g,".*"),"i"));return entries.filter(entry=>entry&&DEFAULT_CATEGORIES.includes(entry.category)&&typeof entry.key==="string").filter(entry=>!patterns.some(pattern=>pattern.test(`${entry.category}.${entry.key}`))).map(entry=>({category:entry.category,key:entry.key,value:maskValue(entry.key,entry.value)})).sort((a,b)=>`${a.category}.${a.key}`.localeCompare(`${b.category}.${b.key}`));}
export function diffEntries(before,after){const left=new Map(before.map(item=>[`${item.category}:${item.key}`,item])),right=new Map(after.map(item=>[`${item.category}:${item.key}`,item])),keys=[...new Set([...left.keys(),...right.keys()])].sort();return keys.map(id=>{const previous=left.get(id),current=right.get(id);return{category:(current??previous).category,key:(current??previous).key,before:previous?.value??null,after:current?.value??null,status:!previous?"added":!current?"removed":previous.value===current.value?"unchanged":"changed"};});}
