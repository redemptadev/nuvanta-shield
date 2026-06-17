import { useState } from "react";
import { 
  useListAssets, getListAssetsQueryKey,
  useCreateAsset, useDeleteAsset,
  AssetType, AssetStatus, AssetRiskLevel
} from "@workspace/api-client-react";
import { useQueryClient } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { HardDrive, Server, Globe, Box, Plus, Trash2, Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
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

export default function Assets() {
  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState<string>("all");
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [newAsset, setNewAsset] = useState({ name: "", ipAddress: "", type: "server", location: "" });

  const queryClient = useQueryClient();
  const { toast } = useToast();

  const { data: assets, isLoading } = useListAssets({
    search: search || undefined,
    type: typeFilter !== 'all' ? typeFilter as AssetType : undefined
  }, {
    query: { queryKey: getListAssetsQueryKey({
      search: search || undefined,
      type: typeFilter !== 'all' ? typeFilter as AssetType : undefined
    }) }
  });

  const createMutation = useCreateAsset({
    mutation: {
      onSuccess: () => {
        toast({ title: "Asset created successfully." });
        queryClient.invalidateQueries({ queryKey: getListAssetsQueryKey() });
        setIsAddOpen(false);
        setNewAsset({ name: "", ipAddress: "", type: "server", location: "" });
      }
    }
  });

  const deleteMutation = useDeleteAsset({
    mutation: {
      onSuccess: () => {
        toast({ title: "Asset removed successfully." });
        queryClient.invalidateQueries({ queryKey: getListAssetsQueryKey() });
      }
    }
  });

  const handleCreate = () => {
    createMutation.mutate({ data: newAsset as any });
  };

  const getAssetIcon = (type: string) => {
    switch(type) {
      case 'server': return <Server className="w-5 h-5 text-blue-500" />;
      case 'workstation': return <HardDrive className="w-5 h-5 text-gray-500" />;
      case 'cloud': return <Globe className="w-5 h-5 text-sky-500" />;
      case 'api': return <Box className="w-5 h-5 text-purple-500" />;
      default: return <HardDrive className="w-5 h-5 text-primary" />;
    }
  };

  const getStatusBadge = (status: string) => {
    switch(status) {
      case 'healthy': return <Badge variant="outline" className="text-green-500 border-green-500 bg-green-500/10">Healthy</Badge>;
      case 'warning': return <Badge variant="outline" className="text-amber-500 border-amber-500 bg-amber-500/10">Warning</Badge>;
      case 'critical': return <Badge variant="destructive">Critical</Badge>;
      case 'offline': return <Badge variant="secondary">Offline</Badge>;
      default: return <Badge variant="outline">{status}</Badge>;
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Asset Management</h1>
          <p className="text-muted-foreground mt-2">Track and manage protected infrastructure.</p>
        </div>
        <Dialog open={isAddOpen} onOpenChange={setIsAddOpen}>
          <DialogTrigger asChild>
            <Button className="gap-2">
              <Plus className="w-4 h-4" /> Add Asset
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Add New Asset</DialogTitle>
              <DialogDescription>Register a new system to be monitored by Nuvanta Shield.</DialogDescription>
            </DialogHeader>
            <div className="space-y-4 py-4">
              <div className="space-y-2">
                <label className="text-sm font-medium">Asset Name</label>
                <Input value={newAsset.name} onChange={e => setNewAsset({...newAsset, name: e.target.value})} placeholder="web-server-01" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">IP Address / Hostname</label>
                <Input value={newAsset.ipAddress} onChange={e => setNewAsset({...newAsset, ipAddress: e.target.value})} placeholder="192.168.1.100" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium">Asset Type</label>
                  <Select value={newAsset.type} onValueChange={v => setNewAsset({...newAsset, type: v})}>
                    <SelectTrigger><SelectValue /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="server">Server</SelectItem>
                      <SelectItem value="workstation">Workstation</SelectItem>
                      <SelectItem value="cloud">Cloud</SelectItem>
                      <SelectItem value="api">API</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Location</label>
                  <Input value={newAsset.location} onChange={e => setNewAsset({...newAsset, location: e.target.value})} placeholder="us-east-1" />
                </div>
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setIsAddOpen(false)}>Cancel</Button>
              <Button onClick={handleCreate} disabled={createMutation.isPending || !newAsset.name || !newAsset.ipAddress}>
                {createMutation.isPending ? "Adding..." : "Add Asset"}
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      <Card>
        <CardHeader className="pb-4 border-b border-border/50">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input 
                placeholder="Search assets by name or IP..." 
                className="pl-9" 
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
            <div className="flex gap-4">
              <Select value={typeFilter} onValueChange={setTypeFilter}>
                <SelectTrigger className="w-[180px]">
                  <SelectValue placeholder="Asset Type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Types</SelectItem>
                  <SelectItem value="server">Server</SelectItem>
                  <SelectItem value="workstation">Workstation</SelectItem>
                  <SelectItem value="cloud">Cloud Resource</SelectItem>
                  <SelectItem value="api">API Endpoint</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardHeader>
        <CardContent className="p-0">
          {isLoading ? (
            <div className="p-6 space-y-4">
              <Skeleton className="h-16 w-full" />
              <Skeleton className="h-16 w-full" />
              <Skeleton className="h-16 w-full" />
            </div>
          ) : (
            <div className="divide-y divide-border">
              {assets?.map(asset => (
                <div key={asset.id} className="p-4 flex items-center justify-between hover:bg-muted/30 transition-colors group">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-md bg-muted flex items-center justify-center border border-border/50">
                      {getAssetIcon(asset.type)}
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <h3 className="font-semibold">{asset.name}</h3>
                        {getStatusBadge(asset.status)}
                      </div>
                      <div className="mt-1 flex items-center gap-3 text-xs text-muted-foreground">
                        <span className="font-mono bg-muted/50 px-1.5 py-0.5 rounded">{asset.ipAddress}</span>
                        <span className="capitalize text-muted-foreground/70">• {asset.type}</span>
                        {asset.location && <span className="text-muted-foreground/70">• {asset.location}</span>}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-6">
                    <div className="text-right hidden md:block">
                      <div className="text-sm font-medium">Risk: <span className="capitalize">{asset.riskLevel}</span></div>
                      <div className="text-xs text-muted-foreground">Scanned {new Date(asset.lastScan).toLocaleDateString()}</div>
                    </div>
                    <Button 
                      variant="ghost" 
                      size="icon" 
                      className="opacity-0 group-hover:opacity-100 text-muted-foreground hover:text-destructive transition-opacity"
                      onClick={() => {
                        if (confirm('Are you sure you want to remove this asset?')) {
                          deleteMutation.mutate({ id: asset.id });
                        }
                      }}
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              ))}
              {assets?.length === 0 && (
                <div className="py-12 text-center text-muted-foreground">
                  No assets found matching your criteria.
                </div>
              )}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
