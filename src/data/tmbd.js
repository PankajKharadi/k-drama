import axios from "axios";

const API_KEY = "badde3f61ed8e7330fba3bf2ee5e239c";

const api = axios.create({
  baseURL: "https://api.themoviedb.org/3",
  params: {
    api_key: API_KEY,
  },
});

// 1. Get All Korean Dramas
export const getKoreanDramas = (page = 1) => {
  return api.get("/discover/tv", {
    params: {
      with_origin_country: "KR",
      sort_by: "first_air_date.desc",
      page,
    },
  });
};

// 2. Get Popular Korean Dramas
export const getPopularKoreanDramas = (page = 1) => {
  return api.get("/discover/tv", {
    params: {
      with_origin_country: "KR",
      sort_by: "popularity.desc",
      page,
    },
  });
};

// 3. Search Korean Drama by Name
export const searchKDrama = async (query, page = 1) => {
  const response = await api.get("/search/tv", {
    params: {
      query: query.trim(),
      page,
      include_adult: false,
    },
  });

  // Keep only Korean dramas
  const koreanResults = response.data.results.filter((drama) =>
    drama.origin_country?.includes("KR")
  );

  return {
    ...response,
    data: {
      ...response.data,
      results: koreanResults,
    },
  };
};

// 4. Get Drama Details
export const getDramaDetails = (id) => {
  return api.get(`/tv/${id}`);
};

// 5. Get Drama Cast
export const getDramaCast = (id) => {
  return api.get(`/tv/${id}/credits`);
};

// 6. Get Actor Details
export const getActorDetails = (id) => {
  return api.get(`/person/${id}`);
};

// 7. Get Actor's TV Dramas
export const getActorDramas = (id) => {
  return api.get(`/person/${id}/tv_credits`);
};

// 8. Search Actor by Name
export const searchActor = (query, page = 1) => {
  return api.get("/search/person", {
    params: {
      query: query.trim(),
      page,
      include_adult: false,
    },
  });
};

// 9. Get Trending Dramas
export const getTrendingDramas = () => {
  return api.get("/trending/tv/week");
};

// 10. Get Similar Dramas
export const getSimilarDramas = (id, page = 1) => {
  return api.get(`/tv/${id}/similar`, {
    params: { page },
  });
};

// 11. Get Drama Recommendations
export const getDramaRecommendations = (id, page = 1) => {
  return api.get(`/tv/${id}/recommendations`, {
    params: { page },
  });
};
