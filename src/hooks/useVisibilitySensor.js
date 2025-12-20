import { useEffect, useRef, useState } from "react";

const useVisibilitySensor = (onChange, options = {}) => {
	const ref = useRef();
	const [hasTriggered, setHasTriggered] = useState(false);

	useEffect(() => {
		const element = ref.current;
		if (!element || hasTriggered) return;

		const observer = new IntersectionObserver(
			([entry]) => {
				if (entry.isIntersecting && !hasTriggered && onChange) {
					onChange();
					setHasTriggered(true);
					observer.disconnect();
				}
			},
			{
				threshold: options.threshold || 0,
				rootMargin: options.rootMargin || "0px",
			},
		);

		observer.observe(element);

		return () => {
			observer.disconnect();
		};
	}, [onChange, options.threshold, options.rootMargin, hasTriggered]);

	return ref;
};

export default useVisibilitySensor;