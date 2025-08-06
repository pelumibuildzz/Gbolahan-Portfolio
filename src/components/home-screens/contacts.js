import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faWhatsapp } from "@fortawesome/free-brands-svg-icons";
import { faEnvelope } from "@fortawesome/free-solid-svg-icons";
const Contacts = () => {
  return (
    <section className="w-screen px-6 py-3 md:px-52 md:py-32 flex flex-col items-center justify-center text-center space-y-6 bg-[url('/contactbg.png')] bg-cover bg-right-top">
      <h2 className="font-family-georgia md:text-[40px] text-3xl">
        Lets Create Magic
      </h2>
      <p className="font-medium text-lg md:text-2xl">
        Do you have a project in mind. Get in touch and let’s transform your
        ideas into beautiful interfaces.
      </p>
      <div className="text-primary flex flex-row space-x-5 min-w-max">
        <div className="px-[.6rem] py-4 bg-accent-light rounded-2xl w-[40vw] md:w-[20vw]">
          <Link
            href="https://wa.me/2349030000000"
            className="flex items-center justify-center space-x-4"
          >
            <FontAwesomeIcon icon={faWhatsapp} width={48} height={48} />
            <span className="font-medium text-lg md:text-2xl">WhatsApp Me</span>
          </Link>
        </div>
        <div className="px-[.6rem] py-4 bg-accent-light rounded-2xl w-[40vw] md:w-[20vw]">
          <Link
            href="mailto:example@example.com"
            className="flex items-center justify-center space-x-4"
          >
            <FontAwesomeIcon icon={faEnvelope} width={48} height={48} />
            <span className="font-medium text-lg md:text-2xl">Email Me</span>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Contacts;
