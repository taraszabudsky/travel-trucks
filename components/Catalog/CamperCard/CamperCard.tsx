import Image from "next/image";
import Link from "next/link";
import type { Camper } from "@/types/camper";
import styles from "./CamperCard.module.css";

import {
FaGasPump,
FaGear,
FaCarSide,
FaMap,
FaStar,
} from "react-icons/fa6";

interface CamperCardProps {
camper: Camper;
}

export default function CamperCard({ camper }: CamperCardProps) {
    console.log("Cover image:", camper.coverImage);
return (



<article className={styles.card}>
<div className={styles.imageWrapper}>
<Image src={camper.coverImage}
  alt={camper.name}
  fill        
  sizes="(max-width: 768px) 100vw, 50vw"        
  className={styles.image}/>
</div>

  <div className={styles.content}>
    <div className={styles.header}>
      <h2 className={styles.title}>{camper.name}</h2>

      <p className={styles.price}>
        €{camper.price.toLocaleString("uk-UA")}
      </p>
    </div>

    <div className={styles.meta}>
      <span>
        <FaStar className={styles.iconStar} />
        {camper.rating} ({camper.totalReviews} Reviews)
      </span>

      <span>
        <FaMap className={styles.icon} />
        {camper.location}
      </span>
    </div>

    <p className={styles.description}>
      {camper.description}
    </p>

    <div className={styles.features}>
      <span>
        <FaGasPump className={styles.icon} />
        {camper.engine}
      </span>

      <span>
        <FaGear className={styles.icon} />
        {camper.transmission}
      </span>

      <span>
        <FaCarSide className={styles.icon} />
        {camper.form.replace("_", " ")}
      </span>
    </div>

    <Link
      href={`/catalog/${camper.id}`}
      target="_blank"
      rel="noopener noreferrer"
      className={styles.button}
    >
      Show more
    </Link>
  </div>
</article>

);
}
