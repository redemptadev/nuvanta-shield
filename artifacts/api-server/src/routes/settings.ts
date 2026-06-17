import { Router } from "express";

const router = Router();

type MemberRole = "admin" | "analyst" | "viewer";
type MemberStatus = "active" | "pending" | "inactive";

interface TeamMember {
  id: string;
  email: string;
  name: string;
  role: MemberRole;
  status: MemberStatus;
  joinedAt: string;
}

const settings = {
  companyName: "Acme Corporation",
  email: "security@acme-corp.com",
  industry: "Technology",
  timezone: "America/New_York",
  alertThresholds: {
    critical: 1,
    high: 5,
    medium: 15,
    low: 50,
  },
  notifications: {
    emailAlerts: true,
    slackAlerts: true,
    criticalOnly: false,
    weeklyReport: true,
  },
};

const teamMembers: TeamMember[] = [
  {
    id: "u-001",
    email: "alice.morgan@acme-corp.com",
    name: "Alice Morgan",
    role: "admin",
    status: "active",
    joinedAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 365).toISOString(),
  },
  {
    id: "u-002",
    email: "bob.chen@acme-corp.com",
    name: "Bob Chen",
    role: "analyst",
    status: "active",
    joinedAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 180).toISOString(),
  },
  {
    id: "u-003",
    email: "sarah.kim@acme-corp.com",
    name: "Sarah Kim",
    role: "analyst",
    status: "active",
    joinedAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 120).toISOString(),
  },
  {
    id: "u-004",
    email: "james.wilson@acme-corp.com",
    name: "James Wilson",
    role: "viewer",
    status: "active",
    joinedAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 90).toISOString(),
  },
  {
    id: "u-005",
    email: "emily.davis@acme-corp.com",
    name: "Emily Davis",
    role: "analyst",
    status: "pending",
    joinedAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 3).toISOString(),
  },
  {
    id: "u-006",
    email: "michael.torres@acme-corp.com",
    name: "Michael Torres",
    role: "viewer",
    status: "inactive",
    joinedAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 200).toISOString(),
  },
];

let nextMemberId = 7;

router.get("/settings", (_req, res) => {
  res.json(settings);
});

router.patch("/settings", (req, res) => {
  const { companyName, email, industry, timezone, alertThresholds, notifications } = req.body;
  if (companyName !== undefined) settings.companyName = companyName;
  if (email !== undefined) settings.email = email;
  if (industry !== undefined) settings.industry = industry;
  if (timezone !== undefined) settings.timezone = timezone;
  if (alertThresholds !== undefined) Object.assign(settings.alertThresholds, alertThresholds);
  if (notifications !== undefined) Object.assign(settings.notifications, notifications);
  res.json(settings);
});

router.get("/settings/team", (_req, res) => {
  res.json(teamMembers);
});

router.post("/settings/team", (req, res) => {
  const { email, name, role } = req.body;
  const member: TeamMember = {
    id: `u-${String(nextMemberId++).padStart(3, "0")}`,
    email,
    name: name ?? email.split("@")[0],
    role: role as MemberRole,
    status: "pending",
    joinedAt: new Date().toISOString(),
  };
  teamMembers.push(member);
  res.status(201).json(member);
});

router.delete("/settings/team/:memberId", (req, res) => {
  const idx = teamMembers.findIndex((m) => m.id === req.params.memberId);
  if (idx === -1) return res.status(404).json({ error: "Team member not found" });
  teamMembers.splice(idx, 1);
  return res.status(204).send();
});

export default router;
