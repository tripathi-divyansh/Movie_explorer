import React from "react";
import MovieCard from "./MovieCard";

function MovieList({ movies }) {
  if (movies.length === 0) {
    return (
      <section className="mx-auto flex min-h-[240px] max-w-2xl items-center justify-center rounded-3xl border border-dashed border-white/10 bg-white/[0.03] px-8 py-16 text-center backdrop-blur-xl">
        <div>
          <h3 className="text-2xl font-semibold tracking-tight text-white">
            No movies found
          </h3>

          <p className="mt-3 text-slate-400">
            Try searching for another movie, actor, or franchise.
          </p>
        </div>
      </section>
    );
  }

  return (
    <section className="fade-up">

      {/* Results Header */}
      <div className="mb-10 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 className="text-3xl font-bold tracking-tight text-white">
            Search Results
          </h2>

          <p className="mt-2 text-slate-400">
            Explore your movie collection.
          </p>
        </div>

        <div className="rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-sm font-medium text-slate-300 backdrop-blur-xl">
          {movies.length} {movies.length === 1 ? "Movie" : "Movies"}
        </div>
      </div>

      {/* Responsive Grid */}
      <div
        className="
          grid
          gap-7
          sm:grid-cols-2
          lg:grid-cols-3
          xl:grid-cols-4
          2xl:grid-cols-5
        "
      >
        {movies.map((movie) => (
          <MovieCard
            key={movie.imdbID}
            movie={movie}
          />
        ))}
      </div>
    </section>
  );
}

export default MovieList;



// import React from 'react'
// import MovieCard from './MovieCard'


// function MovieList({movies}) {

//   if(movies.length === 0){
//      return <p>No Movies found</p>
//   }

//   return (
//     <div>
//       {movies.map((movie)=>(
//         <MovieCard key ={movie.imdbID} movie={movie}/>
//       ))}
//       </div>
    
//   )
// }

// export default MovieList