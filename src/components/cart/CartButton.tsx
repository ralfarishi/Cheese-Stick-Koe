"use client";

import { ShoppingCart } from "lucide-react";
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
			{mounted && totalItems > 0 && (
				<span
					key={totalItems}
					className="pointer-events-none absolute -top-1 -right-1 z-[60] flex h-5 min-w-5 items-center justify-center rounded-full bg-danger px-1 text-[11px] font-bold text-danger-foreground shadow-sm animate-in fade-in-0 zoom-in-90 duration-150"
				>
					{totalItems}
				</span>
			)}
		</div>
	);
};
