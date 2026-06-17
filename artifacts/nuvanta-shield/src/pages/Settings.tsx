import { useState, useEffect } from "react";
import { 
  useGetSettings, getGetSettingsQueryKey,
  useUpdateSettings,
  useListTeamMembers, getListTeamMembersQueryKey,
  useInviteTeamMember, useRemoveTeamMember
} from "@workspace/api-client-react";
import { useQueryClient } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Switch } from "@/components/ui/switch";
import { Slider } from "@/components/ui/slider";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { useToast } from "@/hooks/use-toast";
import { Building, Bell, AlertTriangle, Users, Save, Trash2, Mail } from "lucide-react";

export default function Settings() {
  const queryClient = useQueryClient();
  const { toast } = useToast();

  const { data: settings, isLoading: loadingSettings } = useGetSettings({
    query: { queryKey: getGetSettingsQueryKey() }
  });

  const { data: team, isLoading: loadingTeam } = useListTeamMembers({
    query: { queryKey: getListTeamMembersQueryKey() }
  });

  const updateSettingsMutation = useUpdateSettings({
    mutation: {
      onSuccess: () => {
        toast({ title: "Settings saved successfully." });
        queryClient.invalidateQueries({ queryKey: getGetSettingsQueryKey() });
      }
    }
  });

  const inviteMemberMutation = useInviteTeamMember({
    mutation: {
      onSuccess: () => {
        toast({ title: "Invitation sent." });
        queryClient.invalidateQueries({ queryKey: getListTeamMembersQueryKey() });
        setInviteEmail("");
      }
    }
  });

  const removeMemberMutation = useRemoveTeamMember({
    mutation: {
      onSuccess: () => {
        toast({ title: "Team member removed." });
        queryClient.invalidateQueries({ queryKey: getListTeamMembersQueryKey() });
      }
    }
  });

  // Local state for settings form
  const [formData, setFormData] = useState<any>({});
  const [inviteEmail, setInviteEmail] = useState("");

  useEffect(() => {
    if (settings) {
      setFormData(settings);
    }
  }, [settings]);

  const handleSaveSettings = () => {
    updateSettingsMutation.mutate({ data: formData });
  };

  if (loadingSettings) {
    return <div className="space-y-6"><Skeleton className="h-12 w-1/3"/><Skeleton className="h-[500px] w-full"/></div>;
  }

  return (
    <div className="space-y-6 max-w-5xl">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Settings</h1>
        <p className="text-muted-foreground mt-2">Platform configuration and team management.</p>
      </div>

      <Tabs defaultValue="profile" className="space-y-6">
        <TabsList className="bg-card border border-border h-12 w-full justify-start overflow-x-auto">
          <TabsTrigger value="profile" className="data-[state=active]:bg-primary/20 data-[state=active]:text-primary gap-2">
            <Building className="w-4 h-4" /> Company Profile
          </TabsTrigger>
          <TabsTrigger value="notifications" className="data-[state=active]:bg-primary/20 data-[state=active]:text-primary gap-2">
            <Bell className="w-4 h-4" /> Notifications
          </TabsTrigger>
          <TabsTrigger value="thresholds" className="data-[state=active]:bg-primary/20 data-[state=active]:text-primary gap-2">
            <AlertTriangle className="w-4 h-4" /> Alert Thresholds
          </TabsTrigger>
          <TabsTrigger value="team" className="data-[state=active]:bg-primary/20 data-[state=active]:text-primary gap-2">
            <Users className="w-4 h-4" /> Team Management
          </TabsTrigger>
        </TabsList>

        <TabsContent value="profile" className="space-y-4 m-0">
          <Card>
            <CardHeader>
              <CardTitle>Company Profile</CardTitle>
              <CardDescription>Basic information about your organization.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label>Company Name</Label>
                  <Input 
                    value={formData?.companyName || ""} 
                    onChange={e => setFormData({...formData, companyName: e.target.value})}
                  />
                </div>
                <div className="space-y-2">
                  <Label>Contact Email</Label>
                  <Input 
                    type="email"
                    value={formData?.email || ""} 
                    onChange={e => setFormData({...formData, email: e.target.value})}
                  />
                </div>
                <div className="space-y-2">
                  <Label>Industry</Label>
                  <Input 
                    value={formData?.industry || ""} 
                    onChange={e => setFormData({...formData, industry: e.target.value})}
                  />
                </div>
                <div className="space-y-2">
                  <Label>Timezone</Label>
                  <Input 
                    value={formData?.timezone || ""} 
                    onChange={e => setFormData({...formData, timezone: e.target.value})}
                  />
                </div>
              </div>
              <Button onClick={handleSaveSettings} disabled={updateSettingsMutation.isPending} className="gap-2">
                <Save className="w-4 h-4" /> Save Changes
              </Button>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="notifications" className="space-y-4 m-0">
          <Card>
            <CardHeader>
              <CardTitle>Notification Preferences</CardTitle>
              <CardDescription>Choose how you want to be alerted about security events.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {formData?.notifications && (
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-4 border border-border rounded-lg bg-card/50">
                    <div className="space-y-0.5">
                      <Label className="text-base">Email Alerts</Label>
                      <p className="text-sm text-muted-foreground">Receive daily digest of security events.</p>
                    </div>
                    <Switch 
                      checked={formData.notifications.emailAlerts}
                      onCheckedChange={c => setFormData({...formData, notifications: {...formData.notifications, emailAlerts: c}})}
                    />
                  </div>
                  <div className="flex items-center justify-between p-4 border border-border rounded-lg bg-card/50">
                    <div className="space-y-0.5">
                      <Label className="text-base">Slack Integration</Label>
                      <p className="text-sm text-muted-foreground">Send alerts directly to a Slack channel.</p>
                    </div>
                    <Switch 
                      checked={formData.notifications.slackAlerts}
                      onCheckedChange={c => setFormData({...formData, notifications: {...formData.notifications, slackAlerts: c}})}
                    />
                  </div>
                  <div className="flex items-center justify-between p-4 border border-border rounded-lg bg-card/50">
                    <div className="space-y-0.5">
                      <Label className="text-base">Critical Alerts Only</Label>
                      <p className="text-sm text-muted-foreground">Only notify for high and critical severity threats.</p>
                    </div>
                    <Switch 
                      checked={formData.notifications.criticalOnly}
                      onCheckedChange={c => setFormData({...formData, notifications: {...formData.notifications, criticalOnly: c}})}
                    />
                  </div>
                  <div className="flex items-center justify-between p-4 border border-border rounded-lg bg-card/50">
                    <div className="space-y-0.5">
                      <Label className="text-base">Weekly Summary Report</Label>
                      <p className="text-sm text-muted-foreground">Receive automated weekly compliance and security report.</p>
                    </div>
                    <Switch 
                      checked={formData.notifications.weeklyReport}
                      onCheckedChange={c => setFormData({...formData, notifications: {...formData.notifications, weeklyReport: c}})}
                    />
                  </div>
                </div>
              )}
              <Button onClick={handleSaveSettings} disabled={updateSettingsMutation.isPending} className="gap-2">
                <Save className="w-4 h-4" /> Save Preferences
              </Button>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="thresholds" className="space-y-4 m-0">
          <Card>
            <CardHeader>
              <CardTitle>Alert Thresholds</CardTitle>
              <CardDescription>Configure severity thresholds for automated response.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-8">
              {formData?.alertThresholds && (
                <>
                  <div className="space-y-4">
                    <div className="flex justify-between">
                      <Label>Critical Threshold: {formData.alertThresholds.critical}</Label>
                      <span className="text-sm text-muted-foreground">Events/min</span>
                    </div>
                    <Slider 
                      value={[formData.alertThresholds.critical]} 
                      max={100} step={1}
                      onValueChange={v => setFormData({...formData, alertThresholds: {...formData.alertThresholds, critical: v[0]}})}
                    />
                  </div>
                  <div className="space-y-4">
                    <div className="flex justify-between">
                      <Label>High Threshold: {formData.alertThresholds.high}</Label>
                      <span className="text-sm text-muted-foreground">Events/min</span>
                    </div>
                    <Slider 
                      value={[formData.alertThresholds.high]} 
                      max={200} step={1}
                      onValueChange={v => setFormData({...formData, alertThresholds: {...formData.alertThresholds, high: v[0]}})}
                    />
                  </div>
                  <div className="space-y-4">
                    <div className="flex justify-between">
                      <Label>Medium Threshold: {formData.alertThresholds.medium}</Label>
                      <span className="text-sm text-muted-foreground">Events/min</span>
                    </div>
                    <Slider 
                      value={[formData.alertThresholds.medium]} 
                      max={500} step={10}
                      onValueChange={v => setFormData({...formData, alertThresholds: {...formData.alertThresholds, medium: v[0]}})}
                    />
                  </div>
                </>
              )}
              <Button onClick={handleSaveSettings} disabled={updateSettingsMutation.isPending} className="gap-2">
                <Save className="w-4 h-4" /> Save Thresholds
              </Button>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="team" className="space-y-4 m-0">
          <Card>
            <CardHeader>
              <CardTitle>Team Management</CardTitle>
              <CardDescription>Manage access and roles for your team.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex gap-4 items-end bg-muted/30 p-4 rounded-lg border border-border">
                <div className="space-y-2 flex-1">
                  <Label>Invite New Member</Label>
                  <Input 
                    placeholder="email@company.com" 
                    value={inviteEmail}
                    onChange={e => setInviteEmail(e.target.value)}
                  />
                </div>
                <Button 
                  onClick={() => inviteMemberMutation.mutate({ data: { email: inviteEmail, role: 'viewer' } })}
                  disabled={!inviteEmail || inviteMemberMutation.isPending}
                  className="gap-2"
                >
                  <Mail className="w-4 h-4" /> Send Invite
                </Button>
              </div>

              {loadingTeam ? (
                <div className="space-y-4"><Skeleton className="h-16 w-full"/><Skeleton className="h-16 w-full"/></div>
              ) : (
                <div className="divide-y divide-border border border-border rounded-lg">
                  {team?.map(member => (
                    <div key={member.id} className="flex items-center justify-between p-4">
                      <div className="flex items-center gap-4">
                        <Avatar>
                          <AvatarFallback className="bg-primary/20 text-primary">
                            {member.name ? member.name.charAt(0) : member.email.charAt(0).toUpperCase()}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="font-medium">{member.name || "Pending User"}</p>
                          <p className="text-sm text-muted-foreground">{member.email}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-4">
                        <Badge variant="outline" className="capitalize">{member.role}</Badge>
                        <Badge variant={member.status === 'active' ? 'secondary' : 'outline'}>{member.status}</Badge>
                        <Button 
                          variant="ghost" 
                          size="icon" 
                          className="text-muted-foreground hover:text-destructive"
                          onClick={() => {
                            if(confirm('Remove this member?')) {
                              removeMemberMutation.mutate({ id: member.id });
                            }
                          }}
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

      </Tabs>
    </div>
  );
}
