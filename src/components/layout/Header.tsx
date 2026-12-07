"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Check, Menu, Moon, ShoppingBag, Sun, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { SITE_CONFIG } from "@/config/site";
import { useDialogA11y } from "@/hooks/useDialogA11y";
import { useScrollLock } from "@/hooks/useScrollLock";
import { CartButton } from "@/components/cart/CartButton";
import { useSmoothScroll } from "@/components/providers/SmoothScroll";
import { useTheme } from "@/components/providers/ThemeProvider";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

const NAV_ITEMS = [
	{ id: "hero", href: "#hero", label: "Beranda" },
	{ id: "about", href: "#about", label: "Tentang kami" },
	{ id: "menu", href: "#menu", label: "Menu" },
	{ id: "gallery", href: "#gallery", label: "Galeri" },
	{ id: "testimonials", href: "#testimonials", label: "Ulasan" },
] as const;

type SectionId = (typeof NAV_ITEMS)[number]["id"];

export const Header = () => {
	const [isScrolled, setIsScrolled] = useState(false);
	const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
	const [activeSection, setActiveSection] = useState<SectionId>("hero");
	const { theme, toggleTheme, mounted } = useTheme();
	const { scrollToSection } = useSmoothScroll();
	const mobileMenuRef = useRef<HTMLDivElement>(null);

	useEffect(() => {
		const updateScrolled = () => {
			const lockedPos = document.body.getAttribute("data-scroll-position");
			const currentY = lockedPos ? Number.parseInt(lockedPos, 10) : window.scrollY;
			const nextScrolled = currentY > 40;
			setIsScrolled((prev) => (prev === nextScrolled ? prev : nextScrolled));
		};

		updateScrolled();
		window.addEventListener("scroll", updateScrolled, { passive: true });
		return () => window.removeEventListener("scroll", updateScrolled);
	}, []);

	useEffect(() => {
		const elements = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(
			(el): el is HTMLElement => el !== null
		);

		if (elements.length === 0) return;

		const observer = new IntersectionObserver(
			(entries) => {
				const visible = entries
					.filter((entry) => entry.isIntersecting)
					.sort((a, b) => b.intersectionRatio - a.intersectionRatio);

				if (visible.length > 0) {
					setActiveSection(visible[0].target.id as SectionId);
				}
			},
			{
				rootMargin: "-20% 0px -55% 0px",
				threshold: [0, 0.25, 0.5],
			}
		);

		for (const el of elements) {
			observer.observe(el);
		}

		return () => observer.disconnect();
	}, []);

	const closeMobileMenu = () => setIsMobileMenuOpen(false);

	useScrollLock(isMobileMenuOpen);
	useDialogA11y(isMobileMenuOpen, closeMobileMenu, mobileMenuRef);

	const handleNavigate = (
		event: React.MouseEvent<HTMLAnchorElement>,
		sectionId: SectionId,
		href: string
	) => {
		event.preventDefault();
		setActiveSection(sectionId);

		if (isMobileMenuOpen) {
			setIsMobileMenuOpen(false);
			requestAnimationFrame(() => {
				scrollToSection(href);
			});
			return;
		}

		scrollToSection(href);
	};

	const themeButtonLabel =
		mounted && theme === "dark"
			? "Aktifkan tampilan terang"
			: "Aktifkan tampilan gelap";

	return (
		<>
			<header className="pointer-events-none fixed top-0 right-0 left-0 z-50">
				<div
					ref={mobileMenuRef}
					className={cn(
						"pointer-events-auto mx-auto border-surface-20 transition-[background-color,border-color,box-shadow,border-radius,margin-top,max-width] duration-250 ease-[var(--ease-out-strong)]",
						isMobileMenuOpen
							? "mt-3 w-[94%] max-w-[600px] rounded-3xl border bg-surface-10/96 shadow-xl backdrop-blur-md"
							: isScrolled
								? "mt-3 w-[92%] max-w-[1120px] rounded-[28px] border bg-surface-10/90 shadow-lg backdrop-blur-md"
								: "mt-0 w-full max-w-full rounded-none border-b bg-surface-10/95"
					)}
				>
					<div
						className={cn(
							"container-custom flex items-center justify-between transition-[height] duration-200 ease-[var(--ease-out-strong)]",
							isScrolled || isMobileMenuOpen ? "h-14" : "h-16 lg:h-20"
						)}
					>
						<Link
							href="#hero"
							className="group flex items-center gap-3 rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
							onClick={(e) => handleNavigate(e, "hero", "#hero")}
						>
							<div className="relative h-10 w-10 shrink-0 transition-transform duration-200 ease-[var(--ease-out-strong)] [@media(hover:hover)_and_(pointer:fine)]:group-hover:scale-105 lg:h-11 lg:w-11">
								<Image
									src="/android-chrome-512x512.png"
									alt="Logo Cheese Stick Koe"
									fill
									sizes="44px"
									className="object-contain"
								/>
							</div>
							<span className="font-logo text-xl text-primary lg:text-2xl">
								{SITE_CONFIG.name}
							</span>
						</Link>

						<nav aria-label="Navigasi utama" className="hidden items-center gap-1 lg:flex">
							{NAV_ITEMS.map((item) => {
								const isActive = activeSection === item.id;
								return (
									<Link
										key={item.id}
										href={item.href}
										aria-current={isActive ? "location" : undefined}
										onClick={(e) => handleNavigate(e, item.id, item.href)}
										className={cn(
											"relative rounded-full px-4 py-2 text-sm font-bold transition-colors duration-150 ease-[var(--ease-out-strong)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary",
											isActive
												? "text-primary"
												: "text-muted-foreground [@media(hover:hover)_and_(pointer:fine)]:hover:text-primary"
										)}
									>
										{item.label}
										{isActive && (
											<motion.span
												layoutId="desktopActiveNav"
												className="absolute bottom-0.5 left-1/2 h-1 w-6 -translate-x-1/2 rounded-full bg-primary"
												transition={{
													type: "spring",
													duration: 0.35,
													bounce: 0.15,
												}}
											/>
										)}
									</Link>
								);
							})}
						</nav>

						<div className="hidden items-center gap-2.5 lg:flex">
							<Button
								variant="ghost"
								size="icon"
								onClick={toggleTheme}
								className="rounded-xl"
								aria-label={themeButtonLabel}
							>
								{mounted ? (
									theme === "dark" ? (
										<Sun className="h-5 w-5 text-warning" />
									) : (
										<Moon className="h-5 w-5 text-foreground" />
									)
								) : (
									<span className="h-5 w-5" />
								)}
							</Button>

							<CartButton />

							<Button asChild className="ml-1 gap-2">
								<a
									href="#menu"
									onClick={(e) => handleNavigate(e, "menu", "#menu")}
								>
									<ShoppingBag className="h-4 w-4" />
									<span>Pesan sekarang</span>
								</a>
							</Button>
						</div>

						<div className="flex items-center gap-1.5 lg:hidden">
							<Button
								variant="ghost"
								size="icon"
								onClick={toggleTheme}
								className="rounded-xl"
								aria-label={themeButtonLabel}
							>
								{mounted ? (
									theme === "dark" ? (
										<Sun className="h-5 w-5 text-warning" />
									) : (
										<Moon className="h-5 w-5 text-foreground" />
									)
								) : (
									<span className="h-5 w-5" />
								)}
							</Button>

							<CartButton />

							<Button
								variant="ghost"
								size="icon"
								onClick={() => setIsMobileMenuOpen((prev) => !prev)}
								className="rounded-xl"
								aria-label={
									isMobileMenuOpen ? "Tutup menu navigasi" : "Buka menu navigasi"
								}
								aria-expanded={isMobileMenuOpen}
								aria-controls="mobile-nav-panel"
							>
								{isMobileMenuOpen ? (
									<X className="h-6 w-6" />
								) : (
									<Menu className="h-6 w-6" />
								)}
							</Button>
						</div>
					</div>

					<AnimatePresence>
						{isMobileMenuOpen && (
							<motion.div
								id="mobile-nav-panel"
								role="dialog"
								aria-label="Menu navigasi mobile"
								initial={{ opacity: 0, scale: 0.98, y: -6 }}
								animate={{
									opacity: 1,
									scale: 1,
									y: 0,
									transition: { duration: 0.2, ease: [0.23, 1, 0.32, 1] },
								}}
								exit={{
									opacity: 0,
									scale: 0.98,
									y: -4,
									transition: { duration: 0.14, ease: "easeOut" },
								}}
								className="origin-top border-t border-surface-20 lg:hidden"
							>
								<nav aria-label="Navigasi mobile" className="flex flex-col gap-1.5 p-5">
									{NAV_ITEMS.map((item) => {
										const isActive = activeSection === item.id;
										return (
											<Link
												key={item.id}
												href={item.href}
												aria-current={isActive ? "location" : undefined}
												onClick={(e) => handleNavigate(e, item.id, item.href)}
												className={cn(
													"flex items-center justify-between rounded-2xl px-5 py-3.5 text-base font-bold transition-colors duration-150 ease-[var(--ease-out-strong)]",
													isActive
														? "bg-primary text-primary-foreground shadow-sm"
														: "text-foreground [@media(hover:hover)_and_(pointer:fine)]:hover:bg-surface"
												)}
											>
												<span>{item.label}</span>
												{isActive && <Check className="h-4 w-4" aria-hidden="true" />}
											</Link>
										);
									})}
									<div className="pt-2">
										<Button asChild size="lg" className="w-full gap-2.5 rounded-2xl">
											<a
												href="#menu"
												onClick={(e) => handleNavigate(e, "menu", "#menu")}
											>
												<ShoppingBag className="h-5 w-5" />
												<span>Pesan sekarang</span>
											</a>
										</Button>
									</div>
								</nav>
							</motion.div>
						)}
					</AnimatePresence>
				</div>
			</header>

			<AnimatePresence>
				{isMobileMenuOpen && (
					<motion.div
						initial={{ opacity: 0 }}
						animate={{ opacity: 1, transition: { duration: 0.2 } }}
						exit={{ opacity: 0, transition: { duration: 0.14 } }}
						className="fixed inset-0 z-40 bg-black/45 lg:hidden"
						onClick={closeMobileMenu}
						aria-hidden="true"
					/>
				)}
			</AnimatePresence>
		</>
	);
};

export default Header;
