export type GalleryHeight = "short" | "medium" | "tall";
export type GalleryCategory = "cakes" | "snacks" | "drinks";

export interface GalleryItemData {
	id: string;
	image: string;
	name: string;
	category: GalleryCategory;
	height: GalleryHeight;
}

export const GALLERY_CATEGORY_LABELS: Record<GalleryCategory, string> = {
	cakes: "Bolu dan kue",
	snacks: "Cheese stick",
	drinks: "Minuman segar",
};

export const GALLERY_ITEMS: readonly GalleryItemData[] = [
	{
		id: "cheese-stick-piring",
		image: "cheese_stick_2.jpeg",
		name: "Cheese stick keju Edam siap saji",
		category: "snacks",
		height: "tall",
	},
	{
		id: "cheese-stick-renyah",
		image: "cheese_stick_3.jpeg",
		name: "Tekstur renyah cheese stick rumahan",
		category: "snacks",
		height: "short",
	},
	{
		id: "bolu-kismis",
		image: "bolu.jpeg",
		name: "Bolu kismis loyang bulat",
		category: "cakes",
		height: "tall",
	},
	{
		id: "cheese-stick-edam",
		image: "cheese_stick_1.jpeg",
		name: "Cheese stick keju Edam renyah",
		category: "snacks",
		height: "medium",
	},
	{
		id: "pilihan-bolu",
		image: "varian-bolu.jpeg",
		name: "Pilihan bolu panggang loyang 22 cm",
		category: "cakes",
		height: "medium",
	},
	{
		id: "es-yakult-buah",
		image: "varian-yakult.jpeg",
		name: "Delapan rasa Es Yakult Buah",
		category: "drinks",
		height: "tall",
	},
	{
		id: "kemasan-toples",
		image: "cheese-stick-tabung.jpeg",
		name: "Cheese stick kemasan toples tabung",
		category: "snacks",
		height: "short",
	},
	{
		id: "potongan-bolu",
		image: "potongan-bolu.jpeg",
		name: "Potongan bolu lembut untuk suguhan",
		category: "cakes",
		height: "medium",
	},
	{
		id: "kotak-hantaran-bolu",
		image: "bolu-kardus.jpeg",
		name: "Kemasan kotak bolu siap kirim",
		category: "cakes",
		height: "tall",
	},
	{
		id: "kemasan-kantong",
		image: "cheese-stick-pouch.jpeg",
		name: "Cheese stick kemasan kantong kedap udara",
		category: "snacks",
		height: "medium",
	},
	{
		id: "paket-kantong-keluarga",
		image: "cheese-stick-pouch-2.jpeg",
		name: "Paket kantong cheese stick untuk stok rumah",
		category: "snacks",
		height: "short",
	},
];
