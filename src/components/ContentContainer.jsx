import "./ContentContainer.css";

function ContentContainer({ title, children, className = "" }) {
  return (
    <section className={`content-container ${className}`}>
      {title && <h2 className="content-container__title">{title}</h2>}
      <div className="content-container__body">{children}</div>
    </section>
  );
}

export default ContentContainer;
