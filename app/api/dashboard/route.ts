import { NextRequest, NextResponse } from "next/server";
import { getOverviewStats, getActivitySeries, getRecentActivityFeed, type DateRange } from "@/lib/data/dashboard";
import { getRecentUsers } from "@/lib/data/users";
import { getRecentHorses } from "@/lib/data/horses";
import { getRecentSessions } from "@/lib/data/sessions";
import { getRecentAiAnalyses } from "@/lib/data/ai";
import { getSubscriptions } from "@/lib/data/subscriptions";
import { getRecentCoachComments } from "@/lib/data/coaches";

export async function GET(req: NextRequest) {
  // READ-ONLY endpoint: only GET and SELECT/count queries are used.
  const range = (req.nextUrl.searchParams.get("range") as DateRange) || "30d";
  try {
    const [overview,userGrowth,horseGrowth,sessionGrowth,aiGrowth,summaryGrowth,memoryGrowth,users,horses,sessions,ai,subs,coachComments,activity] = await Promise.all([
      getOverviewStats(range), getActivitySeries("profiles",range),getActivitySeries("horses",range),getActivitySeries("training_sessions",range),getActivitySeries("ai_analyses",range),getActivitySeries("weekly_summaries",range),getActivitySeries("horse_memory_events",range),getRecentUsers(20),getRecentHorses(20),getRecentSessions(20),getRecentAiAnalyses(20),getSubscriptions(20),getRecentCoachComments(20),getRecentActivityFeed()
    ]);
    return NextResponse.json({overview,userGrowth,horseGrowth,sessionGrowth,aiGrowth,summaryGrowth,memoryGrowth,users,horses,sessions,ai,subs,coachComments,activity,knownFunctions:["assistant-chat","generate-session-analysis","assistant-transcribe","gemini-guided-chat","gemini-tts","gemini-live-token","update-horse-memory"]});
  } catch (e:any) { return NextResponse.json({error:e.message},{status:500}); }
}
