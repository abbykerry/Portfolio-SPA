import { useState } from "react";
import Header from "./components/Header";
import AddProjectForm from "./components/AddProjectForm";
import SearchBar from "./components/SearchBar";
import ProjectList from "./components/ProjectList";
import "./App.css";

function App() {
    const [projects, setProjects] = useState([
      {
        id: 1,
        title: "Movie Explorer App",
        description:
          "A React single-page application that allows users to browse and search for movies using a public API. Features dynamic filtering and responsive design.",
      },
      {
        id: 2,
        title: "Personal Portfolio Website",
        description:
          "A responsive portfolio website built with React and CSS to showcase personal projects, skills, and contact information.",
      },
    
    { id: 3, title: "Project 3", description: "Description of the project" },
  ]);

  const [searchTerm, setSearchTerm] = useState("");

  function addProject(newProject) {
    setProjects((prev) => [
      ...prev,
      { id: Date.now(), ...newProject },
    ]);
  }

  const filteredProjects = projects.filter((project) =>
    project.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="app">
      <Header />
      <AddProjectForm onAddProject={addProject} />
      <SearchBar
        searchTerm={searchTerm}
        onSearchChange={setSearchTerm}
      />
      <ProjectList projects={filteredProjects} />
    </div>
  );
}

export default App;

