import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";

const HeroPortrait = () => {
  const ref = useRef(null);

  // Lean slightly towards the cursor
  useGSAP(() => {
    const media = gsap.matchMedia();
    media.add(
      "(hover: hover) and (prefers-reduced-motion: no-preference)",
      () => {
        gsap.set(ref.current, { transformPerspective: 900 });
        const options = { duration: 0.9, ease: "power3.out" };
        const x = gsap.quickTo(ref.current, "x", options);
        const y = gsap.quickTo(ref.current, "y", options);
        const rotationX = gsap.quickTo(ref.current, "rotationX", options);
        const rotationY = gsap.quickTo(ref.current, "rotationY", options);

        const onPointerMove = (e) => {
          const dx = (e.clientX / window.innerWidth) * 2 - 1;
          const dy = (e.clientY / window.innerHeight) * 2 - 1;
          x(dx * 16);
          y(dy * 8);
          rotationY(dx * 5);
          rotationX(dy * -3);
        };
        window.addEventListener("pointermove", onPointerMove);
        return () => window.removeEventListener("pointermove", onPointerMove);
      }
    );
  });

  return (
    <img
      ref={ref}
      src="/images/portrait.webp"
      width={734}
      height={864}
      alt="Zeinab Oudaimah"
      fetchPriority="high"
      className="hero-portrait"
    />
  );
};

export default HeroPortrait;
