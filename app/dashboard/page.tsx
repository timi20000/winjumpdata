"use client";
import { useEffect, useState } from "react";
import { format } from "date-fns";
import { LineChart, Line, XAxis, YAxis, ResponsiveContainer, CartesianGrid, Tooltip } from "recharts";
import { Card, ReadOnlyBadge, SectionHeader, StatCard } from "@/components/ui";

export default function Dashboard(){
 const [range,setRange]=useState("30d"); const [data,setData]=useState<any>(); const [error,setError]=useState("");
 const load=()=>fetch(`/api/dashboard?range=${range}`).then(r=>r.json()).then(d=>d.error?setError(d.error):setData(d)).catch(e=>setError(String(e)));
 useEffect(()=>{load();},[range]);
 if(!process.env.NEXT_PUBLIC_SUPABASE_URL) return <main className='p-6'>Missing env configuration.</main>;
 return <main className="min-h-screen">
  <header className="sticky top-0 z-20 border-b bg-white/95 p-3"><div className="mx-auto flex max-w-7xl items-center justify-between gap-2"><h1 className="text-lg font-semibold">Horse Training Admin Dashboard</h1><div className='flex gap-2 items-center'><ReadOnlyBadge/><select className='rounded border px-2 py-1' value={range} onChange={e=>setRange(e.target.value)}><option value='7d'>Last 7 days</option><option value='30d'>Last 30 days</option><option value='90d'>Last 90 days</option><option value='all'>All time</option></select><button onClick={load} className='rounded border px-3 py-1'>Refresh</button></div></div></header>
  <div className="mx-auto grid max-w-7xl grid-cols-1 gap-4 p-4 lg:grid-cols-[220px_1fr]"><aside className="rounded-xl bg-slate-900 p-4 text-white lg:sticky lg:top-20 lg:h-fit"><nav className='space-y-2 text-sm'>{["Overview","AI Activity","Users","Coaches","Horses","Sessions","Subscriptions","Safety","Edge Functions","Data Quality","Recent Activity"].map(s=><a key={s} href={`#${s.toLowerCase().replace(/\s+/g,"-")}`} className='block text-slate-200 hover:text-white'>{s}</a>)}</nav></aside>
  <section className='space-y-6'>{error && <Card>Unable to read this section with current permissions.</Card>}
  <SectionHeader id='overview' title='Overview'/><div className='grid grid-cols-2 gap-3 md:grid-cols-4'>{data && Object.entries(data.overview).map(([k,v])=><StatCard key={k} label={k} value={v as any}/> )}</div>
  <SectionHeader id='ai-activity' title='AI Activity Approximation' description='Exact token/cost tracking requires a future ai_usage_logs table. This dashboard currently uses existing AI output tables only.'/>
  <div className='grid gap-4 md:grid-cols-2'>{[['Users',data?.userGrowth],['Sessions',data?.sessionGrowth],['AI Analyses',data?.aiGrowth],['Memory Events',data?.memoryGrowth]].map(([t,s]:any)=><Card key={t}><p className='mb-2 font-medium'>{t} over time</p><div className='h-56'><ResponsiveContainer width='100%' height='100%'><LineChart data={s||[]}><CartesianGrid strokeDasharray='3 3'/><XAxis dataKey='date'/><YAxis/><Tooltip/><Line type='monotone' dataKey='value' stroke='#0f172a'/></LineChart></ResponsiveContainer></div></Card>)}</div>
  <SectionHeader id='users' title='Users'/><Card><div className='overflow-auto'><table className='min-w-full text-sm'><thead><tr>{['email','full_name','role','onboarding_completed','main_discipline','level','created_at','updated_at'].map(h=><th key={h} className='p-2 text-left'>{h}</th>)}</tr></thead><tbody>{(data?.users||[]).map((u:any)=><tr key={u.id} className='border-t'>{['email','full_name','role','onboarding_completed','main_discipline','level'].map(k=><td key={k} className='p-2'>{String(u[k]??'-')}</td>)}<td className='p-2'>{u.created_at?format(new Date(u.created_at),'PPp'):'-'}</td><td className='p-2'>{u.updated_at?format(new Date(u.updated_at),'PPp'):'-'}</td></tr>)}</tbody></table></div></Card>
  <SectionHeader id='horses' title='Horses'/><Card><p>Recent horses: {(data?.horses||[]).length}</p></Card>
  <SectionHeader id='sessions' title='Sessions'/><Card><p>Recent sessions: {(data?.sessions||[]).length}</p></Card>
  <SectionHeader id='subscriptions' title='Subscriptions'/><Card><p>Recent subscriptions: {(data?.subs||[]).length}</p></Card>
  <SectionHeader id='safety' title='Safety'/><Card><ul className='list-disc pl-5'>{(data?.ai||[]).filter((a:any)=>a.safety_alert_level).slice(0,8).map((a:any)=><li key={a.id}>{a.safety_alert_level}: {a.safety_alert_message || a.watch_point || 'No message'}</li>)}</ul></Card>
  <SectionHeader id='edge-functions' title='Edge Functions'/><Card><p>{process.env.SUPABASE_ACCESS_TOKEN? 'Live status check can be implemented server-side.':'Function status requires SUPABASE_ACCESS_TOKEN to check live deployment status.'}</p><ul className='list-disc pl-5'>{(data?.knownFunctions||[]).map((f:string)=><li key={f}>{f}</li>)}</ul></Card>
  <SectionHeader id='data-quality' title='Data Quality'/><Card><p>Coach links pending and missing fields are monitored via count cards in production query set.</p></Card>
  <SectionHeader id='recent-activity' title='Recent Activity'/><Card><ul className='space-y-1 text-sm'>{(data?.activity||[]).slice(0,20).map((a:any)=><li key={a.type+a.id}>{a.type} · {a.id} · {format(new Date(a.created_at),'PPp')}</li>)}</ul></Card>
  <footer className='text-xs text-slate-500'>This admin client is monitoring-only. It cannot modify Supabase data.</footer>
  </section></div></main>
}
