"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { TESTIMONIALS, TESTIMONIAL_STATS } from "@/data/testimonials";
import { TestiItem } from "./TestiItem";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { cn } from "@/lib/utils";

export const Testimonials = () => {
	const [currentIndex, setCurrentIndex] = useState(0);
	const [direction, setDirection] = useState<1 | -1>(1);

	const goToSlide = (nextIndex: number, dir: 1 | -1) => {
		setDirection(dir);
		setCurrentIndex(nextIndex);
	};

	const handleNext = () => {
		goToSlide((currentIndex + 1) % TESTIMONIALS.length, 1);
	};

	const handlePrev = () => {
		goToSlide((currentIndex - 1 + TESTIMONIALS.length) % TESTIMONIALS.length, -1);
	};

	return (
		<section id="testimonials" className="relative overflow-hidden bg-surface py-20 lg:py-28">
			<div className="container-custom relative z-10">
				<div className="mx-auto mb-14 max-w-2xl text-center">
					<p className="mb-2 text-sm font-bold tracking-wide text-primary">
						Ulasan pembeli
					</p>
					<h2 className="mb-4 text-3xl font-bold sm:text-4xl lg:text-5xl">
						Kata mereka yang <span className="text-primary">sudah mencoba</span>
					</h2>
					<p className="text-base leading-relaxed text-muted-foreground sm:text-lg">
						Kesan para pelanggan setelah mencoba cheese stick keju Edam dan kue buatan
						kami.
					</p>
				</div>

				<div className="mx-auto max-w-3xl">
					<div className="relative">
						<AnimatePresence mode="wait" custom={direction}>
							<motion.div
								key={TESTIMONIALS[currentIndex].id}
								custom={direction}
								initial={{ opacity: 0, x: direction * 20 }}
								animate={{
									opacity: 1,
									x: 0,
									transition: { duration: 0.22, ease: [0.23, 1, 0.32, 1] },
								}}
								exit={{
									opacity: 0,
									x: direction * -16,
									transition: { duration: 0.14, ease: "easeOut" },
								}}
							>
								<TestiItem
									testimonial={TESTIMONIALS[currentIndex]}
									slideNumber={currentIndex + 1}
									totalSlides={TESTIMONIALS.length}
								/>
							</motion.div>
						</AnimatePresence>
					</div>

					<div className="mt-8 flex items-center justify-center gap-4 sm:gap-6">
						<Button
							variant="secondary"
							size="icon"
							onClick={handlePrev}
							className="h-11 w-11 shrink-0 rounded-full bg-surface-10 text-primary"
							aria-label="Lihat ulasan sebelumnya"
						>
							<ChevronLeft className="h-5 w-5" />
						</Button>

						<div className="flex items-center gap-1" role="group" aria-label="Pilih slide ulasan">
							{TESTIMONIALS.map((item, index) => {
								const isActive = index === currentIndex;
								return (
									<button
										key={item.id}
										type="button"
										onClick={() =>
											goToSlide(index, index >= currentIndex ? 1 : -1)
										}
										aria-label={`Lihat ulasan ${item.name} (${index + 1} dari ${TESTIMONIALS.length})`}
										aria-current={isActive ? "true" : undefined}
										className="group flex h-9 cursor-pointer items-center justify-center px-1.5 focus-visible:outline-none"
									>
										<span
											className={cn(
												"block h-2.5 w-7 origin-center rounded-full transition-[transform,background-color] duration-200 ease-[var(--ease-out-strong)] group-focus-visible:ring-2 group-focus-visible:ring-primary",
												isActive
													? "scale-x-100 bg-primary"
													: "scale-x-[0.38] bg-surface-30 [@media(hover:hover)_and_(pointer:fine)]:group-hover:bg-primary/50"
											)}
										/>
									</button>
								);
							})}
						</div>

						<Button
							variant="secondary"
							size="icon"
							onClick={handleNext}
							className="h-11 w-11 shrink-0 rounded-full bg-surface-10 text-primary"
							aria-label="Lihat ulasan berikutnya"
						>
							<ChevronRight className="h-5 w-5" />
						</Button>
					</div>
				</div>

				<div className="mx-auto mt-16 grid max-w-4xl gap-5 sm:grid-cols-3">
					{TESTIMONIAL_STATS.map((stat) => (
						<Card
							key={stat.label}
							className="p-7 text-center transition-shadow duration-200 ease-[var(--ease-out-strong)] [@media(hover:hover)_and_(pointer:fine)]:hover:shadow-md"
						>
							<p className="mb-1.5 text-3xl font-extrabold text-primary tabular-nums sm:text-4xl">
								{stat.value}
							</p>
							<p className="text-sm font-semibold text-muted-foreground">
								{stat.label}
							</p>
						</Card>
					))}
				</div>
			</div>
		</section>
	);
};

export default Testimonials;
