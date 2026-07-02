import { useInfiniteQuery, useQuery } from "@tanstack/react-query";
import axios from "axios";
import { useCallback, useMemo } from "react";

const POKE_API_BASE_URL = "https://pokeapi.co/api/v2";
const PAGE_SIZE = 20;

export interface Pokemon {
  name: string;
  url: string;
}

export interface PokemonResponse {
  count: number;
  next: string | null;
  previous: string | null;
  results: Pokemon[];
}

export interface PokemonTypeSlot {
  slot: number;
  type: { name: string; url: string };
}

export interface PokemonDetailData {
  id: number;
  name: string;
  height: number;
  weight: number;
  sprites: {
    front_default: string | null;
    [key: string]: unknown;
  };
  types: PokemonTypeSlot[];
}

const fetchPokemonList = async ({
  pageParam = 0,
}): Promise<PokemonResponse> => {
  const response = await axios.get<PokemonResponse>(
    `${POKE_API_BASE_URL}/pokemon?limit=${PAGE_SIZE}&offset=${pageParam}`,
  );
  return response.data;
};

const fetchPokemonDetail = async (name: string): Promise<PokemonDetailData> => {
  const response = await axios.get<PokemonDetailData>(
    `${POKE_API_BASE_URL}/pokemon/${name}`,
  );
  return response.data;
};

export const usePokemonInfinite = () => {
  const query = useInfiniteQuery({
    queryKey: ["pokemonList"],
    queryFn: fetchPokemonList,
    initialPageParam: 0,
    getNextPageParam: (lastPage) => {
      if (!lastPage.next) return undefined;
      const url = new URL(lastPage.next);
      return parseInt(url.searchParams.get("offset") || "0", 10);
    },
  });

  const { data, hasNextPage, isFetchingNextPage, fetchNextPage } = query;

  const pokemonList = useMemo(
    () => data?.pages.flatMap((page) => page.results) ?? [],
    [data],
  );

  const loadMore = useCallback(() => {
    if (hasNextPage && !isFetchingNextPage) {
      fetchNextPage();
    }
  }, [hasNextPage, isFetchingNextPage, fetchNextPage]);

  return {
    ...query,
    pokemonList,
    loadMore,
  };
};

export const usePokemonDetail = (name: string) => {
  return useQuery({
    queryKey: ["pokemon", name],
    queryFn: () => fetchPokemonDetail(name),
    enabled: !!name,
  });
};
