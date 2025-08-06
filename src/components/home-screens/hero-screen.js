import Link from "next/link";
import { ArrowRight, Plus } from "lucide-react";
import Image from "next/image";

const HeroScreen = () => {
  return (
    <section className="px-4 h-[60vh]  sm:px-8 md:px-16 lg:px-32 xl:px-[296px] flex flex-col items-center space-y-4 sm:space-y-6 lg:space-y-[1.3rem] max-h-screen relative overflow-x-clip lg:min-h-[80vh] py-12 lg:py-32">
      {/* Wave SVG - Top Right */}
      <div className="absolute top-0 right-0 -z-10">
        <Image
          src="/wave.svg"
          alt="Decorative wave"
          width={311}
          height={143}
          className="opacity-80 w-48 h-auto sm:w-64 md:w-80 lg:w-[311px]"
        />
      </div>

      {/* Cross Elements */}
      {/* Top Left Cross */}
      <div className="absolute top-4 left-4 sm:top-8 sm:left-8 z-10">
        <Plus
          size={20}
          className="text-accent opacity-60 sm:w-6 sm:h-6"
          strokeWidth={2}
        />
      </div>

      {/* Bottom Right Cross */}
      <div className="absolute bottom-8 right-4 sm:bottom-12 sm:right-12 z-10">
        <Plus
          size={16}
          className="text-accent opacity-80 sm:w-5 sm:h-5"
          strokeWidth={2}
        />
      </div>

      {/* Center-Right Cross */}
      <div className="absolute top-1/4 right-1/4 sm:top-1/8 sm:right-1/3 z-10 hidden sm:block">
        <Plus size={18} className="text-accent opacity-80" strokeWidth={2} />
      </div>

      {/* Circular blur background - Bottom Right */}
      <div className="absolute bottom-0 right-0 w-48 h-48 sm:w-64 sm:h-64 md:w-80 md:h-80 lg:w-96 lg:h-96 bg-accent/10 rounded-full blur-3xl -z-10"></div>

      <h5 className="text-base sm:text-lg md:text-xl lg:text-[1.5rem] italic text-center">
        Hi, I am Gbolahan.
      </h5>
      <h1 className="text-2xl min-w-max sm:text-3xl md:text-4xl lg:text-5xl xl:text-[4rem] text-center px-4 leading-tight">
        <span className="block sm:inline max-w-screen">
          Transforming Your Ideas Into Beautiful
        </span>

        <span className="block text-accent font-family-georgia mt-2 sm:mt-0">
          Digital Experiences
        </span>
      </h1>
      <div className="flex flex-col sm:flex-row space-y-3 sm:space-y-0 sm:space-x-4 w-full max-w-md sm:max-w-none justify-center">
        <Link
          href="/contact"
          className="flex justify-center items-center space-x-2.5 text-sm sm:text-base px-4 sm:px-2.5 py-3 sm:py-4 border-[1px] border-accent rounded-[.9rem] bg-accent text-primary hover:bg-accent/70 font-medium hover:border-accent/70 transition-colors"
        >
          <span>Get in Touch</span>{" "}
          <ArrowRight size={18} className="sm:w-5 sm:h-5" />
        </Link>
        <Link
          href="/projects"
          className="flex justify-center items-center space-x-2.5 text-sm sm:text-base px-4 sm:px-2.5 py-3 sm:py-4 border-[1px] border-accent rounded-[.9rem] hover:bg-accent hover:text-primary transition-colors font-medium"
        >
          <span>View Projects</span>{" "}
          <ArrowRight size={18} className="sm:w-5 sm:h-5" />
        </Link>
      </div>

      {/* Diamond - Under CTA buttons */}
      <div className="relative mt-4 sm:mt-6 lg:mt-8">
        <Image
          src="/daimond.png"
          alt="Diamond decoration"
          width={111.75}
          height={111.75}
          className="opacity-80 w-16 h-16 sm:w-20 sm:h-20 md:w-24 md:h-24 lg:w-[111.75px] lg:h-[111.75px]"
        />
      </div>
    </section>
  );
};

export default HeroScreen;
