import { useEffect, useRef } from "react";

const unlockScroll = (): void => {
	const currentCount = Number.parseInt(
		document.body.getAttribute("data-scroll-lock-count") || "0",
		10
	);

	if (currentCount <= 0) return;

	const newCount = currentCount - 1;
	document.body.setAttribute("data-scroll-lock-count", newCount.toString());

	if (newCount === 0) {
		const scrollY = Number.parseInt(
			document.body.getAttribute("data-scroll-position") || "0",
			10
		);
		document.body.removeAttribute("data-scroll-position");

		document.body.style.position = "";
		document.body.style.top = "";
		document.body.style.width = "";
		document.body.style.overflow = "";

		window.scrollTo({
			top: scrollY,
			left: 0,
			behavior: "instant",
		});
	}
};

export const useScrollLock = (isLocked: boolean): void => {
	const wasLockedRef = useRef(false);

	useEffect(() => {
		if (isLocked && !wasLockedRef.current) {
			wasLockedRef.current = true;

			const currentCount = Number.parseInt(
				document.body.getAttribute("data-scroll-lock-count") || "0",
				10
			);
			document.body.setAttribute("data-scroll-lock-count", (currentCount + 1).toString());

			if (currentCount === 0) {
				const scrollY = window.scrollY;
				document.body.setAttribute("data-scroll-position", scrollY.toString());
				document.body.style.position = "fixed";
				document.body.style.top = `-${scrollY}px`;
				document.body.style.width = "100%";
				document.body.style.overflow = "hidden";
			}
		} else if (!isLocked && wasLockedRef.current) {
			wasLockedRef.current = false;
			unlockScroll();
		}

		return () => {
			if (wasLockedRef.current) {
				wasLockedRef.current = false;
				unlockScroll();
			}
		};
	}, [isLocked]);
};
