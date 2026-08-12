import axios from "axios";

const API_KEY = "badde3f61ed8e7330fba3bf2ee5e239c";

const api = axios.create({
  baseURL: "https://api.themoviedb.org/3",
});

export const getKoreanDramas = () =>   // use in Actor.jsx
  api.get(
    `/discover/tv?with_origin_country=KR&sort_by=popularity.desc&page=1&api_key=${API_KEY}`
  );

export const getDramaCast = (id) =>  // use in Actor.jsx
  api.get(`/tv/${id}/credits?api_key=${API_KEY}`);

export const getActorDetails = (id) => // use in ActorDetail.jsx
  api.get(`/person/${id}?api_key=${API_KEY}`);

export const getActorDramas = (id) =>// use in ActorDetail.jsx
  api.get(`/person/${id}/tv_credits?api_key=${API_KEY}`);

export const getTrendingDramas = () =>{  // use in TrendingDrama.jsx
  return  api.get(`https://api.themoviedb.org/3/trending/tv/week?api_key=${API_KEY}`)
}

