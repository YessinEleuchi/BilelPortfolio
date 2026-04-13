export type ExperienceItem = {
  id: string;
  title: string;
  description: string;
  image: string;
  date: string;
  location?: string;
  link?: string;
};

export const experiences: ExperienceItem[] = [
  {
    id: "limos-doctoral-internship",
    title: "Doctoral Internship at LIMOS",
    description:
      "Completed a doctoral internship at the Laboratory of Computer Science, Modeling and Optimization of Systems (LIMOS), where I contributed to research activities in intelligent systems and advanced engineering.",
    image: "/assets/logolimos.png",
    date: "2026",
    location: "France",
  },
  {
    id: "ieee-ras-chair",
    title: "Chair, IEEE Robotics and Automation Society",
    description:
      "Led initiatives promoting robotics, IoT, and computer vision, while organizing trainings, workshops, and student activities. Contributed to national recognition and participation in international robotics events and competitions.",
    image: "/assets/iee.svg",
    date: "2022 - 2024",
    location: "Tunisia",
  },
 
 
  {
    id: "sparktek-technician-2023",
    title: "Computer Repair Technician at Spark-Tek",
    description:
      "Performed maintenance, troubleshooting, repair, and hardware/software upgrades for computer systems, ensuring reliability and proper system functionality.",
    image: "/assets/spark.jpeg",
    date: "Jun 2023 - Aug 2023",
    location: "Sfax, Tunisia",
  },
   {
    id: "smart-ways-internship",
    title: "Summer Internship at Smart Ways Innovation",
    description:
      "Worked on embedded systems, IoT, and mobile-integrated smart solutions, contributing to the development of connected systems for real-world monitoring and automation.",
    image: "/assets/smart.jpg",
    date: "Jul 2022 - Aug 2022",
    location: "Sfax, Tunisia",
  },
   {
    id: "4c-3d-printing-internship",
    title: "Summer Internship at 4C",
    description:
      "Conducted research on 3D printing technologies, including hardware selection, material compatibility, and software mechanisms used in additive manufacturing systems.",
    image: "/assets/4c.png",
    date: "Jul 2021",
    location: "Sfax, Tunisia",
  },
  {
    id: "sparktek-technician-2020",
    title: "Computer Repair Technician at Spark-Tek",
    description:
      "Supported computer maintenance operations, including diagnostics, repairs, and software installation in a technical service environment.",
    image: "/assets/spark.jpeg",
    date: "Jul 2020 - Aug 2020",
    location: "Sfax, Tunisia",
  },
];