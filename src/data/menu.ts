export type MenuTabId = "popular" | "cakes" | "snacks";

export interface MenuProduct {
	id: string;
	image: string;
	name: string;
	description: string;
	price: number;
	variants?: readonly string[];
	badge?: string;
}

export const MENU_TABS: readonly { id: MenuTabId; label: string }[] = [
	{ id: "popular", label: "Paling laris" },
	{ id: "cakes", label: "Bolu dan brownies" },
	{ id: "snacks", label: "Panggang dan gurih" },
];

export const MENU_DATA: Record<MenuTabId, readonly MenuProduct[]> = {
	popular: [
		{
			id: "cs-pouch-1kg",
			image: "cheese_stick_pouch_1_kg.jpeg",
			name: "Cheese Stick Kantong 1 kg",
			description: "Isi 4 kantong ukuran 250 gram, pas untuk stok camilan keluarga di rumah.",
			price: 170000,
			badge: "Hemat keluarga",
		},
		{
			id: "cs-pouch-500g",
			image: "cheese_stick_pouch_500_gr.webp",
			name: "Cheese Stick Kantong 500 gram",
			description: "Isi 2 kantong ukuran 250 gram dengan keju Edam asli yang gurih dan renyah.",
			price: 85000,
		},
		{
			id: "cs-pouch-250g",
			image: "cheese_stick_pouch_250_gr.webp",
			name: "Cheese Stick Kantong 250 gram",
			description: "Satu kantong 250 gram dengan klip kedap udara supaya tetap renyah.",
			price: 42500,
			badge: "Favorit",
		},
		{
			id: "cs-pouch-100g",
			image: "cheese_stick_pouch_100_gr.webp",
			name: "Cheese Stick Kantong 100 gram",
			description: "Kemasan ringkas 100 gram yang mudah dibawa untuk teman perjalanan.",
			price: 17500,
		},
		{
			id: "cs-jar-150g",
			image: "cheese_stick_jar_150_gr.jpeg",
			name: "Cheese Stick Toples 150 gram",
			description: "Kemasan toples tabung 150 gram, rapi untuk meja tamu atau bingkisan.",
			price: 38000,
		},
		{
			id: "cs-jar-225g",
			image: "cheese_stick_jar_225_gr.jpeg",
			name: "Cheese Stick Toples 225 gram",
			description: "Kemasan toples tabung 225 gram yang praktis disimpan dan disajikan.",
			price: 50000,
		},
		{
			id: "es-yakult",
			image: "yakult.jpeg",
			name: "Es Yakult Buah",
			description:
				"Minuman dingin perpaduan Yakult dan rasa buah: Stroberi, Leci, Anggur, Jambu, Jeruk, Melon, Sirsak, atau Mangga.",
			variants: [
				"Stroberi",
				"Leci",
				"Anggur",
				"Jambu",
				"Jeruk",
				"Melon",
				"Sirsak",
				"Mangga",
			],
			price: 10000,
		},
		{
			id: "pie-susu",
			image: "pie.jpeg",
			name: "Pie Susu",
			description: "Kulit pie renyah dengan isian vla susu lembut yang manisnya pas.",
			price: 4500,
		},
		{
			id: "banana-strudel",
			image: "strudel.webp",
			name: "Banana Strudel",
			description: "Pisang manis dan cokelat lumer dalam balutan puff pastry berlapis.",
			price: 60000,
		},
	],
	cakes: [
		{
			id: "bolu-batik-premium",
			image: "bolu_batik_premium.webp",
			name: "Bolu Batik Premium 20×20 cm",
			description: "Bolu lapis lembut bermotif batik lukis tangan, ukuran loyang 20×20 sentimeter.",
			price: 185000,
			badge: "Premium",
		},
		{
			id: "bolu-marmer",
			image: "bolu_marmer.webp",
			name: "Bolu Marmer",
			description: "Bolu klasik motif marmer vanila dan cokelat, ukuran loyang 22 sentimeter.",
			price: 70000,
		},
		{
			id: "bolu-pisang",
			image: "bolu_pisang.webp",
			name: "Bolu Pisang",
			description: "Bolu panggang harum dari pisang matang asli, ukuran loyang 22 sentimeter.",
			price: 70000,
		},
		{
			id: "bolu-zebra",
			image: "bolu_zebra.webp",
			name: "Bolu Zebra",
			description: "Bolu lembut motif belang berlapis rapi, ukuran loyang 22 sentimeter.",
			price: 70000,
		},
		{
			id: "bolu-marmer-pandan",
			image: "bolu_marmer_pan.webp",
			name: "Bolu Marmer Pandan",
			description: "Bolu marmer dengan aroma pandan wangi, ukuran loyang 22 sentimeter.",
			price: 70000,
		},
		{
			id: "bolu-cokelat-chocochip",
			image: "bolu_coklat_coc.webp",
			name: "Bolu Cokelat Chocochip",
			description: "Bolu cokelat lembut bertabur butiran chocochip, loyang 22 sentimeter.",
			price: 70000,
		},
		{
			id: "bolu-sukade",
			image: "bolu_sukade.webp",
			name: "Bolu Sukade",
			description: "Bolu lembut dengan potongan manisan buah sukade, loyang 22 sentimeter.",
			price: 70000,
		},
		{
			id: "bolu-gula-merah",
			image: "bolu_gula_merah.webp",
			name: "Bolu Gula Merah",
			description: "Bolu manis legit beraroma gula aren pilihan, ukuran loyang 22 sentimeter.",
			price: 70000,
		},
		{
			id: "bolu-kismis",
			image: "bolu_kismis.webp",
			name: "Bolu Kismis",
			description: "Bolu panggang lembut dengan taburan kismis manis, loyang 22 sentimeter.",
			price: 70000,
		},
		{
			id: "bolu-keju",
			image: "bolu_keju.webp",
			name: "Bolu Keju",
			description: "Bolu lembut dengan parutan keju melimpah di atasnya, loyang 22 sentimeter.",
			price: 80000,
		},
		{
			id: "bolu-meses",
			image: "bolu_meses.webp",
			name: "Bolu Meses",
			description: "Bolu panggang lembut dengan taburan meses cokelat padat, loyang 22 sentimeter.",
			price: 80000,
		},
		{
			id: "brownies-cokelat",
			image: "brownies_coklat.webp",
			name: "Brownies Cokelat",
			description: "Brownies cokelat pekat bertekstur lembut untuk teman minum teh atau kopi.",
			price: 60000,
		},
		{
			id: "brownies-keju",
			image: "brownies_keju.webp",
			name: "Brownies Keju",
			description: "Perpaduan manisnya brownies cokelat dengan lapisan keju gurih di atasnya.",
			price: 60000,
		},
		{
			id: "brownies-cokelat-keju",
			image: "brownies_coklat_keju.webp",
			name: "Brownies Cokelat Keju",
			description: "Brownies lembut dengan dua taburan sekaligus, cokelat dan parutan keju.",
			price: 65000,
		},
	],
	snacks: [
		{
			id: "mac-schotel-20x20",
			image: "mac-schotel20x20.jpg",
			name: "Macaroni Schotel 20×20 cm",
			description: "Makaroni panggang saus susu, daging, dan keju untuk porsi makan bersama.",
			price: 95000,
		},
		{
			id: "brownies-panggang-20x20",
			image: "brownies-panggang20x20.webp",
			name: "Brownies Panggang 20×20 cm",
			description: "Brownies panggang dengan permukaan renyah tipis dan bagian dalam padat.",
			price: 85000,
		},
		{
			id: "spaghetti-brulee-20x20",
			image: "brule20x20.jpg",
			name: "Spaghetti Brulee 20×20 cm",
			description: "Spageti saus bolognese dengan siraman saus keju bechamel panggang.",
			price: 120000,
		},
		{
			id: "brownies-panggang-20x10",
			image: "brownies-panggang20x10.webp",
			name: "Brownies Panggang 20×10 cm",
			description: "Ukuran loyang sedang 20×10 sentimeter, pas untuk hantaran atau camilan sore.",
			price: 45000,
		},
		{
			id: "mac-schotel-20x10",
			image: "mac-schotel20x10.webp",
			name: "Macaroni Schotel 20×10 cm",
			description: "Makaroni panggang gurih ukuran loyang sedang 20×10 sentimeter.",
			price: 50000,
		},
		{
			id: "mac-schotel-15x10",
			image: "mac-schotel15x10.jpg",
			name: "Macaroni Schotel 15×10 cm",
			description: "Makaroni panggang ukuran personal 15×10 sentimeter yang hangat dan mengenyangkan.",
			price: 30000,
		},
	],
};
