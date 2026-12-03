
import { NextResponse } from "next/server"; import { loadState } from "@/lib/store";
export const dynamic="force-dynamic";
export async function GET(){ const s=await loadState(); const pub=s.events.filter(e=>e.status==="published"); const perCategory:Record<string,number>={}; for(const e of pub) perCategory[e.category]=(perCategory[e.category]||0)+1; const latest=pub.map(e=>e.date).sort().reverse()[0]||null; return NextResponse.json({totalEvents:s.events.length, published:pub.length, pending:s.events.filter(e=>e.status==="pending").length, rejected:s.events.filter(e=>e.status==="rejected").length, perCategory, latestDate:latest}); }
