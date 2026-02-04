import Header from "./components/Header";
import AddProjectForm from "./components/AddProjectForm";
import SearchBar from "./components/SearchBar";
import ProjectList from "./components/ProjectList";
import { useProjects } from "./hooks/useProjects";
import "./App.css";

function App() {
  const {
    filteredProjects,
    searchTerm,
    setSearchTerm,
    addProject,
    removeProject,
  } = useProjects();

  return (
    <div className="app">
      <Header />
      <AddProjectForm onAddProject={addProject} />
      <SearchBar
        searchTerm={searchTerm}
        onSearchChange={setSearchTerm}
      />
      <ProjectList
        projects={filteredProjects}
        onRemoveProject={removeProject}
      />
    </div>
  );
}

export default App;

