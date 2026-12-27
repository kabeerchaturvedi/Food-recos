import Image from "next/image";
import chandelier from "@/images/jaipur/chandelier.webp";
import cityPalace from "@/images/jaipur/city-palace.webp";
import courtyard from "@/images/jaipur/courtyard.webp";
import floralArch from "@/images/jaipur/floral-arch.webp";
import greenGate from "@/images/jaipur/green-gate.webp";
import hawaMahal from "@/images/jaipur/hawa-mahal.webp";
import lotusGate from "@/images/jaipur/lotus-gate.webp";
import mirrorWall from "@/images/jaipur/mirror-wall.webp";
import paintedArches from "@/images/jaipur/painted-arches.webp";
import palaceWindow from "@/images/jaipur/palace-window.webp";
import pinkArch from "@/images/jaipur/pink-arch.webp";
import roseGate from "@/images/jaipur/rose-gate.webp";

/** A phone shows the first six. */
const PHOTOS = [
  { src: cityPalace, alt: "City Palace seen through an arch" },
  { src: hawaMahal, alt: "Latticed windows of Hawa Mahal" },
  { src: roseGate, alt: "Gate painted with pink petals" },
  { src: greenGate, alt: "Green gate with a carved wooden door" },
  { src: paintedArches, alt: "A row of painted arches" },
  { src: pinkArch, alt: "Pink archway with white floral patterns" },
  { src: palaceWindow, alt: "Palace front framed by a scalloped arch" },
  { src: lotusGate, alt: "Gate patterned with lotus petals" },
  { src: floralArch, alt: "Arch covered in painted vines" },
  { src: mirrorWall, alt: "Wall of mirror and gold work" },
  { src: chandelier, alt: "Crystal chandelier in a painted hall" },
  { src: courtyard, alt: "Yellow courtyard seen through an arch" },
];

export function JaipurPhotos() {
  return (
    <div className="grid grid-cols-3 md:grid-cols-6">
      {PHOTOS.map(({ src, alt }, i) => (
        <Image key={alt} src={src} alt={alt} preload={i < 6} className={`h-auto w-full ${i < 6 ? "" : "max-md:hidden"}`} />
      ))}
    </div>
  );
}
