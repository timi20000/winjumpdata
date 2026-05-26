import { getSupabaseServerClient } from "@/lib/supabase/server";
export async function getRecentHorses(limit=20){ const s=getSupabaseServerClient(); const {data,error}=await s.from("horses").select("id,name,age,breed,sex,main_discipline,level,current_goal,created_at,updated_at,owner_id").order("updated_at",{ascending:false}).limit(limit); if(error) throw error; return data??[];}
