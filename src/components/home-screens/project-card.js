import Carousel from "../ui/Carousel";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
const ProjectCard = ({ title, description, images, link }) => {
  return (
    <div className="py-[70px] border-y-[1px] border-secondary/40 flex flex-col items-center space-y-16">
      <div className="md:px-[173px] text-center flex flex-col items-center max-w-screen">
        <h3 className="md:text-2xl text-[1rem] font-medium pb-6">{title}</h3>
        <p className="md:text-[1rem] text-[0.875rem] text-secondary/60 w-10/12">
          {description}
        </p>
        <div className=" flex items-center justify-center py-4 px-2.5">
          <Link
            href={link}
            className="flex items-center space-x-2.5 bg-accent rounded-[.9rem] text-primary hover:bg-accent/80 py-4 px-2.5"
          >
            <span>View Project</span>
            <ArrowRight size={20} />
          </Link>
        </div>
      </div>
      <div className="flex justify-center">
        <Carousel images={images} width={600} height={450} speed={8000} />
      </div>
    </div>
  );
};

export default ProjectCard;
