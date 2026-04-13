import ProjectCard from "../ProjectCard/ProjectCard";
import { projects } from "../../data/projects";
import "./ProjectList.styles.scss";

export default function ProjectList() {
  return (
    <div className="project-list">
      {projects.map((project) => (
        <ProjectCard key={project.id} {...project} />
      ))}
    </div>
  );
}