export interface TestimonialData {
	id: string;
	quote: string;
	link: string;
	name: string;
	role: string;
	stars: number;
	image: string;
}

export const TESTIMONIALS: readonly TestimonialData[] = [
	{
		id: "bopak-castello",
		quote: "Cheese stick-nya renyah, harus coba!",
		link: "https://www.instagram.com/p/Cw1lSury0cp/",
		name: "Bopak Castello",
		role: "Komedian dan figur publik",
		stars: 5,
		image: "bopak.jpeg",
	},
	{
		id: "nyak-kopsah",
		quote: "Gurih banget cheese stick-nya!",
		link: "https://www.instagram.com/stories/highlights/17965840574637480/",
		name: "Nyak Kopsah",
		role: "Kreator kuliner",
		stars: 4.5,
		image: "kopsah.jpg",
	},
	{
		id: "audy-item",
		quote: "Cheese stick dan pie susunya juara.",
		link: "https://www.instagram.com/stories/highlights/17875161236808935/",
		name: "Audy Item",
		role: "Penyanyi",
		stars: 4.5,
		image: "audy.jpg",
	},
	{
		id: "dustin-tiffani",
		quote: "Kejunya terasa kuat dan melekat di lidah.",
		link: "https://www.instagram.com/stories/highlights/18016160635396785/",
		name: "Dustin Tiffani",
		role: "Komedian dan kreator konten",
		stars: 4.5,
		image: "dustin.jpg",
	},
	{
		id: "fitri-salhuteru",
		quote: "Buat yang suka nyemil seperti aku, boleh coba ini.",
		link: "https://www.instagram.com/stories/highlights/17951403782157014/",
		name: "Fitri Salhuteru",
		role: "Pengusaha",
		stars: 4,
		image: "fitri.jpg",
	},
	{
		id: "tike-priyatnakusuma",
		quote: "Yang suka camilan renyah dan terasa kejunya, boleh coba Cheese Stick Koe.",
		link: "https://www.instagram.com/stories/highlights/17945089205058105/",
		name: "Tike Priyatnakusuma",
		role: "Aktris dan penyiar",
		stars: 5,
		image: "tike.jpg",
	},
	{
		id: "gunawan-sudrajat",
		quote: "Camilan cheese stick yang pas sekali untuk teman nonton di rumah.",
		link: "https://www.instagram.com/stories/highlights/17956963832173114/",
		name: "Gunawan Sudrajat",
		role: "Aktor dan model",
		stars: 5,
		image: "gunawan.jpg",
	},
];

export const TESTIMONIAL_STATS = [
	{
		value: "98%",
		label: "Pelanggan puas dan pesan kembali",
	},
	{
		value: "300+",
		label: "Ulasan baik dari pembeli",
	},
	{
		value: "4,9/5",
		label: "Nilai rata-rata dari pembeli",
	},
] as const;
