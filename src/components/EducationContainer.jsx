import "./EducationContainer.css";

function EducationContainer({ years, course, school, description }) {
  return (
    <div className="education-container">
      <div className="education-container__label">
        <span className="education-container__years">{years}</span>
        {course && <span className="education-container__course">{course}</span>}
        <span className="education-container__school">{school}</span>
      </div>
      <div className="education-container__description">
        <p>{description}</p>
      </div>
    </div>
  );
}

export default EducationContainer;