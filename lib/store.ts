import { promises as fs } from "fs"; import path from "path"; import crypto from "crypto";
import { neon } from "@neondatabase/serverless";
import type { AppState } from "./types"; import { buildSeedState, buildSeedEvents, SEED_VERSION } from "./seed";
export { hashPassword } from "./seed";
// ============================================================
// Store: SELURUH state aplikasi = satu dokumen JSON (tabel app_state id=1).
// Prioritas backend:
//  1. Neon Postgres  — bila DATABASE_URL (atau NEON_DATABASE_URL /
//     POSTGRES_URL dari integrasi Vercel-Neon) terisi. Tabel dibuat
//     otomatis; gagal query = THROW (anti split-brain).
//  2. Supabase REST  — bila env Supabase terisi (jalur lama, tetap didukung).
//  3. File data/db.json — dev lokal tanpa env.
// ============================================================
const DATABASE_URL = process.env.DATABASE_URL || process.env.NEON_DATABASE_URL || process.env.POSTGRES_URL || "";
export const USING_NEON = Boolean(DATABASE_URL);
const SUPABASE_URL=(process.env.SUPABASE_URL||process.env.NEXT_PUBLIC_SUPABASE_URL||"").replace(/\/$/,"");
const SERVICE_KEY=process.env.SUPABASE_SERVICE_ROLE_KEY||"";
export const USING_SUPABASE=Boolean(SUPABASE_URL&&SERVICE_KEY);
const DB_FILE=path.join(process.cwd(),"data","db.json");
export function uid(prefix=""){ return prefix+crypto.randomBytes(8).toString("hex")+Date.now().toString(36); }
export function slugify(title:string){ const base=title.toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-+|-+$/g,"").slice(0,70); return (base||"event")+"-"+crypto.randomBytes(3).toString("hex"); }
// ---------- Backend: Neon ----------
let neonTableReady: Promise<void> | null = null;
function neonSql(){ return neon(DATABASE_URL); }
async function neonEnsureTable(): Promise<void>{
  if(!neonTableReady){
    neonTableReady = (async()=>{ await neonSql().query("create table if not exists app_state (id int primary key, state jsonb not null default '{}'::jsonb, updated_at timestamptz not null default now())"); })();
  }
  await neonTableReady;
}
async function neonLoad():Promise<AppState|null>{ await neonEnsureTable(); const rows:any = await neonSql().query("select state from app_state where id=1"); if(!rows||rows.length===0) return null; const s=rows[0].state; return (typeof s==="string"? JSON.parse(s): s) as AppState; }
async function neonSave(state:AppState):Promise<void>{ await neonEnsureTable(); await neonSql().query("insert into app_state (id, state, updated_at) values (1, $1::jsonb, now()) on conflict (id) do update set state=excluded.state, updated_at=now()", [JSON.stringify(state)]); }
// ---------- Backend: Supabase REST ----------
async function supabaseLoad():Promise<AppState|null>{ const res=await fetch(`${SUPABASE_URL}/rest/v1/app_state?id=eq.1&select=state`,{headers:{apikey:SERVICE_KEY,Authorization:`Bearer ${SERVICE_KEY}`},cache:"no-store"}); if(!res.ok) throw new Error(`Supabase load gagal: ${res.status} ${await res.text()}`); const rows=await res.json(); if(!rows||rows.length===0) return null; return rows[0].state as AppState; }
async function supabaseSave(state:AppState):Promise<void>{ const res=await fetch(`${SUPABASE_URL}/rest/v1/app_state`,{method:"POST",headers:{apikey:SERVICE_KEY,Authorization:`Bearer ${SERVICE_KEY}`,"Content-Type":"application/json",Prefer:"resolution=merge-duplicates"},body:JSON.stringify({id:1,state,updated_at:new Date().toISOString()})}); if(!res.ok) throw new Error(`Supabase save gagal: ${res.status} ${await res.text()}`); }
// ---------- Backend: file lokal ----------
async function fileLoad():Promise<AppState|null>{ try{ return JSON.parse(await fs.readFile(DB_FILE,"utf8")) as AppState; }catch{ return null; } }
async function fileSave(state:AppState):Promise<void>{ await fs.mkdir(path.dirname(DB_FILE),{recursive:true}); await fs.writeFile(DB_FILE,JSON.stringify(state,null,2),"utf8"); }
// ---------- API publik store ----------
export async function loadState():Promise<AppState>{ let state:AppState|null; if(USING_NEON){ state=await neonLoad(); } else if(USING_SUPABASE){ state=await supabaseLoad(); } else { state=await fileLoad(); } if(!state||!Array.isArray(state.users)||!Array.isArray((state as any).events)){ state=buildSeedState(); await saveState(state); return state; } if((state.seedVersion??0)<SEED_VERSION){ // Migrasi seed: tambahkan event seed baru yang belum ada (cocokkan slug), data kurasi/RSS user TIDAK disentuh.
   const ada=new Set(state.events.map((e:any)=>e.slug)); let ditambah=0;
   for(const se of buildSeedEvents()){ if(!ada.has(se.slug)){ state.events.push(se); ditambah++; } }
   if(ditambah>0) state.events.sort((a:any,b:any)=> b.date.localeCompare(a.date));
   state.seedVersion=SEED_VERSION; await saveState(state);
 } if(!state.settings) state.settings={maintenance:false}; return state; }
export async function saveState(state:AppState):Promise<void>{ if(USING_NEON) await neonSave(state); else if(USING_SUPABASE) await supabaseSave(state); else await fileSave(state); }
export async function mutate<T>(fn:(state:AppState)=>T):Promise<T>{ const state=await loadState(); const r=fn(state); await saveState(state); return r; }
export function publicUser(u:any){ return {id:u.id,email:u.email,name:u.name,role:u.role,createdAt:u.createdAt}; }
