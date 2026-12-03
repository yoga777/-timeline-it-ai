
import { NextResponse } from "next/server"; import { loadState, mutate } from "@/lib/store"; import { getSessionUser } from "@/lib/auth"; import { fetchAllFeeds } from "@/lib/rss";
export const dynamic="force-dynamic"; export const maxDuration=60;
async function authorized(req:Request){ const secret=process.env.CRON_SECRET||""; const auth=req.headers.get("authorization")||""; if(secret&&auth===`Bearer ${secret}`) return true; const u=await getSessionUser(); if(u?.role==="admin") return true; return false; }
async function run(req:Request){ if(!await authorized(req)) return NextResponse.json({error:"Tidak berwenang: butuh sesi admin atau Bearer CRON_SECRET"},{status:401}); const state=await loadState(); const {added,skipped,perFeed}=await fetchAllFeeds(state.events); if(added.length) await mutate(s=>{ s.events.push(...added); }); return NextResponse.json({added:added.length, skipped, perFeed, events:added}); }
export async function POST(req:Request){ return run(req); }
export async function GET(req:Request){ return run(req); }
