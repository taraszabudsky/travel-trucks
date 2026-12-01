import { useQuery } from "@tanstack/react-query";
import { getCamperReviews } from "@/lib/api/reviews";

const useCamperReviews = (camperId: string) => {
  return useQuery({
    queryKey: ["camperReviews", camperId],
    queryFn: () => getCamperReviews(camperId),
    enabled: Boolean(camperId),
  });
};

export default useCamperReviews;