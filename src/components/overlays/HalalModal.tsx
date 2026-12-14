"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { Check, ShieldCheck, X } from "lucide-react";
import { HALAL_POINTS } from "@/data/about";
import { useDialogA11y } from "@/hooks/useDialogA11y";
import { useScrollLock } from "@/hooks/useScrollLock";
import { Button } from "@/components/ui/Button";

const SESSION_KEY = "hasSeenHalalModal";

export const HalalModal = () => {
	const [isModalVisible, setIsModalVisible] = useState(false);
	const dialogRef = useRef<HTMLDivElement>(null);

	useEffect(() => {
		const hasSeen = sessionStorage.getItem(SESSION_KEY);
		if (!hasSeen) {
			const timer = window.setTimeout(() => {
				setIsModalVisible(true);
			}, 900);
			return () => window.clearTimeout(timer);
		}
	}, []);

	const closeModal = useCallback(() => {
		setIsModalVisible(false);
		sessionStorage.setItem(SESSION_KEY, "true");
	}, []);

	useScrollLock(isModalVisible);
	useDialogA11y(isModalVisible, closeModal, dialogRef);

	if (!isModalVisible) return null;

	return (
		<div className="fixed inset-0 z-[9980] flex items-center justify-center p-4">
			<div
				className="fixed inset-0 bg-[#1b1411]/60 backdrop-blur-sm animate-in fade-in-0 duration-200"
				onClick={closeModal}
				aria-hidden="true"
			/>
			<div
				ref={dialogRef}
				role="dialog"
				aria-modal="true"
				aria-labelledby="halal-modal-title"
				tabIndex={-1}
				className="relative z-10 w-full max-w-[460px] overflow-hidden rounded-3xl border border-surface-20 bg-surface-10 shadow-2xl animate-in fade-in-0 zoom-in-95 slide-in-from-bottom-2 duration-200 focus:outline-none"
			>
				<div className="p-6 sm:p-7">
					<div className="mb-6 flex items-start justify-between gap-4">
						<div className="flex items-center gap-4">
							<div className="relative flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-[#FCF9F5] p-2.5 shadow-xs ring-1 ring-black/10">
								<Image
									src="/img/logo-halal.png"
									alt="Logo Halal Indonesia"
									width={48}
									height={48}
									className="h-full w-full object-contain"
								/>
							</div>
							<div className="space-y-1">
								<span className="inline-flex items-center gap-1.5 rounded-full bg-success/12 px-3 py-1 text-xs font-bold text-success">
									<ShieldCheck className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
									<span>Halal resmi Indonesia</span>
								</span>
								<p className="text-xs font-medium text-muted-foreground">
									Cheese Stick Koe · Bekasi
								</p>
							</div>
						</div>

						<Button
							variant="ghost"
							size="icon"
							onClick={closeModal}
							className="-mt-1 -mr-1 h-9 w-9 shrink-0 rounded-full text-muted-foreground"
							aria-label="Tutup informasi sertifikat halal"
						>
							<X className="h-4 w-4" />
						</Button>
					</div>

					<div className="space-y-2.5">
						<h2
							id="halal-modal-title"
							className="text-2xl font-bold leading-snug text-foreground sm:text-[26px]"
						>
							Produk kami sudah bersertifikat halal resmi
						</h2>
						<p className="text-sm leading-relaxed text-muted-foreground">
							Seluruh menu Cheese Stick Koe telah terdaftar sertifikat halal resmi
							Indonesia agar kamu bisa menikmatinya dengan tenang.
						</p>
					</div>

					<ul className="mt-6 space-y-3 border-t border-surface-20 pt-5">
						{HALAL_POINTS.map((point) => (
							<li key={point} className="flex items-start gap-3">
								<span
									className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-success/15 text-success"
									aria-hidden="true"
								>
									<Check className="h-3.5 w-3.5" />
								</span>
								<span className="text-sm leading-relaxed text-foreground">
									{point}
								</span>
							</li>
						))}
					</ul>
				</div>

				<div className="border-t border-surface-20 bg-surface/70 px-6 py-4 sm:px-7">
					<Button onClick={closeModal} size="lg" className="w-full rounded-2xl">
						Mengerti, lihat menu
					</Button>
				</div>
			</div>
		</div>
	);
};

export default HalalModal;
