import { useQuery } from "@tanstack/react-query";
import { getCamperFilters } from "@/lib/api/campers";

const useCamperFilters = () => {
  return useQuery({
    queryKey: ["camperFilters"],
    queryFn: getCamperFilters,
    staleTime: 5 * 60 * 1000,
  });
};

export default useCamperFilters;