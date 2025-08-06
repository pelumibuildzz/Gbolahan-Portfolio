import React from "react";
import testimonials from "@/data/testimonial.json";
import TestimonialCard from "@/components/home-screens/testimonial-card";
import Image from "next/image";

const TestimonialScreen = () => {
  return (
    <section className="w-screen flex flex-col space-y-16 text-center justify-center my-28 relative">
      {/* Star SVG Elements */}
      <div className="absolute top-1 right-4/12 z-10">
        <Image
          src="/star.svg"
          alt="Star decoration"
          width={44}
          height={44}
          className="opacity-60"
        />
      </div>

      <div className="absolute top-2/12 right-3/12 transform -translate-y-1/2 z-10">
        <Image
          src="/star.svg"
          alt="Star decoration"
          width={44}
          height={44}
          className="opacity-60"
        />
      </div>

      <div className="absolute top-4/12 right-1/12 z-10">
        <Image
          src="/star.svg"
          alt="Star decoration"
          width={44}
          height={44}
          className="opacity-60"
        />
      </div>

      <div className="flex flex-col items-center space-y-4">
        <h2 className="font-medium px-2.5 py-3 text-lg rounded-[4px] bg-accent-2 w-fit text-primary">
          TESTIMONIALS
        </h2>
        <p className="font-medium text-2xl md:text-5xl">
          Hear about me from people I have worked with.
        </p>
      </div>
      <div className=" w-screen px-12 overflow-x-auto flex space-x-6">
        {testimonials.testimonials.map(
          ({ id, name, role, image, testimonial }) => (
            <TestimonialCard
              key={id}
              name={name}
              image={image}
              testimonial={testimonial}
              role={role}
            />
          )
        )}
      </div>
    </section>
  );
};

export default TestimonialScreen;
