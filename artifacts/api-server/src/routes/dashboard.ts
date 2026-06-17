import { Router } from "express";

const router = Router();

router.get("/dashboard/summary", (_req, res) => {
  res.json({
    securityPostureScore: 74,
    activeThreats: 12,
    protectedAssets: 87,
    complianceScore: 81,
    criticalThreats: 2,
    highThreats: 4,
    mediumThreats: 6,
    lowThreats: 0,
    systemHealthScore: 91,
  });
});

router.get("/dashboard/risk-trend", (_req, res) => {
  const today = new Date();
  const data = [];
  for (let i = 29; i >= 0; i--) {
    const date = new Date(today);
    date.setDate(date.getDate() - i);
    const base = 70 + Math.sin(i * 0.4) * 8 + Math.random() * 6 - 3;
    data.push({
      date: date.toISOString().split("T")[0],
      score: Math.min(100, Math.max(40, Math.round(base))),
    });
  }
  res.json(data);
});

router.get("/dashboard/events", (_req, res) => {
  const today = new Date();
  const data = [];
  for (let i = 6; i >= 0; i--) {
    const date = new Date(today);
    date.setDate(date.getDate() - i);
    data.push({
      date: date.toISOString().split("T")[0],
      critical: Math.floor(Math.random() * 3),
      high: Math.floor(Math.random() * 6) + 1,
      medium: Math.floor(Math.random() * 10) + 3,
      low: Math.floor(Math.random() * 8) + 2,
    });
  }
  res.json(data);
});

router.get("/dashboard/severity-breakdown", (_req, res) => {
  const total = 12;
  res.json([
    { severity: "critical", count: 2, percentage: Math.round((2 / total) * 100) },
    { severity: "high", count: 4, percentage: Math.round((4 / total) * 100) },
    { severity: "medium", count: 6, percentage: Math.round((6 / total) * 100) },
    { severity: "low", count: 0, percentage: 0 },
  ]);
});

export default router;
