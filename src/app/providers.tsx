"use client";

import type { ReactNode } from "react";
import { ThemeProvider } from "@/components/providers/ThemeProvider";
import { CartProvider } from "@/components/cart/CartContext";
import { SmoothScrollProvider } from "@/components/providers/SmoothScroll";

export const AppProviders = ({ children }: { children: ReactNode }) => {
	return (
		<ThemeProvider>
			<SmoothScrollProvider>
				<CartProvider>{children}</CartProvider>
			</SmoothScrollProvider>
		</ThemeProvider>
	);
};
