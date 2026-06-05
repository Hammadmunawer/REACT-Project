import "./css/App.css";
import Home from "./pages/Home";
import { Routes, Route } from 'react-router-dom';
import Favorites from "./pages/Favorites";
import NavBar from "./components/NavBar";
import { MovieProvider  }  from "./context/MovieContext"
//age hum nameexport kry gye tu {moviecard} asie aye ga  named export mtlb export function name(){} etc.

function App() {
// const movieNumber = 1;

return (
    <MovieProvider> 
        <NavBar />
       <main className='main-content'>
        <Routes>
            <Route path='/' element={<Home />} />
                <Route path='/favorites' element={<Favorites />} />
        </Routes>
       </main>
       </MovieProvider>

)
   
   
//    <>
//     {movieNumber ===1 && <MovieCard movie={{
//     title:"tim's film",
//     release_date: "2024",

//   }}/>}
//     </>

// conditional rendering
    // return (<>
    //  {movieNumber ===1 ?(<MovieCard movie={{
    //     title:"tim's film",
    //     release_date: "2024",

    //   }}/>) :(
    //    <MovieCard movie={{
    //     title:"tose film",
    //     release_date: "2020",
        
    //   }}/>)}
    //     </>
    
}

export default App

