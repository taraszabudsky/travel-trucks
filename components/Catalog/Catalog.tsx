"use client";

import { useState } from "react";
import Filters from "./Filters/Filters";
import CamperList from "./CamperList/CamperList";
import LoadingModal from "@/components/LoadingModal/LoadingModal";
import useCampers from "@/lib/hooks/useCampers";
import type { CamperFilters } from "@/types/camper";
import styles from "./Catalog.module.css";

export default function Catalog() {
const [filters, setFilters] = useState<CamperFilters>({});

const {
data,
error,
isLoading,
isError,
fetchNextPage,
hasNextPage,
isFetchingNextPage,
} = useCampers(filters);

const campers = data?.pages.flatMap((page) => page.campers) ?? [];

return (
<>
{isLoading && <LoadingModal />}

  <main className={styles.catalog}>
    <Filters onFilterChange={setFilters} />

    <section className={styles.results}>
      {isError && (
        <p>Failed to load campers: {error.message}</p>
      )}

      {!isLoading && !isError && campers.length === 0 && (
        <p>No campers found.</p>
      )}

      {campers.length > 0 && <CamperList campers={campers} />}

      {hasNextPage && (
        <button
          type="button"
          onClick={() => fetchNextPage()}
          disabled={isFetchingNextPage}
          className={styles.loadMoreButton}
        >
          {isFetchingNextPage ? "Loading..." : "Load More"}
        </button>
      )}
    </section>
  </main>
</>

);
}