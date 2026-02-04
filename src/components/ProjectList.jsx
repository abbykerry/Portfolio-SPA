import ProjectCard from "./ProjectCard";

function ProjectList({ projects, onRemoveProject }) {
  if (projects.length === 0) {
    return (
      <div className="empty-state">
        <h2>No projects yet</h2>
        <p>Add a new project using the form above to get started.</p>
      </div>
    );
  }

  return (
    <div className="project-list">
      {projects.map((project) => (
        <ProjectCard
          key={project.id}
          title={project.title}
          description={project.description}
          onRemove={() => onRemoveProject?.(project.id)}
        />
      ))}
    </div>
  );
}

export default ProjectList;
