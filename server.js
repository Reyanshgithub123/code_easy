const express = require("express");
const cors = require("cors");
const app = express();

app.use(cors());
app.use(express.json());

// Routes
app.use("/api/skill-gap", require("./skillgap.route"));
app.use("/api/roadmap", require("./roadmap.route"));
app.use("/api/news", require("./news.route"));

app.get("/", (req, res) => {
  res.send("Career Backend Running");
});
 
app.listen(5000, () => console.log("Server running on port 5000"));
