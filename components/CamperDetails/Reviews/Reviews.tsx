"use client";

import useCamperReviews from "@/lib/hooks/useCamperReviews";
import styles from "./Reviews.module.css";

interface ReviewsProps {
  camperId: string;
}

export default function Reviews({ camperId }: ReviewsProps) {
  const { data, isLoading, isError } = useCamperReviews(camperId);

  if (isLoading) {
    return <p>Loading reviews...</p>;
  }

  if (isError) {
    return <p>Unable to load reviews.</p>;
  }

  if (!data || data.length === 0) {
    return <p>No reviews yet.</p>;
  }

  return (
    <section className={styles.reviews}>
      <h2>Reviews</h2>

      <div className={styles.reviewBlocks}>
        {data.map((review) => (
          <article key={review.id} className={styles.review}>
            <div className={styles.person}>
              <div className={styles.avatar}>
                {review.reviewer_name.charAt(0).toUpperCase()}
              </div>

              <div className={styles.personInfo}>
                <h3>{review.reviewer_name}</h3>

                <div className={styles.rating}>
                  {"★".repeat(review.reviewer_rating)}
                  {"☆".repeat(5 - review.reviewer_rating)}
                </div>
              </div>
            </div>

            <p>{review.comment}</p>
          </article>
        ))}
      </div>
    </section>
  );
}