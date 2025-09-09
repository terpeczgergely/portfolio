import SkillCard from './SkillCards';
import SKILLS_DATA from '../constants/skillsData';

const Skills = () => {
  return (
    <section id="skills" className="py-20 bg-transparent">
      <div className="container mx-auto px-6">
        <h2 className="text-3xl font-bold text-center mb-12 text-slate-100">
          Technologies & Skills & Tools
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {SKILLS_DATA.map(skill => (
            <SkillCard
              key={skill.id}
              icon={skill.icon}
              title={skill.title}
              technologies={skill.technologies}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
