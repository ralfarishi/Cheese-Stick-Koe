import type { MetadataRoute } from "next";
import { SITE_CONFIG } from "@/config/site";
import { GALLERY_ITEMS } from "@/data/gallery";
import { MENU_DATA } from "@/data/menu";

const LAST_CONTENT_UPDATE = new Date("2026-12-14T00:00:00+07:00");

const sitemap = (): MetadataRoute.Sitemap => {
	const galleryImageUrls = GALLERY_ITEMS.map(
		(item) => `${SITE_CONFIG.url}/img/galleries/${item.image}`
	);
	const menuImageUrls = [
		...MENU_DATA.popular,
		...MENU_DATA.cakes,
		...MENU_DATA.snacks,
	].map((product) => `${SITE_CONFIG.url}/img/menu/${product.image}`);

	const imageUrls = [
		`${SITE_CONFIG.url}/img/food.jpg`,
		...galleryImageUrls,
		...menuImageUrls,
	];

	return [
		{
			url: `${SITE_CONFIG.url}/`,
			lastModified: LAST_CONTENT_UPDATE,
			images: imageUrls,
		},
	];
};

export default sitemap;
