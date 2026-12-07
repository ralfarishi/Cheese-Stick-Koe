"use client";

import Image from "next/image";
import { Check, Quote, Star } from "lucide-react";
import type { TestimonialData } from "@/data/testimonials";
import { InstagramIcon } from "@/components/ui/BrandIcons";
import { Card } from "@/components/ui/Card";
import { cn } from "@/lib/utils";

interface TestiItemProps {
	testimonial: TestimonialData;
	slideNumber: number;
	totalSlides: number;
}

export const TestiItem = ({ testimonial, slideNumber, totalSlides }: TestiItemProps) => {
	const { quote, link, name, role, stars, image } = testimonial;
	const fullStars = Math.floor(stars);
	const hasHalfStar = stars % 1 !== 0;
	const starText = `${stars.toString().replace(".", ",")} dari 5 bintang`;

	return (
		<Card className="overflow-hidden border-surface-20 bg-surface-10 shadow-md">
			<div className="border-b border-surface-20 bg-surface/60 p-6 sm:px-8 sm:py-7">
				<div className="flex flex-col items-center gap-5 text-center sm:flex-row sm:text-left">
					<div className="relative shrink-0">
						<div className="relative h-20 w-20 overflow-hidden rounded-full ring-4 ring-surface-10 shadow-sm md:h-22 md:w-22">
							<Image
								src={`/img/testimonials/${image}`}
								alt={`Foto ${name}`}
								fill
								sizes="88px"
								className="object-cover"
							/>
						</div>
						<span
							className="absolute -right-0.5 -bottom-0.5 flex h-6 w-6 items-center justify-center rounded-full bg-success text-success-foreground shadow-xs ring-3 ring-surface-10"
							aria-hidden="true"
						>
							<Check className="h-3.5 w-3.5" />
						</span>
					</div>

					<div className="min-w-0 flex-1 space-y-1">
						<h3 className="font-sans text-xl font-bold tracking-tight text-foreground sm:text-2xl">
							{name}
						</h3>
						<p className="text-sm font-semibold text-primary">{role}</p>
						<div
							role="img"
							aria-label={`Penilaian ${starText}`}
							className="mt-2 flex justify-center gap-1 sm:justify-start"
						>
							{Array.from({ length: 5 }).map((_, index) => {
								const isFull = index < fullStars;
								const isHalf = !isFull && index === fullStars && hasHalfStar;
								return (
									<span key={index} className="relative inline-block" aria-hidden="true">
										<Star
											className={cn(
												"h-4 w-4",
												isFull
													? "fill-warning text-warning"
													: "fill-surface-30 text-surface-30"
											)}
										/>
										{isHalf && (
											<span className="absolute inset-0 w-1/2 overflow-hidden">
												<Star className="h-4 w-4 fill-warning text-warning" />
											</span>
										)}
									</span>
								);
							})}
						</div>
					</div>
				</div>
			</div>

			<div className="p-6 sm:p-8">
				<Quote className="mb-3 h-6 w-6 text-primary/30" aria-hidden="true" />
				<blockquote className="text-lg leading-relaxed text-foreground sm:text-xl">
					&ldquo;{quote}&rdquo;
				</blockquote>

				<div className="mt-6 flex items-center justify-between gap-4 border-t border-surface-20 pt-4">
					<a
						href={link}
						target="_blank"
						rel="noopener noreferrer"
						className="inline-flex items-center gap-2 rounded-lg py-1 text-sm font-semibold text-primary transition-colors duration-150 ease-[var(--ease-out-strong)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary [@media(hover:hover)_and_(pointer:fine)]:hover:underline"
					>
						<InstagramIcon className="h-4 w-4 shrink-0" />
						<span>Lihat unggahan asli di Instagram</span>
					</a>

					<span
						className="shrink-0 text-xs font-semibold text-muted-foreground tabular-nums"
						aria-label={`Ulasan ${slideNumber} dari ${totalSlides}`}
					>
						{slideNumber} / {totalSlides}
					</span>
				</div>
			</div>
		</Card>
	);
};

export default TestiItem;
