import "./ProjectContainer.css";

function ProjectContainer({
  title,
  image,
  description,
  stack = [],
  link,
  linkLabel = "View project",
}) {
  return (
    <article className="project-container">
      {image && (
        <img className="project-container__image" src={image} alt={`Screenshot of ${title}`} />
      )}
      <div className="project-container__body">
        <h3 className="project-container__title">{title}</h3>
        <p className="project-container__description">{description}</p>
        {stack.length > 0 && (
          <ul className="project-container__stack">
            {stack.map((tech) => (
              <li key={tech}>{tech}</li>
            ))}
          </ul>
        )}
        {link && (
          <a
            className="project-container__link"
            href={link}
            target="_blank"
            rel="noopener noreferrer"
          >
            {linkLabel}
          </a>
        )}
      </div>
    </article>
  );
}

export default ProjectContainer;
