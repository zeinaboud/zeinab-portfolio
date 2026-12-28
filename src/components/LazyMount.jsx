import { Suspense, useEffect, useRef, useState } from "react";

// Mounts its children only once they are about to scroll into view, so heavy
// content (3D scenes) doesn't compete with the first paint of the page.
// Use `delay` (ms) to stagger siblings so they don't all start in one frame.
const LazyMount = ({ children, rootMargin = "600px 0px", delay = 0 }) => {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    let timer;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          timer = setTimeout(() => setVisible(true), delay);
          observer.disconnect();
        }
      },
      { rootMargin }
    );
    observer.observe(ref.current);

    return () => {
      clearTimeout(timer);
      observer.disconnect();
    };
  }, [rootMargin, delay]);

  return (
    <div ref={ref} className="w-full h-full">
      {visible && <Suspense fallback={null}>{children}</Suspense>}
    </div>
  );
};

export default LazyMount;
