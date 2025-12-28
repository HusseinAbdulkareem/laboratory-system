import { useAxios } from "@/hooks/useAxios";

// Fetch all labs
export function FetchLabs({ labName = "", page = 1, limit = 10 } = {}) {
  const axios = useAxios();
  return {
    queryKey: ["labs", labName, page],
    queryFn: async () => {
      try {
        const params = { page, limit };
        if (labName) params.labName = labName;

        const response = await axios.get("labs", { params });

        return response.data?.data;
      } catch (error) {
        console.error("Error fetching orders:", error);
        return [];
      }
    },
    staleTime: 10 * 60 * 1000,
    cacheTime: 15 * 60 * 1000,
    refetchOnWindowFocus: false,
  };
}

// Fetch all users
export function FetchUsers({ username = "", page = 1, limit = 10 } = {}) {
  const axios = useAxios();
  return {
    queryKey: ["users", username, page],
    queryFn: async () => {
      try {
        const params = { page, limit };
        if (username) params.username = username;

        const response = await axios.get("auth/users", { params });

        return response.data?.data;
      } catch (error) {
        console.error("Error fetching orders:", error);
        return [];
      }
    },
    staleTime: 10 * 60 * 1000,
    cacheTime: 15 * 60 * 1000,
    refetchOnWindowFocus: false,
  };
}

// Fetch all Samples
export function FetchAllSamples({ sampleId = "", page = 1, limit = 10 } = {}) {
  const axios = useAxios();
  return {
    queryKey: ["sample", sampleId, page],
    queryFn: async () => {
      try {
        const params = { page, limit };
        if (sampleId) params.sampleId = sampleId;

        const response = await axios.get("samples", { params });

        return response.data?.data;
      } catch (error) {
        console.error("Error fetching orders:", error);
        return [];
      }
    },
    staleTime: 10 * 60 * 1000,
    cacheTime: 15 * 60 * 1000,
    refetchOnWindowFocus: false,
  };
}

// Fetch all Results
export function FetchAllResults() {
  const axios = useAxios();
  return {
    queryKey: ["result"],
    queryFn: async () => {
      try {
        const response = await axios.get("results");

        return response.data?.data;
      } catch (error) {
        console.error("Error fetching orders:", error);
        return [];
      }
    },
    staleTime: 10 * 60 * 1000,
    cacheTime: 15 * 60 * 1000,
    refetchOnWindowFocus: false,
  };
}

// Fetch results by lab ID
export function FetchResultsByLabId(labId, id, { page = 1, limit = 10 } = {}) {
  const axios = useAxios();
  return {
    queryKey: ["results", labId, page],
    queryFn: async () => {
      try {
        const response = await axios.get(
          `results?performedBy=${id}&lab=${labId}&page=${page}&limit=${limit}`
        );
        return response.data?.data;
      } catch (error) {
        console.error("Error fetching results by lab ID:", error);
        return [];
      }
    },
    enabled: !!labId,
    staleTime: 10 * 60 * 1000,
    cacheTime: 15 * 60 * 1000,
    refetchOnWindowFocus: false,
  };
}

// Fetch samples by lab ID
export function FetchSamplesByLabId(
  labId,
  { sampleId = "", page = 1, limit = 10 } = {}
) {
  const axios = useAxios();
  return {
    queryKey: ["samples", labId, sampleId, page],
    queryFn: async () => {
      try {
        const response = await axios.get(
          `samples?lab=${labId}&sampleId=${sampleId}&page=${page}&limit=${limit}`
        );
        return response.data?.data;
      } catch (error) {
        console.error("Error fetching samples by lab ID:", error);
        return [];
      }
    },
    staleTime: 10 * 60 * 1000,
    cacheTime: 15 * 60 * 1000,
    refetchOnWindowFocus: false,
  };
}

// Fetch all notifications
export function FetchAllNotifications(page = 1, limit = 10) {
  const axios = useAxios();
  return {
    queryKey: ["notifications", page],
    queryFn: async () => {
      try {
        const params = { page, limit };
        const response = await axios.get(`notifcation`, { params });
        return response.data?.data;
      } catch (error) {
        console.error("Error fetching notifications:", error);
        return [];
      }
    },
    staleTime: 10 * 60 * 1000,
    cacheTime: 15 * 60 * 1000,
    refetchOnWindowFocus: false,
  };
}

// Fetch notifications by lab ID
export function FetchByIdNotifications(labId, page = 1, limit = 10) {
  const axios = useAxios();
  return {
    queryKey: ["notificationById", labId, page],
    queryFn: async () => {
      try {
        const params = { page, limit, lab: labId };
        const response = await axios.get("notifcation", {
          params,
        });
        return response.data?.data;
      } catch (error) {
        console.error("Error fetching notification by ID:", error);
        return [];
      }
    },
    staleTime: 10 * 60 * 1000,
    cacheTime: 15 * 60 * 1000,
    refetchOnWindowFocus: false,
  };
}

// selete

//  FetchAllSamplesSelect
export function FetchAllSamplesSelect() {
  const axios = useAxios();
  return {
    queryKey: ["samples"],
    queryFn: async () => {
      try {
        const response = await axios.get("samples");

        return response.data?.data;
      } catch (error) {
        console.error("Error fetching orders:", error);
        return [];
      }
    },
    staleTime: 10 * 60 * 1000,
    cacheTime: 15 * 60 * 1000,
    refetchOnWindowFocus: false,
  };
}

// Fetch all users
export function FetchUsersSelect() {
  const axios = useAxios();
  return {
    queryKey: ["users"],
    queryFn: async () => {
      try {
        const response = await axios.get("auth/users");

        return response.data?.data;
      } catch (error) {
        console.error("Error fetching orders:", error);
        return [];
      }
    },
    staleTime: 10 * 60 * 1000,
    cacheTime: 15 * 60 * 1000,
    refetchOnWindowFocus: false,
  };
}

//   FetchLabsSelect
export function FetchLabsSelect() {
  const axios = useAxios();
  return {
    queryKey: ["labs"],
    queryFn: async () => {
      try {
        const response = await axios.get("labs");
        return response.data?.data;
      } catch (error) {
        console.error("Error fetching orders:", error);
        return [];
      }
    },
    staleTime: 10 * 60 * 1000,
    cacheTime: 15 * 60 * 1000,
    refetchOnWindowFocus: false,
  };
}
