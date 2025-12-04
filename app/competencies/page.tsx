import SkillCard from "@/components/SkillCard";
import { skills } from "@/data/skills";

export default function Competencies() {
  return (
    <div className="max-w-6xl mx-auto">
      <h1 className="text-4xl font-bold text-gray-800 mb-10">Competencies</h1>
      <div className="grid md:grid-cols-2 gap-8">
        {skills.map((skill) => (
          <SkillCard key={skill.id} name={skill.name} description={skill.description} />
        ))}
      </div>
    </div>
  );
}