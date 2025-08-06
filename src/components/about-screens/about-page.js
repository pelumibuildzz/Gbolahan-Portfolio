import Image from "next/image";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faWhatsapp } from "@fortawesome/free-brands-svg-icons";
import { faEnvelope } from "@fortawesome/free-solid-svg-icons";
import Link from "next/link";
const AboutPage = () => {
  return (
    <section className="w-screen px-8 py-6 md:px-28 md:py-20">
      <h2 className="font-family-georgia text-center md:text-5xl text-2xl mb-6">
        ABOUT ME
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 space-y-8 md:space-y-0 md:space-x-7 w-full">
        <div>
          <Image
            src="/about-image.png"
            alt="About Us"
            width={1000}
            height={700}
            className="max-w-full"
          />
        </div>
        <div className="flex flex-col space-y-6">
          <div className="md:text-3xl text-lg text-secondary/60 text-justify leading-[200%]">
            I am a highly motivated and talented UI/UX designer passionate about
            creating user-centric and innovative product designs. I excel in
            crafting intuitive and user-friendly interfaces to address design
            challenges.  My expertise lies in conducting thorough UX research,
            pinpointing user pain points, and collaborating seamlessly with
            cross-functional teams. I am passionate about solving complex design
            problems to enhance the overall user experience. I possess good
            interpersonal and listening skills which enable me to connect well
            with co-workers and clients to deliver clean and usable designs. i
            have worked on landing pages for conversion, enterprise designs,
            mobile designs and Web3 products.
          </div>
          <div className="flex space-x-5 text-primary">
            <div className="px-[.6rem] py-4 bg-accent-light rounded-2xl w-[40vw] md:w-[20vw]">
              <Link
                href="https://wa.me/2349030000000"
                className="flex items-center justify-center space-x-4"
              >
                <FontAwesomeIcon icon={faWhatsapp} width={48} height={48} />
                <span className="font-medium text-lg md:text-2xl">
                  WhatsApp Me
                </span>
              </Link>
            </div>
            <div className="px-[.6rem] py-4 bg-accent-light rounded-2xl w-[40vw] md:w-[20vw]">
              <Link
                href="mailto:example@example.com"
                className="flex items-center justify-center space-x-4"
              >
                <FontAwesomeIcon icon={faEnvelope} width={48} height={48} />
                <span className="font-medium text-lg md:text-2xl">
                  Email Me
                </span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutPage;
