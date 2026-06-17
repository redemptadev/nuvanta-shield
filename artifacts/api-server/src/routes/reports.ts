import { Router } from "express";

const router = Router();

type ReportType = "security_summary" | "compliance" | "risk_assessment" | "incident";
type ReportStatus = "ready" | "generating" | "failed";

interface Report {
  id: string;
  title: string;
  type: ReportType;
  status: ReportStatus;
  createdAt: string;
  period: string;
  downloadUrl: string | null;
}

const reports: Report[] = [
  {
    id: "r-001",
    title: "Monthly Security Summary — May 2025",
    type: "security_summary",
    status: "ready",
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 17).toISOString(),
    period: "May 2025",
    downloadUrl: "/api/reports/r-001/download",
  },
  {
    id: "r-002",
    title: "ISO 27001 Compliance Report — Q2 2025",
    type: "compliance",
    status: "ready",
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 15).toISOString(),
    period: "Q2 2025",
    downloadUrl: "/api/reports/r-002/download",
  },
  {
    id: "r-003",
    title: "Risk Assessment Report — May 2025",
    type: "risk_assessment",
    status: "ready",
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 12).toISOString(),
    period: "May 2025",
    downloadUrl: "/api/reports/r-003/download",
  },
  {
    id: "r-004",
    title: "Incident Report — Brute Force Campaign",
    type: "incident",
    status: "ready",
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 8).toISOString(),
    period: "June 2025",
    downloadUrl: "/api/reports/r-004/download",
  },
  {
    id: "r-005",
    title: "SOC 2 Compliance Report — Q2 2025",
    type: "compliance",
    status: "ready",
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 5).toISOString(),
    period: "Q2 2025",
    downloadUrl: "/api/reports/r-005/download",
  },
  {
    id: "r-006",
    title: "Monthly Security Summary — June 2025",
    type: "security_summary",
    status: "generating",
    createdAt: new Date(Date.now() - 1000 * 60 * 30).toISOString(),
    period: "June 2025",
    downloadUrl: null,
  },
  {
    id: "r-007",
    title: "GDPR Compliance Audit — H1 2025",
    type: "compliance",
    status: "failed",
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 2).toISOString(),
    period: "H1 2025",
    downloadUrl: null,
  },
];

let nextId = 8;

router.get("/reports", (_req, res) => {
  res.json(reports);
});

router.post("/reports", (req, res) => {
  const { type, period } = req.body;
  const typeLabels: Record<ReportType, string> = {
    security_summary: "Security Summary",
    compliance: "Compliance Report",
    risk_assessment: "Risk Assessment Report",
    incident: "Incident Report",
  };

  const report: Report = {
    id: `r-${String(nextId++).padStart(3, "0")}`,
    title: `${typeLabels[type as ReportType] ?? "Report"} — ${period}`,
    type: type as ReportType,
    status: "generating",
    createdAt: new Date().toISOString(),
    period,
    downloadUrl: null,
  };

  reports.unshift(report);

  // Simulate completion after a few seconds
  setTimeout(() => {
    report.status = "ready";
    report.downloadUrl = `/api/reports/${report.id}/download`;
  }, 5000);

  res.status(201).json(report);
});

export default router;
