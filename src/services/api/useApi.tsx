import { useEffect, useState } from "react";

interface ApiResponse {
  all: string;
  type: string;
  listType: string[];
}

interface RootResponse {
  data: {
    [key: string]: ApiResponse;
  };
}

export default function useApi() {
  const VITE_BASE_API_URL = import.meta.env.VITE_BASE_API_URL;
  const [data, setData] = useState<RootResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const controller = new AbortController();
    const fetchData = async () => {
      try {
        setLoading(true);
        setError(null);

        const response = await fetch(VITE_BASE_API_URL, {
          signal: controller.signal,
        });
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        const result: RootResponse = await response.json();
        setData(result);
      } catch (error) {
        if (error instanceof DOMException && error.name === "AbortError")
          return;
        setError(error instanceof Error ? error.message : String(error));
      } finally {
        setLoading(false);
      }
    };

    fetchData();
    return () => {
      controller.abort();
    };
  }, [VITE_BASE_API_URL]);

  return { data, loading, error };
}
