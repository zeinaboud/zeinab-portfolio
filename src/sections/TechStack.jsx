import { lazy, useEffect, useState } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";

import TitleHeader from "../components/TitleHeader";
import LazyMount from "../components/LazyMount";
import { techStackIcons } from "../constants";

const TechIcon3D = lazy(() => import("../components/TechIcon3D"));

// Phones only allow a handful of live 3D canvases at once, so the 3D logos are
// for large screens and smaller ones get a picture of each logo instead.
const LARGE_SCREEN = "(min-width: 1024px)";

const TechStack = () => {
  const [use3D, setUse3D] = useState(
    () => window.matchMedia(LARGE_SCREEN).matches
  );

  useEffect(() => {
    const query = window.matchMedia(LARGE_SCREEN);
    const onChange = () => setUse3D(query.matches);
    query.addEventListener("change", onChange);
    return () => query.removeEventListener("change", onChange);
  }, []);

  // Cards come in one after the other
  useGSAP(() => {
    gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
      gsap.from(".tech-card", {
        y: 50,
        opacity: 0,
        duration: 1,
        ease: "power2.inOut",
        stagger: 0.2,
        scrollTrigger: { trigger: "#skills", start: "top center" },
      });
    });
  }, []);

  return (
    <section id="skills" className="page-section">
      <div>
        <TitleHeader
          title="How I Can Contribute & My Key Skills"
          sub="🤝 What I Bring to the Table"
        />
        <div className="tech-grid">
          {techStackIcons.map((techStackIcon, index) => (
            <div
              key={techStackIcon.name}
              className="card-border tech-card overflow-hidden group lg:rounded-full rounded-2xl"
            >
              <div className="tech-card-animated-bg" />
              <div className="tech-card-content">
                <div className="tech-icon-wrapper">
                  {use3D ? (
                    <LazyMount delay={index * 250}>
                      <TechIcon3D model={techStackIcon} />
                    </LazyMount>
                  ) : (
                    <img
                      src={techStackIcon.imgPath}
                      alt=""
                      width="256"
                      height="256"
                      loading="lazy"
                      className="tech-icon-image"
                      style={{ animationDelay: `${index * -0.6}s` }}
                    />
                  )}
                </div>
                <div className="px-2 w-full">
                  <p>{techStackIcon.name}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TechStack;
