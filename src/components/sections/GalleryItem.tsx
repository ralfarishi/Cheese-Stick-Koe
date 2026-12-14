"use client";

import Image from "next/image";
import { ZoomIn } from "lucide-react";
import {
	GALLERY_CATEGORY_LABELS,
	type GalleryCategory,
	type GalleryHeight,
} from "@/data/gallery";
import { cn } from "@/lib/utils";

export type GalleryLayout = "grid" | "masonry";

interface GalleryItemProps {
	image: string;
	name: string;
	category: GalleryCategory;
	height?: GalleryHeight;
	layout?: GalleryLayout;
	onPreview: (src: string, alt: string) => void;
}

const ASPECT_CLASSES: Record<GalleryHeight, string> = {
	short: "aspect-4/3",
	medium: "aspect-square",
	tall: "aspect-3/4",
};

export const GalleryItem = ({
	image,
	name,
	category,
	height = "medium",
	layout = "grid",
	onPreview,
}: GalleryItemProps) => {
	const imageSrc = `/img/galleries/${image}`;
	const aspectClass = layout === "grid" ? "aspect-square" : ASPECT_CLASSES[height];

	return (
		<button
			type="button"
			onClick={() => onPreview(imageSrc, name)}
			aria-label={`Perbesar foto ${name}`}
			className="group relative block w-full cursor-pointer overflow-hidden rounded-2xl border border-surface-20 bg-surface-10 text-left shadow-xs transition-[transform,box-shadow,border-color] duration-200 ease-[var(--ease-out-strong)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background active:scale-[0.98] [@media(hover:hover)_and_(pointer:fine)]:hover:-translate-y-0.5 [@media(hover:hover)_and_(pointer:fine)]:hover:border-primary/35 [@media(hover:hover)_and_(pointer:fine)]:hover:shadow-md"
		>
			<div className={cn("relative w-full overflow-hidden", aspectClass)}>
				<Image
					src={imageSrc}
					alt={name}
					fill
					sizes="(min-width: 1024px) 25vw, (min-width: 768px) 33vw, 50vw"
					className="object-cover transition-transform duration-300 ease-[var(--ease-out-strong)] [@media(hover:hover)_and_(pointer:fine)]:group-hover:scale-105"
				/>

				<span className="absolute bottom-3 left-3 z-10 rounded-full border border-surface-20 bg-surface-10/95 px-3 py-1 text-xs font-semibold text-foreground shadow-xs">
					{GALLERY_CATEGORY_LABELS[category]}
				</span>

				<div className="absolute inset-0 flex flex-col items-center justify-center bg-[#1b1411]/55 p-4 text-center text-white opacity-0 transition-opacity duration-200 ease-[var(--ease-out-strong)] [@media(hover:hover)_and_(pointer:fine)]:group-hover:opacity-100 group-focus-visible:opacity-100">
					<ZoomIn className="mb-2 h-8 w-8" aria-hidden="true" />
					<p className="font-sans text-sm font-bold leading-snug">{name}</p>
				</div>
			</div>
		</button>
	);
};

export default GalleryItem;
