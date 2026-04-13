import { useState } from "react";
import "./ProjectCard.styles.scss";

type ProjectCardProps = {
  title: string;
  description: string;
  images: string[];
};

export default function ProjectCard({
  title,
  description,
  images,
}: ProjectCardProps) {
  const [current, setCurrent] = useState(0);

  const prev = (e: React.MouseEvent) => {
    e.preventDefault();
    setCurrent((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  const next = (e: React.MouseEvent) => {
    e.preventDefault();
    setCurrent((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  };

  const content = (
    <>
      <div className="project-card__image-wrapper">
        <img
          className="project-card__image"
          src={images[current]}
          alt={title}
        />

        {images.length > 1 && (
          <>
            <button className="project-card__arrow left" onClick={prev}>
              ‹
            </button>
            <button className="project-card__arrow right" onClick={next}>
              ›
            </button>
          </>
        )}
      </div>

      <div className="project-card__content">
        <h3 className="project-card__title">{title}</h3>
        <p className="project-card__description">{description}</p>
      </div>
    </>
  );

  return <article className="project-card">{content}</article>;
}