import api from "./axios";
import type { Review } from "@/types/review";

export const getCamperReviews = async (
  camperId: string
): Promise<Review[]> => {
  const { data } = await api.get<Review[]>(
    `/campers/${camperId}/reviews`
  );

  return data;
};