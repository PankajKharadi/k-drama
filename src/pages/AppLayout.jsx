// import { Outlet } from "react-router-dom";
// import { Footer } from "./Footer.jsx"
// import { Header } from "./Header.jsx"

// export const AppLayout = () =>{
//     return(
//         <>
//           <Header />
//           <Outlet />
//           <Footer />  
//         </>
//     );
// };

import "../css/AppLayout.css";
import { Outlet } from "react-router-dom";
import { Footer } from "./Footer.jsx";
import { Header } from "./Header.jsx";

export const AppLayout = () => {
    return (
        <div className="app-layout">
            <Header />

            <main className="main-content">
                <Outlet />
            </main>

            <Footer />
        </div>
    );
};