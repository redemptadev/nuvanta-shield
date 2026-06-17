import { useState } from "react";
import { 
  useListCompliance, getListComplianceQueryKey,
  useGetCompliance, getGetComplianceQueryKey,
  useCompleteComplianceTask
} from "@workspace/api-client-react";
import { useQueryClient } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Progress } from "@/components/ui/progress";
import { ShieldCheck, FileCheck, ArrowRight, CheckCircle2, Clock } from "lucide-react";

export default function Compliance() {
  const [selectedFrameworkId, setSelectedFrameworkId] = useState<string | null>(null);
  
  const queryClient = useQueryClient();

  const { data: frameworks, isLoading } = useListCompliance({
    query: { queryKey: getListComplianceQueryKey() }
  });

  const { data: detail, isLoading: loadingDetail } = useGetCompliance(selectedFrameworkId || "", {
    query: { 
      queryKey: getGetComplianceQueryKey(selectedFrameworkId || ""),
      enabled: !!selectedFrameworkId
    }
  });

  const completeTaskMutation = useCompleteComplianceTask({
    mutation: {
      onSuccess: () => {
        if (selectedFrameworkId) {
          queryClient.invalidateQueries({ queryKey: getGetComplianceQueryKey(selectedFrameworkId) });
          queryClient.invalidateQueries({ queryKey: getListComplianceQueryKey() });
        }
      }
    }
  });

  const handleToggleTask = (taskId: string, completed: boolean) => {
    completeTaskMutation.mutate({ id: taskId });
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Compliance Center</h1>
        <p className="text-muted-foreground mt-2">Manage security frameworks and regulatory compliance.</p>
      </div>

      {!selectedFrameworkId ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {isLoading ? (
            <>
              <Skeleton className="h-64 w-full" />
              <Skeleton className="h-64 w-full" />
              <Skeleton className="h-64 w-full" />
            </>
          ) : (
            frameworks?.map(fw => (
              <Card key={fw.id} className="flex flex-col">
                <CardHeader>
                  <div className="flex justify-between items-start mb-2">
                    <div className="p-2 bg-primary/10 rounded-lg">
                      <ShieldCheck className="w-6 h-6 text-primary" />
                    </div>
                    {fw.status === 'compliant' ? (
                      <Badge variant="outline" className="text-green-500 border-green-500">Compliant</Badge>
                    ) : fw.status === 'in_progress' ? (
                      <Badge variant="secondary">In Progress</Badge>
                    ) : (
                      <Badge variant="destructive">Non-Compliant</Badge>
                    )}
                  </div>
                  <CardTitle className="text-xl">{fw.framework}</CardTitle>
                </CardHeader>
                <CardContent className="flex-1 flex flex-col justify-between">
                  <div className="space-y-4 mb-6">
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Overall Score</span>
                      <span className="font-bold">{fw.score}%</span>
                    </div>
                    <Progress value={fw.score} className="h-2" />
                    
                    <div className="flex justify-between text-sm mt-4">
                      <span className="text-muted-foreground">Tasks Completed</span>
                      <span className="font-medium">{fw.tasksCompleted} / {fw.totalTasks}</span>
                    </div>
                  </div>
                  
                  <Button 
                    variant="outline" 
                    className="w-full justify-between mt-auto"
                    onClick={() => setSelectedFrameworkId(fw.id)}
                  >
                    View Details <ArrowRight className="w-4 h-4" />
                  </Button>
                </CardContent>
              </Card>
            ))
          )}
        </div>
      ) : (
        <div className="space-y-6">
          <Button variant="ghost" onClick={() => setSelectedFrameworkId(null)} className="mb-4">
            &larr; Back to Frameworks
          </Button>

          {loadingDetail || !detail ? (
            <div className="space-y-6">
              <Skeleton className="h-32 w-full" />
              <Skeleton className="h-64 w-full" />
            </div>
          ) : (
            <>
              <Card className="bg-card">
                <CardContent className="p-6 md:p-8 flex flex-col md:flex-row items-center gap-8">
                  <div className="relative w-32 h-32 shrink-0 flex items-center justify-center">
                    <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                      <circle cx="50" cy="50" r="45" fill="none" stroke="hsl(var(--muted))" strokeWidth="8" />
                      <circle cx="50" cy="50" r="45" fill="none" stroke="hsl(var(--primary))" strokeWidth="8" 
                              strokeDasharray={`${2 * Math.PI * 45}`} 
                              strokeDashoffset={`${2 * Math.PI * 45 * (1 - detail.score / 100)}`} 
                              className="transition-all duration-1000 ease-out" />
                    </svg>
                    <div className="absolute inset-0 flex flex-col items-center justify-center">
                      <span className="text-2xl font-bold">{detail.score}%</span>
                    </div>
                  </div>
                  <div className="flex-1 space-y-2 text-center md:text-left">
                    <div className="flex items-center justify-center md:justify-start gap-3">
                      <h2 className="text-2xl font-bold">{detail.framework} Compliance</h2>
                      <Badge variant={detail.status === 'compliant' ? 'default' : 'secondary'}>
                        {detail.status.replace('_', ' ')}
                      </Badge>
                    </div>
                    <p className="text-muted-foreground">
                      {detail.tasksCompleted} of {detail.totalTasks} requirements met. 
                      Last updated: {new Date(detail.lastUpdated).toLocaleDateString()}
                    </p>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Compliance Checklist</CardTitle>
                  <CardDescription>Complete the following tasks to achieve compliance.</CardDescription>
                </CardHeader>
                <CardContent className="p-0">
                  <div className="divide-y divide-border">
                    {detail.tasks.map(task => (
                      <div key={task.id} className="p-4 flex items-start gap-4 hover:bg-muted/30 transition-colors">
                        <div className="mt-1">
                          <Checkbox 
                            checked={task.completed} 
                            disabled={task.completed || completeTaskMutation.isPending}
                            onCheckedChange={(checked) => handleToggleTask(task.id, !!checked)}
                          />
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <p className={`font-medium ${task.completed ? 'line-through text-muted-foreground' : ''}`}>
                              {task.title}
                            </p>
                            <Badge variant={task.priority === 'high' ? 'destructive' : 'secondary'} className="text-[10px] h-5">
                              {task.priority}
                            </Badge>
                          </div>
                          <p className="text-sm text-muted-foreground">{task.description}</p>
                          {task.completed && task.completedAt && (
                            <p className="text-xs text-muted-foreground mt-2 flex items-center gap-1">
                              <CheckCircle2 className="w-3 h-3 text-green-500" /> Completed on {new Date(task.completedAt).toLocaleDateString()}
                            </p>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </>
          )}
        </div>
      )}
    </div>
  );
}
