// Get saved resume information

const name = localStorage.getItem("userName");
const jobRole = localStorage.getItem("jobRole");
const resumeText = localStorage.getItem("resumeText");

// Job role required skills

const roleSkills = {
  "Web Developer": ["HTML", "CSS", "JavaScript", "React", "MySQL", "Git"],

  "Frontend Developer": [
    "HTML",
    "CSS",
    "JavaScript",
    "React",
    "Bootstrap",
    "Git",
  ],

  "Java Developer": ["Java", "OOP", "SQL", "MySQL", "Data Structures", "Git"],

  "Python Developer": ["Python", "SQL", "MySQL", "Flask", "Django", "Git"],

  "Software Engineer": [
    "Java",
    "Python",
    "SQL",
    "Data Structures",
    "OOP",
    "Git",
  ],

  "Data Analyst": ["Python", "SQL", "Excel", "Power BI", "Statistics", "MySQL"],
};

// Display user information

document.getElementById("profileName").textContent =
  "Welcome, " + (name || "User");

document.getElementById("candidateInfo").textContent =
  "Candidate: " + (name || "User");

document.getElementById("jobRoleResult").textContent =
  jobRole || "Not selected";

// Check whether resume exists

if (!resumeText || !jobRole) {
  document.getElementById("scoreMessage").textContent = "No resume data found";

  document.getElementById("scoreDescription").textContent =
    "Please upload your resume again.";
} else {
  analyzeResume(resumeText, jobRole);
}

// Main Analysis Function

function analyzeResume(text, role) {
  const resume = text.toLowerCase();

  const requiredSkills = roleSkills[role] || [];

  // Detect skills

  const allSkills = [
    "HTML",
    "CSS",
    "JavaScript",
    "Java",
    "Python",
    "React",
    "MySQL",
    "SQL",
    "Git",
    "Bootstrap",
    "Flask",
    "Django",
    "OOP",
    "Data Structures",
    "Excel",
    "Power BI",
    "Statistics",
  ];

  const detected = allSkills.filter((skill) => {
    const pattern = new RegExp(
      "\\b" + skill.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "\\b",
      "i",
    );

    return pattern.test(resume);
  });

  // Find missing role skills

  const missing = requiredSkills.filter((skill) => !detected.includes(skill));

  // Calculate skill score

  const matchedSkills = requiredSkills.length - missing.length;

  const skillScore = requiredSkills.length
    ? (matchedSkills / requiredSkills.length) * 70
    : 0;

  // Check resume sections

  const sections = [
    /education|qualification|b\.?tech|degree/i.test(text),
    /project|developed|created/i.test(text),
    /experience|internship|training/i.test(text),
  ];

  const sectionScore = sections.filter(Boolean).length * 10;

  // Final score

  const finalScore = Math.round(skillScore + sectionScore);

  // Display score

  document.getElementById("scoreText").textContent = finalScore + "%";

  document.getElementById("circleScore").textContent = finalScore + "%";

  document.getElementById("scoreCircle").style.background =
    `conic-gradient(#ffffff ${finalScore}%, rgba(255,255,255,0.2) ${finalScore}%)`;

  // Score message

  let title = "";

  if (finalScore >= 80) {
    title = "Excellent Resume!";
  } else if (finalScore >= 60) {
    title = "Good Resume!";
  } else if (finalScore >= 40) {
    title = "Average Resume";
  } else {
    title = "Needs Improvement";
  }

  document.getElementById("scoreMessage").textContent = title;

  document.getElementById("scoreDescription").textContent =
    "Your estimated resume score for " + role + ".";

  // Display skill counts

  document.getElementById("detectedCount").textContent = detected.length;

  document.getElementById("missingCount").textContent = missing.length;

  // Display detected skills

  const detectedBox = document.getElementById("detectedSkills");

  detectedBox.innerHTML = "";

  if (detected.length === 0) {
    detectedBox.textContent = "No skills detected.";
  } else {
    detected.forEach((skill) => {
      const span = document.createElement("span");

      span.className = "skill-tag";
      span.textContent = skill;

      detectedBox.appendChild(span);
    });
  }

  // Display missing skills

  const missingBox = document.getElementById("missingSkills");

  missingBox.innerHTML = "";

  if (missing.length === 0) {
    missingBox.textContent = "Great! No missing skills from our checklist.";
  } else {
    missing.forEach((skill) => {
      const span = document.createElement("span");

      span.className = "skill-tag missing-tag";
      span.textContent = skill;

      missingBox.appendChild(span);
    });
  }

  // Improvement suggestions

  const suggestionsBox = document.getElementById("suggestions");

  suggestionsBox.innerHTML = "";

  const suggestions = [];

  if (missing.length > 0) {
    suggestions.push(
      "Consider learning these relevant skills: " + missing.join(", "),
    );
  }

  if (!sections[0]) {
    suggestions.push(
      "Add a clear Education section with your degree and college.",
    );
  }

  if (!sections[1]) {
    suggestions.push(
      "Include practical projects and explain your contributions.",
    );
  }

  if (!sections[2]) {
    suggestions.push(
      "Add internship, training or relevant experience if available.",
    );
  }

  if (suggestions.length === 0) {
    suggestions.push(
      "Keep your resume updated with your latest skills and projects.",
    );
  }

  suggestions.forEach((item) => {
    const li = document.createElement("li");

    li.textContent = item;

    suggestionsBox.appendChild(li);
  });
}
