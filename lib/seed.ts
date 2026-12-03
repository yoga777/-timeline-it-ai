
import crypto from "crypto";
import type { AppState, TimelineEvent, User } from "./types";
import data from "./seed_data.json";
export const SEED_VERSION = 3;
export function hashPassword(password: string, salt: string): string { return crypto.createHash("sha256").update(salt + ":" + password).digest("hex"); }
function makeUser(email:string,name:string,password:string,role:User["role"]):User{ const salt=crypto.randomBytes(8).toString("hex"); return {id:"u_"+crypto.randomBytes(6).toString("hex"),email,name,passwordHash:hashPassword(password,salt),salt,role,createdAt:new Date().toISOString()}; }
function slugBase(t:string){ return t.toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-+|-+$/g,"").slice(0,80)||"event"; }
export function buildSeedEvents(): TimelineEvent[] {
  const now=new Date().toISOString();
  const events: TimelineEvent[] = (data as any[]).map((d,i)=>({ id:`seed_${i+1}`, slug: slugBase(d[1])+"-"+d[0], date:d[0], title:d[1], summary:d[2], impact:d[3], category:d[4], company:d[5], sourceName:d[6], sourceUrl:d[7], tags:d[8]||[], status:"published" as const, isSeed:true, createdAt:now, updatedAt:now }));
  events.sort((a,b)=> b.date.localeCompare(a.date));
  return events;
}
export function buildSeedState(): AppState {
  return { users:[makeUser("admin@demo.id","Admin TimelineIT","admin123","admin"), makeUser("user@demo.id","Pengguna Demo","user123","user")], events: buildSeedEvents(), settings:{maintenance:false}, seedVersion:SEED_VERSION };
}
