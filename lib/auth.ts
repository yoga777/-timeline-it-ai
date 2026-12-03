
import crypto from "crypto"; import { cookies } from "next/headers"; import { loadState } from "./store"; import type { User } from "./types";
const SECRET=process.env.SESSION_SECRET||"dev-secret-timeline-it-ai-ganti-di-produksi";
export const SESSION_COOKIE="timeline_session"; const MAX_AGE=60*60*24*30;
function sign(d:string){ return crypto.createHmac("sha256",SECRET).update(d).digest("base64url"); }
export function makeToken(p:Record<string,unknown>){ const b=Buffer.from(JSON.stringify(p)).toString("base64url"); return b+"."+sign(b); }
export function readToken(t:string|undefined):any{ if(!t) return null; const [b,s]=t.split("."); if(!b||!s) return null; const e=sign(b); const a=Buffer.from(s),bb=Buffer.from(e); if(a.length!==bb.length||!crypto.timingSafeEqual(a,bb)) return null; try{ const p=JSON.parse(Buffer.from(b,"base64url").toString("utf8")); if(p.exp&&p.exp<Math.floor(Date.now()/1000)) return null; return p; }catch{ return null; } }
export async function setSessionCookie(userId:string){ const jar=await cookies(); jar.set(SESSION_COOKIE, makeToken({uid:userId,exp:Math.floor(Date.now()/1000)+MAX_AGE}), {httpOnly:true,sameSite:"lax",path:"/",maxAge:MAX_AGE,secure:process.env.NODE_ENV==="production"}); }
export async function clearSessionCookie(){ const jar=await cookies(); jar.delete(SESSION_COOKIE); }
export async function getSessionUser():Promise<User|null>{ const jar=await cookies(); const p=readToken(jar.get(SESSION_COOKIE)?.value); if(!p?.uid) return null; const s=await loadState(); return s.users.find(u=>u.id===p.uid)||null; }
export async function requireAdmin(){ const u=await getSessionUser(); if(!u) return {error:"Belum login",status:401 as const}; if(u.role!=="admin") return {error:"Khusus admin",status:403 as const}; return {user:u}; }
