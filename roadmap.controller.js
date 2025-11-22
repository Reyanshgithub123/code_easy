exports.generateRoadmap = (req, res) => {
  const { targetRole } = req.body;

  if (!targetRole) return res.status(400).json({ error: "targetRole required" });

  const roadmaps = {
    "Backend Developer": [
      "Phase 1 (1–2 months): Java basics, OOP, Git",
      "Phase 2 (2 months): Spring Boot, SQL, APIs",
      "Phase 3 (1–2 months): Deployment, projects, system design basics"
    ],
    FrontendDeveloper: [
      "Phase 1: HTML, CSS, Git",
      "Phase 2: JavaScript, Advanced JS",
      "Phase 3: React, API integration, Projects"
    ],
    "Data Analyst": [
      "Phase 1: Excel, Basics of Statistics",
      "Phase 2: SQL, Python",
      "Phase 3: Dashboards, PowerBI/Tableau, Projects"
    ]
  };

  const result = roadmaps[targetRole];

  if (!result) return res.status(404).json({ error: "No roadmap found" });

  res.json({ targetRole, roadmap: result });
};
