"use client";

import {
	createContext,
	useCallback,
	useContext,
	useSyncExternalStore,
	type ReactNode,
} from "react";
import { useHydrated } from "@/hooks/useHydrated";

type Theme = "light" | "dark";

interface ThemeContextValue {
	theme: Theme;
	toggleTheme: () => void;
	setTheme: (theme: Theme) => void;
	mounted: boolean;
}

const ThemeContext = createContext<ThemeContextValue | undefined>(undefined);

const themeListeners = new Set<() => void>();

const isValidTheme = (value: string | null): value is Theme => {
	return value === "light" || value === "dark";
};

const getClientThemeSnapshot = (): Theme => {
	if (typeof window === "undefined") return "light";
	if (document.documentElement.classList.contains("dark")) return "dark";
	const stored = localStorage.getItem("theme");
	if (isValidTheme(stored)) return stored;
	return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
};

const getServerThemeSnapshot = (): Theme => "light";

const subscribeTheme = (listener: () => void): (() => void) => {
	themeListeners.add(listener);
	const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");
	const handleExternalChange = () => {
		if (!isValidTheme(localStorage.getItem("theme"))) {
			applyThemeToDom(mediaQuery.matches ? "dark" : "light", false);
			listener();
		}
	};
	mediaQuery.addEventListener("change", handleExternalChange);
	window.addEventListener("storage", listener);

	return () => {
		themeListeners.delete(listener);
		mediaQuery.removeEventListener("change", handleExternalChange);
		window.removeEventListener("storage", listener);
	};
};

const applyThemeToDom = (nextTheme: Theme, disableTransitions: boolean): void => {
	const root = document.documentElement;
	if (disableTransitions) {
		root.setAttribute("data-theme-switching", "");
	}

	root.classList.toggle("dark", nextTheme === "dark");
	root.style.colorScheme = nextTheme;

	if (disableTransitions) {
		requestAnimationFrame(() => {
			requestAnimationFrame(() => {
				root.removeAttribute("data-theme-switching");
			});
		});
	}
};

export const ThemeProvider = ({ children }: { children: ReactNode }) => {
	const mounted = useHydrated();
	const theme = useSyncExternalStore(
		subscribeTheme,
		getClientThemeSnapshot,
		getServerThemeSnapshot
	);

	const setTheme = useCallback((nextTheme: Theme) => {
		localStorage.setItem("theme", nextTheme);
		applyThemeToDom(nextTheme, true);
		for (const listener of themeListeners) {
			listener();
		}
	}, []);

	const toggleTheme = useCallback(() => {
		const current = getClientThemeSnapshot();
		setTheme(current === "light" ? "dark" : "light");
	}, [setTheme]);

	return (
		<ThemeContext.Provider value={{ theme, toggleTheme, setTheme, mounted }}>
			{children}
		</ThemeContext.Provider>
	);
};

export const useTheme = (): ThemeContextValue => {
	const context = useContext(ThemeContext);
	if (!context) {
		throw new Error("useTheme must be used within ThemeProvider");
	}
	return context;
};
