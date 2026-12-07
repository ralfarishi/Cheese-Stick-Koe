"use client";

import { useRef } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import { Minus, Plus, Send, ShoppingCart, Trash2, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { SITE_CONFIG, buildWhatsAppUrl, formatRupiah } from "@/config/site";
import { useDialogA11y } from "@/hooks/useDialogA11y";
import { useHydrated } from "@/hooks/useHydrated";
import { useScrollLock } from "@/hooks/useScrollLock";
import { useSmoothScroll } from "@/components/providers/SmoothScroll";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { useCart } from "./CartContext";

export const CartDrawer = () => {
	const {
		cart,
		isOpen,
		setIsOpen,
		updateQuantity,
		removeFromCart,
		totalItems,
		totalPrice,
		clearCart,
	} = useCart();
	const { scrollToSection } = useSmoothScroll();
	const mounted = useHydrated();
	const panelRef = useRef<HTMLDivElement>(null);

	const closeDrawer = () => setIsOpen(false);

	useScrollLock(isOpen);
	useDialogA11y(isOpen, closeDrawer, panelRef);

	const handleBrowseMenu = () => {
		closeDrawer();
		scrollToSection("#menu");
	};

	const cartCountSummary =
		cart.length === 0
			? "Belum ada menu dipilih"
			: cart.length === totalItems
				? `${cart.length} macam menu`
				: `${cart.length} macam menu · total ${totalItems} item`;

	const handleCheckout = () => {
		if (cart.length === 0) return;

		const itemLines = cart.map((item, index) => {
			const subtotal = item.price * item.quantity;
			const itemLabel = item.variant ? `${item.name} (Rasa: ${item.variant})` : item.name;
			return `${index + 1}. *${itemLabel}*\n   ${item.quantity} x ${formatRupiah(item.price)} = ${formatRupiah(subtotal)}`;
		});

		const message = [
			`Halo Admin *${SITE_CONFIG.name}*, saya ingin memesan:`,
			"",
			"*Daftar pesanan:*",
			...itemLines,
			"",
			"*Ringkasan:*",
			`- Jumlah: ${cartCountSummary}`,
			`- Subtotal produk: *${formatRupiah(totalPrice)}* _(belum termasuk ongkos kirim)_`,
			"",
			"*Data pengiriman:*",
			"- Nama penerima: ",
			"- Alamat lengkap: ",
			"- Catatan (opsional): ",
			"",
			"Mohon konfirmasi ketersediaan stok dan ongkos kirimnya ya. Terima kasih.",
		].join("\n");

		const whatsappUrl = buildWhatsAppUrl(SITE_CONFIG.contacts[0].waNumber, message);
		window.open(whatsappUrl, "_blank", "noopener,noreferrer");
		clearCart();
		closeDrawer();
	};

	if (!mounted) return null;

	return createPortal(
		<AnimatePresence>
			{isOpen && (
				<div className="fixed inset-0 z-[9998]">
					<motion.div
						initial={{ opacity: 0 }}
						animate={{ opacity: 1, transition: { duration: 0.22, ease: "easeOut" } }}
						exit={{ opacity: 0, transition: { duration: 0.15, ease: "easeOut" } }}
						onClick={closeDrawer}
						className="fixed inset-0 bg-black/55 backdrop-blur-xs"
						aria-hidden="true"
					/>

					<motion.div
						ref={panelRef}
						role="dialog"
						aria-modal="true"
						aria-labelledby="cart-drawer-title"
						tabIndex={-1}
						initial={{ x: "100%" }}
						animate={{
							x: 0,
							transition: { duration: 0.28, ease: [0.32, 0.72, 0, 1] },
						}}
						exit={{
							x: "100%",
							transition: { duration: 0.18, ease: [0.23, 1, 0.32, 1] },
						}}
						className="fixed top-0 right-0 z-[9999] flex h-full w-full flex-col bg-surface shadow-2xl focus:outline-none sm:w-[420px]"
					>
						<div className="flex items-center justify-between border-b border-surface-20 bg-surface-10 p-6">
							<div className="flex items-center gap-3.5">
								<div className="flex h-11 w-11 items-center justify-center rounded-full bg-primary/10">
									<ShoppingCart className="h-5 w-5 text-primary" />
								</div>
								<div>
									<h2 id="cart-drawer-title" className="text-xl font-bold">
										Keranjang belanja
									</h2>
									<p className="text-sm text-muted-foreground">
										{cartCountSummary}
									</p>
								</div>
							</div>
							<Button
								variant="ghost"
								size="icon"
								onClick={closeDrawer}
								className="rounded-xl"
								aria-label="Tutup keranjang belanja"
							>
								<X className="h-5 w-5" />
							</Button>
						</div>

						<div data-lenis-prevent="true" className="flex-1 overflow-y-auto p-6">
							{cart.length === 0 ? (
								<div className="flex h-full flex-col items-center justify-center px-4 text-center">
									<div className="mb-4 rounded-full bg-surface-10 p-6 border border-surface-20">
										<ShoppingCart className="h-10 w-10 text-muted-foreground" />
									</div>
									<h3 className="font-sans text-lg font-bold text-foreground">
										Keranjang kamu masih kosong
									</h3>
									<p className="mt-2 max-w-xs text-sm text-muted-foreground">
										Pilih camilan atau kue yang kamu suka di daftar menu untuk mulai memesan.
									</p>
									<Button onClick={handleBrowseMenu} className="mt-6">
										Lihat daftar menu
									</Button>
								</div>
							) : (
								<div className="space-y-4">
									<AnimatePresence initial={false}>
										{cart.map((item) => {
											const subtotal = item.price * item.quantity;
											const itemKey = item.variant
												? `${item.id}-${item.variant}`
												: item.id;
											const itemTitle = item.variant
												? `${item.name} (${item.variant})`
												: item.name;

											return (
												<motion.div
													key={itemKey}
													initial={{ opacity: 0, scale: 0.96 }}
													animate={{
														opacity: 1,
														scale: 1,
														transition: { duration: 0.18, ease: [0.23, 1, 0.32, 1] },
													}}
													exit={{
														opacity: 0,
														scale: 0.95,
														transition: { duration: 0.14, ease: "easeOut" },
													}}
												>
													<Card className="p-4">
														<div className="flex gap-3.5">
															<div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-xl bg-surface">
																<Image
																	src={`/img/menu/${item.image}`}
																	alt={item.name}
																	fill
																	sizes="80px"
																	className="object-cover"
																/>
															</div>
															<div className="flex min-w-0 flex-1 flex-col justify-between py-0.5">
																<div>
																	<h3 className="font-sans text-sm font-bold leading-snug line-clamp-2">
																		{item.name}
																	</h3>
																	{item.variant && (
																		<p className="mt-0.5 text-xs font-semibold text-primary">
																			Rasa: {item.variant}
																		</p>
																	)}
																</div>
																<p className="text-sm font-bold text-primary">
																	{formatRupiah(item.price)}
																</p>
															</div>
															<Button
																variant="ghost"
																size="icon"
																onClick={() =>
																	removeFromCart(item.id, item.variant)
																}
																className="h-9 w-9 shrink-0 rounded-xl text-danger [@media(hover:hover)_and_(pointer:fine)]:hover:bg-danger/10 [@media(hover:hover)_and_(pointer:fine)]:hover:text-danger"
																aria-label={`Hapus ${itemTitle} dari keranjang`}
															>
																<Trash2 className="h-4 w-4" />
															</Button>
														</div>

														<div className="mt-4 flex items-center justify-between border-t border-surface-20 pt-3">
															<div className="flex items-center gap-1 rounded-full border border-surface-20 bg-surface p-1">
																<Button
																	variant="ghost"
																	size="icon"
																	className="h-7 w-7 rounded-full"
																	onClick={() =>
																		updateQuantity(
																			item.id,
																			item.variant,
																			item.quantity - 1
																		)
																	}
																	aria-label={`Kurangi jumlah ${itemTitle}`}
																>
																	<Minus className="h-3.5 w-3.5" />
																</Button>
																<span
																	className="w-8 text-center text-sm font-bold tabular-nums"
																	aria-live="polite"
																>
																	{item.quantity}
																</span>
																<Button
																	variant="ghost"
																	size="icon"
																	className="h-7 w-7 rounded-full"
																	onClick={() =>
																		updateQuantity(
																			item.id,
																			item.variant,
																			item.quantity + 1
																		)
																	}
																	aria-label={`Tambah jumlah ${itemTitle}`}
																>
																	<Plus className="h-3.5 w-3.5" />
																</Button>
															</div>
															<div className="text-right">
																<p className="text-xs text-muted-foreground">
																	Subtotal
																</p>
																<p className="font-bold text-primary tabular-nums">
																	{formatRupiah(subtotal)}
																</p>
															</div>
														</div>
													</Card>
												</motion.div>
											);
										})}
									</AnimatePresence>
								</div>
							)}
						</div>

						{cart.length > 0 && (
							<div className="border-t border-surface-20 bg-surface-10 p-6">
								<div className="mb-1 flex items-baseline justify-between">
									<p className="text-sm font-semibold text-muted-foreground">
										Subtotal ({totalItems} item)
									</p>
									<p className="text-2xl font-bold text-primary tabular-nums">
										{formatRupiah(totalPrice)}
									</p>
								</div>
								<p className="mb-4 text-xs text-muted-foreground">
									Belum termasuk ongkos kirim. Rincian pesanan dan kolom alamat akan otomatis terisi di WhatsApp Admin 1.
								</p>
								<Button onClick={handleCheckout} size="lg" className="w-full gap-2.5">
									<Send className="h-4 w-4" />
									<span>Pesan lewat WhatsApp</span>
								</Button>
							</div>
						)}
					</motion.div>
				</div>
			)}
		</AnimatePresence>,
		document.body
	);
};
