
import { useContext, useEffect, useState } from "react";
import "../css/k-drama.css";
import { NavLink } from "react-router-dom";
import { SearchContext } from "./SearchData";


export const DramaApi = () => {
  const [dramas, setDramas] = useState([]);

  const { search } = useContext(SearchContext);

  const API_KEY = "badde3f61ed8e7330fba3bf2ee5e239c";

  useEffect(() => {
    fetch(
      `https://api.themoviedb.org/3/discover/tv?with_origin_country=KR&sort_by=popularity.desc&api_key=${API_KEY}`
    )
      .then((res) => res.json())
      .then((data) => {
        console.log(data);
        setDramas(data.results);
      });
  }, []);

  const filteredDramas = dramas.filter((item) =>
    item.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <>
      <div className="container">

        {filteredDramas.map((item) => (
          <div className="card" key={item.id}>

            <img
              className="poster"
              src={`https://image.tmdb.org/t/p/w500${item.poster_path}`}
              alt={item.name}
            />

            <div className="content">

              <h2>{item.name}</h2>

              <p className="rating">
                ⭐ {item.vote_average}
              </p>

              <p className="date">
                📅 {item.first_air_date}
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