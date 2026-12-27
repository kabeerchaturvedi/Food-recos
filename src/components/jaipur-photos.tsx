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

/** The order they had in the collage, three to a row. */
const PHOTOS = [
  cityPalace, hawaMahal, palaceWindow,
  lotusGate, paintedArches, greenGate,
  pinkArch, roseGate, floralArch,
  mirrorWall, chandelier, courtyard,
];

/** A backdrop that fills its positioned parent, dimmed behind the text in the middle. */
export function JaipurPhotos() {
  return (
    <div className="absolute inset-0 -z-10 grid grid-cols-3 grid-rows-4 md:grid-cols-6 md:grid-rows-2">
      {PHOTOS.map((photo) => (
        <Image key={photo.src} src={photo} alt="" preload className="size-full min-h-0 object-cover" />
      ))}
      <div className="absolute inset-0 bg-linear-to-b from-black/25 via-black/75 to-black/25 md:bg-radial md:from-black/80 md:via-black/65 md:to-black/15" />
    </div>
  );
}
