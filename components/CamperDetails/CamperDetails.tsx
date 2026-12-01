"use client";

import Gallery from "./Gallery/Gallery";
import Features from "./Features/Features";
import Reviews from "./Reviews/Reviews";
import BookingForm from "./BookingForm/BookingForm";
import useCamper from "@/lib/hooks/useCamper";
import styles from "./CamperDetails.module.css";

interface CamperDetailsProps {
camperId: string;
}

export default function CamperDetails({
camperId,
}: CamperDetailsProps) {
const { data, isLoading, isError, error } = useCamper(camperId);

if (isLoading) {
return <p>Loading camper details...</p>;
}

if (isError || !data) {
return <p>Failed to load camper: {error?.message}</p>;
}

console.log(
  "Gallery URLs:",
  data.gallery.map((image) => image.original)
);

return (
<main className={styles.container}>
<div className={styles.details}>
<section className={styles.topSection}>
<Gallery          images={data.gallery}          camperName={data.name}        />

      <div className={styles.infoContainer}>
        <section className={styles.headerRating}>
          <div className={styles.headerContent}>
            <h1>{data.name}</h1>

            <div className={styles.detailsInfo}>
              <p>
                <span className={styles.star}>★</span>
                {data.rating} ({data.totalReviews} reviews)
              </p>

              <p>{data.location}</p>

              <p className={styles.price}>
                €{data.price.toLocaleString("uk-UA")}
              </p>
            </div>
          </div>

          <p className={styles.description}>
            {data.description}
          </p>
        </section>

        <Features camper={data} />
      </div>
    </section>

    <section className={styles.bottomSection}>
      <Reviews camperId={camperId} />

      <BookingForm camperId={camperId} />
    </section>
  </div>
</main>

);
}