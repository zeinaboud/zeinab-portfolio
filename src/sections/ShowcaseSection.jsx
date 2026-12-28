import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

import { tiltCards } from "../components/tiltCards";
import { projects } from "../constants/projects";

gsap.registerPlugin(ScrollTrigger);

const MOBILE_COUNT = 2; // projects shown on small screens before "View more"

const ProjectCard = ({ project }) => (
  <article className="project-card">
    {/* Same link as "Visit site" below, so keyboards and screen readers skip it */}
    <a
      href={project.live ?? project.repo}
      target="_blank"
      rel="noopener noreferrer"
      tabIndex={-1}
      aria-hidden="true"
      className="project-image"
      style={{ backgroundColor: project.background }}
    >
      <img
        loading="lazy"
        src={project.image}
        alt=""
        className={project.background ? "object-contain" : "object-cover"}
      />
    </a>

    <h3 className="mt-5 md:mt-6 text-xl md:text-2xl font-semibold">{project.title}</h3>
    <p className="mt-3 text-soft">{project.description}</p>

    <div className="mt-auto">
      <ul className="pt-5 flex flex-wrap gap-x-3 gap-y-1 text-sm text-accent">
        {project.tech.map((name) => (
          <li key={name}>#{name.replaceAll(" ", "")}</li>
        ))}
      </ul>

      <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2">
        {project.live && (
          <a
            href={project.live}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Visit ${project.title}`}
            className="px-5 py-2.5 rounded-lg bg-accent text-page font-semibold hover:bg-white transition-colors duration-300"
          >
            Visit site
          </a>
        )}
        {project.repo && (
          <a
            href={project.repo}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`View the code of ${project.title}`}
            className="py-2.5 text-white underline underline-offset-4 decoration-accent hover:text-accent transition-colors duration-300"
          >
            View code
          </a>
        )}
      </div>
    </div>
  </article>
);

const ShowcaseSection = () => {
  const sectionRef = useRef(null);
  const [showAll, setShowAll] = useState(false);

  // The page gets taller, so the scroll animations below need new positions
  useEffect(() => {
    if (showAll) ScrollTrigger.refresh();
  }, [showAll]);

  useGSAP(
    () => {
      const media = gsap.matchMedia();

      // Cards come in one after the other
      media.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(".project-slot", {
          y: 60,
          opacity: 0,
          duration: 0.8,
          ease: "power3.out",
          stagger: 0.15,
          scrollTrigger: { trigger: ".project-list", start: "top 80%" },
        });
      });

      media.add(
        "(hover: hover) and (prefers-reduced-motion: no-preference)",
        () => tiltCards(gsap.utils.toArray(".project-card"), 8)
      );
    },
    { scope: sectionRef }
  );

  return (
    <section id="work" ref={sectionRef} className="page-section">
      <h2 className="section-title">Projects</h2>

      <ul className="project-list">
        {projects.map((project, index) => (
          <li
            key={project.title}
            className={`project-slot ${
              !showAll && index >= MOBILE_COUNT ? "max-lg:hidden" : ""
            }`}
          >
            <ProjectCard project={project} />
          </li>
        ))}
      </ul>

      {!showAll && projects.length > MOBILE_COUNT && (
        <button
          type="button"
          onClick={() => setShowAll(true)}
          className="lg:hidden mt-6 w-full py-4 rounded-lg border border-accent text-white font-semibold cursor-pointer hover:bg-accent hover:text-page transition-colors duration-300"
        >
          View more projects
        </button>
      )}
    </section>
  );
};

export default ShowcaseSection;
