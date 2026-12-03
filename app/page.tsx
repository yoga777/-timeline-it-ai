
"use client";
import { useEffect, useState } from "react";
const CATCOLOR:Record<string,string>={"AI Model":"#7c3aed","AI Tools":"#2563eb","Dev Framework":"#059669","Chip & Hardware":"#d97706","Cloud":"#0891b2","Security":"#dc2626","Gadget":"#db2777","Lainnya":"#6b7280"};
function fmtDate(d:string){ try{ return new Date(d+"T00:00:00").toLocaleDateString("id-ID",{day:"numeric",month:"long",year:"numeric"}); }catch{ return d; } }
export default function Home(){ const [events,setEvents]=useState<any[]>([]); const [companies,setCompanies]=useState<string[]>([]); const [years,setYears]=useState<string[]>([]); const [cats,setCats]=useState<string[]>([]); const [stats,setStats]=useState<any>(null); const [q,setQ]=useState(""); const [cat,setCat]=useState(""); const [company,setCompany]=useState(""); const [year,setYear]=useState(""); const [theme,setTheme]=useState("dark"); const [loading,setLoading]=useState(true);
 useEffect(()=>{ setTheme(localStorage.getItem("timeline-theme")||"dark"); },[]);
 useEffect(()=>{ const p=new URLSearchParams(); if(q)p.set("q",q); if(cat)p.set("category",cat); if(company)p.set("company",company); if(year)p.set("year",year); setLoading(true); fetch("/api/events?"+p).then(r=>r.json()).then(d=>{ setEvents(d.events||[]); setCompanies(d.companies||[]); setYears(d.years||[]); setCats(d.categories||[]); }).finally(()=>setLoading(false)); },[q,cat,company,year]);
 useEffect(()=>{ fetch("/api/stats").then(r=>r.json()).then(setStats).catch(()=>{}); },[]);
 function toggleTheme(){ const t=theme==="dark"?"light":"dark"; setTheme(t); document.documentElement.dataset.theme=t; localStorage.setItem("timeline-theme",t); }
 return (<main className="wrap">
  <header className="top"><div className="logo"><span className="logo-box">◷</span> Timeline<b>IT</b></div><div style={{display:"flex",gap:8}}><a className="btn ghost" href="/login">Masuk Admin</a><button className="btn ghost" onClick={toggleTheme}>{theme==="dark"?"☀️ Terang":"🌙 Gelap"}</button></div></header>
  <section className="hero"><h1>Timeline Update IT &amp; AI</h1><p>Semua rilis penting — model AI, framework, chip, cloud, gadget — dalam satu garis waktu. Item baru ditarik otomatis dari RSS resmi, lalu dikurasi admin sebelum tayang.</p>
  {stats&&<div className="stats"><span><b>{stats.published}</b> event terbit</span><span><b>{stats.pending}</b> menunggu kurasi</span><span>Terbaru: <b>{stats.latestDate?fmtDate(stats.latestDate):"-"}</b></span></div>}
  </section>
  <div className="filters"><input className="search" placeholder="Cari event, model, perusahaan…" value={q} onChange={e=>setQ(e.target.value)} />
  <select value={company} onChange={e=>setCompany(e.target.value)}><option value="">Semua perusahaan</option>{companies.map(c=><option key={c}>{c}</option>)}</select>
  <select value={year} onChange={e=>setYear(e.target.value)}><option value="">Semua tahun</option>{years.map(y=><option key={y}>{y}</option>)}</select></div>
  <div className="chips"><button className={"chip"+(!cat?" on":"")} onClick={()=>setCat("")}>Semua</button>{cats.map(c=><button key={c} className={"chip"+(cat===c?" on":"")} onClick={()=>setCat(cat===c?"":c)}>{c}</button>)}</div>
  {loading?<p className="muted">Memuat timeline…</p>: events.length===0?<p className="muted">Tidak ada event yang cocok dengan filter.</p>:
  <div className="timeline">{events.map(e=>(<article className="item" key={e.id}><span className="dot" style={{background:CATCOLOR[e.category]||"#6b7280"}} /><div className="card"><div className="meta"><time>{fmtDate(e.date)}</time><span className="badge" style={{background:(CATCOLOR[e.category]||"#666")+"22",color:CATCOLOR[e.category]||"#666"}}>{e.category}</span><span className="badge gray">{e.company}</span></div><h2><a href={`/event/${e.slug}`}>{e.title}</a></h2><p>{e.summary}</p>{e.impact&&<p className="impact"><b>Dampak buat developer:</b> {e.impact}</p>}<div className="foot">{(e.tags||[]).map((t:string)=><span key={t} className="tag">#{t}</span>)}<a href={e.sourceUrl} target="_blank" rel="noreferrer">Sumber: {e.sourceName} ↗</a></div></div></article>))}</div>}
  <footer className="footer">TimelineIT — dikurasi dari sumber resmi. Item RSS otomatis selalu melewati persetujuan admin.</footer>
 </main>); }
