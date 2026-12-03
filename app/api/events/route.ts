
import { NextResponse } from "next/server"; import { loadState, mutate, uid, slugify } from "@/lib/store"; import { getSessionUser } from "@/lib/auth"; import { CATEGORIES } from "@/lib/types";
export const dynamic="force-dynamic";
export async function GET(req:Request){ const url=new URL(req.url); const status=url.searchParams.get("status"); const state=await loadState(); let events=[...state.events];
 if(status==="pending"||status==="rejected"||status==="all"){ const u=await getSessionUser(); if(!u) return NextResponse.json({error:"Belum login"},{status:401}); if(u.role!=="admin") return NextResponse.json({error:"Khusus admin"},{status:403}); if(status!=="all") events=events.filter(e=>e.status===status); }
 else { events=events.filter(e=>e.status==="published"); }
 const q=(url.searchParams.get("q")||"").toLowerCase(); const cat=url.searchParams.get("category"); const comp=url.searchParams.get("company"); const year=url.searchParams.get("year");
 if(q) events=events.filter(e=>(e.title+e.summary+e.company+e.tags.join(" ")).toLowerCase().includes(q));
 if(cat) events=events.filter(e=>e.category===cat); if(comp) events=events.filter(e=>e.company===comp); if(year) events=events.filter(e=>e.date.startsWith(year));
 events.sort((a,b)=>b.date.localeCompare(a.date));
 const companies=[...new Set(state.events.filter(e=>e.status==="published").map(e=>e.company))].sort(); const years=[...new Set(state.events.filter(e=>e.status==="published").map(e=>e.date.slice(0,4)))].sort().reverse();
 return NextResponse.json({events, companies, years, categories:CATEGORIES});
}
export async function POST(req:Request){ const u=await getSessionUser(); if(!u) return NextResponse.json({error:"Belum login"},{status:401}); if(u.role!=="admin") return NextResponse.json({error:"Khusus admin"},{status:403}); const b=await req.json().catch(()=>null); if(!b?.title||!b?.date) return NextResponse.json({error:"title dan date wajib diisi"},{status:400}); const now=new Date().toISOString(); const ev:any={id:uid("ev_"),slug:slugify(b.title),date:b.date,title:String(b.title),summary:b.summary||"",impact:b.impact||"",category:CATEGORIES.includes(b.category)?b.category:"Lainnya",company:b.company||"Lainnya",sourceName:b.sourceName||"Manual",sourceUrl:b.sourceUrl||"",tags:Array.isArray(b.tags)?b.tags:(b.tags?String(b.tags).split(",").map((x:string)=>x.trim()).filter(Boolean):[]),status:["published","pending","rejected"].includes(b.status)?b.status:"published",createdAt:now,updatedAt:now}; await mutate(s=>{s.events.push(ev)}); return NextResponse.json({event:ev},{status:201}); }
