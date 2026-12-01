import { useQuery } from "@tanstack/react-query";
import { getCamperById } from "@/lib/api/campers";

const useCamper = (camperId: string) => {
  return useQuery({
    queryKey: ["camper", camperId],
    queryFn: () => getCamperById(camperId),
    enabled: Boolean(camperId),
  });
};

export default useCamper;