"use client";

export function SkillsSection() {
  const skillsData = {
    frontend: [
      { id: "html", name: "HTML", level: 90 },
      { id: "css", name: "Tailwind", level: 80 },
      { id: "js", name: "JavaScript", level: 80 },
      { id: "react", name: "React.js", level: 80 },
    ],
    backend: [
      { id: "node", name: "Node.js", level: 40 },
      { id: "express", name: "Express.js", level: 40 },
      { id: "mongo", name: "MongoDB", level: 55 },
    ],
    tools: [
      { id: "git", name: "Git", level: 85 },
      { id: "github", name: "GitHub", level: 85 },
      { id: "figma", name: "Figma", level: 40 },
    ],
  };

  return (
    <section id="skills" className="bg-[#111] pb-16 max-w-7xl mx-auto">
      <h2 className="text-4xl font-bold text-center text-[#1788ae] mb-8">
        My Skills
      </h2>

      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* Frontend Skills */}
          <div className="bg-[#222] p-6 rounded-lg shadow-lg">
            <h3 className="text-2xl text-[#1788ae] font-semibold mb-4">Frontend</h3>
            {skillsData.frontend.map((skill) => (
              <div key={skill.id} className="mb-4">
                <label htmlFor={skill.id} className="block text-lg text-[#b0b2c3]">
                  {skill.name}
                </label>
                <div className="w-full bg-[#444] h-2 rounded-full">
                  <div
                    id={skill.id}
                    className="bg-[#4595eb] h-2 rounded-full"
                    style={{ width: `${skill.level}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>

          {/* Backend Skills */}
          <div className="bg-[#222] p-6 rounded-lg shadow-lg">
            <h3 className="text-2xl text-[#1788ae] font-semibold mb-4">Backend</h3>
            {skillsData.backend.map((skill) => (
              <div key={skill.id} className="mb-4">
                <label htmlFor={skill.id} className="block text-lg text-[#b0b2c3]">
                  {skill.name}
                </label>
                <div className="w-full bg-[#444] h-2 rounded-full">
                  <div
                    id={skill.id}
                    className="bg-[#4595eb] h-2 rounded-full"
                    style={{ width: `${skill.level}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>

          {/* Tools Skills */}
          <div className="bg-[#222] p-6 rounded-lg shadow-lg">
            <h3 className="text-2xl text-[#1788ae] font-semibold mb-4">Tools</h3>
            {skillsData.tools.map((skill) => (
              <div key={skill.id} className="mb-4">
                <label htmlFor={skill.id} className="block text-lg text-[#b0b2c3]">
                  {skill.name}
                </label>
                <div className="w-full bg-[#444] h-2 rounded-full">
                  <div
                    id={skill.id}
                    className="bg-[#4595eb] h-2 rounded-full"
                    style={{ width: `${skill.level}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
