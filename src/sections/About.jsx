import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

import IsoIcon from "../components/IsoIcon";
import { tiltCards } from "../components/tiltCards";
import { about } from "../constants";

gsap.registerPlugin(ScrollTrigger);

const About = () => {
  const cardsRef = useRef(null);

  useGSAP(
    () => {
      const media = gsap.matchMedia();

      // Cards slide in one after the other
      media.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(".about-card-slot", {
          x: -80,
          opacity: 0,
          duration: 0.8,
          ease: "power3.out",
          stagger: 0.15,
          scrollTrigger: { trigger: cardsRef.current, start: "top 80%" },
        });
      });

      // Cards tilt towards the cursor
      media.add(
        "(hover: hover) and (prefers-reduced-motion: no-preference)",
        () => tiltCards(gsap.utils.toArray(".about-card"))
      );
    },
    { scope: cardsRef }
  );

  return (
    <section id="about" className="page-section">
      <h2 className="section-title">About</h2>
      <p className="mt-4 md:mt-6 max-w-4xl text-base md:text-lg lg:text-xl leading-relaxed md:leading-relaxed lg:leading-relaxed text-soft">
        {about.statement}
      </p>

      <ul
        ref={cardsRef}
        className="section-content grid sm:grid-cols-2 xl:grid-cols-4 gap-4 md:gap-6 lg:gap-7"
      >
        {about.cards.map(({ icon, title, tech }) => (
          <li key={title} className="about-card-slot">
            <div className="about-card">
              <IsoIcon name={icon} className="size-20 md:size-24 xl:size-28 flex-none" />
              <div>
                <h3 className="text-xl md:text-2xl font-semibold">{title}</h3>
                <p className="mt-1 md:mt-2 text-soft/80">{tech}</p>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
};

export default About;
