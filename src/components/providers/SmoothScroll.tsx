"use client";

import { createContext, useCallback, useContext, type ReactNode } from "react";

interface SmoothScrollContextValue {
	scrollToSection: (selector: string, offset?: number) => void;
}

const SmoothScrollContext = createContext<SmoothScrollContextValue>({
	scrollToSection: () => undefined,
});

export const useSmoothScroll = (): SmoothScrollContextValue => {
	return useContext(SmoothScrollContext);
};

export const SmoothScrollProvider = ({ children }: { children: ReactNode }) => {
	const scrollToSection = useCallback((selector: string, offset: number = -88) => {
		const target = document.querySelector<HTMLElement>(selector);
		if (!target) return;

		const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
		const top = target.getBoundingClientRect().top + window.scrollY + offset;

		window.scrollTo({
			top,
			behavior: prefersReduced ? "instant" : "smooth",
		});

		if (selector.startsWith("#")) {
			window.history.pushState(null, "", selector);
		}
	}, []);

	return (
		<SmoothScrollContext.Provider value={{ scrollToSection }}>
			{children}
		</SmoothScrollContext.Provider>
	);
};
