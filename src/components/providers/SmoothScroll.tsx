"use client";

import {
	createContext,
	useCallback,
	useContext,
	useEffect,
	useRef,
	type ReactNode,
} from "react";
import Lenis from "lenis";
import { MotionConfig } from "framer-motion";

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
	const lenisRef = useRef<Lenis | null>(null);

	useEffect(() => {
		const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
		if (mediaQuery.matches) return;

		const lenis = new Lenis({
			lerp: 0.09,
			wheelMultiplier: 1.05,
			gestureOrientation: "vertical",
			smoothWheel: true,
		});
		lenisRef.current = lenis;

		let rafId = 0;
		const onFrame = (time: number) => {
			lenis.raf(time);
			rafId = requestAnimationFrame(onFrame);
		};
		rafId = requestAnimationFrame(onFrame);

		const handleMotionPreferenceChange = (event: MediaQueryListEvent) => {
			if (event.matches) {
				cancelAnimationFrame(rafId);
				lenis.destroy();
				lenisRef.current = null;
			}
		};
		mediaQuery.addEventListener("change", handleMotionPreferenceChange);

		return () => {
			mediaQuery.removeEventListener("change", handleMotionPreferenceChange);
			cancelAnimationFrame(rafId);
			lenis.destroy();
			lenisRef.current = null;
		};
	}, []);

	const scrollToSection = useCallback((selector: string, offset: number = -88) => {
		const target = document.querySelector<HTMLElement>(selector);
		if (!target) return;

		const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

		if (lenisRef.current && !prefersReduced) {
			lenisRef.current.scrollTo(target, {
				offset,
				duration: 0.9,
			});
		} else {
			const top = target.getBoundingClientRect().top + window.scrollY + offset;
			window.scrollTo({
				top,
				behavior: prefersReduced ? "instant" : "smooth",
			});
		}

		if (selector.startsWith("#")) {
			window.history.pushState(null, "", selector);
		}
	}, []);

	return (
		<MotionConfig reducedMotion="user">
			<SmoothScrollContext.Provider value={{ scrollToSection }}>
				{children}
			</SmoothScrollContext.Provider>
		</MotionConfig>
	);
};
