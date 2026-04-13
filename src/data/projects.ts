export type ProjectItem = {
  id: string;
  title: string;
  description: string;
  images: string[];
  link?: string;
  tags?: string[];
};

export const projects: ProjectItem[] = [
  {
    id: "Robotics",
    title: "Robotics Workshop ",
    description:
      "The workshop focused on exploring the basics of robotics while enhancing participants’ practical skills in system design, programming, and intelligent automation.",
    images: ["/assets/bilel1.jpg" , "/assets/bilel2.jpg" , "/assets/bilel3.jpg"],
    
  },
  {
    id: "IoT",
    title: "Smart Systems & IoT Workshop",
    description:
      "This  workshop was created to help participants discover how connected devices, sensors, and smart systems work in real life, while giving them the opportunity to learn through practice, explore new ideas, and build useful technological solutions.",
    images: ["/assets/robotic1.jpg" , "/assets/robotic2.jpg" , "/assets/robotic3.jpg"],
    
  },
];