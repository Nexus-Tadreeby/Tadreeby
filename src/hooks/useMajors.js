import { useQuery } from "@tanstack/react-query";
import { universitiesAPI } from "../services/api";

export const useMajors = (universityId, options = {}) => {
  return useQuery({
    queryKey: ["majors", universityId],
    queryFn: ({ signal }) =>
      universitiesAPI.getMajors(universityId, true, { signal }),
    enabled: !!universityId,
    select: (response) => {
      if (!response?.success || !Array.isArray(response.data)) return [];
      const entry = response.data[0];
      return (entry?.majors || [])
        .filter((m) => m.isActive === true || m.isActive === "true")
        .map((m) => ({ id: m.id, name: m.name }));
    },
    staleTime: 5 * 60 * 1000,
    ...options,
  });
};
