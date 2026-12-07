"use client";

import { ShoppingCart } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { useHydrated } from "@/hooks/useHydrated";
import { Button } from "@/components/ui/Button";
import { useCart } from "./CartContext";

export const CartButton = () => {
	const { cart, totalItems, setIsOpen } = useCart();
	const mounted = useHydrated();

	const label =
		mounted && totalItems > 0
			? `Buka keranjang belanja, ${cart.length} macam menu (${totalItems} item)`
			: "Buka keranjang belanja";

	return (
		<div className="relative">
			<Button
				variant="ghost"
				size="icon"
				onClick={() => setIsOpen(true)}
				className="relative rounded-xl"
				aria-label={label}
			>
				<ShoppingCart className="h-5 w-5" />
			</Button>
			<AnimatePresence>
				{mounted && totalItems > 0 && (
					<motion.span
						key={totalItems}
						initial={{ scale: 0.9, opacity: 0 }}
						animate={{ scale: 1, opacity: 1 }}
						exit={{ scale: 0.92, opacity: 0 }}
						transition={{ duration: 0.16, ease: [0.23, 1, 0.32, 1] }}
						className="pointer-events-none absolute -top-1 -right-1 z-[60] flex h-5 min-w-5 items-center justify-center rounded-full bg-danger px-1 text-[11px] font-bold text-danger-foreground shadow-sm"
					>
						{totalItems}
					</motion.span>
				)}
			</AnimatePresence>
		</div>
	);
};
