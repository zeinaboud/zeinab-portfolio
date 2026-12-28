import { useEffect, useState } from "react";

// Tracks whether the element is on (or close to) the screen. Used to stop 3D
// scenes from rendering while they are scrolled out of view.
const useInView = (ref, rootMargin = "100px 0px") => {
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { rootMargin }
    );
    observer.observe(ref.current);

    return () => observer.disconnect();
  }, [ref, rootMargin]);

  return inView;
};

export default useInView;
