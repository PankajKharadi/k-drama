import { useEffect, useState , useContext} from "react";
import { useParams } from "react-router-dom";
import { getActorDetails, getActorDramas } from "../data/tmbd";
import { SearchContext } from "./SearchData";
import "../css/ActorDetail.css"
export const ActorDetails = () => {
    const { id } = useParams();

    const [actor, setActor] = useState(null);
    const [dramas, setDramas] = useState([]);
     const { search } = useContext(SearchContext);

    useEffect(() => {
        async function fetchData() {
            const detail = await getActorDetails(id);
            const credits = await getActorDramas(id);

            setActor(detail.data);
            setDramas(credits.data.cast);
        }

        fetchData();
    }, [id]);

    const filteredDramas = dramas.filter((item) =>
        item.name.toLowerCase().includes(search.toLowerCase())
      );

    if (!actor) return <h2>Loading...</h2>;

    return (
        <>
            <div className="details">

                <div className="top-section">

                    <img
                        className="actor-image"
                        src={`https://image.tmdb.org/t/p/w500${actor.profile_path}`}
                        alt={actor.name}
                    />

                    <div className="actor-info">

                        <h1>{actor.name}</h1>

                        <p>{actor.biography}</p>

                        <div className="info">

                            <h3>Birthday : <span>{actor.birthday}</span></h3>

                            <h3>Place : <span>{actor.place_of_birth}</span></h3>

                            <h3>Popularity : <span>{actor.popularity}</span></h3>

                        </div>

                    </div>

                </div>

                <h2 className="drama-title">Popular K-Dramas</h2>

                <div className="drama-container">

                    {filteredDramas.map((item) => (
                        <div className="drama-card" key={item.id}>

                            <img
                                src={`https://image.tmdb.org/t/p/w500${item.poster_path}`}
                                alt={item.name}
                            />

                            <h3>{item.name}</h3>

                        </div>
                    ))}

                </div>

            </div>
        </>
    );
}