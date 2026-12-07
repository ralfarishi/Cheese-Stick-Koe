"use client";

import { useRef } from "react";
import { createPortal } from "react-dom";
import { Plus, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { formatRupiah } from "@/config/site";
import { useDialogA11y } from "@/hooks/useDialogA11y";
import { useHydrated } from "@/hooks/useHydrated";
import { useScrollLock } from "@/hooks/useScrollLock";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

interface VariantModalProps {
	isOpen: boolean;
	productName: string;
	price: number;
	variants: readonly string[];
	selectedVariant: string | null;
	isAdding: boolean;
	onSelectVariant: (variant: string) => void;
	onConfirm: () => void;
	onClose: () => void;
}

export const VariantModal = ({
	isOpen,
	productName,
	price,
	variants,
	selectedVariant,
	isAdding,
	onSelectVariant,
	onConfirm,
	onClose,
}: VariantModalProps) => {
	const mounted = useHydrated();
	const dialogRef = useRef<HTMLDivElement>(null);

	useScrollLock(isOpen);
	useDialogA11y(isOpen, onClose, dialogRef);

	if (!mounted) return null;

	const titleId = `variant-dialog-${productName.toLowerCase().replace(/\s+/g, "-")}`;

	return createPortal(
		<AnimatePresence>
			{isOpen && (
				<div className="fixed inset-0 z-[9990] flex items-center justify-center p-4">
					<motion.div
						initial={{ opacity: 0 }}
						animate={{ opacity: 1, transition: { duration: 0.2, ease: "easeOut" } }}
						exit={{ opacity: 0, transition: { duration: 0.14, ease: "easeOut" } }}
						onClick={onClose}
						className="fixed inset-0 bg-black/55 backdrop-blur-xs"
						aria-hidden="true"
					/>
					<motion.div
						ref={dialogRef}
						role="dialog"
						aria-modal="true"
						aria-labelledby={titleId}
						tabIndex={-1}
						initial={{ scale: 0.94, opacity: 0, y: 12 }}
						animate={{
							scale: 1,
							opacity: 1,
							y: 0,
							transition: { duration: 0.22, ease: [0.23, 1, 0.32, 1] },
						}}
						exit={{
							scale: 0.96,
							opacity: 0,
							y: 8,
							transition: { duration: 0.15, ease: "easeOut" },
						}}
						className="relative z-10 w-full max-w-md overflow-hidden rounded-3xl border border-surface-20 bg-surface-10 p-6 shadow-2xl focus:outline-none"
					>
						<div className="mb-5 flex items-start justify-between gap-4">
							<div>
								<h3 id={titleId} className="text-2xl font-bold text-foreground">
									{productName}
								</h3>
								<p className="mt-1 text-lg font-bold text-primary">
									{formatRupiah(price)}
								</p>
							</div>
							<Button
								variant="ghost"
								size="icon"
								onClick={onClose}
								className="rounded-full"
								aria-label="Tutup pilihan rasa"
							>
								<X className="h-5 w-5" />
							</Button>
						</div>

						<div className="space-y-3">
							<p className="text-sm font-semibold text-muted-foreground">
								Pilih satu rasa buah:
							</p>
							<div
								role="radiogroup"
								aria-label={`Pilihan rasa ${productName}`}
								className="grid grid-cols-2 gap-2.5"
							>
								{variants.map((variant) => {
									const isSelected = selectedVariant === variant;
									return (
										<button
											key={variant}
											type="button"
											role="radio"
											aria-checked={isSelected}
											onClick={() => onSelectVariant(variant)}
											className={cn(
												"cursor-pointer rounded-2xl border-2 px-4 py-3 text-sm font-semibold transition-[transform,background-color,border-color,color] duration-150 ease-[var(--ease-out-strong)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary active:scale-[0.97]",
												isSelected
													? "border-primary bg-primary/10 text-primary"
													: "border-surface-20 bg-surface text-foreground [@media(hover:hover)_and_(pointer:fine)]:hover:border-primary/40"
											)}
										>
											{variant}
										</button>
									);
								})}
							</div>
						</div>

						<Button
							onClick={onConfirm}
							disabled={!selectedVariant || isAdding}
							size="lg"
							className="mt-7 w-full"
							isSuccess={isAdding}
							successText="Masuk keranjang"
						>
							<Plus className="h-5 w-5" />
							<span>Tambah ke keranjang</span>
						</Button>
					</motion.div>
				</div>
			)}
		</AnimatePresence>,
		document.body
	);
};
