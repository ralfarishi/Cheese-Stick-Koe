import { useEffect, useRef, type RefObject } from "react";

const FOCUSABLE_SELECTOR = [
	"a[href]",
	"button:not([disabled])",
	"textarea:not([disabled])",
	"input:not([disabled])",
	"select:not([disabled])",
	'[tabindex]:not([tabindex="-1"])',
].join(", ");

export const useDialogA11y = (
	isOpen: boolean,
	onClose: () => void,
	containerRef: RefObject<HTMLElement | null>
): void => {
	const onCloseRef = useRef(onClose);

	useEffect(() => {
		onCloseRef.current = onClose;
	}, [onClose]);

	useEffect(() => {
		if (!isOpen) return;

		const previouslyFocused =
			document.activeElement instanceof HTMLElement ? document.activeElement : null;

		const container = containerRef.current;
		if (container) {
			const firstFocusable = container.querySelector<HTMLElement>(FOCUSABLE_SELECTOR);
			(firstFocusable ?? container).focus({ preventScroll: true });
		}

		const handleKeyDown = (event: KeyboardEvent) => {
			if (event.key === "Escape") {
				event.preventDefault();
				event.stopPropagation();
				onCloseRef.current();
				return;
			}

			if (event.key !== "Tab" || !containerRef.current) return;

			const focusable = Array.from(
				containerRef.current.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)
			).filter((el) => el.offsetParent !== null);

			if (focusable.length === 0) {
				event.preventDefault();
				return;
			}

			const first = focusable[0];
			const last = focusable[focusable.length - 1];

			if (event.shiftKey && document.activeElement === first) {
				event.preventDefault();
				last.focus();
			} else if (!event.shiftKey && document.activeElement === last) {
				event.preventDefault();
				first.focus();
			}
		};

		document.addEventListener("keydown", handleKeyDown);
		return () => {
			document.removeEventListener("keydown", handleKeyDown);
			if (previouslyFocused && document.contains(previouslyFocused)) {
				previouslyFocused.focus({ preventScroll: true });
			}
		};
	}, [isOpen, containerRef]);
};
