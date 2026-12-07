"use client";

import Image from "next/image";
import { useState } from "react";
import { Eye, Plus } from "lucide-react";
import { formatRupiah } from "@/config/site";
import type { MenuProduct } from "@/data/menu";
import { useCart } from "@/components/cart/CartContext";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { VariantModal } from "./VariantModal";

interface MenuItemProps {
	product: MenuProduct;
	onPreview: (src: string, alt: string) => void;
}

export const MenuItem = ({ product, onPreview }: MenuItemProps) => {
	const { id, image, name, description, price, variants = [], badge } = product;
	const [isAdding, setIsAdding] = useState(false);
	const [selectedVariant, setSelectedVariant] = useState<string | null>(null);
	const [showVariantModal, setShowVariantModal] = useState(false);
	const { addToCart } = useCart();

	const imageSrc = `/img/menu/${image}`;

	const handleAddToCart = () => {
		if (variants.length > 0 && !selectedVariant) {
			setShowVariantModal(true);
			return;
		}

		addToCart({
			id,
			image,
			name,
			price,
			variant: selectedVariant ?? undefined,
		});

		setIsAdding(true);
		window.setTimeout(() => setIsAdding(false), 1200);

		if (showVariantModal) {
			setShowVariantModal(false);
			setSelectedVariant(null);
		}
	};

	const handleCloseVariantModal = () => {
		setShowVariantModal(false);
		setSelectedVariant(null);
	};

	return (
		<>
			{variants.length > 0 && (
				<VariantModal
					isOpen={showVariantModal}
					productName={name}
					price={price}
					variants={variants}
					selectedVariant={selectedVariant}
					isAdding={isAdding}
					onSelectVariant={setSelectedVariant}
					onConfirm={handleAddToCart}
					onClose={handleCloseVariantModal}
				/>
			)}

			<Card className="group flex h-full flex-col overflow-hidden transition-[transform,border-color,box-shadow] duration-200 ease-[var(--ease-out-strong)] [@media(hover:hover)_and_(pointer:fine)]:hover:-translate-y-1 [@media(hover:hover)_and_(pointer:fine)]:hover:border-primary/35 [@media(hover:hover)_and_(pointer:fine)]:hover:shadow-lg">
				<button
					type="button"
					onClick={() => onPreview(imageSrc, name)}
					aria-label={`Perbesar foto ${name}`}
					className="relative aspect-4/3 w-full cursor-pointer overflow-hidden bg-surface text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary"
				>
					<Image
						src={imageSrc}
						alt={name}
						fill
						sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
						className="object-cover transition-transform duration-300 ease-[var(--ease-out-strong)] [@media(hover:hover)_and_(pointer:fine)]:group-hover:scale-105"
					/>

					{badge && (
						<span className="absolute top-3 left-3 z-10 rounded-full bg-primary px-3 py-1 text-xs font-semibold text-primary-foreground shadow-xs">
							{badge}
						</span>
					)}

					<span className="absolute top-3 right-3 z-10 flex h-9 w-9 items-center justify-center rounded-full border border-surface-20 bg-surface-10/95 text-primary shadow-xs transition-transform duration-150 ease-[var(--ease-out-strong)] [@media(hover:hover)_and_(pointer:fine)]:group-hover:scale-105">
						<Eye className="h-4 w-4" aria-hidden="true" />
					</span>
				</button>

				<div className="flex grow flex-col p-5">
					<div className="flex-1 space-y-1.5">
						<h3 className="font-sans text-lg font-bold leading-snug text-foreground line-clamp-2">
							{name}
						</h3>
						<p className="text-sm leading-relaxed text-muted-foreground line-clamp-2">
							{description}
						</p>
					</div>

					<div className="mt-5 border-t border-surface-20 pt-4">
						<div className="mb-3.5 flex items-baseline justify-between gap-2">
							<span className="text-xl font-bold text-primary tabular-nums">
								{formatRupiah(price)}
							</span>
							{variants.length > 0 && (
								<span className="text-xs font-semibold text-muted-foreground">
									{variants.length} pilihan rasa
								</span>
							)}
						</div>

						<Button
							onClick={handleAddToCart}
							className="w-full"
							disabled={isAdding}
							isSuccess={isAdding}
							successText="Masuk keranjang"
						>
							<Plus className="h-4 w-4" />
							<span>
								{variants.length > 0 ? "Pilih rasa" : "Tambah ke keranjang"}
							</span>
						</Button>
					</div>
				</div>
			</Card>
		</>
	);
};

export default MenuItem;
