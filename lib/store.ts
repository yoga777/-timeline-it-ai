
import { promises as fs } from "fs"; import path from "path"; import crypto from "crypto";
import type { AppState } from "./types"; import { buildSeedState, SEED_VERSION } from "./seed";
export { hashPassword } from "./seed";
const SUPABASE_URL=(process.env.SUPABASE_URL||process.env.NEXT_PUBLIC_SUPABASE_URL||"").replace(/\/$/,"");
const SERVICE_KEY=process.env.SUPABASE_SERVICE_ROLE_KEY||"";
export const USING_SUPABASE=Boolean(SUPABASE_URL&&SERVICE_KEY);
const DB_FILE=path.join(process.cwd(),"data","db.json");
export function uid(prefix=""){ return prefix+crypto.randomBytes(8).toString("hex")+Date.now().toString(36); }
export function slugify(title:string){ const base=title.toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-+|-+$/g,"").slice(0,70); return (base||"event")+"-"+crypto.randomBytes(3).toString("hex"); }
async function supabaseLoad():Promise<AppState|null>{ const res=await fetch(`${SUPABASE_URL}/rest/v1/app_state?id=eq.1&select=state`,{headers:{apikey:SERVICE_KEY,Authorization:`Bearer ${SERVICE_KEY}`},cache:"no-store"}); if(!res.ok) throw new Error(`Supabase load gagal: ${res.status} ${await res.text()}`); const rows=await res.json(); if(!rows||rows.length===0) return null; return rows[0].state as AppState; }
async function supabaseSave(state:AppState):Promise<void>{ const res=await fetch(`${SUPABASE_URL}/rest/v1/app_state`,{method:"POST",headers:{apikey:SERVICE_KEY,Authorization:`Bearer ${SERVICE_KEY}`,"Content-Type":"application/json",Prefer:"resolution=merge-duplicates"},body:JSON.stringify({id:1,state,updated_at:new Date().toISOString()})}); if(!res.ok) throw new Error(`Supabase save gagal: ${res.status} ${await res.text()}`); }
async function fileLoad():Promise<AppState|null>{ try{ return JSON.parse(await fs.readFile(DB_FILE,"utf8")) as AppState; }catch{ return null; } }
async function fileSave(state:AppState):Promise<void>{ await fs.mkdir(path.dirname(DB_FILE),{recursive:true}); await fs.writeFile(DB_FILE,JSON.stringify(state,null,2),"utf8"); }
export async function loadState():Promise<AppState>{ let state:AppState|null; if(USING_SUPABASE){ state=await supabaseLoad(); } else { state=await fileLoad(); } if(!state||!Array.isArray(state.users)||!Array.isArray((state as any).events)){ state=buildSeedState(); await saveState(state); return state; } if((state.seedVersion??0)<SEED_VERSION){ /* seedVersion sama/lebih baru tidak menimpa data kurasi */ state.seedVersion=SEED_VERSION; } if(!state.settings) state.settings={maintenance:false}; return state; }
export async function saveState(state:AppState):Promise<void>{ if(USING_SUPABASE) await supabaseSave(state); else await fileSave(state); }
export async function mutate<T>(fn:(state:AppState)=>T):Promise<T>{ const state=await loadState(); const r=fn(state); await saveState(state); return r; }
export function publicUser(u:any){ return {id:u.id,email:u.email,name:u.name,role:u.role,createdAt:u.createdAt}; }
