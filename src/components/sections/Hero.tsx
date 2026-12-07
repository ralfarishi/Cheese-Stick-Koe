"use client";

import Image from "next/image";
import { Award, ChevronDown, Clock, MapPin } from "lucide-react";
import { motion } from "framer-motion";
import { SITE_CONFIG, buildWhatsAppUrl } from "@/config/site";
import { useSmoothScroll } from "@/components/providers/SmoothScroll";
import { Button } from "@/components/ui/Button";
import { WhatsAppIcon } from "@/components/ui/BrandIcons";

export const Hero = () => {
	const { scrollToSection } = useSmoothScroll();

	const handleScrollToMenu = () => {
		scrollToSection("#menu");
	};

	return (
		<section
			id="hero"
			className="relative flex min-h-screen items-center justify-center overflow-hidden bg-surface pt-24 pb-16 lg:pt-28 lg:pb-24"
		>
			<div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
				<div className="absolute -top-24 -left-24 h-80 w-80 rounded-full bg-primary/6 blur-3xl" />
				<div className="absolute right-0 bottom-12 h-96 w-96 rounded-full bg-primary/8 blur-3xl" />
			</div>

			<div className="container-custom relative z-10">
				<div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-12">
					<motion.div
						initial={{ opacity: 0, y: 14 }}
						animate={{ opacity: 1, y: 0 }}
						transition={{ duration: 0.45, ease: [0.23, 1, 0.32, 1] }}
						className="space-y-7 text-center lg:col-span-6 lg:text-left"
					>
						<div className="inline-flex items-center gap-2 rounded-full bg-primary px-4 py-2 text-primary-foreground shadow-xs">
							<Award className="h-4 w-4 shrink-0" aria-hidden="true" />
							<span className="text-sm font-semibold">
								Sudah bersertifikat halal resmi
							</span>
						</div>

						<div className="space-y-4">
							<h1 className="text-4xl font-bold leading-tight text-foreground sm:text-5xl lg:text-6xl">
								<span className="block">Renyahnya keju Edam asli</span>
								<span className="mt-1 block text-primary">
									untuk teman santai di rumah
								</span>
							</h1>

							<p className="mx-auto max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg lg:mx-0">
								Cheese stick keju Edam, bolu, brownies, dan Es Yakult buatan rumahan
								Bekasi — gurih, renyah, dan selalu baru setiap hari.
							</p>
						</div>

						<div className="flex flex-col justify-center gap-3.5 sm:flex-row lg:justify-start">
							<Button onClick={handleScrollToMenu} size="lg" className="group">
								<span>Lihat menu</span>
								<ChevronDown
									className="h-5 w-5 transition-transform duration-150 ease-[var(--ease-out-strong)] [@media(hover:hover)_and_(pointer:fine)]:group-hover:translate-y-0.5"
									aria-hidden="true"
								/>
							</Button>
							<Button variant="outline" size="lg" asChild>
								<a
									href={buildWhatsAppUrl(SITE_CONFIG.contacts[0].waNumber)}
									target="_blank"
									rel="noopener noreferrer"
								>
									<WhatsAppIcon className="h-5 w-5" />
									<span>Tanya lewat WhatsApp</span>
								</a>
							</Button>
						</div>

						<div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 pt-1 text-sm font-medium text-muted-foreground lg:justify-start">
							<span className="inline-flex items-center gap-2">
								<Clock className="h-4 w-4 text-primary" aria-hidden="true" />
								<span>Buka {SITE_CONFIG.openingHours}</span>
							</span>
							<span className="inline-flex items-center gap-2">
								<MapPin className="h-4 w-4 text-primary" aria-hidden="true" />
								<span>Kirim dari Bekasi</span>
							</span>
						</div>
					</motion.div>

					<motion.div
						initial={{ opacity: 0, scale: 0.96 }}
						animate={{ opacity: 1, scale: 1 }}
						transition={{ duration: 0.5, delay: 0.08, ease: [0.23, 1, 0.32, 1] }}
						className="relative mx-auto w-full max-w-lg lg:col-span-6 lg:max-w-none"
					>
						<div className="relative mx-auto max-w-[460px] pb-6 sm:px-4">
							{/* Main Studio Product Showcase */}
							<div className="relative aspect-4/5 overflow-hidden rounded-3xl border border-surface-20 bg-surface-10 shadow-xl">
								<Image
									src="/img/galleries/cheese_stick_3.jpeg"
									alt="Semangkuk cheese stick keju Edam bersama kemasan toples dan kantong Cheese Stick Koe"
									fill
									sizes="(min-width: 1024px) 460px, 90vw"
									className="object-cover"
									priority
								/>
							</div>

							{/* Top-right Trust Badge */}
							<div className="absolute top-4 right-4 z-10 rounded-2xl border border-surface-20 bg-surface-10/96 px-4 py-2.5 shadow-md backdrop-blur-xs sm:right-0">
								<p className="text-xs font-bold text-primary">100% keju Edam</p>
								<p className="text-xs font-medium text-muted-foreground">
									Mulai Rp17.500
								</p>
							</div>

							{/* Bottom-left Layered Bakery Card */}
							<div className="absolute bottom-0 left-3 z-10 flex items-center gap-3 rounded-2xl border border-surface-20 bg-surface-10 p-2.5 pr-4 shadow-lg ring-4 ring-surface sm:left-0">
								<div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-xl bg-surface">
									<Image
										src="/img/galleries/bolu.jpeg"
										alt="Bolu panggang rumahan buatan Cheese Stick Koe"
										fill
										sizes="56px"
										className="object-cover"
									/>
								</div>
								<div>
									<p className="text-xs font-semibold text-primary">
										Tersedia juga
									</p>
									<p className="font-sans text-sm font-bold text-foreground">
										Bolu dan kue panggang
									</p>
								</div>
							</div>
						</div>
					</motion.div>
				</div>
			</div>
		</section>
	);
};

export default Hero;
