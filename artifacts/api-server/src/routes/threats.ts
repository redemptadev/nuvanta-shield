import { Router } from "express";

const router = Router();

type Severity = "critical" | "high" | "medium" | "low";
type ThreatStatus = "open" | "investigating" | "resolved";

interface Threat {
  id: string;
  title: string;
  severity: Severity;
  status: ThreatStatus;
  description: string;
  source: string;
  affectedAsset: string;
  mitigationSteps: string | null;
  resolvedAt: string | null;
  createdAt: string;
  updatedAt: string;
}

const threats: Threat[] = [
  {
    id: "t-001",
    title: "Brute Force Login Attempt Detected",
    severity: "critical",
    status: "open",
    description: "Multiple failed authentication attempts detected from IP 185.220.101.45. Over 500 login attempts in 2 minutes targeting the admin portal.",
    source: "Auth Monitor",
    affectedAsset: "prod-web-01",
    mitigationSteps: null,
    resolvedAt: null,
    createdAt: new Date(Date.now() - 1000 * 60 * 15).toISOString(),
    updatedAt: new Date(Date.now() - 1000 * 60 * 15).toISOString(),
  },
  {
    id: "t-002",
    title: "Suspicious Outbound Data Transfer",
    severity: "critical",
    status: "investigating",
    description: "Unusual outbound traffic spike of 4.2 GB detected to an unknown external IP. Possible data exfiltration in progress.",
    source: "Network IDS",
    affectedAsset: "db-server-03",
    mitigationSteps: "Isolating the affected server and capturing network traffic for forensic analysis.",
    resolvedAt: null,
    createdAt: new Date(Date.now() - 1000 * 60 * 45).toISOString(),
    updatedAt: new Date(Date.now() - 1000 * 60 * 20).toISOString(),
  },
  {
    id: "t-003",
    title: "Unpatched CVE-2024-1234 Vulnerability",
    severity: "high",
    status: "open",
    description: "Critical vulnerability CVE-2024-1234 detected in OpenSSL 3.0.x. Allows remote code execution via crafted TLS handshake.",
    source: "Vulnerability Scanner",
    affectedAsset: "api-gateway-01",
    mitigationSteps: null,
    resolvedAt: null,
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 3).toISOString(),
    updatedAt: new Date(Date.now() - 1000 * 60 * 60 * 3).toISOString(),
  },
  {
    id: "t-004",
    title: "Malware Signature Detected",
    severity: "high",
    status: "investigating",
    description: "Known ransomware signature detected in memory on workstation WS-045. Process execution halted automatically.",
    source: "EDR Agent",
    affectedAsset: "workstation-WS-045",
    mitigationSteps: "Endpoint quarantined. Running full memory dump and disk scan.",
    resolvedAt: null,
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 5).toISOString(),
    updatedAt: new Date(Date.now() - 1000 * 60 * 60 * 2).toISOString(),
  },
  {
    id: "t-005",
    title: "Privilege Escalation Attempt",
    severity: "high",
    status: "open",
    description: "User account 'svc_backup' attempted to modify sudoers file. Possible lateral movement by threat actor.",
    source: "SIEM",
    affectedAsset: "prod-app-02",
    mitigationSteps: null,
    resolvedAt: null,
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 8).toISOString(),
    updatedAt: new Date(Date.now() - 1000 * 60 * 60 * 8).toISOString(),
  },
  {
    id: "t-006",
    title: "SSL Certificate Expiry Warning",
    severity: "medium",
    status: "open",
    description: "TLS certificate for api.acme-corp.com expires in 14 days. Services will become unavailable if not renewed.",
    source: "Certificate Monitor",
    affectedAsset: "api-gateway-01",
    mitigationSteps: null,
    resolvedAt: null,
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 12).toISOString(),
    updatedAt: new Date(Date.now() - 1000 * 60 * 60 * 12).toISOString(),
  },
  {
    id: "t-007",
    title: "Configuration Drift Detected",
    severity: "medium",
    status: "open",
    description: "Cloud storage bucket S3/acme-backups policy changed to allow public read. May expose sensitive backup data.",
    source: "Cloud Security Posture",
    affectedAsset: "aws-s3-backups",
    mitigationSteps: null,
    resolvedAt: null,
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 18).toISOString(),
    updatedAt: new Date(Date.now() - 1000 * 60 * 60 * 18).toISOString(),
  },
  {
    id: "t-008",
    title: "Unusual Admin Activity Outside Business Hours",
    severity: "medium",
    status: "investigating",
    description: "Admin account 'jdoe' logged in at 02:34 AM UTC and accessed production database. Activity not matching baseline behavior.",
    source: "UEBA",
    affectedAsset: "db-server-01",
    mitigationSteps: "Reviewing session recordings and audit logs. Contacted employee for confirmation.",
    resolvedAt: null,
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 22).toISOString(),
    updatedAt: new Date(Date.now() - 1000 * 60 * 60 * 10).toISOString(),
  },
  {
    id: "t-009",
    title: "Deprecated API Endpoint Usage",
    severity: "medium",
    status: "open",
    description: "External client is calling deprecated /api/v1/auth endpoint that lacks rate limiting. Scheduled for removal next sprint.",
    source: "API Gateway",
    affectedAsset: "api-gateway-01",
    mitigationSteps: null,
    resolvedAt: null,
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 30).toISOString(),
    updatedAt: new Date(Date.now() - 1000 * 60 * 60 * 30).toISOString(),
  },
  {
    id: "t-010",
    title: "DNS Lookup for Known C2 Domain",
    severity: "medium",
    status: "resolved",
    description: "DNS query to known command-and-control domain detected from workstation WS-023. Blocked at firewall.",
    source: "DNS Firewall",
    affectedAsset: "workstation-WS-023",
    mitigationSteps: "Domain blocked at network level. Endpoint scanned — no active infection found.",
    resolvedAt: new Date(Date.now() - 1000 * 60 * 60 * 20).toISOString(),
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 48).toISOString(),
    updatedAt: new Date(Date.now() - 1000 * 60 * 60 * 20).toISOString(),
  },
  {
    id: "t-011",
    title: "Failed MFA Enrollment",
    severity: "low",
    status: "resolved",
    description: "3 user accounts failed to complete MFA enrollment within the policy deadline. Accounts temporarily locked.",
    source: "Identity Provider",
    affectedAsset: "identity-service",
    mitigationSteps: "Accounts locked. Enrollment reminders sent. All users enrolled within 24 hours.",
    resolvedAt: new Date(Date.now() - 1000 * 60 * 60 * 36).toISOString(),
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 72).toISOString(),
    updatedAt: new Date(Date.now() - 1000 * 60 * 60 * 36).toISOString(),
  },
  {
    id: "t-012",
    title: "Agent Version Out of Date",
    severity: "low",
    status: "open",
    description: "5 endpoints are running EDR agent version 4.1.2 which is 3 versions behind current. Missing critical detection signatures.",
    source: "Agent Manager",
    affectedAsset: "multiple",
    mitigationSteps: null,
    resolvedAt: null,
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 96).toISOString(),
    updatedAt: new Date(Date.now() - 1000 * 60 * 60 * 96).toISOString(),
  },
];

router.get("/threats", (req, res) => {
  let filtered = [...threats];
  const { severity, status, search, page = "1", limit = "20" } = req.query as Record<string, string>;

  if (severity) filtered = filtered.filter((t) => t.severity === severity);
  if (status) filtered = filtered.filter((t) => t.status === status);
  if (search) {
    const q = search.toLowerCase();
    filtered = filtered.filter(
      (t) => t.title.toLowerCase().includes(q) || t.description.toLowerCase().includes(q) || t.affectedAsset.toLowerCase().includes(q)
    );
  }

  const pageNum = parseInt(page, 10);
  const limitNum = parseInt(limit, 10);
  const total = filtered.length;
  const items = filtered.slice((pageNum - 1) * limitNum, pageNum * limitNum);

  res.json({ items, total, page: pageNum, limit: limitNum });
});

router.get("/threats/:id", (req, res) => {
  const threat = threats.find((t) => t.id === req.params.id);
  if (!threat) return res.status(404).json({ error: "Threat not found" });
  return res.json(threat);
});

router.post("/threats/:id/resolve", (req, res) => {
  const threat = threats.find((t) => t.id === req.params.id);
  if (!threat) return res.status(404).json({ error: "Threat not found" });

  threat.status = "resolved";
  threat.resolvedAt = new Date().toISOString();
  threat.updatedAt = new Date().toISOString();
  if (req.body?.mitigationSteps) {
    threat.mitigationSteps = req.body.mitigationSteps;
  }

  return res.json(threat);
});

export default router;
