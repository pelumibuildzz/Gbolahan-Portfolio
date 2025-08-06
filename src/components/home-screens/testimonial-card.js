import Image from "next/image";
import { faStar } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
const TestimonialCard = ({ name, image, testimonial, role }) => {
  return (
    <div className="flex flex-col px-5 py-8 border-secondary/40 border-[.3px] text-left space-y-8 rounded-[12px] md:w-[370px] w-[300px] h-[280px] md:h-[320px] bg-primary min-w-fit">
      {/* 5 Star Icons from fontawesome */}
      <div>
        <FontAwesomeIcon
          icon={faStar}
          width={19}
          className="text-accent-light inline"
        />
        <FontAwesomeIcon
          icon={faStar}
          width={19}
          className="text-accent-light inline"
        />
        <FontAwesomeIcon
          icon={faStar}
          width={19}
          className="text-accent-light inline"
        />
        <FontAwesomeIcon
          icon={faStar}
          width={19}
          className="text-accent-light inline"
        />
        <FontAwesomeIcon
          icon={faStar}
          width={19}
          className="text-accent-light inline"
        />
      </div>
      <div className="text-[14px] md:text-lg text-secondary/50">
        <p className="text-sm italic">{testimonial}</p>
      </div>
      <div className="flex space-x-4 mt-auto">
        <Image
          src={image}
          alt={name}
          width={24}
          height={24}
          className="rounded-full"
        />
        <div className="flex flex-col">
          <h3 className="font-medium text-[14px] md:text-lg">{name}</h3>
          <h4 className="text-[12px] md:text-[14px] text-secondary/60 ">
            {role}
          </h4>
        </div>
      </div>
    </div>
  );
};

export default TestimonialCard;
