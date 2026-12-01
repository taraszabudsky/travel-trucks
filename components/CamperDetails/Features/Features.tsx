import type { CamperDetails } from "@/types/camper";
import styles from "./Features.module.css";

interface FeaturesProps {
  camper: CamperDetails;
}

const amenityLabels: Record<string, string> = {
  ac: "Air Conditioning",
  bathroom: "Bathroom",
  kitchen: "Kitchen",
  tv: "TV",
  radio: "Radio",
  refrigerator: "Refrigerator",
  microwave: "Microwave",
  gas: "Gas",
  water: "Water",
};

export default function Features({ camper }: FeaturesProps) {
  return (
    <section className={styles.features}>
      <h2>Vehicle details</h2>

      <div className={styles.amenities}>
        {camper.amenities.map((amenity) => (
          <span key={amenity} className={styles.amenity}>
            {amenityLabels[amenity] ?? amenity}
          </span>
        ))}
      </div>

      <h2>Vehicle specifications</h2>

      <ul className={styles.specifications}>
        <li>
          <span>Form</span>
          <span>{camper.form.replace("_", " ")}</span>
        </li>
        <li>
          <span>Transmission</span>
          <span>{camper.transmission}</span>
        </li>
        <li>
          <span>Engine</span>
          <span>{camper.engine}</span>
        </li>
        <li>
          <span>Length</span>
          <span>{camper.length}</span>
        </li>
        <li>
          <span>Width</span>
          <span>{camper.width}</span>
        </li>
        <li>
          <span>Height</span>
          <span>{camper.height}</span>
        </li>
        <li>
          <span>Tank</span>
          <span>{camper.tank}</span>
        </li>
        <li>
          <span>Consumption</span>
          <span>{camper.consumption}</span>
        </li>
      </ul>
    </section>
  );
}