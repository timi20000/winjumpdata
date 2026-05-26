import { getSupabaseServerClient } from "@/lib/supabase/server";
export async function getRecentUsers(limit=20){ const s=getSupabaseServerClient(); const {data,error}=await s.from("profiles").select("id,email,full_name,role,onboarding_completed,main_discipline,level,created_at,updated_at").order("created_at",{ascending:false}).limit(limit); if(error) throw error; return data??[]; }
