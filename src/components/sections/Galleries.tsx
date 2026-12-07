"use client";

import dynamic from "next/dynamic";
import { useState } from "react";
import { Grid3x3, LayoutGrid } from "lucide-react";
import { SITE_CONFIG } from "@/config/site";
import { GALLERY_ITEMS } from "@/data/gallery";
import { GalleryItem, type GalleryLayout } from "./GalleryItem";
import type { LightboxSlide } from "@/components/ui/ImageLightbox";
import { InstagramIcon } from "@/components/ui/BrandIcons";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

const ImageLightbox = dynamic(() => import("@/components/ui/ImageLightbox"), {
	ssr: false,
});

export const Galleries = () => {
	const [layout, setLayout] = useState<GalleryLayout>("grid");
	const [previewSlide, setPreviewSlide] = useState<LightboxSlide | null>(null);

	return (
		<section id="gallery" className="relative overflow-hidden bg-background py-20 lg:py-28">
			<div className="container-custom relative z-10">
				<div className="mx-auto mb-12 max-w-2xl text-center">
					<p className="mb-2 text-sm font-bold tracking-wide text-primary">
						Galeri foto
					</p>
					<h2 className="mb-4 text-3xl font-bold sm:text-4xl lg:text-5xl">
						Lihat langsung produk dari <span className="text-primary">dapur kami</span>
					</h2>
					<p className="text-base leading-relaxed text-muted-foreground sm:text-lg">
						Ketuk salah satu foto untuk melihat bentuk kemasan dan isi produk lebih
						dekat.
					</p>
				</div>

				<div className="mb-10 hidden justify-center gap-3 md:flex" role="group" aria-label="Pilihan susunan galeri">
					<Button
						variant={layout === "grid" ? "primary" : "secondary"}
						aria-pressed={layout === "grid"}
						onClick={() => setLayout("grid")}
						className="gap-2 rounded-2xl"
					>
						<Grid3x3 className="h-4 w-4" aria-hidden="true" />
						<span>Susunan kotak</span>
					</Button>
					<Button
						variant={layout === "masonry" ? "primary" : "secondary"}
						aria-pressed={layout === "masonry"}
						onClick={() => setLayout("masonry")}
						className="gap-2 rounded-2xl"
					>
						<LayoutGrid className="h-4 w-4" aria-hidden="true" />
						<span>Susunan kolase</span>
					</Button>
				</div>

				<div
					className={cn(
						"gap-4",
						layout === "grid"
							? "grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4"
							: "columns-2 gap-4 md:columns-3 lg:columns-4"
					)}
				>
					{GALLERY_ITEMS.map((item) => (
						<div
							key={item.id}
							className={cn(layout === "masonry" && "mb-4 break-inside-avoid")}
						>
							<GalleryItem
								image={item.image}
								name={item.name}
								category={item.category}
								height={item.height}
								layout={layout}
								onPreview={(src, alt) => setPreviewSlide({ src, alt })}
							/>
						</div>
					))}
				</div>

				<div className="mt-12 text-center">
					<p className="mb-4 text-sm font-medium text-muted-foreground">
						Ingin lihat pesanan harian dan menu baru? Ikuti kami di Instagram.
					</p>
					<Button asChild variant="outline" className="mx-auto w-fit gap-2.5 px-7">
						<a
							href={SITE_CONFIG.socials.instagram.href}
							target="_blank"
							rel="noopener noreferrer"
						>
							<InstagramIcon className="h-4 w-4" />
							<span>Buka Instagram Cheese Stick Koe</span>
						</a>
					</Button>
				</div>
			</div>

			<ImageLightbox slide={previewSlide} onClose={() => setPreviewSlide(null)} />
		</section>
	);
};

export default Galleries;
