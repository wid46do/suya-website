"use client";

import Hero from "../Hero";
import Title from "../Title";
import About from "../About";
import Services from "../Services";
import { usePathname } from "next/navigation";
import Link from "next/link";

const Jumbotron = () => {
  const pathName = usePathname();
  const locale = pathName?.split("/")[1] || "en";

  return (
    <>
      <Hero />

      <div className="h-screen w-full bg-[url('@images/white-wooden-door.png')] bg-cover bg-center bg-fixed">
        <div className="flex h-full items-center justify-center">
          <Title />
        </div>
      </div>

      <About />

      {/* <div className="h-screen w-full bg-[url('@images/bg-section4.png')] bg-cover bg-center bg-fixed">
        <div className="flex flex-col gap-6 h-full items-center justify-center px-4 md:px-40 py-12 md:py-24 text-center bg-black/35">
          <p className="text-[60px] font-extralight text-[#E3C692]">About Us</p>
          <p className="text-white">
            Suya is a custom furniture specialist offering timeless elegance in
            every piece. Our focus on bespoke designs and premium materials
            ensures each piece is a unique expression of refined beauty.{" "}
          </p>
          <p className="text-white">
            From doors and frame to complete furnishings, Suya provides
            personalized solutions that enhance your living space and reflecting
            lifestyle. Catering to both individual and large-scale projects, we
            ensure every piece is crafted with meticulous attention to detail
            and quality.
          </p>
          <Link href={`/${locale}/about`}>
            <button className="cursor-pointer border-[#E3C692] border-4 text-[#E3C692] py-2 px-6">
              Learn More
            </button>
          </Link>
        </div>
      </div> */}
      <div className="h-screen w-full bg-cover bg-center bg-fixed">
        <div className="relative h-screen w-full overflow-hidden">
          <iframe
            className="pointer-events-none absolute left-1/2 top-1/2 h-[56.25vw] min-h-full w-[177.78vh] min-w-full -translate-x-1/2 -translate-y-1/2"
            src="https://www.youtube.com/embed/yyQO2T2dIQI?autoplay=1&mute=1&loop=1&playlist=yyQO2T2dIQI&controls=0&playsinline=1&rel=0&cc_load_policy=0"
            title="Background Video"
            frameBorder={0}
            allow="autoplay; fullscreen"
            allowFullScreen
          />

          {/* Overlay */}
          <div className="absolute inset-0 bg-black/35" />

          {/* Content */}
          <div className="relative z-10 flex h-full flex-col items-center justify-center gap-6 px-4 py-12 text-center md:px-40 md:py-24">
            <p className="text-[60px] font-extralight text-[#E3C692]">
              About Us
            </p>

            <p className="text-white">
              Suya is a custom furniture specialist offering timeless elegance
              in every piece. Our focus on bespoke designs and premium materials
              ensures each piece is a unique expression of refined beauty.
            </p>

            <p className="text-white">
              From doors and frame to complete furnishings, Suya provides
              personalized solutions that enhance your living space and
              reflecting lifestyle. Catering to both individual and large-scale
              projects, we ensure every piece is crafted with meticulous
              attention to detail and quality.
            </p>

            <Link href={`/${locale}/about`}>
              <button className="cursor-pointer border-4 border-[#E3C692] px-6 py-2 text-[#E3C692]">
                Learn More
              </button>
            </Link>
          </div>
        </div>
      </div>

      <Services />
    </>
  );
};

export default Jumbotron;
