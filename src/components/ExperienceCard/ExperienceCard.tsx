import "./ExperienceCard.styles.scss";

type ExperienceCardProps = {
  title: string;
  description: string;
  image: string;
  date: string;
  location?: string;
  link?: string;
};

export default function ExperienceCard({
  title,
  description,
  image,
  date,
  location,
  link,
}: ExperienceCardProps) {
  const content = (
    <>
      <div className="experience-card__image-wrapper">
        <img className="experience-card__image" src={image} alt={title} />
      </div>

      <div className="experience-card__content">
        <div className="experience-card__meta">
          <span className="experience-card__date">{date}</span>
          {location && (
            <span className="experience-card__location">{location}</span>
          )}
        </div>

        <h3 className="experience-card__title">{title}</h3>
        <p className="experience-card__description">{description}</p>
      </div>
    </>
  );

  if (link) {
    return (
      <a className="experience-card" href={link} title={title}>
        {content}
      </a>
    );
  }

  return <article className="experience-card">{content}</article>;
}