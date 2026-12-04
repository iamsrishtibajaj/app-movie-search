//import "./App.css"
// import{useState} from "react"
// const App=()=>{
//   const [search,setSearch] = useState(" ");
//   const [result,setResult] = useState(null);
//   const [error,setError] = useState(null);
//   const [loading,setLoading] = useState(false);
//   async function searchMovie(e){
//     e.preventDefault();
//     let API_KEY="f357085";
//     let url= `https://www.omdbapi.com/?apikey=${API_KEY}&s=${encodeURIComponent(search)}`;
//     try{
//       setLoading(true);
//       const res = await fetch(url);
//       if(!res.ok) throw new Error("Movie Not Found");
//       const data = await res.json();
//       setResult(data);
//     }
//     catch(err){
//       setError(err.message);
//     }
//     finally{setLoading(false);}
//   }
//   return (<>
//   <div className="container">
//   <h1>Movie Search App</h1>
//   <form onSubmit={searchMovie}>
//     <input type="search" value={search}
//     onChange={(e)=>setSearch(e.target.value)}/>
//     <button>Search</button>
//   </form>
//   {error && <span>{Error}</span>}
//   {loading && <span>Loading...</span>}
//   <div class="movie-List">
//     {result && (
//       result.Search.map((val)=>(
//         <div className="movie">
//           <img src={val.Poster} alt=" "/>
//           <h2>{val.Title}</h2>
//         </div>
//       ))
//     )}
//   </div>
//   </div>
//   </>)
// }
// export default App


// import "./App.css";
// import { useState } from "react";

// const API_KEY = "f357085";

// const App = () => {
//   const [search, setSearch] = useState("");
//   const [result, setResult] = useState([]);
//   const [error, setError] = useState(null);
//   const [loading, setLoading] = useState(false);

//   async function searchMovie(e) {
//     e.preventDefault();
//     const query = search.trim();
//     if (!query) {
//       setError("Please enter a movie title.");
//       return;
//     }

//     const url = `https://www.omdbapi.com/?apikey=${API_KEY}&s=${encodeURIComponent(query)}`;

//     try {
//       setLoading(true);
//       setError(null);

//       const res = await fetch(url);
//       if (!res.ok) {
//         throw new Error("Network error while fetching movies.");
//       }

//       const data = await res.json();
//       if (data.Response === "False") {
//         setResult([]);
//         setError(data.Error || "Movie not found.");
//         return;
//       }

//       setResult(data.Search || []);
//     } catch (err) {
//       setResult([]);
//       setError(err.message);
//     } finally {
//       setLoading(false);
//     }
//   }

//   return (
//     <div className="container">
//       <h1>Movie Search App</h1>

//       <form onSubmit={searchMovie}>
//         <input
//           type="search"
//           placeholder="Search for a movie..."
//           value={search}
//           onChange={(e) => setSearch(e.target.value)}
//         />
//         <button type="submit" disabled={loading}>
//           Search
//         </button>
//       </form>

//       {error && <span className="error">{error}</span>}
//       {loading && <span>Loading...</span>}

//       <div className="movie-List">
//         {result.map((val) => (
//           <div className="movie" key={val.imdbID}>
//             <img
//               src={val.Poster !== "N/A" ? val.Poster : "https://via.placeholder.com/150x225?text=No+Poster"}
//               alt={val.Title}
//             />
//             <h2>{val.Title}</h2>
//             <p>{val.Year}</p>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// };

// export default App;

import "./App.css";
import { useState } from "react";

const API_KEY = "f357085";

export default function App() {
  const [search, setSearch] = useState("");
  const [movies, setMovies] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function searchMovie(e) {
    e.preventDefault();
    if (!search.trim()) return;

    setLoading(true);
    setError("");

    try {
      const res = await fetch(
        `https://www.omdbapi.com/?apikey=${API_KEY}&s=${encodeURIComponent(search.trim())}`
      );
      const data = await res.json();

      if (data.Response === "False") {
        setMovies([]);
        setError(data.Error || "No movies found.");
      } else {
        setMovies(data.Search || []);
      }
    } catch {
      setMovies([]);
      setError("Could not load movies.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="container">
      <h1>Movie Search App</h1>

      <form onSubmit={searchMovie}>
        <input
          type="search"
          placeholder="Search movies..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <button type="submit">Search</button>
      </form>

      {loading && <p>Loading...</p>}
      {error && <p>{error}</p>}

      <div className="movie-List">
        {movies.map((movie) => (
          <div className="movie" key={movie.imdbID}>
            {movie.Poster !== "N/A" && <img src={movie.Poster} alt={movie.Title} />}
            <h2>{movie.Title}</h2>
          </div>
        ))}
      </div>
    </div>
  );
}