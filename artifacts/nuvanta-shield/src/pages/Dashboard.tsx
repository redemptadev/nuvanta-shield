import { useState } from "react";
import { 
  useGetDashboardSummary, getGetDashboardSummaryQueryKey,
  useGetRiskTrend, getGetRiskTrendQueryKey,
  useGetSecurityEvents, getGetSecurityEventsQueryKey,
  useGetSeverityBreakdown, getGetSeverityBreakdownQueryKey,
  useListThreats, getListThreatsQueryKey
} from "@workspace/api-client-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Badge } from "@/components/ui/badge";
import { ShieldAlert, ShieldCheck, Activity, Database, AlertTriangle } from "lucide-react";
import { 
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  BarChart, Bar, Legend,
  PieChart, Pie, Cell
} from "recharts";

const SEVERITY_COLORS = {
  critical: "hsl(var(--chart-5))", // red
  high: "hsl(var(--chart-2))", // orange
  medium: "hsl(var(--chart-3))", // yellow
  low: "hsl(var(--chart-4))", // green
};

export default function Dashboard() {
  const { data: summary, isLoading: loadingSummary } = useGetDashboardSummary({
    query: { queryKey: getGetDashboardSummaryQueryKey() }
  });

  const { data: riskTrend, isLoading: loadingTrend } = useGetRiskTrend({
    query: { queryKey: getGetRiskTrendQueryKey() }
  });

  const { data: events, isLoading: loadingEvents } = useGetSecurityEvents({
    query: { queryKey: getGetSecurityEventsQueryKey() }
  });

  const { data: severity, isLoading: loadingSeverity } = useGetSeverityBreakdown({
    query: { queryKey: getGetSeverityBreakdownQueryKey() }
  });

  const { data: threats, isLoading: loadingThreats } = useListThreats({ limit: 5 }, {
    query: { queryKey: getListThreatsQueryKey({ limit: 5 }) }
  });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Security Posture Dashboard</h1>
        <p className="text-muted-foreground mt-2">Real-time overview of your infrastructure security.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricCard 
          title="Posture Score" 
          value={summary?.securityPostureScore} 
          icon={<Activity className="text-primary w-5 h-5" />} 
          loading={loadingSummary} 
          suffix="/ 100"
        />
        <MetricCard 
          title="Active Threats" 
          value={summary?.activeThreats} 
          icon={<ShieldAlert className="text-destructive w-5 h-5" />} 
          loading={loadingSummary} 
        />
        <MetricCard 
          title="Protected Assets" 
          value={summary?.protectedAssets} 
          icon={<Database className="text-muted-foreground w-5 h-5" />} 
          loading={loadingSummary} 
        />
        <MetricCard 
          title="Compliance Score" 
          value={summary?.complianceScore} 
          icon={<ShieldCheck className="text-green-500 w-5 h-5" />} 
          loading={loadingSummary} 
          suffix="%"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="col-span-1 lg:col-span-2">
          <CardHeader>
            <CardTitle>Risk Trend</CardTitle>
            <CardDescription>Overall risk score over the last 30 days</CardDescription>
          </CardHeader>
          <CardContent className="h-80">
            {loadingTrend ? (
              <Skeleton className="w-full h-full" />
            ) : (
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={riskTrend || []}>
                  <defs>
                    <linearGradient id="colorScore" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="hsl(var(--border))" />
                  <XAxis dataKey="date" stroke="hsl(var(--muted-foreground))" fontSize={12} tickLine={false} axisLine={false} />
                  <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} tickLine={false} axisLine={false} domain={[0, 100]} />
                  <Tooltip 
                    contentStyle={{ backgroundColor: 'hsl(var(--card))', borderColor: 'hsl(var(--border))', color: 'hsl(var(--foreground))' }}
                  />
                  <Area type="monotone" dataKey="score" stroke="hsl(var(--primary))" fillOpacity={1} fill="url(#colorScore)" />
                </AreaChart>
              </ResponsiveContainer>
            )}
          </CardContent>
        </Card>

        <Card className="col-span-1">
          <CardHeader>
            <CardTitle>Severity Breakdown</CardTitle>
            <CardDescription>Active threats by severity</CardDescription>
          </CardHeader>
          <CardContent className="h-80 flex flex-col items-center justify-center relative">
            {loadingSeverity ? (
              <Skeleton className="w-full h-full" />
            ) : (
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={severity || []}
                    cx="50%"
                    cy="50%"
                    innerRadius={80}
                    outerRadius={100}
                    paddingAngle={2}
                    dataKey="count"
                    stroke="none"
                  >
                    {(severity || []).map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={SEVERITY_COLORS[entry.severity as keyof typeof SEVERITY_COLORS]} />
                    ))}
                  </Pie>
                  <Tooltip contentStyle={{ backgroundColor: 'hsl(var(--card))', borderColor: 'hsl(var(--border))' }} />
                </PieChart>
              </ResponsiveContainer>
            )}
            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
              <span className="text-4xl font-bold">{summary?.activeThreats || 0}</span>
              <span className="text-sm text-muted-foreground">Total</span>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Security Events</CardTitle>
            <CardDescription>Daily events by severity</CardDescription>
          </CardHeader>
          <CardContent className="h-80">
            {loadingEvents ? (
              <Skeleton className="w-full h-full" />
            ) : (
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={events || []}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="hsl(var(--border))" />
                  <XAxis dataKey="date" stroke="hsl(var(--muted-foreground))" fontSize={12} tickLine={false} axisLine={false} />
                  <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} tickLine={false} axisLine={false} />
                  <Tooltip cursor={{fill: 'hsl(var(--muted))'}} contentStyle={{ backgroundColor: 'hsl(var(--card))', borderColor: 'hsl(var(--border))' }} />
                  <Legend />
                  <Bar dataKey="critical" stackId="a" fill={SEVERITY_COLORS.critical} />
                  <Bar dataKey="high" stackId="a" fill={SEVERITY_COLORS.high} />
                  <Bar dataKey="medium" stackId="a" fill={SEVERITY_COLORS.medium} />
                  <Bar dataKey="low" stackId="a" fill={SEVERITY_COLORS.low} />
                </BarChart>
              </ResponsiveContainer>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Recent Alerts</CardTitle>
            <CardDescription>Latest active incidents</CardDescription>
          </CardHeader>
          <CardContent>
            {loadingThreats ? (
              <div className="space-y-4">
                {[...Array(4)].map((_, i) => <Skeleton key={i} className="h-16 w-full" />)}
              </div>
            ) : (
              <div className="space-y-4">
                {threats?.items.map(threat => (
                  <div key={threat.id} className="flex items-start gap-4 p-3 rounded-md hover:bg-muted/50 transition-colors">
                    <div className="mt-1">
                      {threat.severity === 'critical' ? <AlertTriangle className="text-destructive w-5 h-5" /> :
                       threat.severity === 'high' ? <AlertTriangle className="text-[hsl(var(--chart-2))] w-5 h-5" /> :
                       <ShieldAlert className="text-[hsl(var(--chart-3))] w-5 h-5" />}
                    </div>
                    <div className="flex-1 space-y-1">
                      <div className="flex items-center justify-between">
                        <p className="text-sm font-medium leading-none">{threat.title}</p>
                        <Badge variant="outline" className="text-xs">{threat.status}</Badge>
                      </div>
                      <p className="text-xs text-muted-foreground line-clamp-1">{threat.description}</p>
                    </div>
                  </div>
                ))}
                {threats?.items.length === 0 && (
                  <div className="text-center py-6 text-sm text-muted-foreground">
                    No recent alerts.
                  </div>
                )}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

function MetricCard({ title, value, icon, loading, suffix = "" }: { title: string, value?: number | string, icon: React.ReactNode, loading: boolean, suffix?: string }) {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <CardTitle className="text-sm font-medium text-muted-foreground">{title}</CardTitle>
        <div className="p-2 bg-muted rounded-md">{icon}</div>
      </CardHeader>
      <CardContent>
        {loading ? (
          <Skeleton className="h-8 w-20" />
        ) : (
          <div className="text-3xl font-bold tracking-tight">
            {value !== undefined ? `${value}${suffix}` : "-"}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
