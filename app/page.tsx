"use client"

import { useEffect, useState } from "react";
import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Flame, Activity, Plus } from "lucide-react";
import { ConsistencyHeatmap } from "@/components/features/ConsistencyHeatmap";
import { getUserStats } from "@/lib/storage";
import { UserStats, DEFAULT_STATS } from "@/lib/types";

export default function Home() {
  const [stats, setStats] = useState<UserStats>(DEFAULT_STATS);
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate loading for better UX or actual async if we moved to DB later
    setStats(getUserStats());
    setLoading(false);
  }, []);

  return (
    <div className="p-4 space-y-6 pb-20">
      <header className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-foreground">IronPulse</h1>
          <p className="text-muted-foreground">Ready to crush it today?</p>
        </div>
      </header>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 gap-4">
        <Card className="bg-card border-border">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Streak</CardTitle>
            <Flame className="h-4 w-4 text-orange-500 fill-orange-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground">{stats.streak} <span className="text-sm text-muted-foreground font-normal">days</span></div>
            <p className="text-xs text-muted-foreground">
              Keep the fire burning!
            </p>
          </CardContent>
        </Card>
        <Card className="bg-card border-border">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Weekly</CardTitle>
            <Activity className="h-4 w-4 text-blue-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground">{stats.workoutsThisWeek}</div>
            <p className="text-xs text-muted-foreground">
              Workouts this week
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions */}
      <div className="grid gap-4">
        <Link href="/workout">
          <Button size="lg" className="w-full h-16 text-lg font-semibold bg-primary hover:bg-primary/90 shadow-lg shadow-primary/20">
            <Plus className="mr-2 h-6 w-6" /> Start Workout
          </Button>
        </Link>
      </div>

      {/* Consistency Heatmap */}
      <Card className="border-border">
        <CardHeader className="pb-3">
          <CardTitle className="text-lg">Consistency</CardTitle>
          <CardDescription>Last 3 months of activity</CardDescription>
        </CardHeader>
        <CardContent>
          <ConsistencyHeatmap workoutDates={[
            // Mock data for visual, would come from real stats/history
            new Date().toISOString(),
            new Date(Date.now() - 86400000 * 2).toISOString(),
            new Date(Date.now() - 86400000 * 5).toISOString(),
            new Date(Date.now() - 86400000 * 6).toISOString(),
            new Date(Date.now() - 86400000 * 12).toISOString(),
          ]} />
        </CardContent>
      </Card>
    </div>
  );
}
