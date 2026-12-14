export const SITE_CONFIG = {
	name: "Cheese Stick Koe",
	url: "https://www.cheesestick-koe.my.id",
	title: "Cheese Stick Koe — Jual Cheese Stick Keju Edam dan Kue Rumahan Bekasi",
	description:
		"Jual cheese stick (stik keju) keju Edam asli, bolu panggang, brownies, dan Es Yakult halal resmi di Bekasi. Kemasan kantong dan toples, pesan lewat WhatsApp.",
	gaMeasurementId: "G-PH7SMQLB23",
	location: "Bekasi, Jawa Barat, Indonesia",
	openingHours: "08.00 sampai 22.00 WIB",
	openingDays: "Setiap hari",
	contacts: [
		{
			id: "admin-1",
			label: "Admin 1",
			displayPhone: "+62 811-973-173",
			waNumber: "62811973173",
		},
		{
			id: "admin-2",
			label: "Admin 2",
			displayPhone: "+62 812-8147-2627",
			waNumber: "6281281472627",
		},
	],
	socials: {
		instagram: {
			label: "Ikuti Cheese Stick Koe di Instagram",
			handle: "@cheesestick_koe",
			href: "https://www.instagram.com/cheesestick_koe",
		},
		tiktok: {
			label: "Ikuti Cheese Stick Koe di TikTok",
			handle: "@cheesestickkoe",
			href: "https://www.tiktok.com/@cheesestickkoe",
		},
	},
} as const;

export const DEFAULT_WA_GREETING =
	"Halo kak, saya melihat menu di situs Cheese Stick Koe dan ingin bertanya soal pesanan.";

export const buildWhatsAppUrl = (
	phone: string,
	message: string = DEFAULT_WA_GREETING
): string => {
	return `https://wa.me/${encodeURIComponent(phone)}?text=${encodeURIComponent(message)}`;
};

/**
 * Format angka Rupiah sesuai EYD & bahasa-indonesia-plain:
 * Rp tanpa spasi sebelum angka, pemisah ribuan titik (contoh: Rp170.000).
 */
export const formatRupiah = (amount: number): string => {
	return `Rp${Math.round(amount).toLocaleString("id-ID")}`;
};
