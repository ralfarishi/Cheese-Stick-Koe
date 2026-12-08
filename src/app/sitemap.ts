import type { MetadataRoute } from "next";
import { SITE_CONFIG } from "@/config/site";
import { GALLERY_ITEMS } from "@/data/gallery";

const LAST_CONTENT_UPDATE = new Date("2026-12-08T00:00:00+07:00");

const sitemap = (): MetadataRoute.Sitemap => {
	const imageUrls = GALLERY_ITEMS.map(
		(item) => `${SITE_CONFIG.url}/img/galleries/${item.image}`
	);

	return [
		{
			url: `${SITE_CONFIG.url}/`,
			lastModified: LAST_CONTENT_UPDATE,
			images: imageUrls,
		},
	];
};

export default sitemap;
