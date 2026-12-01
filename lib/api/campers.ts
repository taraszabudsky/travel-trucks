import api from "./axios";

import type {
  CamperDetails,
  CamperFilters,
  CamperAvailableFilters,
  CampersResponse,
} from "@/types/camper";


const PER_PAGE = 4;

export const getCampers = async (
  page: number,
  filters: CamperFilters = {}
): Promise<CampersResponse> => {
  const { data } = await api.get<CampersResponse>("/campers", {
    params: {
      page,
      perPage: PER_PAGE,
      ...filters,
    },
  });

  return data;
};

export const getCamperById = async (
  camperId: string
): Promise<CamperDetails> => {
  const { data } = await api.get<CamperDetails>(
    `/campers/${camperId}`
  );

  return data;
};

export const getCamperFilters =
  async (): Promise<CamperAvailableFilters> => {
    const { data } =
      await api.get<CamperAvailableFilters>("/campers/filters");

    return data;
  };