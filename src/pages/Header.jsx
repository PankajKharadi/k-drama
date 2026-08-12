// import "../css/Header.css"
// import { useContext } from "react";
// import { SearchContext } from "./SearchData";

// const { search, setSearch } = useContext(SearchContext);
// export const Header = () => {
//   return (
//     <header className="header">
     
//       <nav className="navbar">
//         <ul>
//           <li><a href="/">Home</a></li>
//           <li><a href="/k-drama">K-drama</a></li>
//           <li><a href="/actor">Character</a></li>
//           <li><a href="/contact">Contact</a></li>
//           <input
//   type="text"
//   placeholder="Search..."
//   value={search}
//   onChange={(e) => setSearch(e.target.value)}
// />
//         </ul>
//       </nav>


//     </header>
//   );
// };


import "../css/Header.css";
import { useContext } from "react";
import { SearchContext } from "./SearchData";

export const Header = () => {

  const { search, setSearch } = useContext(SearchContext);

  return (
    <header className="header">
      <nav className="navbar">
        <ul>
          <li><a href="/">Home</a></li>
          <li><a href="/k-drama">K-drama</a></li>
          <li><a href="/actor">Character</a></li>
          <li><a href="/contact">Contact</a></li>
        </ul>
      </nav>
      <input
            type="text"
            placeholder="Search..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
    </header>
  );
};