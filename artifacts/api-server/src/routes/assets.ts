import { Router } from "express";

const router = Router();

type AssetType = "server" | "workstation" | "api" | "cloud";
type AssetStatus = "healthy" | "warning" | "critical" | "offline";
type RiskLevel = "low" | "medium" | "high" | "critical";

interface Asset {
  id: string;
  name: string;
  type: AssetType;
  status: AssetStatus;
  riskLevel: RiskLevel;
  ipAddress: string;
  location: string | null;
  lastScan: string;
  vulnerabilities: number;
  createdAt: string;
}

const assets: Asset[] = [
  {
    id: "a-001",
    name: "prod-web-01",
    type: "server",
    status: "critical",
    riskLevel: "critical",
    ipAddress: "10.0.1.10",
    location: "us-east-1",
    lastScan: new Date(Date.now() - 1000 * 60 * 30).toISOString(),
    vulnerabilities: 8,
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 90).toISOString(),
  },
  {
    id: "a-002",
    name: "prod-web-02",
    type: "server",
    status: "healthy",
    riskLevel: "low",
    ipAddress: "10.0.1.11",
    location: "us-east-1",
    lastScan: new Date(Date.now() - 1000 * 60 * 45).toISOString(),
    vulnerabilities: 0,
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 90).toISOString(),
  },
  {
    id: "a-003",
    name: "db-server-01",
    type: "server",
    status: "warning",
    riskLevel: "high",
    ipAddress: "10.0.2.10",
    location: "us-east-1",
    lastScan: new Date(Date.now() - 1000 * 60 * 60 * 2).toISOString(),
    vulnerabilities: 4,
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 120).toISOString(),
  },
  {
    id: "a-004",
    name: "db-server-02",
    type: "server",
    status: "healthy",
    riskLevel: "low",
    ipAddress: "10.0.2.11",
    location: "us-east-1",
    lastScan: new Date(Date.now() - 1000 * 60 * 60 * 3).toISOString(),
    vulnerabilities: 1,
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 120).toISOString(),
  },
  {
    id: "a-005",
    name: "db-server-03",
    type: "server",
    status: "critical",
    riskLevel: "critical",
    ipAddress: "10.0.2.12",
    location: "us-east-1",
    lastScan: new Date(Date.now() - 1000 * 60 * 20).toISOString(),
    vulnerabilities: 12,
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 60).toISOString(),
  },
  {
    id: "a-006",
    name: "api-gateway-01",
    type: "api",
    status: "warning",
    riskLevel: "high",
    ipAddress: "10.0.3.10",
    location: "us-east-1",
    lastScan: new Date(Date.now() - 1000 * 60 * 60).toISOString(),
    vulnerabilities: 5,
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 180).toISOString(),
  },
  {
    id: "a-007",
    name: "auth-service",
    type: "api",
    status: "healthy",
    riskLevel: "medium",
    ipAddress: "10.0.3.11",
    location: "us-east-1",
    lastScan: new Date(Date.now() - 1000 * 60 * 90).toISOString(),
    vulnerabilities: 2,
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 150).toISOString(),
  },
  {
    id: "a-008",
    name: "identity-service",
    type: "api",
    status: "healthy",
    riskLevel: "low",
    ipAddress: "10.0.3.12",
    location: "us-west-2",
    lastScan: new Date(Date.now() - 1000 * 60 * 120).toISOString(),
    vulnerabilities: 0,
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 200).toISOString(),
  },
  {
    id: "a-009",
    name: "aws-s3-backups",
    type: "cloud",
    status: "warning",
    riskLevel: "medium",
    ipAddress: "s3.amazonaws.com",
    location: "us-east-1",
    lastScan: new Date(Date.now() - 1000 * 60 * 60 * 6).toISOString(),
    vulnerabilities: 3,
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 365).toISOString(),
  },
  {
    id: "a-010",
    name: "aws-ec2-cluster",
    type: "cloud",
    status: "healthy",
    riskLevel: "low",
    ipAddress: "ec2.amazonaws.com",
    location: "us-east-1",
    lastScan: new Date(Date.now() - 1000 * 60 * 60 * 4).toISOString(),
    vulnerabilities: 1,
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 300).toISOString(),
  },
  {
    id: "a-011",
    name: "workstation-WS-045",
    type: "workstation",
    status: "offline",
    riskLevel: "critical",
    ipAddress: "192.168.1.45",
    location: "HQ - Floor 2",
    lastScan: new Date(Date.now() - 1000 * 60 * 60 * 5).toISOString(),
    vulnerabilities: 15,
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 400).toISOString(),
  },
  {
    id: "a-012",
    name: "workstation-WS-023",
    type: "workstation",
    status: "warning",
    riskLevel: "medium",
    ipAddress: "192.168.1.23",
    location: "HQ - Floor 1",
    lastScan: new Date(Date.now() - 1000 * 60 * 60 * 12).toISOString(),
    vulnerabilities: 3,
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 350).toISOString(),
  },
  {
    id: "a-013",
    name: "workstation-WS-067",
    type: "workstation",
    status: "healthy",
    riskLevel: "low",
    ipAddress: "192.168.1.67",
    location: "Remote",
    lastScan: new Date(Date.now() - 1000 * 60 * 60 * 8).toISOString(),
    vulnerabilities: 0,
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 180).toISOString(),
  },
  {
    id: "a-014",
    name: "prod-app-01",
    type: "server",
    status: "healthy",
    riskLevel: "low",
    ipAddress: "10.0.1.20",
    location: "us-west-2",
    lastScan: new Date(Date.now() - 1000 * 60 * 60 * 1).toISOString(),
    vulnerabilities: 0,
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 45).toISOString(),
  },
  {
    id: "a-015",
    name: "prod-app-02",
    type: "server",
    status: "warning",
    riskLevel: "high",
    ipAddress: "10.0.1.21",
    location: "us-west-2",
    lastScan: new Date(Date.now() - 1000 * 60 * 60 * 2).toISOString(),
    vulnerabilities: 6,
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 45).toISOString(),
  },
];

let nextId = 16;

router.get("/assets", (req, res) => {
  let filtered = [...assets];
  const { type, status, search } = req.query as Record<string, string>;

  if (type) filtered = filtered.filter((a) => a.type === type);
  if (status) filtered = filtered.filter((a) => a.status === status);
  if (search) {
    const q = search.toLowerCase();
    filtered = filtered.filter(
      (a) => a.name.toLowerCase().includes(q) || a.ipAddress.toLowerCase().includes(q) || (a.location ?? "").toLowerCase().includes(q)
    );
  }

  res.json(filtered);
});

router.post("/assets", (req, res) => {
  const { name, type, ipAddress, location } = req.body;
  const asset: Asset = {
    id: `a-${String(nextId++).padStart(3, "0")}`,
    name,
    type,
    status: "healthy",
    riskLevel: "low",
    ipAddress,
    location: location ?? null,
    lastScan: new Date().toISOString(),
    vulnerabilities: 0,
    createdAt: new Date().toISOString(),
  };
  assets.push(asset);
  res.status(201).json(asset);
});

router.get("/assets/:id", (req, res) => {
  const asset = assets.find((a) => a.id === req.params.id);
  if (!asset) return res.status(404).json({ error: "Asset not found" });
  return res.json(asset);
});

router.patch("/assets/:id", (req, res) => {
  const asset = assets.find((a) => a.id === req.params.id);
  if (!asset) return res.status(404).json({ error: "Asset not found" });

  const { name, status, riskLevel, location } = req.body;
  if (name !== undefined) asset.name = name;
  if (status !== undefined) asset.status = status;
  if (riskLevel !== undefined) asset.riskLevel = riskLevel;
  if (location !== undefined) asset.location = location;

  return res.json(asset);
});

router.delete("/assets/:id", (req, res) => {
  const idx = assets.findIndex((a) => a.id === req.params.id);
  if (idx === -1) return res.status(404).json({ error: "Asset not found" });
  assets.splice(idx, 1);
  return res.status(204).send();
});

export default router;
