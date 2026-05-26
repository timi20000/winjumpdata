import { subDays, startOfWeek, startOfMonth } from "date-fns";
import { getSupabaseServerClient } from "@/lib/supabase/server";

export type DateRange = "7d"|"30d"|"90d"|"all";
export function getDateFromRange(range: DateRange){ if(range==="all") return null; return subDays(new Date(), Number(range.replace("d",""))); }

async function count(table:string, column="id", from?:Date|null){
  const s = getSupabaseServerClient();
  let q = s.from(table).select(column,{count:"exact",head:true});
  if(from) q = q.gte("created_at", from.toISOString());
  const {count,error}= await q; if(error) throw error; return count ?? 0;
}

export async function getOverviewStats(range: DateRange){
  const from = getDateFromRange(range); const week = startOfWeek(new Date()); const month=startOfMonth(new Date());
  const [users,horses,sessions,ai,memoryItems,memoryEvents,weekly]=await Promise.all([
    count("profiles"),count("horses"),count("training_sessions"),count("ai_analyses"),count("horse_memory_items"),count("horse_memory_events"),count("weekly_summaries")
  ]);
  const [sessionsWeek,sessionsMonth,aiWeek]=await Promise.all([count("training_sessions","id",week),count("training_sessions","id",month),count("ai_analyses","id",week)]);
  return {users,horses,sessions,ai,memoryItems,memoryEvents,weekly,sessionsWeek,sessionsMonth,aiWeek};
}

export async function getActivitySeries(table:string, range:DateRange){
  const s=getSupabaseServerClient(); const from=getDateFromRange(range);
  let q=s.from(table).select("created_at").order("created_at",{ascending:true}).limit(4000);
  if(from) q=q.gte("created_at", from.toISOString());
  const {data,error}=await q; if(error) throw error;
  const map=new Map<string,number>();
  (data??[]).forEach((r:{created_at:string})=>{ const d=r.created_at.slice(0,10); map.set(d,(map.get(d)??0)+1);});
  return Array.from(map.entries()).map(([date,value])=>({date,value}));
}
export const getRecentActivityFeed = async ()=>{ const s=getSupabaseServerClient(); const tables=["profiles","horses","training_sessions","ai_analyses","horse_memory_events","coach_comments","weekly_summaries"]; const results=await Promise.all(tables.map(async(t)=>{const {data}=await s.from(t).select("id,created_at").order("created_at",{ascending:false}).limit(8); return (data??[]).map((r:any)=>({type:t,id:r.id,created_at:r.created_at}));})); return results.flat().sort((a,b)=>b.created_at.localeCompare(a.created_at)).slice(0,40)};
