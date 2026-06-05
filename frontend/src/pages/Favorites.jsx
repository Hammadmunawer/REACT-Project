import "../css/Favorites.css";
import{useMovieContext} from "../context/MovieContext"  
import MovieCard from "../components/MovieCard";
function Favorites() {

    const {favorites} = useMovieContext();
    if(favorites){
        return  <div className="movies-grid" >
                {favorites.map( (movie)=>
                <MovieCard movie={movie} key={movie.id}   />
                )}
                 </div>
    }
    return <div className="favorites-empty">
        <h2>no favorites movie added yet</h2>
<p> start adding movie to your favorites! and there will appear here</p>
    </div>
}

export default Favorites;