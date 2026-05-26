import { getSupabaseServerClient } from "@/lib/supabase/server";
export async function getRecentCoachComments(limit=20){ const s=getSupabaseServerClient(); const {data,error}=await s.from("coach_comments").select("id,coach_id,student_id,created_at,comment").order("created_at",{ascending:false}).limit(limit); if(error) throw error; return data??[]; }
