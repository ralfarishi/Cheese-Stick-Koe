"use client";

import { useRef, useState } from "react";
import { X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { SITE_CONFIG, buildWhatsAppUrl } from "@/config/site";
import { useDialogA11y } from "@/hooks/useDialogA11y";
import { WhatsAppIcon } from "@/components/ui/BrandIcons";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { cn } from "@/lib/utils";

export const WhatsappFloating = () => {
	const [isExpanded, setIsExpanded] = useState(false);
	const popoverRef = useRef<HTMLDivElement>(null);

	const closePopover = () => setIsExpanded(false);
	useDialogA11y(isExpanded, closePopover, popoverRef);

	return (
		<div className="fixed right-5 bottom-5 z-40 flex flex-col items-end gap-3 sm:right-6 sm:bottom-6">
			<AnimatePresence>
				{isExpanded && (
					<motion.div
						ref={popoverRef}
						role="dialog"
						aria-label="Jendela chat WhatsApp Cheese Stick Koe"
						tabIndex={-1}
						initial={{ opacity: 0, scale: 0.92, y: 8 }}
						animate={{
							opacity: 1,
							scale: 1,
							y: 0,
							transition: { duration: 0.2, ease: [0.23, 1, 0.32, 1] },
						}}
						exit={{
							opacity: 0,
							scale: 0.95,
							y: 6,
							transition: { duration: 0.14, ease: "easeOut" },
						}}
						className="w-[310px] max-w-[calc(100vw-2.5rem)] origin-bottom-right focus:outline-none"
					>
						<Card className="overflow-hidden border-surface-20 shadow-2xl">
							<div className="bg-success p-5 text-success-foreground">
								<div className="flex items-start justify-between gap-3">
									<div className="flex items-center gap-3">
										<div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-black/15">
											<WhatsAppIcon className="h-6 w-6" />
										</div>
										<div>
											<p className="font-sans text-base font-bold">
												{SITE_CONFIG.name}
											</p>
											<p className="text-xs font-medium opacity-90">
												Buka {SITE_CONFIG.openingHours}
											</p>
										</div>
									</div>
									<Button
										variant="ghost"
										size="icon"
										onClick={closePopover}
										className="h-8 w-8 rounded-full text-success-foreground [@media(hover:hover)_and_(pointer:fine)]:hover:bg-black/15 [@media(hover:hover)_and_(pointer:fine)]:hover:text-success-foreground"
										aria-label="Tutup jendela chat WhatsApp"
									>
										<X className="h-4 w-4" />
									</Button>
								</div>
							</div>

							<div className="space-y-3.5 bg-surface-10 p-4">
								<div className="rounded-2xl border border-surface-20 bg-surface p-3.5">
									<p className="text-sm leading-relaxed text-foreground">
										Halo, ada yang ingin kamu tanyakan soal stok kue atau ongkos
										kirim? Pilih salah satu admin kami di bawah ini.
									</p>
								</div>

								<div className="grid gap-2">
									<Button
										asChild
										className="w-full rounded-xl bg-success text-success-foreground [@media(hover:hover)_and_(pointer:fine)]:hover:bg-success/90"
									>
										<a
											href={buildWhatsAppUrl(SITE_CONFIG.contacts[0].waNumber)}
											target="_blank"
											rel="noopener noreferrer"
										>
											Chat Admin 1 lewat WhatsApp
										</a>
									</Button>
									<Button asChild variant="secondary" className="w-full rounded-xl">
										<a
											href={buildWhatsAppUrl(SITE_CONFIG.contacts[1].waNumber)}
											target="_blank"
											rel="noopener noreferrer"
										>
											Chat Admin 2 lewat WhatsApp
										</a>
									</Button>
								</div>
							</div>
						</Card>
					</motion.div>
				)}
			</AnimatePresence>

			<motion.div
				initial={{ opacity: 0, scale: 0.9 }}
				animate={{ opacity: 1, scale: 1 }}
				transition={{ delay: 0.4, duration: 0.25, ease: [0.23, 1, 0.32, 1] }}
			>
				<button
					type="button"
					onClick={() => setIsExpanded((prev) => !prev)}
					aria-expanded={isExpanded}
					aria-label={
						isExpanded ? "Tutup jendela chat WhatsApp" : "Buka jendela chat WhatsApp"
					}
					className={cn(
						"group relative flex h-14 w-14 cursor-pointer items-center justify-center rounded-full shadow-lg transition-[transform,background-color,color,box-shadow] duration-150 ease-[var(--ease-out-strong)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background active:scale-[0.96] [@media(hover:hover)_and_(pointer:fine)]:hover:scale-105",
						isExpanded
							? "border border-surface-20 bg-surface-10 text-foreground"
							: "bg-success text-success-foreground"
					)}
				>
					{isExpanded ? (
						<X className="h-6 w-6" />
					) : (
						<WhatsAppIcon className="h-7 w-7" />
					)}

					{!isExpanded && (
						<span className="pointer-events-none absolute top-1/2 right-full mr-3 hidden -translate-y-1/2 whitespace-nowrap rounded-xl bg-foreground px-3.5 py-2 text-xs font-bold text-background opacity-0 shadow-md transition-opacity duration-150 ease-[var(--ease-out-strong)] [@media(hover:hover)_and_(pointer:fine)]:block [@media(hover:hover)_and_(pointer:fine)]:group-hover:opacity-100">
							Tanya lewat WhatsApp
						</span>
					)}
				</button>
			</motion.div>
		</div>
	);
};

export default WhatsappFloating;
