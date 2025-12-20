import { useEffect, useState } from "react";

export default function useOnScreen(ref, options = {}) {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const element = ref.current;

    // Guard for StrictMode + unmounts
    if (!element || !(element instanceof Element)) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting);
      },
      options
    );

    observer.observe(element);

    return () => {
      if (element instanceof Element) {
        observer.unobserve(element);
      }
    };
  }, [ref, options]);

  return isVisible;
}