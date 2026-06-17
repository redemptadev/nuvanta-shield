import { useState } from "react";
import { 
  useListReports, getListReportsQueryKey,
  useGenerateReport,
  ReportType
} from "@workspace/api-client-react";
import { useQueryClient } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { FileText, Download, Loader2, Plus, Calendar, ShieldCheck, Activity } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

export default function Reports() {
  const [isGenerateOpen, setIsGenerateOpen] = useState(false);
  const [newReport, setNewReport] = useState({ type: "security_summary", period: "Last 30 Days" });
  
  const queryClient = useQueryClient();
  const { toast } = useToast();

  const { data: reports, isLoading } = useListReports({
    query: { queryKey: getListReportsQueryKey() }
  });

  const generateMutation = useGenerateReport({
    mutation: {
      onSuccess: () => {
        toast({ title: "Report generation started." });
        queryClient.invalidateQueries({ queryKey: getListReportsQueryKey() });
        setIsGenerateOpen(false);
      }
    }
  });

  const handleGenerate = () => {
    generateMutation.mutate({ data: newReport as any });
  };

  const getReportIcon = (type: string) => {
    switch(type) {
      case 'security_summary': return <Activity className="w-5 h-5 text-blue-500" />;
      case 'compliance': return <ShieldCheck className="w-5 h-5 text-green-500" />;
      case 'risk_assessment': return <FileText className="w-5 h-5 text-amber-500" />;
      default: return <FileText className="w-5 h-5 text-primary" />;
    }
  };

  const getStatusBadge = (status: string) => {
    switch(status) {
      case 'ready': return <Badge variant="outline" className="text-green-500 border-green-500 bg-green-500/10">Ready</Badge>;
      case 'generating': return <Badge variant="secondary" className="animate-pulse">Generating...</Badge>;
      case 'failed': return <Badge variant="destructive">Failed</Badge>;
      default: return <Badge variant="outline">{status}</Badge>;
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Reports</h1>
          <p className="text-muted-foreground mt-2">Generate and view security and compliance reports.</p>
        </div>
        <Dialog open={isGenerateOpen} onOpenChange={setIsGenerateOpen}>
          <DialogTrigger asChild>
            <Button className="gap-2">
              <Plus className="w-4 h-4" /> Generate Report
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Generate New Report</DialogTitle>
              <DialogDescription>Select the report type and time period.</DialogDescription>
            </DialogHeader>
            <div className="space-y-4 py-4">
              <div className="space-y-2">
                <label className="text-sm font-medium">Report Type</label>
                <Select value={newReport.type} onValueChange={v => setNewReport({...newReport, type: v})}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="security_summary">Security Summary</SelectItem>
                    <SelectItem value="compliance">Compliance Status</SelectItem>
                    <SelectItem value="risk_assessment">Risk Assessment</SelectItem>
                    <SelectItem value="incident">Incident Report</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Time Period</label>
                <Select value={newReport.period} onValueChange={v => setNewReport({...newReport, period: v})}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Last 7 Days">Last 7 Days</SelectItem>
                    <SelectItem value="Last 30 Days">Last 30 Days</SelectItem>
                    <SelectItem value="Last Quarter">Last Quarter</SelectItem>
                    <SelectItem value="Year to Date">Year to Date</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setIsGenerateOpen(false)}>Cancel</Button>
              <Button onClick={handleGenerate} disabled={generateMutation.isPending}>
                {generateMutation.isPending && <Loader2 className="w-4 h-4 mr-2 animate-spin" />}
                Generate
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {isLoading ? (
          <>
            <Skeleton className="h-40 w-full" />
            <Skeleton className="h-40 w-full" />
            <Skeleton className="h-40 w-full" />
          </>
        ) : (
          reports?.map(report => (
            <Card key={report.id} className="flex flex-col transition-all hover:border-primary/50">
              <CardHeader className="pb-3">
                <div className="flex justify-between items-start">
                  <div className="p-2 bg-muted rounded-lg border border-border/50">
                    {getReportIcon(report.type)}
                  </div>
                  {getStatusBadge(report.status)}
                </div>
                <CardTitle className="text-lg mt-4">{report.title}</CardTitle>
                <CardDescription className="flex items-center gap-1 mt-1">
                  <Calendar className="w-3 h-3" /> {report.period}
                </CardDescription>
              </CardHeader>
              <CardContent className="mt-auto pt-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs text-muted-foreground">
                    {new Date(report.createdAt).toLocaleDateString()}
                  </span>
                  <Button 
                    variant="secondary" 
                    size="sm" 
                    className="gap-2"
                    disabled={report.status !== 'ready'}
                    onClick={() => {
                      if (report.downloadUrl) {
                        toast({ title: "Downloading report..." });
                        // Simulate download
                      }
                    }}
                  >
                    <Download className="w-3.5 h-3.5" /> Export PDF
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))
        )}
        {reports?.length === 0 && (
          <div className="col-span-full py-12 text-center text-muted-foreground border border-dashed border-border rounded-xl">
            No reports generated yet.
          </div>
        )}
      </div>
    </div>
  );
}
