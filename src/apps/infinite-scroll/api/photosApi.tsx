import { baseApi } from "./baseApi";

export type Photos = Photo[];

export interface Photo {
  id: string;
  author: string;
  width: number;
  height: number;
  url: string;
  download_url: string;
}

interface ListPageParams {
  limit: number;
  page: number;
}

const LIMIT = 10;
const INITIAL_PAGE = 1;

export const photosApi = baseApi.injectEndpoints({
  endpoints: (build) => {
    return {
      fetchPhotosList: build.infiniteQuery<Photos, void, ListPageParams>({
        query: (args) => {
          return {
            url: `/list?page=${args.pageParam.page}&limit=${args.pageParam.limit}`,
          };
        },
        infiniteQueryOptions: {
          initialPageParam: {
            limit: LIMIT,
            page: INITIAL_PAGE,
          },
          getNextPageParam(lastPage, _, lastPageParam) {
            if (lastPage.length < LIMIT) {
              return null;
            }

            return {
              limit: lastPageParam.limit,
              page: lastPageParam.page + 1,
            };
          },
        },
      }),
    };
  },
});

export const { useFetchPhotosListInfiniteQuery } = photosApi;
