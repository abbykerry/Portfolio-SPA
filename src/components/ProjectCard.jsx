function ProjectCard({ title, description, onRemove }) {
  return (
    <article className="project-card">
      <div className="project-media">
        <div className="project-avatar">
          {title.charAt(0).toUpperCase()}
        </div>
      </div>
      <div className="project-content">
        <header className="project-header">
          <h3>{title}</h3>
          {onRemove && (
            <button
              type="button"
              className="project-remove"
              aria-label={`Remove ${title}`}
              onClick={onRemove}
            >
              ✕
            </button>
          )}
        </header>
        <p>{description}</p>
      </div>
    </article>
  );
}

export default ProjectCard;
