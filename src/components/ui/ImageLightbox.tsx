"use client";

import Lightbox from "yet-another-react-lightbox";
import "yet-another-react-lightbox/styles.css";

export interface LightboxSlide {
	src: string;
	alt: string;
}

interface ImageLightboxProps {
	slide: LightboxSlide | null;
	onClose: () => void;
}

export const ImageLightbox = ({ slide, onClose }: ImageLightboxProps) => {
	return (
		<Lightbox
			open={slide !== null}
			close={onClose}
			slides={slide ? [slide] : []}
			styles={{
				container: { backgroundColor: "rgba(27, 20, 17, 0.92)" },
			}}
			render={{
				buttonPrev: () => null,
				buttonNext: () => null,
			}}
		/>
	);
};

export default ImageLightbox;
