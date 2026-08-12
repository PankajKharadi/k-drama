// // export const DramaDetail = () =>{
// //     return <h1>This is DrmaDetail page,</h1>


// // }

// import { useEffect, useState } from "react";
// import { useParams } from "react-router-dom";
// import "../css/DramaDetails.css";

// const API_KEY = "badde3f61ed8e7330fba3bf2ee5e239c";

// export const DramaDetail = () => {

//     const { id } = useParams();

//     const [drama, setDrama] = useState(null);

//     useEffect(() => {

//         fetch(`https://api.themoviedb.org/3/tv/${id}?api_key=${API_KEY}`)

//             .then((res) => res.json())
//             .then((data) => setDrama(data));

//     }, [id]);

//     if (!drama) {

//         return <h1 className="loading">Loading...</h1>

//     }

//     return (

//         <div className="details">

//             <div className="banner">

//                 <img

//                     src={`https://image.tmdb.org/t/p/original${drama.backdrop_path}`}

//                     alt={drama.name}

//                 />

//             </div>

//             <div className="details-content">

//                 <div className="details-poster">

//                     <img

//                         src={`https://image.tmdb.org/t/p/w500${drama.poster_path}`}

//                         alt={drama.name}

//                     />

//                 </div>

//                 <div className="details-info">

//                     <h1>{drama.name}</h1>

//                     <p className="details-rating">

//                         ⭐ {drama.vote_average.toFixed(1)}

//                     </p>

//                     <p>

//                         <b>First Air Date:</b>

//                         {drama.first_air_date}

//                     </p>

//                     <p>

//                         <b>Status:</b>

//                         {drama.status}

//                     </p>

//                     <p>

//                         <b>Language:</b>

//                         {drama.original_language.toUpperCase()}

//                     </p>

//                     <p>

//                         <b>Episodes:</b>

//                         {drama.number_of_episodes}

//                     </p>

//                     <p>

//                         <b>Seasons:</b>

//                         {drama.number_of_seasons}

//                     </p>

//                     <p>

//                         <b>Popularity:</b>

//                         {drama.popularity}

//                     </p>

//                     <h3>Overview</h3>

//                     <p>{drama.overview}</p>

//                 </div>

//             </div>

//         </div>

//     )

// }



import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import "../css/DramaDetails.css";

const API_KEY = "badde3f61ed8e7330fba3bf2ee5e239c";

export const DramaDetail = () => {
  const { id } = useParams();

  const [drama, setDrama] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchDrama = async () => {
      try {
        const res = await fetch(
          `https://api.themoviedb.org/3/tv/${id}?api_key=${API_KEY}`
        );

        const data = await res.json();

        console.log("TMDb response:", data);

        if (!res.ok) {
          throw new Error(data.status_message || "Failed to fetch drama");
        }

        setDrama(data);
      } catch (err) {
        console.error("Drama API Error:", err);
        setError(err.message);
      }
    };

    fetchDrama();
  }, [id]);

  if (error) {
    return <h1 className="loading">Error: {error}</h1>;
  }

  if (!drama) {
    return <h1 className="loading">Loading...</h1>;
  }

  return (
    <div className="details">

      <div className="banner">
        <img
          src={`https://image.tmdb.org/t/p/original${drama.backdrop_path}`}
          alt={drama.name}
        />
      </div>

      <div className="details-content">

        <div className="details-poster">
          <img
            src={`https://image.tmdb.org/t/p/w500${drama.poster_path}`}
            alt={drama.name}
          />
        </div>

        <div className="details-info">

          <h1>{drama.name}</h1>

          <p className="details-rating">
            ⭐{" "}
            {typeof drama.vote_average === "number"
              ? drama.vote_average.toFixed(1)
              : "N/A"}
          </p>

          <p>
            <b>First Air Date:</b> {drama.first_air_date || "N/A"}
          </p>

          <p>
            <b>Status:</b> {drama.status || "N/A"}
          </p>

          <p>
            <b>Language:</b>{" "}
            {drama.original_language
              ? drama.original_language.toUpperCase()
              : "N/A"}
          </p>

          <p>
            <b>Episodes:</b> {drama.number_of_episodes ?? "N/A"}
          </p>

          <p>
            <b>Seasons:</b> {drama.number_of_seasons ?? "N/A"}
          </p>

          <p>
            <b>Popularity:</b>{" "}
            {typeof drama.popularity === "number"
              ? drama.popularity.toFixed(1)
              : "N/A"}
          </p>

          <h3>Overview</h3>

          <p>{drama.overview || "No overview available."}</p>

        </div>
      </div>
    </div>
  );
};