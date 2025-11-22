import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
const ALL_SKILLS = [
  "HTML", "CSS", "JavaScript", "React", "Git",
  "Java", "Spring Boot", "SQL", "APIs",
  "Excel", "Python", "Dashboards", "Statistics"
];

const Carrer = () => {
  const [targetRole, setTargetRole] = useState("");
  const [currentSkills, setCurrentSkills] = useState("");
  const [suggestions, setSuggestions] = useState([]);
  const navigate = useNavigate();
  const handleSkillChange = (e) => {
    let value = e.target.value;
    setCurrentSkills(value);
    const lastWord = value.split(",").pop().trim().toLowerCase();

    if (lastWord.length === 0) {
      setSuggestions([]);
      return;
    }

    // filter suggestions
    const filtered = ALL_SKILLS.filter(skill =>
      skill.toLowerCase().startsWith(lastWord)
    );

    setSuggestions(filtered.slice(0, 5)); 
  };

  // When user clicks a suggestion
  const addSkill = (skill) => {
    let skillsArr = currentSkills.split(",")
      .map(s => s.trim())
      .filter(s => s.length > 0);
    if (!skillsArr.includes(skill)) {
      skillsArr.push(skill);
    }

    setCurrentSkills(skillsArr.join(", ") + ", ");
    setSuggestions([]);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    localStorage.setItem("targetRole", targetRole);
    localStorage.setItem("currentSkills", currentSkills);

    navigate("/dashboard");
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background: "#0f172a",
        fontFamily: "sans-serif",
      }}
    >
      <div
        style={{
          background: "#020617",
          padding: "2rem",
          borderRadius: "1rem",
          width: "100%",
          maxWidth: "450px",
          color: "white",
          position: "relative"
        }}
      >
        <h2>Career Goal Input</h2>

        <form onSubmit={handleSubmit}>
          <label>Target Role</label>
          <input
            type="text"
            placeholder="Backend Developer"
            value={targetRole}
            onChange={(e) => setTargetRole(e.target.value)}
            style={{
              width: "100%",
              padding: "8px",
              marginBottom: "20px",
              borderRadius: "8px"
            }}
          />

          <label>Current Skills</label>
          <textarea
            placeholder="HTML, CSS, React"
            value={currentSkills}
            onChange={handleSkillChange}
            rows={3}
            style={{
              width: "100%",
              padding: "8px",
              borderRadius: "8px"
            }}
          />
          {suggestions.length > 0 && (
            <div
              style={{
                background: "#1e293b",
                borderRadius: "8px",
                marginTop: "5px",
                padding: "5px",
                position: "absolute",
                width: "85%",
                zIndex: 10
              }}
            >
              {suggestions.map((skill) => (
                <div
                  key={skill}
                  onClick={() => addSkill(skill)}
                  style={{
                    padding: "8px",
                    cursor: "pointer",
                    borderBottom: "1px solid #333"
                  }}
                >
                  {skill}
                </div>
              ))}
            </div>
          )}

          <button
            type="submit"
            style={{
              marginTop: "20px",
              width: "100%",
              padding: "10px",
              background: "limegreen",
              border: "none",
              borderRadius: "8px",
              cursor: "pointer"
            }}
          >
            Analyze My Career Path
          </button>
        </form>
      </div>
    </div>
  );
};

export default Carrer;
