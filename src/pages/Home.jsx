
import "../css/Home.css"
import { NavLink } from "react-router-dom";

export const Home = ()=> {
  return (
    <div className="home">

      <section className="hero">
        <div className="overlay">
          <h1>Welcome to K-Drama World</h1>
          <p>
            Discover the latest Korean dramas, top-rated series,
            romance, thriller, comedy and much more.
          </p>
     

         <NavLink to="/trending-drama" className="explore-btn">
         <button>Trending k-drama</button>
         </NavLink>
        </div>
      </section>

     

    </div>
  );
}