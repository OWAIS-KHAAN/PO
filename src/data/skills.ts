export type SkillGroup = {
  name: string;
  shortName: string;
  skills: string[];
};

export const skillGroups: SkillGroup[] = [
  {
    name: "Languages",
    shortName: "Languages",
    skills: ["JavaScript", "Python", "PHP", "C#", "Dart", "C / C++", "SQL"],
  },
  {
    name: "Frontend",
    shortName: "Frontend",
    skills: ["React.js", "Next.js", "HTML5", "CSS3", "Tailwind CSS", "Responsive web design"],
  },
  {
    name: "Backend",
    shortName: "Backend",
    skills: ["Node.js", "Express.js", "Python", "FastAPI", "PHP", ".NET", "REST APIs"],
  },
  {
    name: "Mobile",
    shortName: "Mobile",
    skills: ["Flutter", "Dart", "Android development", "iOS development", "Cross-platform apps"],
  },
  {
    name: "Databases",
    shortName: "Data stores",
    skills: ["PostgreSQL", "MySQL", "MongoDB", "Firebase", "Firestore", "Microsoft SQL Server"],
  },
  {
    name: "Tools",
    shortName: "Tools",
    skills: ["Git", "GitHub", "Visual Studio", "VS Code", "Android Studio", "MATLAB", "Figma", "Adobe Illustrator", "Adobe Photoshop", "Power BI", "Excel", "Jupyter Notebook"],
  },
];

export const dotnetSkills = ["C#", ".NET", "Backend development", "REST API development", "ASP.NET Core"];
export const phpSkills = ["PHP", "Backend web development", "API integration", "Database integration"];
