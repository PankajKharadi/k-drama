import dramas from "../data/trendingDrama.json"
import "../css/TrendingDrama.css"
import { useState, useEffect } from "react";
import { getTrendingDramas } from "../data/tmbd";

export const TrendingDrama = () => {
  const [trendingDrama, setTrendingDrama] = useState([]);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const fetchTrendingDrama = async () => {
      try {
             const response = await getTrendingDramas();
           
             const koreanTrending = response.data.results.filter(
              (item) =>
                item.origin_country.includes("KR") ||
                 item.original_language === "ko"
            );
            
            const top10 = koreanTrending.slice(0, 10);
            console.log("This is trending data",top10)
            setTrendingDrama(top10);

      } catch (err) {
        console.log(err);
      } finally {
        setLoading(false);
      }
    };

    fetchTrendingDrama();
  }, []);


  return (
    <>
      <section className="section">
        <h2>🔥 Trending Dramas</h2>

        <div className="card-container">
          {trendingDrama.map((item) => (
            <div className="card" key={item.id}>
              <img
                src={`https://image.tmdb.org/t/p/w500${item.poster_path}`}
                alt={item.name}
              />

              <h3>{item.name}</h3>
              <h3>{item.title}</h3>
            </div>
          ))}
        </div>
      </section>
    </>
  )
}