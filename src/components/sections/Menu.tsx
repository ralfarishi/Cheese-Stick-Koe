"use client";

import dynamic from "next/dynamic";
import { useState, type KeyboardEvent } from "react";
import { Cake, Cookie, TrendingUp } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { MENU_DATA, MENU_TABS, type MenuTabId } from "@/data/menu";
import { MenuItem } from "./MenuItem";
import type { LightboxSlide } from "@/components/ui/ImageLightbox";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

const ImageLightbox = dynamic(() => import("@/components/ui/ImageLightbox"), {
	ssr: false,
});

const TAB_ICONS: Record<MenuTabId, typeof TrendingUp> = {
	popular: TrendingUp,
	cakes: Cake,
	snacks: Cookie,
};

export const Menu = () => {
	const [activeTab, setActiveTab] = useState<MenuTabId>("popular");
	const [previewSlide, setPreviewSlide] = useState<LightboxSlide | null>(null);

	const handleTabKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
		if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
		event.preventDefault();
		const direction = event.key === "ArrowRight" ? 1 : -1;
		const nextIndex = (index + direction + MENU_TABS.length) % MENU_TABS.length;
		const nextTab = MENU_TABS[nextIndex];
		setActiveTab(nextTab.id);
		document.getElementById(`menu-tab-${nextTab.id}`)?.focus();
	};

	return (
		<section id="menu" className="relative overflow-hidden bg-surface py-20 lg:py-28">
			<div className="container-custom relative z-10">
				<div className="mx-auto mb-12 max-w-2xl text-center">
					<p className="mb-2 text-sm font-bold tracking-wide text-primary">
						Daftar menu
					</p>
					<h2 className="mb-4 text-3xl font-bold sm:text-4xl lg:text-5xl">
						Pilih camilan dan <span className="text-primary">kue kesukaanmu</span>
					</h2>
					<p className="text-base leading-relaxed text-muted-foreground sm:text-lg">
						Tambahkan menu yang kamu mau ke keranjang, lalu kirim pesanan langsung
						lewat WhatsApp.
					</p>
				</div>

				<div
					role="tablist"
					aria-label="Kategori menu"
					className="mb-12 flex flex-wrap justify-center gap-3"
				>
					{MENU_TABS.map((tab, index) => {
						const Icon = TAB_ICONS[tab.id];
						const isActive = activeTab === tab.id;
						return (
							<Button
								key={tab.id}
								id={`menu-tab-${tab.id}`}
								role="tab"
								aria-selected={isActive}
								aria-controls={`menu-panel-${tab.id}`}
								tabIndex={isActive ? 0 : -1}
								onClick={() => setActiveTab(tab.id)}
								onKeyDown={(e) => handleTabKeyDown(e, index)}
								variant={isActive ? "primary" : "secondary"}
								className={cn(
									"h-12 rounded-2xl px-6",
									!isActive && "bg-surface-10"
								)}
							>
								<Icon className="h-4 w-4" aria-hidden="true" />
								<span>{tab.label}</span>
							</Button>
						);
					})}
				</div>

				<div
					id={`menu-panel-${activeTab}`}
					role="tabpanel"
					aria-labelledby={`menu-tab-${activeTab}`}
				>
					<AnimatePresence mode="wait">
						<motion.div
							key={activeTab}
							initial={{ opacity: 0, y: 10 }}
							animate={{
								opacity: 1,
								y: 0,
								transition: { duration: 0.22, ease: [0.23, 1, 0.32, 1] },
							}}
							exit={{
								opacity: 0,
								y: -6,
								transition: { duration: 0.14, ease: "easeOut" },
							}}
							className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
						>
							{MENU_DATA[activeTab].map((product) => (
								<MenuItem
									key={product.id}
									product={product}
									onPreview={(src, alt) => setPreviewSlide({ src, alt })}
								/>
							))}
						</motion.div>
					</AnimatePresence>
				</div>
			</div>

			<ImageLightbox slide={previewSlide} onClose={() => setPreviewSlide(null)} />
		</section>
	);
};

export default Menu;
