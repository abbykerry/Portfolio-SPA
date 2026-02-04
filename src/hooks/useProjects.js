import { useCallback, useEffect, useMemo, useState } from "react";

const STORAGE_KEY = "portfolio-app-projects";

const INITIAL_PROJECTS = [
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
  {
    id: 3,
    title: "Project 3",
    description: "Description of the project",
  },
];

export function useProjects() {
  const [projects, setProjects] = useState(() => {
    if (typeof window === "undefined") return INITIAL_PROJECTS;

    try {
      const stored = window.localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored);
        if (Array.isArray(parsed) && parsed.length > 0) {
          return parsed;
        }
      }
    } catch {
      // Fallback to initial data on any parsing/storage error
    }

    return INITIAL_PROJECTS;
  });

  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(projects));
    } catch {
      // Ignore storage errors; app still works without persistences
    }
  }, [projects]);

  const addProject = useCallback((newProject) => {
    setProjects((prev) => [
      ...prev,
      { id: Date.now(), ...newProject },
    ]);
  }, []);

  const removeProject = useCallback((id) => {
    setProjects((prev) => prev.filter((project) => project.id !== id));
  }, []);

  const clearAllProjects = useCallback(() => {
    setProjects([]);
  }, []);

  const filteredProjects = useMemo(
    () =>
      projects.filter((project) => {
        const text = `${project.title} ${project.description}`.toLowerCase();
        return text.includes(searchTerm.toLowerCase());
      }),
    [projects, searchTerm]
  );

  return {
    projects,
    filteredProjects,
    searchTerm,
    setSearchTerm,
    addProject,
    removeProject,
    clearAllProjects,
  };
}

