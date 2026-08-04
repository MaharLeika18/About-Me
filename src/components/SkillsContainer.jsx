import "./SkillsContainer.css";

// skills = {icon: ReactNode, title: string, description: string,}[]

function SkillsContainer({ skills = [] }) {
  return (
    <div className="skills-container">
      {skills.map((skill, i) => (
        <div className="skills-container__card" key={i}>
          <div className="skills-container__icon" aria-hidden="true">
            {skill.icon}
          </div>
          <h3 className="skills-container__title">{skill.title}</h3>
          <p className="skills-container__description">{skill.description}</p>
        </div>
      ))}
    </div>
  );
}

export default SkillsContainer;