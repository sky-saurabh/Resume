const skills = [
  "HTML",
  "CSS / Tailwind",
  "JavaScript",
  "React.js",
  "Node.js",
  "Git & GitHub",
  "Python",
  "SQL",
];

function Skills() {
  return (
    <div className="mt-6">
      <h2 className="section-title">Skills</h2>

      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
        {skills.map((skill, index) => (
          <p key={index} className="skill-pill">
            {skill}
          </p>
        ))}
      </div>
    </div>
  );
}

export default Skills;
