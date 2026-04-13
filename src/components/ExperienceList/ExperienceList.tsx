import ExperienceCard from "../ExperienceCard/ExperienceCard";
import { experiences } from "../../data/experiences";
import "./ExperienceList.styles.scss";

export default function ExperienceList() {
  return (
    <div className="experience-list">
      {experiences.map((item) => (
        <ExperienceCard key={item.id} {...item} />
      ))}
    </div>
  );
}