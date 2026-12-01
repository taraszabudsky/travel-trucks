import Image from "next/image";
import type { CamperImage } from "@/types/camper";
import styles from "./Gallery.module.css";

interface GalleryProps {
  images?: CamperImage[];
  camperName: string;
}

export default function Gallery({
  images,
  camperName,
}: GalleryProps) {
  if (!Array.isArray(images) || images.length === 0) {
    return <p>Gallery is currently unavailable.</p>;
  }

  const sortedImages = [...images].sort(
    (a, b) => a.order - b.order
  );

  // Додаємо четверту мініатюру
  const galleryImages = [
    ...sortedImages,
    {
      ...sortedImages[0],
      id: `${sortedImages[0].id}-duplicate`,
      order: sortedImages.length + 1,
    },
  ];

  return (
    <div className={styles.gallery}>
      {galleryImages.map((image, index) => (
        <div key={image.id} className={styles.imageWrapper}>
          <Image
            src={image.original}
            alt={`${camperName} — photo ${index + 1}`}
            fill
            sizes="(max-width: 768px) 100vw, 25vw"
            className={styles.image}
            loading={index === 0 ? "eager" : "lazy"}
          />
        </div>
      ))}
    </div>
  );
}