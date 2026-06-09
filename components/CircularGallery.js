import Image from "next/image";

export default function CircularGallery({ items }) {
  return (
    <div className="circular-gallery" aria-label="TRX Trader image gallery">
      <div className="gallery-glow" aria-hidden="true" />
      <div className="gallery-orbit">
        {items.map((item, index) => (
          <figure
            className="gallery-card"
            key={item.image}
            style={{ "--angle": `${index * (360 / items.length)}deg` }}
          >
            <Image
              src={item.image}
              alt={item.alt}
              fill
              sizes="(max-width: 720px) 138px, 188px"
              className="gallery-image"
            />
          </figure>
        ))}
      </div>
    </div>
  );
}
