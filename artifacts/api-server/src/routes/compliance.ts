import { Router } from "express";

const router = Router();

type Framework = "ISO27001" | "SOC2" | "GDPR" | "HIPAA" | "PCIDSS";
type ComplianceStatus = "compliant" | "in_progress" | "non_compliant";
type Priority = "high" | "medium" | "low";

interface ComplianceTask {
  id: string;
  title: string;
  description: string;
  priority: Priority;
  completed: boolean;
  completedAt: string | null;
}

interface ComplianceFramework {
  id: string;
  framework: Framework;
  score: number;
  tasksCompleted: number;
  totalTasks: number;
  status: ComplianceStatus;
  lastUpdated: string;
  tasks: ComplianceTask[];
}

const frameworks: ComplianceFramework[] = [
  {
    id: "cf-001",
    framework: "ISO27001",
    score: 78,
    tasksCompleted: 31,
    totalTasks: 40,
    status: "in_progress",
    lastUpdated: new Date(Date.now() - 1000 * 60 * 60 * 24 * 2).toISOString(),
    tasks: [
      { id: "iso-t01", title: "Implement Information Security Policy", description: "Document and approve an information security policy covering all business operations.", priority: "high", completed: true, completedAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 30).toISOString() },
      { id: "iso-t02", title: "Conduct Risk Assessment", description: "Perform comprehensive risk assessment covering all critical assets and processes.", priority: "high", completed: true, completedAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 20).toISOString() },
      { id: "iso-t03", title: "Asset Inventory and Classification", description: "Create and maintain an inventory of all information assets with classification labels.", priority: "high", completed: true, completedAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 15).toISOString() },
      { id: "iso-t04", title: "Access Control Policy", description: "Define and enforce role-based access control across all systems and applications.", priority: "high", completed: true, completedAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 10).toISOString() },
      { id: "iso-t05", title: "Supplier Security Assessment", description: "Complete security questionnaires for all third-party suppliers handling sensitive data.", priority: "medium", completed: false, completedAt: null },
      { id: "iso-t06", title: "Business Continuity Plan", description: "Document and test business continuity and disaster recovery procedures.", priority: "high", completed: false, completedAt: null },
      { id: "iso-t07", title: "Security Awareness Training", description: "Deliver annual security awareness training to all employees.", priority: "medium", completed: true, completedAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 45).toISOString() },
      { id: "iso-t08", title: "Incident Response Plan", description: "Create and test an incident response plan with defined roles and escalation paths.", priority: "high", completed: false, completedAt: null },
      { id: "iso-t09", title: "Cryptographic Controls Policy", description: "Define standards for encryption algorithms, key lengths, and key management.", priority: "medium", completed: true, completedAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 8).toISOString() },
      { id: "iso-t10", title: "Audit and Review Schedule", description: "Establish internal audit schedule with scope and frequency aligned to risk level.", priority: "low", completed: false, completedAt: null },
    ],
  },
  {
    id: "cf-002",
    framework: "SOC2",
    score: 85,
    tasksCompleted: 17,
    totalTasks: 20,
    status: "in_progress",
    lastUpdated: new Date(Date.now() - 1000 * 60 * 60 * 24 * 1).toISOString(),
    tasks: [
      { id: "soc2-t01", title: "Security Monitoring Implementation", description: "Implement continuous security monitoring across all production systems.", priority: "high", completed: true, completedAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 60).toISOString() },
      { id: "soc2-t02", title: "Change Management Process", description: "Document formal change management process with approval workflows.", priority: "high", completed: true, completedAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 40).toISOString() },
      { id: "soc2-t03", title: "Logical Access Controls", description: "Implement and document logical access controls including MFA for privileged accounts.", priority: "high", completed: true, completedAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 35).toISOString() },
      { id: "soc2-t04", title: "Data Encryption at Rest", description: "Ensure all sensitive data is encrypted at rest using AES-256 or equivalent.", priority: "high", completed: true, completedAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 25).toISOString() },
      { id: "soc2-t05", title: "Penetration Testing", description: "Conduct annual penetration test by an approved third-party security firm.", priority: "high", completed: false, completedAt: null },
      { id: "soc2-t06", title: "Availability SLA Documentation", description: "Document and monitor service availability SLAs with alerting for breaches.", priority: "medium", completed: true, completedAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 18).toISOString() },
      { id: "soc2-t07", title: "Vendor Risk Management", description: "Implement vendor risk management program with ongoing monitoring.", priority: "medium", completed: false, completedAt: null },
      { id: "soc2-t08", title: "Security Incident Response Testing", description: "Conduct tabletop exercise to test incident response readiness.", priority: "medium", completed: false, completedAt: null },
    ],
  },
  {
    id: "cf-003",
    framework: "GDPR",
    score: 91,
    tasksCompleted: 22,
    totalTasks: 24,
    status: "compliant",
    lastUpdated: new Date(Date.now() - 1000 * 60 * 60 * 24 * 5).toISOString(),
    tasks: [
      { id: "gdpr-t01", title: "Data Processing Register", description: "Maintain a record of all personal data processing activities (Article 30).", priority: "high", completed: true, completedAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 90).toISOString() },
      { id: "gdpr-t02", title: "Privacy Policy Update", description: "Update privacy policy to reflect all processing activities and legal bases.", priority: "high", completed: true, completedAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 80).toISOString() },
      { id: "gdpr-t03", title: "Data Subject Request Process", description: "Implement process for handling DSARs, erasure requests, and portability requests.", priority: "high", completed: true, completedAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 70).toISOString() },
      { id: "gdpr-t04", title: "Cookie Consent Implementation", description: "Implement compliant cookie consent management across all web properties.", priority: "high", completed: true, completedAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 60).toISOString() },
      { id: "gdpr-t05", title: "DPA with All Processors", description: "Execute Data Processing Agreements with all third-party data processors.", priority: "high", completed: false, completedAt: null },
      { id: "gdpr-t06", title: "Breach Notification Procedure", description: "Document 72-hour breach notification procedure to supervisory authority.", priority: "high", completed: true, completedAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 50).toISOString() },
      { id: "gdpr-t07", title: "Data Minimization Review", description: "Review all data collection to ensure compliance with data minimization principles.", priority: "medium", completed: false, completedAt: null },
      { id: "gdpr-t08", title: "DPO Appointment Documentation", description: "Document DPO appointment and responsibilities where required.", priority: "medium", completed: true, completedAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 40).toISOString() },
    ],
  },
  {
    id: "cf-004",
    framework: "HIPAA",
    score: 62,
    tasksCompleted: 16,
    totalTasks: 26,
    status: "in_progress",
    lastUpdated: new Date(Date.now() - 1000 * 60 * 60 * 24 * 3).toISOString(),
    tasks: [
      { id: "hipaa-t01", title: "HIPAA Security Risk Analysis", description: "Conduct a comprehensive security risk analysis covering all ePHI.", priority: "high", completed: true, completedAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 50).toISOString() },
      { id: "hipaa-t02", title: "BAA with Business Associates", description: "Execute Business Associate Agreements with all entities handling PHI.", priority: "high", completed: false, completedAt: null },
      { id: "hipaa-t03", title: "ePHI Encryption Standards", description: "Implement encryption for all ePHI at rest and in transit.", priority: "high", completed: true, completedAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 30).toISOString() },
      { id: "hipaa-t04", title: "Workforce Security Training", description: "Provide HIPAA-specific training to all workforce members handling PHI.", priority: "high", completed: false, completedAt: null },
      { id: "hipaa-t05", title: "Audit Controls Implementation", description: "Implement hardware, software, and procedural mechanisms to audit ePHI access.", priority: "high", completed: false, completedAt: null },
    ],
  },
  {
    id: "cf-005",
    framework: "PCIDSS",
    score: 48,
    tasksCompleted: 14,
    totalTasks: 30,
    status: "non_compliant",
    lastUpdated: new Date(Date.now() - 1000 * 60 * 60 * 24 * 7).toISOString(),
    tasks: [
      { id: "pci-t01", title: "Firewall Configuration Standards", description: "Install and maintain firewall configuration to protect cardholder data.", priority: "high", completed: true, completedAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 40).toISOString() },
      { id: "pci-t02", title: "Remove Default Passwords", description: "Change all vendor-supplied defaults including passwords and security parameters.", priority: "high", completed: true, completedAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 35).toISOString() },
      { id: "pci-t03", title: "Cardholder Data Protection", description: "Protect stored cardholder data using strong cryptography.", priority: "high", completed: false, completedAt: null },
      { id: "pci-t04", title: "Encrypted Transmission", description: "Encrypt transmission of cardholder data across open, public networks.", priority: "high", completed: false, completedAt: null },
      { id: "pci-t05", title: "Malware Protection", description: "Use and regularly update anti-malware software on all systems.", priority: "high", completed: true, completedAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 20).toISOString() },
      { id: "pci-t06", title: "Vulnerability Management Program", description: "Develop and maintain secure systems and applications.", priority: "high", completed: false, completedAt: null },
      { id: "pci-t07", title: "Access Control Measures", description: "Restrict access to cardholder data by business need to know.", priority: "high", completed: false, completedAt: null },
      { id: "pci-t08", title: "Unique ID for Access", description: "Assign a unique ID to each person with computer access.", priority: "medium", completed: true, completedAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 15).toISOString() },
    ],
  },
];

router.get("/compliance", (_req, res) => {
  const list = frameworks.map(({ tasks, ...f }) => ({
    ...f,
    tasksCompleted: tasks.filter((t) => t.completed).length,
    totalTasks: tasks.length,
  }));
  res.json(list);
});

router.get("/compliance/:id", (req, res) => {
  const f = frameworks.find((fr) => fr.id === req.params.id);
  if (!f) return res.status(404).json({ error: "Compliance framework not found" });

  return res.json({
    ...f,
    tasksCompleted: f.tasks.filter((t) => t.completed).length,
    totalTasks: f.tasks.length,
  });
});

router.post("/compliance/:id/tasks/:taskId/complete", (req, res) => {
  const f = frameworks.find((fr) => fr.id === req.params.id);
  if (!f) return res.status(404).json({ error: "Compliance framework not found" });

  const task = f.tasks.find((t) => t.id === req.params.taskId);
  if (!task) return res.status(404).json({ error: "Task not found" });

  task.completed = !task.completed;
  task.completedAt = task.completed ? new Date().toISOString() : null;

  const completedCount = f.tasks.filter((t) => t.completed).length;
  f.tasksCompleted = completedCount;
  f.score = Math.round((completedCount / f.tasks.length) * 100);
  f.status = f.score >= 90 ? "compliant" : f.score >= 50 ? "in_progress" : "non_compliant";
  f.lastUpdated = new Date().toISOString();

  return res.json(task);
});

export default router;
