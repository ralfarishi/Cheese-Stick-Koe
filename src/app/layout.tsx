import "@/styles/globals.css";

import type { Metadata, Viewport } from "next";
import { Fraunces, Pattaya, Plus_Jakarta_Sans } from "next/font/google";
import Script from "next/script";
import { Analytics } from "@vercel/analytics/next";
import type { ReactNode } from "react";
import { SITE_CONFIG } from "@/config/site";
import { AppProviders } from "./providers";

const plusJakartaSans = Plus_Jakarta_Sans({
	subsets: ["latin"],
	display: "swap",
	variable: "--font-jakarta",
});

const fraunces = Fraunces({
	subsets: ["latin"],
	display: "swap",
	variable: "--font-fraunces",
});

const pattaya = Pattaya({
	weight: "400",
	subsets: ["latin"],
	display: "swap",
	variable: "--font-pattaya",
});

export const metadata: Metadata = {
	metadataBase: new URL(SITE_CONFIG.url),
	title: SITE_CONFIG.title,
	description: SITE_CONFIG.description,
	keywords: [
		"cheese stick bekasi",
		"cheese stick keju edam",
		"toko kue rumahan bekasi",
		"bolu panggang bekasi",
		"brownies bekasi",
		"camilan halal bekasi",
		"es yakult buah",
	],
	alternates: {
		canonical: "/",
	},
	manifest: "/site.webmanifest",
	icons: {
		icon: [
			{ url: "/favicon.ico" },
			{ url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
			{ url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
		],
		apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
	},
	openGraph: {
		type: "website",
		locale: "id_ID",
		url: SITE_CONFIG.url,
		siteName: SITE_CONFIG.name,
		title: SITE_CONFIG.title,
		description: SITE_CONFIG.description,
		images: [
			{
				url: "/img/galleries/cheese_stick_3.jpeg",
				width: 1200,
				height: 1600,
				alt: "Cheese stick keju Edam dalam mangkuk, toples, dan kantong buatan Cheese Stick Koe",
			},
		],
	},
	twitter: {
		card: "summary_large_image",
		title: SITE_CONFIG.title,
		description: SITE_CONFIG.description,
		images: ["/img/galleries/cheese_stick_3.jpeg"],
	},
};

export const viewport: Viewport = {
	width: "device-width",
	initialScale: 1,
	maximumScale: 5,
	themeColor: [
		{ media: "(prefers-color-scheme: light)", color: "#fcf9f5" },
		{ media: "(prefers-color-scheme: dark)", color: "#15100e" },
	],
};

const THEME_INIT_SCRIPT = `(function(){try{var s=localStorage.getItem('theme');var d=s==='dark'||(s!=='light'&&window.matchMedia('(prefers-color-scheme: dark)').matches);if(d){document.documentElement.classList.add('dark');document.documentElement.style.colorScheme='dark';}else{document.documentElement.classList.remove('dark');document.documentElement.style.colorScheme='light';}}catch(e){}})();`;

const BAKERY_JSON_LD = JSON.stringify({
	"@context": "https://schema.org",
	"@type": "Bakery",
	name: SITE_CONFIG.name,
	url: SITE_CONFIG.url,
	image: `${SITE_CONFIG.url}/img/galleries/cheese_stick_3.jpeg`,
	description: SITE_CONFIG.description,
	telephone: "+62-811-973-173",
	priceRange: "Rp4.500 - Rp170.000",
	servesCuisine: ["Camilan Keju", "Kue Rumahan", "Roti dan Bolu"],
	address: {
		"@type": "PostalAddress",
		addressLocality: "Bekasi",
		addressRegion: "Jawa Barat",
		addressCountry: "ID",
	},
	openingHoursSpecification: [
		{
			"@type": "OpeningHoursSpecification",
			dayOfWeek: [
				"Monday",
				"Tuesday",
				"Wednesday",
				"Thursday",
				"Friday",
				"Saturday",
				"Sunday",
			],
			opens: "08:00",
			closes: "22:00",
		},
	],
	sameAs: [SITE_CONFIG.socials.instagram.href, SITE_CONFIG.socials.tiktok.href],
}).replace(/</g, "\\u003c");

const RootLayout = ({ children }: { children: ReactNode }) => {
	return (
		<html
			lang="id"
			suppressHydrationWarning
			className={`${plusJakartaSans.variable} ${fraunces.variable} ${pattaya.variable}`}
		>
			<head>
				<script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
				<script
					type="application/ld+json"
					dangerouslySetInnerHTML={{ __html: BAKERY_JSON_LD }}
				/>
			</head>
			<body className="antialiased">
				<Script id="google-tag-manager" strategy="afterInteractive">
					{`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${SITE_CONFIG.gtmId}');`}
				</Script>
				<noscript>
					<iframe
						src={`https://www.googletagmanager.com/ns.html?id=${SITE_CONFIG.gtmId}`}
						height="0"
						width="0"
						title="Google Tag Manager"
						style={{ display: "none", visibility: "hidden" }}
					/>
				</noscript>

				<a
					href="#main"
					className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[10000] focus:rounded-full focus:bg-primary focus:px-5 focus:py-2.5 focus:text-sm focus:font-bold focus:text-primary-foreground focus:shadow-lg"
				>
					Langsung ke isi utama
				</a>

				<AppProviders>{children}</AppProviders>
				<Analytics />
			</body>
		</html>
	);
};

export default RootLayout;
