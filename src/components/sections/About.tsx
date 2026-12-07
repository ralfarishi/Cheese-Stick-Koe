import Image from "next/image";
import { Award, Check, Flame, PackageCheck, UsersRound } from "lucide-react";
import { ABOUT_BENEFITS, ABOUT_FEATURES } from "@/data/about";
import { Card } from "@/components/ui/Card";

const FEATURE_ICONS = {
	edam: Award,
	fresh: Flame,
	price: PackageCheck,
} as const;

export const About = () => {
	return (
		<section id="about" className="relative overflow-hidden bg-background py-20 lg:py-28">
			<div className="container-custom relative z-10">
				<div className="mx-auto max-w-2xl text-center">
					<p className="mb-2 text-sm font-bold tracking-wide text-primary">
						Tentang kami
					</p>
					<h2 className="mb-4 text-3xl font-bold sm:text-4xl lg:text-5xl">
						Kue dan camilan rumahan dari{" "}
						<span className="text-primary">bahan pilihan</span>
					</h2>
					<p className="text-base leading-relaxed text-muted-foreground sm:text-lg">
						Cheese Stick Koe adalah usaha rumahan di Bekasi yang membuat cheese stick
						keju Edam asli serta aneka kue panggang untuk keluarga.
					</p>
				</div>

				<div className="mt-14 grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
					<div className="space-y-4">
						<div className="relative aspect-4/3 overflow-hidden rounded-3xl border border-surface-20 bg-surface shadow-md">
							<Image
								src="/img/food.jpg"
								alt="Aneka kue panggang dan camilan buatan dapur Cheese Stick Koe"
								fill
								sizes="(min-width: 1024px) 50vw, 100vw"
								className="object-cover transition-transform duration-300 ease-[var(--ease-out-strong)] [@media(hover:hover)_and_(pointer:fine)]:hover:scale-105"
							/>
						</div>

						<Card className="flex items-center gap-4 p-5">
							<div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-primary/10">
								<UsersRound className="h-6 w-6 text-primary" aria-hidden="true" />
							</div>
							<div>
								<p className="text-xl font-bold text-foreground tabular-nums sm:text-2xl">
									300+ pelanggan tetap
								</p>
								<p className="text-sm text-muted-foreground">
									Memesan rutin untuk camilan rumah, suguhan tamu, dan hantaran
								</p>
							</div>
						</Card>
					</div>

					<div className="space-y-8">
						<div className="space-y-3.5">
							<p className="text-base leading-relaxed text-foreground sm:text-lg">
								Selain cheese stick dalam kemasan kantong dan toples, kami juga
								memanggang{" "}
								<span className="font-semibold text-primary">
									bolu loyang, brownies, pie susu, banana strudel, makaroni panggang
								</span>
								, serta meracik Es Yakult Buah.
							</p>
							<p className="text-base leading-relaxed text-muted-foreground">
								Setiap pesanan kami buat baru supaya rasa gurih keju dan lembutnya
								kue tetap terasa saat sampai di rumah kamu.
							</p>
						</div>

						<ul className="grid gap-2.5 sm:grid-cols-2" aria-label="Keunggulan produk kami">
							{ABOUT_BENEFITS.map((benefit) => (
								<li
									key={benefit}
									className="flex items-center gap-3 rounded-xl border border-surface-20 bg-surface p-3"
								>
									<span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-success text-success-foreground">
										<Check className="h-3.5 w-3.5" aria-hidden="true" />
									</span>
									<span className="text-sm font-medium text-foreground">
										{benefit}
									</span>
								</li>
							))}
						</ul>

						<div className="grid gap-3.5">
							{ABOUT_FEATURES.map((feature) => {
								const Icon = FEATURE_ICONS[feature.id];
								return (
									<Card
										key={feature.id}
										className="p-5 transition-shadow duration-200 ease-[var(--ease-out-strong)] [@media(hover:hover)_and_(pointer:fine)]:hover:shadow-md"
									>
										<div className="flex items-start gap-4">
											<div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary text-primary-foreground">
												<Icon className="h-5 w-5" aria-hidden="true" />
											</div>
											<div>
												<h3 className="mb-1 font-sans text-base font-bold text-foreground">
													{feature.title}
												</h3>
												<p className="text-sm leading-relaxed text-muted-foreground">
													{feature.description}
												</p>
											</div>
										</div>
									</Card>
								);
							})}
						</div>
					</div>
				</div>
			</div>
		</section>
	);
};

export default About;
