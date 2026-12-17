// import { useEffect, useState ,useContext} from "react";
// import { Link } from "react-router-dom";
// import { getDramaCast, getKoreanDramas } from "../data/tmbd";
// import { SearchContext } from "./SearchData";
// import "../css/Actors.css"

// export const Actors =() => {
//   const [actors, setActors] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const { search } = useContext(SearchContext);

//   useEffect(() => {
//     const fetchActors = async () => {
//       try {
//         const dramaRes = await getKoreanDramas();

//         const dramas = dramaRes.data.results.slice(0, 10);

//         const castResponses = await Promise.all(
//           dramas.map((drama) => getDramaCast(drama.id))
//         );

//         const allActors = castResponses.flatMap(
//           (res) => res.data.cast || []
//         );

//         const uniqueActors = [
//           ...new Map(allActors.map((a) => [a.id, a])).values(),
//         ];

//         setActors(uniqueActors);
//       } catch (err) {
//         console.log(err);
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchActors();
//   }, []);

//   const filterActor = actors.filter((item) =>
//     item.name.toLowerCase().includes(search.toLowerCase())
//   );

//   if (loading) return <h2>Loading...</h2>;

//   return (
//     <div className="actor-container">
     
//       {filterActor
//   .filter((actor) => actor.profile_path)
//   .map((actor) => (
//     <Link key={actor.id} to={`/actor/${actor.id}`}>
//     <div className="actor-card" key={actor.id}>
//       <img
//         src={`https://image.tmdb.org/t/p/w500${actor.profile_path}`}
//         alt={actor.name}
//       />
//       <h3>{actor.name}</h3>
//     </div>
//     </Link>
//   ))}
//     </div>
//   );
// }



import { useEffect, useState, useContext } from "react";
import { Link } from "react-router-dom";
import {
  getDramaCast,
  getKoreanDramas,
  searchActor,
} from "../data/tmbd";
import { SearchContext } from "./SearchData";
import "../css/Actors.css";

export const Actors = () => {
  const [actors, setActors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const { search } = useContext(SearchContext);

  useEffect(() => {
    let active = true;

    const fetchActors = async () => {
      setLoading(true);
      setError("");

      try {
        if (search.trim()) {
          // Search actors directly from TMDb
          const response = await searchActor(search.trim());

          const results = response.data.results || [];

          // Keep actors only
          const filteredActors = results.filter(
            (actor) =>
              actor.known_for_department === "Acting" &&
              actor.profile_path
          );

          if (active) {
            setActors(filteredActors);
          }
        } else {
          // Show actors from popular Korean dramas
          const dramaRes = await getKoreanDramas();

          const dramas = dramaRes.data.results.slice(0, 10);

          const castResponses = await Promise.all(
            dramas.map((drama) => getDramaCast(drama.id))
          );

          const allActors = castResponses.flatMap(
            (res) => res.data.cast || []
          );

          const uniqueActors = [
            ...new Map(
              allActors.map((actor) => [actor.id, actor])
            ).values(),
          ];

          if (active) {
            setActors(uniqueActors);
          }
        }
      } catch (err) {
        console.error("Actor Search Error:", err);

        if (active) {
          setError("Unable to load actors. Please try again.");
          setActors([]);
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    };

    // Live Search
    const timer = setTimeout(() => {
      fetchActors();
    }, search.trim() ? 400 : 0);

    return () => {
      active = false;
      clearTimeout(timer);
    };
  }, [search]);

  if (loading) {
    return <h2>Loading Actors...</h2>;
  }

  if (error) {
    return <h2>{error}</h2>;
  }

  return (
    <div className="actor-container">

      {actors.length === 0 && (
        <h2>No Actors Found!</h2>
      )}

      {actors
        .filter((actor) => actor.profile_path)
        .map((actor) => (
          <Link
            key={actor.id}
            to={`/actor/${actor.id}`}
          >
            <div className="actor-card">

              <img
                src={`https://image.tmdb.org/t/p/w500${actor.profile_path}`}
                alt={actor.name}
              />

              <h3>{actor.name}</h3>

            </div>
          </Link>
        ))}

    </div>
  );
};
