import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

import { expCards } from "../constants";

gsap.registerPlugin(ScrollTrigger);

const Experience = () => {
  const listRef = useRef(null);

  useGSAP(
    () => {
      const media = gsap.matchMedia();

      media.add(
        {
          wide: "(min-width: 1024px)",
          motion: "(prefers-reduced-motion: no-preference)",
        },
        ({ conditions }) => {
          if (!conditions.motion) return;

          // The line draws itself as the section scrolls past
          // (clipped rather than scaled, so the colours stay in place)
          gsap.fromTo(".exp-line-fill", { clipPath: "inset(0% 0% 100% 0%)" }, {
            clipPath: "inset(0% 0% 0% 0%)",
            ease: "none",
            scrollTrigger: {
              trigger: listRef.current,
              start: "top 60%",
              end: "bottom 60%",
              scrub: true,
            },
          });

          // Each card comes in from its own side (from below on small screens)
          gsap.utils.toArray(".exp-item").forEach((item, index) => {
            const fromSide = index % 2 === 0 ? -80 : 80;
            gsap
              .timeline({
                defaults: { duration: 0.7, ease: "power3.out" },
                scrollTrigger: { trigger: item, start: "top 80%" },
              })
              .from(item.querySelector(".exp-node"), {
                scale: 0,
                duration: 0.5,
                ease: "back.out(2)",
              })
              .from(
                item.querySelector(".exp-card"),
                conditions.wide
                  ? { x: fromSide, opacity: 0 }
                  : { y: 40, opacity: 0 },
                "<0.1"
              )
              .from(item.querySelector(".exp-date"), { opacity: 0 }, "<0.2");
          });
        }
      );
    },
    { scope: listRef }
  );

  return (
    <section id="experience" className="page-section">
      <h2 className="section-title">Work Experience</h2>

      <div ref={listRef} className="relative section-content">
        <div className="exp-line" aria-hidden="true">
          <div className="exp-line-fill" />
        </div>

        <ol className="space-y-6 md:space-y-10 lg:space-y-12">
          {expCards.map((job, index) => {
            const onLeft = index % 2 === 0;
            const period = `${job.start} – ${job.end}`;

            return (
              <li
                key={job.company}
                className="exp-item relative pl-14 md:pl-20 lg:pl-0 lg:grid lg:grid-cols-2 lg:gap-x-28 xl:gap-x-32"
              >
                <span className="exp-node" aria-hidden="true">
                  {job.initial}
                </span>

                <article
                  className={`exp-card ${
                    onLeft ? "exp-card-left" : "exp-card-right lg:col-start-2"
                  }`}
                >
                  <p className="lg:hidden mb-2 text-sm text-accent">{period}</p>
                  <h3 className="text-xl md:text-2xl font-semibold">
                    {job.title}
                  </h3>
                  <p className="mt-1 text-soft/80">
                    {job.company} · {job.location}
                  </p>
                  <ul className="mt-5 ms-5 list-disc space-y-2.5 marker:text-accent text-soft leading-relaxed">
                    {job.highlights.map((highlight) => (
                      <li key={highlight}>{highlight}</li>
                    ))}
                  </ul>
                </article>

                {/* On wide screens the dates sit across the line from the card */}
                <p
                  className={`exp-date hidden lg:block row-start-1 pt-4 text-lg text-soft/80 ${
                    onLeft ? "col-start-2" : "col-start-1 text-right"
                  }`}
                >
                  {period}
                </p>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
};

export default Experience;
