// import axios from "axios";
// import { useEffect, useState } from "react";
import "../css/Actors.css"
// export const Actors = () => {
//   const [actors, setActors] = useState([]);

//   const API_KEY = "badde3f61ed8e7330fba3bf2ee5e239c";

//   useEffect(() => {
//     const fetchActors = async () => {
//       try {
//         const response = await axios.get(
//           // `https://api.themoviedb.org/3/person/popular?api_key=`
//           `https://api.themoviedb.org/3/tv/93405/credits?api_key=${API_KEY}`
//         );

//         setActors(response.data.cast);
//       } catch (error) {
//         console.error(error);
//       }
//     };

//     fetchActors();
//   }, []);

//   return (
//     <div>
//       {actors.map((actor) => (
//         <div key={actor.id}>
//           <img
//             src={`https://image.tmdb.org/t/p/w500${actor.profile_path}`}
//             alt={actor.name}
//             width="150"
//           />
//           <h3>{actor.name}</h3>
//         </div>
//       ))}
//     </div>
//   );
// }


// new code here  bun create vite@latest

import { useEffect, useState ,useContext} from "react";
import { Link } from "react-router-dom";
import { getDramaCast, getKoreanDramas } from "../data/tmbd";
import { SearchContext } from "./SearchData";

export const Actors =() => {
  const [actors, setActors] = useState([]);
  const [loading, setLoading] = useState(true);
  const { search } = useContext(SearchContext);

  useEffect(() => {
    const fetchActors = async () => {
      try {
        const dramaRes = await getKoreanDramas();

        const dramas = dramaRes.data.results.slice(0, 10);

        const castResponses = await Promise.all(
          dramas.map((drama) => getDramaCast(drama.id))
        );

        const allActors = castResponses.flatMap(
          (res) => res.data.cast || []
        );

        const uniqueActors = [
          ...new Map(allActors.map((a) => [a.id, a])).values(),
        ];

        setActors(uniqueActors);
      } catch (err) {
        console.log(err);
      } finally {
        setLoading(false);
      }
    };

    fetchActors();
  }, []);

  const filterActor = actors.filter((item) =>
    item.name.toLowerCase().includes(search.toLowerCase())
  );

  if (loading) return <h2>Loading...</h2>;

  return (
    <div className="actor-container">
     
      {filterActor
  .filter((actor) => actor.profile_path)
  .map((actor) => (
    <Link key={actor.id} to={`/actor/${actor.id}`}>
    <div className="actor-card" key={actor.id}>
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
}