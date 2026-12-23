import keyboardDesk from "../assets/gear-hero-keyboard.jpg";
import deskSetup from "../assets/gear-hero-desk.jpg";
import laptopDesk from "../assets/gear-hero-laptop.jpg";
import headphones from "../assets/gear-hero-headphones.jpg";

const gearImages = { keyboardDesk, deskSetup, laptopDesk, headphones };

export function getGearImage(label = "") {
	const value = String(label).toLowerCase();
	if (/headphone|headset|audio|earbud|speaker/.test(value)) return gearImages.headphones;
	if (/laptop|notebook|monitor|display|screen/.test(value)) return gearImages.laptopDesk;
	if (/mouse|keyboard|keycap|peripheral|accessor/.test(value)) return gearImages.keyboardDesk;
	return gearImages.deskSetup;
}

export function useGearImageFallback(event, label = "") {
	const image = event.currentTarget;
	if (image.dataset.fallbackApplied) return;
	image.dataset.fallbackApplied = "true";
	image.src = getGearImage(label);
}
