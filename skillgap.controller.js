const skillsDB = require("./user.json");

exports.analyzeSkillGap = (req, res) => {
  const { targetRole, currentSkills } = req.body;

  if (!targetRole || !currentSkills) {
    return res.status(400).json({
      error: "targetRole and currentSkills are required.",
    });
  }

  const requiredSkills = skillsDB[targetRole];

  if (!requiredSkills) {
    return res.status(404).json({
      error: `Role '${targetRole}' not found.`,
      availableRoles: Object.keys(skillsDB),
    });
  }

  const userSkillsLower = currentSkills.map((s) => s.toLowerCase());

  const matchedSkills = requiredSkills.filter((s) =>
    userSkillsLower.includes(s.toLowerCase())
  );

  const missingSkills = requiredSkills.filter(
    (s) => !userSkillsLower.includes(s.toLowerCase())
  );

  const recommendations = missingSkills.map(
    (skill) => `Learn ${skill} to improve your ${targetRole} roadmap.`
  );

  res.json({
    targetRole,
    matchedSkills,
    missingSkills,
    recommendations,
    suggestedLearningOrder: missingSkills,
  });
};
