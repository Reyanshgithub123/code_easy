const express = require("express");
const router = express.Router();
const { getNews } = require("./news.controller");

router.get("/", getNews);

module.exports = router;
