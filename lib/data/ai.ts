import { getSupabaseServerClient } from "@/lib/supabase/server";
export async function getRecentAiAnalyses(limit=20){ const s=getSupabaseServerClient(); const {data,error}=await s.from("ai_analyses").select("id,provider,model,safety_alert_level,safety_alert_message,watch_point,created_at,session_id").order("created_at",{ascending:false}).limit(limit); if(error) throw error; return data??[]; }
