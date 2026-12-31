import full368 from "@/images/jaipur-368.webp";
import full736 from "@/images/jaipur-736.webp";
import phone480 from "@/images/jaipur-phone-480.webp";
import phone720 from "@/images/jaipur-phone-720.webp";

const srcSet = (...images: { src: string; width: number }[]) => images.map(({ src, width }) => `${src} ${width}w`).join(", ");

/**
 * The Jaipur collage at the top of the homepage. It is the biggest thing on the first screen, so
 * each device downloads only the size it needs. A phone gets just the top half, down to the
 * title, so the list stays close.
 */
export function HeroPhoto() {
  return (
    <picture>
      <source media="(max-width: 767px)" srcSet={srcSet(phone480, phone720)} sizes="100vw" width={phone720.width} height={phone720.height} />
      {/* next/image can't resize on a static host, so the sizes are made by hand. */}
      <img
        src={full736.src}
        srcSet={srcSet(full368, full736)}
        sizes="(min-width: 1024px) 368px, 288px"
        width={full736.width}
        height={full736.height}
        fetchPriority="high"
        alt="Twelve photos of Jaipur's palaces, gates and painted arches, titled Jaipur Postcards"
        className="block w-full object-cover object-top max-md:aspect-square md:w-72 lg:w-92"
      />
    </picture>
  );
}
