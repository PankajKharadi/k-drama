import { useContext, useEffect, useState } from "react";
import "../css/k-drama.css";
import { NavLink } from "react-router-dom";
import { SearchContext } from "./SearchData";

export const DramaApi = () => {
  const [dramas, setDramas] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const { search } = useContext(SearchContext);

  const API_KEY = "badde3f61ed8e7330fba3bf2ee5e239c";

  useEffect(() => {
    const controller = new AbortController();

    const fetchDramas = async () => {
      setLoading(true);
      setError("");

      try {
        let url;

        if (search.trim()) {
          // Search directly from TMDb database
          url = `https://api.themoviedb.org/3/search/tv?api_key=${API_KEY}&query=${encodeURIComponent(search.trim())}&include_adult=false&page=1`;
        } else {
          // Show popular Korean dramas by default
          url = `https://api.themoviedb.org/3/discover/tv?api_key=${API_KEY}&with_origin_country=KR&sort_by=popularity.desc&page=1`;
        }

        const response = await fetch(url, {
          signal: controller.signal,
        });

        if (!response.ok) {
          throw new Error("Unable to fetch dramas");
        }

        const data = await response.json();

        let results = data.results || [];

        // Show only Korean dramas in search results
        if (search.trim()) {
          results = results.filter((drama) => {
            return (
              drama.origin_country?.includes("KR") ||
              drama.original_language === "ko"
            );
          });
        }

        setDramas(results);

      } catch (err) {
        if (err.name !== "AbortError") {
          console.error("Drama Search Error:", err);
          setError("Something went wrong. Please try again.");
          setDramas([]);
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    };

    // Live search with 400ms delay
    const timer = setTimeout(() => {
      fetchDramas();
    }, search.trim() ? 400 : 0);

    return () => {
      clearTimeout(timer);
      controller.abort();
    };

  }, [search]);

  return (
    <>
      <div className="container">

        {loading && (
          <h3>Searching Dramas...</h3>
        )}

        {error && (
          <h3>{error}</h3>
        )}

        {!loading && !error && dramas.length === 0 && (
          <h3>No Korean Dramas Found!</h3>
        )}

        {dramas.map((item) => (
          <div className="card" key={item.id}>

            <img
              className="poster"
              src={
                item.poster_path
                  ? `https://image.tmdb.org/t/p/w500${item.poster_path}`
                  : "https://placehold.co/300x450?text=No+Poster"
              }
              alt={item.name}
            />

            <div className="content">

              <h2>{item.name}</h2>

              <p className="rating">
                ⭐ {item.vote_average?.toFixed(1) || "N/A"}
              </p>

              <p className="date">
                📅 {item.first_air_date || "Release date unavailable"}
              </p>

              <NavLink to={`/k-drama/${item.id}`}>
                <button className="btn">
                  Watch Details
                </button>
              </NavLink>

            </div>
          </div>
        ))}

      </div>
    </>
  );
};
