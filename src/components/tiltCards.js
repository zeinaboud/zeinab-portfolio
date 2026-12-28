import { gsap } from "gsap";

// Makes cards lean towards the cursor. Each card needs a parent of the same
// size, which is what gets measured because it doesn't move with the tilt.
// Returns a function that removes the effect.
export const tiltCards = (cards, maxTilt = 12) => {
  const cleanups = cards.map((card) => {
    gsap.set(card, { transformPerspective: 800 });
    const options = { duration: 0.5, ease: "power2.out" };
    const rotationX = gsap.quickTo(card, "rotationX", options);
    const rotationY = gsap.quickTo(card, "rotationY", options);

    const slot = card.parentElement;
    const onMove = (e) => {
      const r = slot.getBoundingClientRect();
      rotationY(((e.clientX - r.left) / r.width - 0.5) * 2 * maxTilt);
      rotationX(((e.clientY - r.top) / r.height - 0.5) * -2 * maxTilt);
    };
    const onLeave = () => {
      rotationX(0);
      rotationY(0);
    };
    slot.addEventListener("pointermove", onMove);
    slot.addEventListener("pointerleave", onLeave);
    return () => {
      slot.removeEventListener("pointermove", onMove);
      slot.removeEventListener("pointerleave", onLeave);
    };
  });
  return () => cleanups.forEach((cleanup) => cleanup());
};
