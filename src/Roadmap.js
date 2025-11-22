import React, { useEffect, useState } from "react";
import News from "./News";

export default function Roadmap() {
  const [skillGap, setSkillGap] = useState(null);
  const [roadmap, setRoadmap] = useState(null);

  const targetRole = localStorage.getItem("targetRole");
  const currentSkills = localStorage
    .getItem("currentSkills")
    ?.split(",")
    .map((s) => s.trim());

  useEffect(() => {
    fetch("http://127.0.0.1:5000/api/skill-gap", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ targetRole, currentSkills }),
    })
      .then((res) => res.json())
      .then(setSkillGap);

    fetch("http://127.0.0.1:5000/api/roadmap", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ targetRole }),
    })
      .then((res) => res.json())
      .then(setRoadmap);
  }, []);

  if (!skillGap || !roadmap) return <p>Loading...</p>;
  if (skillGap.error) return <p style={{ color: "red" }}>{skillGap.error}</p>;
  if (roadmap.error) return <p style={{ color: "red" }}>{roadmap.error}</p>;

  return (
    <div style={{ padding: 20 }}>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          gap: 40,
          marginBottom: 40,
        }}
      >
        {/* Skill Gap - Left side */}
        <div style={{ width: "45%" }}>
          <h2>Skill Gap Analysis</h2>
          <p><b>Matched:</b> {skillGap.matchedSkills?.join(", ") || "None"}</p>
          <p><b>Missing:</b> {skillGap.missingSkills?.join(", ") || "None"}</p>

          <ul>
            {skillGap.recommendations?.map((r, i) => (
              <li key={i}>{r}</li>
            ))}
          </ul>
        </div>

        {/* Roadmap - Right side */}
        <div style={{ width: "45%" }}>
          <h2>Career Roadmap</h2>
          <ul>
            {roadmap.roadmap?.map((step, i) => (
              <li key={i}>{step}</li>
            ))}
          </ul>
        </div>
      </div>

      {/* Bottom Section: News */}
      <div style={{ marginTop: 30, textAlign: "center" }}>
        <News />
      </div>
    </div>
  );
}
