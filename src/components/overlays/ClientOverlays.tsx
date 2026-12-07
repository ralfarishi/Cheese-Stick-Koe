"use client";

import dynamic from "next/dynamic";

const HalalModal = dynamic(() => import("./HalalModal"), { ssr: false });
const WhatsappFloating = dynamic(() => import("./WhatsappFloating"), {
	ssr: false,
});
const CartDrawer = dynamic(
	() => import("@/components/cart/CartDrawer").then((mod) => mod.CartDrawer),
	{ ssr: false }
);

export const ClientOverlays = () => {
	return (
		<>
			<HalalModal />
			<WhatsappFloating />
			<CartDrawer />
		</>
	);
};
