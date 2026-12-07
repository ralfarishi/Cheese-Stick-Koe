import { Clock, MapPin, Phone } from "lucide-react";
import { SITE_CONFIG, buildWhatsAppUrl } from "@/config/site";
import { InstagramIcon, TikTokIcon } from "@/components/ui/BrandIcons";
import { Button } from "@/components/ui/Button";

export const Footer = () => {
	const currentYear = new Date().getFullYear();

	return (
		<footer className="relative overflow-hidden border-t border-surface-20 bg-surface-10 pt-16 pb-8 lg:pt-20">
			<div className="container-custom relative z-10">
				<div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
					<div className="lg:col-span-2">
						<p className="mb-4 font-logo text-3xl text-primary sm:text-4xl">
							{SITE_CONFIG.name}
						</p>
						<p className="mb-6 max-w-md text-base leading-relaxed text-muted-foreground">
							Usaha rumahan di Bekasi yang membuat cheese stick keju Edam asli, bolu,
							brownies, dan Es Yakult bersertifikat halal resmi.
						</p>
						<div className="inline-flex items-center gap-2.5 text-sm font-semibold text-foreground">
							<MapPin className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
							<span>{SITE_CONFIG.location}</span>
						</div>
					</div>

					<div>
						<h2 className="mb-5 flex items-center gap-2 font-sans text-lg font-bold text-foreground">
							<Phone className="h-5 w-5 text-primary" aria-hidden="true" />
							<span>Pesan lewat WhatsApp</span>
						</h2>
						<div className="space-y-3">
							{SITE_CONFIG.contacts.map((contact) => (
								<a
									key={contact.id}
									href={buildWhatsAppUrl(contact.waNumber)}
									target="_blank"
									rel="noopener noreferrer"
									className="group block rounded-2xl border border-surface-20 bg-surface p-4 transition-colors duration-150 ease-[var(--ease-out-strong)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary [@media(hover:hover)_and_(pointer:fine)]:hover:border-primary/40"
								>
									<p className="mb-0.5 text-xs font-semibold text-muted-foreground">
										Chat {contact.label}
									</p>
									<p className="text-base font-bold text-foreground transition-colors duration-150 [@media(hover:hover)_and_(pointer:fine)]:group-hover:text-primary tabular-nums">
										{contact.displayPhone}
									</p>
								</a>
							))}
						</div>
					</div>

					<div>
						<h2 className="mb-5 flex items-center gap-2 font-sans text-lg font-bold text-foreground">
							<Clock className="h-5 w-5 text-primary" aria-hidden="true" />
							<span>Jam buka</span>
						</h2>
						<div className="mb-7 rounded-2xl border border-surface-20 bg-surface p-4">
							<p className="mb-0.5 text-xs font-semibold text-muted-foreground">
								{SITE_CONFIG.openingDays}
							</p>
							<p className="text-base font-bold text-foreground tabular-nums">
								{SITE_CONFIG.openingHours}
							</p>
						</div>

						<h3 className="mb-3 font-sans text-base font-bold text-foreground">
							Media sosial kami
						</h3>
						<div className="flex gap-3">
							<Button
								variant="secondary"
								size="icon"
								asChild
								className="h-11 w-11 rounded-full [@media(hover:hover)_and_(pointer:fine)]:hover:bg-primary [@media(hover:hover)_and_(pointer:fine)]:hover:text-primary-foreground"
							>
								<a
									href={SITE_CONFIG.socials.instagram.href}
									target="_blank"
									rel="noopener noreferrer"
									aria-label={SITE_CONFIG.socials.instagram.label}
								>
									<InstagramIcon className="h-5 w-5" />
								</a>
							</Button>
							<Button
								variant="secondary"
								size="icon"
								asChild
								className="h-11 w-11 rounded-full [@media(hover:hover)_and_(pointer:fine)]:hover:bg-foreground [@media(hover:hover)_and_(pointer:fine)]:hover:text-background"
							>
								<a
									href={SITE_CONFIG.socials.tiktok.href}
									target="_blank"
									rel="noopener noreferrer"
									aria-label={SITE_CONFIG.socials.tiktok.label}
								>
									<TikTokIcon className="h-5 w-5" />
								</a>
							</Button>
						</div>
					</div>
				</div>

				<div className="mt-10 border-t border-surface-20 pt-6">
					<div className="flex flex-col items-center justify-between gap-3 text-sm text-muted-foreground md:flex-row">
						<p>
							Hak cipta &copy; {currentYear} {SITE_CONFIG.name}. Seluruh hak dilindungi.
						</p>
						<p>
							Dikembangkan oleh{" "}
							<a
								href="https://alfarishi.my.id"
								target="_blank"
								rel="noopener noreferrer"
								className="font-bold text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary [@media(hover:hover)_and_(pointer:fine)]:hover:underline"
							>
								Al Farishi
							</a>
						</p>
					</div>
				</div>
			</div>
		</footer>
	);
};

export default Footer;
