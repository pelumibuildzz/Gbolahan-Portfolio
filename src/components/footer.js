import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
const Footer = () => {
  return (
    <footer className="py-9 px-6 md:px-24 bg-footer flex flex-col w-screen ">
      <div className="flex justify-between mt-6">
        <div>
          <Image src="/logo.png" alt="Logo" width={60} height={60} />
        </div>
        <div>
          <ul className="flex flex-col md:flex-row md:space-x-6 space-y-2 md:space-y-0 text-sm text-secondary/60 md:text-lg font-medium">
            <li className="p-2.5">
              <Link href="/">Home</Link>
            </li>
            <li className="p-2.5">
              <Link href="/web3">Web3</Link>
            </li>
            <li className="p-2.5">
              <Link href="/mobile">Mobile</Link>
            </li>
            <li className="p-2.5">
              <Link href="/testimonial">Testimonial</Link>
            </li>
            <li className="p-2.5">
              <Link href="/about">About</Link>
            </li>
          </ul>
        </div>
      </div>
      <div className="w-full text-right mb-16">
        <Link
          href="mailto:example@example.com"
          className="text-secondary text-sm md:text-lg font-medium mt-4 "
        >
          Email: example@example.com
          <ArrowUpRight size={16} className="inline ml-1 text-accent" />
        </Link>
      </div>
      <div className="w-full flex justify-center">
        <Image src="/logo.png" alt="Logo" width={60} height={60} />
      </div>
    </footer>
  );
};

export default Footer;
