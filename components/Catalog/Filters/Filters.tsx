"use client";

import { useState } from "react";
import useCamperFilters from "@/lib/hooks/useCamperFilters";
import type {
  CamperFilters,
  CamperForm,
  Transmission,
  Engine,
} from "@/types/camper";
import styles from "./Filters.module.css";

interface FiltersProps {
  onFilterChange: (filters: CamperFilters) => void;
}

export default function Filters({ onFilterChange }: FiltersProps) {
  const { data, isLoading, isError } = useCamperFilters();

  const [filters, setFilters] = useState<CamperFilters>({});
  
  const handleChange = (name: keyof CamperFilters, value: string) => {
    setFilters((prev) => ({
      ...prev,
      [name]: value || undefined,
    }));
  };

  const handleSearch = () => {
    onFilterChange(filters);
  };

  const handleReset = () => {
    setFilters({});
    onFilterChange({});
  };

  if (isLoading) return <p>Loading filters...</p>;

  if (isError || !data) {
    return <p>Unable to load filters.</p>;
  }

  return (
    <aside className={styles.filters}>
      <div className={styles.info}>
        <div className={styles.location}>
          <label className={styles.label} htmlFor="location">
            Location
          </label>

          <div className={styles.inputWrapper}>
            <svg
  className={styles.locationIcon}
  width="20"
  height="20"
  viewBox="0 0 24 24"
  fill="none"
  aria-hidden="true"
>
  <path
    d="M3 6L9 4L15 6L21 4V18L15 20L9 18L3 20V6Z"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinejoin="round"
  />
  <path
    d="M9 4V18M15 6V20"
    stroke="currentColor"
    strokeWidth="1.8"
  />
</svg>

            <input
              id="location"
              type="text"
              value={filters.location ?? ""}
              onChange={(event) =>
                handleChange("location", event.target.value)
              }
              placeholder="City"
              className={styles.input}
            />
          </div>
        </div>

        <div className={styles.filterOptions}>
          <h2 className={styles.heading}>Filters</h2>

          <div className={styles.filterGroup}>
            <h3 className={styles.groupTitle}>Vehicle equipment</h3>

            <div className={styles.radioGroup}>
              {data.forms.map((form: CamperForm) => (
                <label key={form} className={styles.radioOption}>
                  <input
                    type="radio"
                    name="form"
                    value={form}
                    checked={filters.form === form}
                    onChange={() => handleChange("form", form)}
                  />
                  <span className={styles.radioCustom} />
                  <span className={styles.optionText}>
                    {form.replace("_", " ")}
                  </span>
                </label>
              ))}
            </div>
          </div>

          <div className={styles.filterGroup}>
            <h3 className={styles.groupTitle}>Engine</h3>

            <div className={styles.radioGroup}>
              {data.engines.map((engine: Engine) => (
                <label key={engine} className={styles.radioOption}>
                  <input
                    type="radio"
                    name="engine"
                    value={engine}
                    checked={filters.engine === engine}
                    onChange={() => handleChange("engine", engine)}
                  />
                  <span className={styles.radioCustom} />
                  <span className={styles.optionText}>{engine}</span>
                </label>
              ))}
            </div>
          </div>

          <div className={styles.filterGroup}>
            <h3 className={styles.groupTitle}>Transmission</h3>

            <div className={styles.radioGroup}>
              {data.transmissions.map(
                (transmission: Transmission) => (
                  <label
                    key={transmission}
                    className={styles.radioOption}
                  >
                    <input
                      type="radio"
                      name="transmission"
                      value={transmission}
                      checked={filters.transmission === transmission}
                      onChange={() =>
                        handleChange("transmission", transmission)
                      }
                    />
                    <span className={styles.radioCustom} />
                    <span className={styles.optionText}>
                      {transmission}
                    </span>
                  </label>
                )
              )}
            </div>
          </div>
        </div>
      </div>

      <div className={styles.buttons}>
        <button
          type="button"
          onClick={handleSearch}
          className={styles.searchButton}
        >
          Search
        </button>

        <button
          type="button"
          onClick={handleReset}
          className={styles.resetButton}
        >
          <span aria-hidden="true">×</span>
          Clear filters
        </button>
      </div>
    </aside>
  );
}