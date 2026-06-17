import { useState } from "react";
import { 
  useListThreats, getListThreatsQueryKey,
  useGetThreat, getGetThreatQueryKey,
  useResolveThreat,
  ThreatSeverity, ThreatStatus, Threat
} from "@workspace/api-client-react";
import { useQueryClient } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Search, ShieldAlert, X, AlertTriangle, CheckCircle2, ShieldCheck } from "lucide-react";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetDescription } from "@/components/ui/sheet";
import { useToast } from "@/hooks/use-toast";

export default function Threats() {
  const [search, setSearch] = useState("");
  const [severityFilter, setSeverityFilter] = useState<string>("all");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [selectedThreatId, setSelectedThreatId] = useState<string | null>(null);

  const queryClient = useQueryClient();
  const { toast } = useToast();

  const { data: threats, isLoading } = useListThreats({
    search: search || undefined,
    severity: severityFilter !== 'all' ? severityFilter as ThreatSeverity : undefined,
    status: statusFilter !== 'all' ? statusFilter as ThreatStatus : undefined
  }, {
    query: { queryKey: getListThreatsQueryKey({
      search: search || undefined,
      severity: severityFilter !== 'all' ? severityFilter as ThreatSeverity : undefined,
      status: statusFilter !== 'all' ? statusFilter as ThreatStatus : undefined
    }) }
  });

  const { data: selectedThreat, isLoading: loadingDetail } = useGetThreat(selectedThreatId || "", {
    query: { 
      queryKey: getGetThreatQueryKey(selectedThreatId || ""),
      enabled: !!selectedThreatId 
    }
  });

  const resolveMutation = useResolveThreat({
    mutation: {
      onSuccess: () => {
        toast({ title: "Threat resolved successfully." });
        queryClient.invalidateQueries({ queryKey: getListThreatsQueryKey() });
        if (selectedThreatId) {
          queryClient.invalidateQueries({ queryKey: getGetThreatQueryKey(selectedThreatId) });
        }
      }
    }
  });

  const handleResolve = () => {
    if (!selectedThreatId) return;
    resolveMutation.mutate({ id: selectedThreatId, data: { mitigationSteps: "Resolved via dashboard" } });
  };

  const getSeverityBadge = (severity: string) => {
    switch(severity) {
      case 'critical': return <Badge variant="destructive">Critical</Badge>;
      case 'high': return <Badge variant="destructive" className="bg-orange-500 hover:bg-orange-600">High</Badge>;
      case 'medium': return <Badge variant="secondary" className="bg-yellow-500 text-black hover:bg-yellow-600">Medium</Badge>;
      case 'low': return <Badge variant="outline" className="text-green-500 border-green-500">Low</Badge>;
      default: return <Badge>{severity}</Badge>;
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Threat Monitoring</h1>
          <p className="text-muted-foreground mt-2">Active security incidents and alerts.</p>
        </div>
      </div>

      <Card>
        <CardHeader className="pb-4">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input 
                placeholder="Search threats..." 
                className="pl-9" 
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
            <div className="flex gap-4">
              <Select value={severityFilter} onValueChange={setSeverityFilter}>
                <SelectTrigger className="w-[150px]">
                  <SelectValue placeholder="Severity" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Severities</SelectItem>
                  <SelectItem value="critical">Critical</SelectItem>
                  <SelectItem value="high">High</SelectItem>
                  <SelectItem value="medium">Medium</SelectItem>
                  <SelectItem value="low">Low</SelectItem>
                </SelectContent>
              </Select>
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="w-[150px]">
                  <SelectValue placeholder="Status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Statuses</SelectItem>
                  <SelectItem value="open">Open</SelectItem>
                  <SelectItem value="investigating">Investigating</SelectItem>
                  <SelectItem value="resolved">Resolved</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          {isLoading ? (
            <div className="space-y-4">
              <Skeleton className="h-16 w-full" />
              <Skeleton className="h-16 w-full" />
              <Skeleton className="h-16 w-full" />
            </div>
          ) : (
            <div className="space-y-2">
              {threats?.items.map(threat => (
                <div 
                  key={threat.id} 
                  className="p-4 rounded-lg border border-border bg-card/50 hover:bg-muted/50 cursor-pointer transition-colors flex flex-col md:flex-row md:items-center justify-between gap-4"
                  onClick={() => setSelectedThreatId(threat.id)}
                >
                  <div className="flex items-start gap-4">
                    <div className="mt-1">
                      {threat.severity === 'critical' ? <AlertTriangle className="text-destructive w-5 h-5" /> : <ShieldAlert className="text-muted-foreground w-5 h-5" />}
                    </div>
                    <div>
                      <h3 className="font-semibold text-base">{threat.title}</h3>
                      <p className="text-sm text-muted-foreground line-clamp-1">{threat.description}</p>
                      <div className="mt-2 flex items-center gap-3 text-xs text-muted-foreground">
                        <span className="bg-muted px-2 py-1 rounded-md">Asset: {threat.affectedAsset}</span>
                        <span className="bg-muted px-2 py-1 rounded-md">Source: {threat.source}</span>
                        <span>{new Date(threat.createdAt).toLocaleString()}</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 shrink-0">
                    {getSeverityBadge(threat.severity)}
                    <Badge variant="outline" className="capitalize">{threat.status}</Badge>
                  </div>
                </div>
              ))}
              {threats?.items.length === 0 && (
                <div className="py-12 text-center flex flex-col items-center justify-center text-muted-foreground">
                  <ShieldCheck className="w-12 h-12 mb-4 text-green-500/50" />
                  <p className="text-lg font-medium">No threats found</p>
                  <p className="text-sm">Try adjusting your filters.</p>
                </div>
              )}
            </div>
          )}
        </CardContent>
      </Card>

      <Sheet open={!!selectedThreatId} onOpenChange={(open) => !open && setSelectedThreatId(null)}>
        <SheetContent className="w-[400px] sm:w-[540px] overflow-y-auto">
          {loadingDetail || !selectedThreat ? (
            <div className="space-y-6 mt-6">
              <Skeleton className="h-8 w-3/4" />
              <Skeleton className="h-4 w-1/4" />
              <div className="space-y-2 mt-8">
                <Skeleton className="h-24 w-full" />
                <Skeleton className="h-24 w-full" />
              </div>
            </div>
          ) : (
            <>
              <SheetHeader className="mb-6">
                <div className="flex items-center gap-2 mb-2">
                  {getSeverityBadge(selectedThreat.severity)}
                  <Badge variant="outline" className="capitalize">{selectedThreat.status}</Badge>
                </div>
                <SheetTitle className="text-2xl">{selectedThreat.title}</SheetTitle>
                <SheetDescription>
                  Detected on {new Date(selectedThreat.createdAt).toLocaleString()}
                </SheetDescription>
              </SheetHeader>

              <div className="space-y-6">
                <div>
                  <h4 className="text-sm font-semibold mb-2">Description</h4>
                  <div className="p-4 bg-muted rounded-md text-sm leading-relaxed">
                    {selectedThreat.description}
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="p-3 border border-border rounded-md">
                    <p className="text-xs text-muted-foreground mb-1">Affected Asset</p>
                    <p className="font-medium text-sm">{selectedThreat.affectedAsset}</p>
                  </div>
                  <div className="p-3 border border-border rounded-md">
                    <p className="text-xs text-muted-foreground mb-1">Detection Source</p>
                    <p className="font-medium text-sm">{selectedThreat.source}</p>
                  </div>
                </div>

                {selectedThreat.mitigationSteps && (
                  <div>
                    <h4 className="text-sm font-semibold mb-2">Mitigation Steps</h4>
                    <div className="p-4 border border-primary/20 bg-primary/5 rounded-md text-sm text-primary-foreground leading-relaxed whitespace-pre-wrap">
                      {selectedThreat.mitigationSteps}
                    </div>
                  </div>
                )}

                <div className="pt-6 border-t border-border flex justify-end gap-3">
                  <Button variant="outline" onClick={() => setSelectedThreatId(null)}>Close</Button>
                  {selectedThreat.status !== 'resolved' && (
                    <Button 
                      onClick={handleResolve} 
                      disabled={resolveMutation.isPending}
                      className="gap-2"
                    >
                      <CheckCircle2 className="w-4 h-4" />
                      {resolveMutation.isPending ? "Resolving..." : "Mark as Resolved"}
                    </Button>
                  )}
                </div>
              </div>
            </>
          )}
        </SheetContent>
      </Sheet>
    </div>
  );
}
