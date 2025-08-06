import projects from "../../data/projects.json";
import ProjectCard from "@/components/home-screens/project-card";
const DesignProjects = () => {
  return (
    <section className="w-full px-6 md:px-28 flex flex-col space-y-28">
      <h2>Design Projects</h2>
      {projects.map(({ id, title, description, images, link }) => (
        <ProjectCard
          key={id}
          title={title}
          description={description}
          images={images}
          link={link}
        />
      ))}
    </section>
  );
};

export default DesignProjects;
