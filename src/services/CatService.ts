import { useState, useEffect, useCallback } from "react";
import type { CatApiDto } from "../models/CatApiDto.model";

type FetchState<T> = {
  data: T | undefined;
  loading: boolean;
  error: Error | undefined;
  refetch: () => void;
};

export function useFetchCats<TResponse = CatApiDto[]>(): FetchState<TResponse> {
  const [data, setData] = useState<TResponse>();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error>();

  const url = "https://api.thecatapi.com/v1/images/search?limit=6";

  const fetchCats = useCallback(() => {
    setLoading(true);
    setError(undefined);

    fetch(url)
      .then((res) => {
        if (!res.ok) throw new Error(`Error: ${res.status}`);
        return res.json() as Promise<TResponse>;
      })
      .then((result) => {
        setData((result as unknown as CatApiDto[]).slice(0, 6) as TResponse);
        setLoading(false);
      })
      .catch((err: Error) => {
        setError(err);
        setLoading(false);
      });
  }, [url]);

  useEffect(() => {
    fetchCats();
  }, [fetchCats]);

  return { data, loading, error, refetch: fetchCats };
}
