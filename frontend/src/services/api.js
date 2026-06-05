const API_KEY="e339367c4775b2cfeb32ddc891f191f4";
const BASE_URL="https://api.themoviedb.org/3";


export const getPopularMovies = async()=>{

const response = await fetch(`${BASE_URL}/movie/popular?api_key=${API_KEY}`);
const data = await response.json();
return data.results;
}


export const getSearchMovies = async(query)=>{

const response = await fetch(`${BASE_URL}/movie/search?api_key=${API_KEY}&query=${encodeURIComponent(
    query
)}`
);
const data = await response.json();
return data.results;
}
