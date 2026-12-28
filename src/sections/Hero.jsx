import { useGSAP } from "@gsap/react";
import gsap from "gsap";

import Button from "../components/Button";
import ContourBackground from "../components/ContourBackground";
import HeroPortrait from "../components/HeroPortrait";
import { words } from "../constants";

const Hero = () => {
  useGSAP(() => {
    gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
      gsap.from(".hero-text h1 > span", {
        y: 50,
        opacity: 0,
        stagger: 0.2,
        duration: 1,
        ease: "power2.inOut",
      });
    });
  });

  return (
    <section id="hero" className="relative overflow-hidden">
      <ContourBackground />

      <div className="hero-layout">
        {/* LEFT: Hero Content */}
        <header className="flex flex-col justify-center w-full page-x">
          <div className="flex flex-col gap-5 md:gap-7">
            <div className="hero-text">
              <h1
                className="flex flex-col"
                aria-label="I build online stores, booking apps, dashboards and SaaS platforms from database to deployment"
              >
                <span>
                  I Build
                  <span className="slide">
                    <span className="wrapper">
                      {words.map((word, index) => (
                        <span
                          key={index}
                          className="flex items-center md:gap-3 gap-1 pb-2 whitespace-nowrap"
                        >
                          <img
                            src={word.imgPath}
                            alt=""
                            className="xl:size-12 md:size-10 size-7 md:p-2 p-1 rounded-full bg-soft"
                          />
                          <span>{word.text}</span>
                        </span>
                      ))}
                    </span>
                  </span>
                </span>
                <span>from Database</span>
                <span>to Deployment</span>
              </h1>
            </div>

            <p className="text-soft md:text-xl lg:text-lg xl:text-xl max-w-xl lg:max-w-md xl:max-w-xl relative z-10 pointer-events-none">
              I’m Zeinab Oudaimah, a full stack developer working with React,
              Next.js and Node.js.
            </p>

            <Button text="See My Work" className="w-60 md:w-80" target="work" />
          </div>
        </header>

        {/* RIGHT: Portrait */}
        <HeroPortrait />
      </div>
    </section>
  );
};

export default Hero;
