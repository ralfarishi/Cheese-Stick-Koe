import dynamic from "next/dynamic";
import { About } from "@/components/sections/About";
import { ClientOverlays } from "@/components/overlays/ClientOverlays";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { Hero } from "@/components/sections/Hero";

const Menu = dynamic(() => import("@/components/sections/Menu"));
const Galleries = dynamic(() => import("@/components/sections/Galleries"));
const Testimonials = dynamic(() => import("@/components/sections/Testimonials"));

const HomePage = () => {
	return (
		<>
			<Header />
			<main id="main">
				<Hero />
				<About />
				<Menu />
				<Galleries />
				<Testimonials />
			</main>
			<Footer />
			<ClientOverlays />
		</>
	);
};

export default HomePage;
