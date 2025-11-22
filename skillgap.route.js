const express = require("express");
const router = express.Router();
const { analyzeSkillGap } = require("./skillgap.controller");

router.post("/", analyzeSkillGap);

module.exports = router;
