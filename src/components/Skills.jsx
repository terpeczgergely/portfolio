import SkillCard from './SkillCards';
import SKILLS_DATA from '../constants/skillsData';
import CertsCards from './CertsCards';
import CERTS_DATA from '../constants/certsData';

const Skills = () => {
  return (
    <section id="skills" className="py-20 bg-transparent">
      <div className="container mx-auto px-6">
        <h2 className="text-3xl font-bold text-center mb-12 text-slate-100">
          Technologies & Skills & Tools
        </h2>
        <div className="flex flex-wrap justify-center gap-6">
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
      <div className="text-center mt-12">
        <h2 className="text-3xl font-bold text-center mb-12 text-slate-100">
          Moreover, I hold the following certifications:
        </h2>
        <div className="container mx-auto px-6">
          <div className="flex flex-wrap justify-center gap-6">
            {CERTS_DATA.map(cert => (
              <CertsCards
                key={cert.id}
                cert_name={cert.cert_name}
                link={cert.link}
                img_url={cert.img_url}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
