import Carousel from "../ui/Carousel";
import { projectImages } from "../../data/projectImages";

const ProjectShots = () => {
  return (
    <section className="pt-16 pb-32 flex flex-col space-y-28">
      <h2 className="text-2xl lg:text-[40px] font-medium text-center">
        Project Shots
      </h2>
      {/* Carousel of images */}
      <div className="flex justify-center overflow-x-hidden w-11/12 mx-auto">
        <Carousel
          images={projectImages}
          width={600}
          height={450}
          speed={8000}
        />
      </div>
    </section>
  );
};

export default ProjectShots;
