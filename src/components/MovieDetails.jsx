import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

function MovieDetails() {
  const { movieID } = useParams();

  const [movie, setMovie] = useState(null);

  useEffect(() => {
    async function getMovie() {
      const res = await fetch(
        `http://www.omdbapi.com/?apikey=22a99955&i=${movieID}`
      );

      const data = await res.json();

      setMovie(data);
    }

    getMovie();
  }, [movieID]);

  if (!movie)
    return (
      <main className="mx-auto flex min-h-[70vh] max-w-7xl items-center justify-center px-6">
        <div className="rounded-3xl border border-white/10 bg-white/[0.03] px-10 py-8 text-center backdrop-blur-xl">
          <div className="mx-auto mb-6 h-10 w-10 animate-spin rounded-full border-4 border-white/10 border-t-emerald-400"></div>

          <p className="text-lg font-medium text-slate-300">
            Loading movie...
          </p>
        </div>
      </main>
    );

  return (
    <main className="mx-auto max-w-7xl px-6 py-14 sm:px-8 lg:px-10">

      <section className="grid gap-14 lg:grid-cols-[380px_1fr]">

        {/* Poster */}
        <div className="fade-up">

          <div className="overflow-hidden rounded-[30px] border border-white/10 bg-white/[0.04] shadow-[0_30px_70px_rgba(0,0,0,.45)]">

            <img
              src={movie.Poster}
              alt={movie.Title}
              className="aspect-[2/3] w-full object-cover"
            />

          </div>

        </div>

        {/* Content */}
        <div className="fade-up">

          <p className="mb-4 uppercase tracking-[0.35em] text-sm text-emerald-400">
            Movie Details
          </p>

          <h1 className="text-5xl font-bold leading-tight tracking-tight text-white">
            {movie.Title}
          </h1>

          <div className="mt-8 flex flex-wrap gap-3">

            <span className="rounded-full border border-white/10 bg-white/[0.05] px-5 py-2 text-sm text-slate-300 backdrop-blur-xl">
              🎬 {movie.Genre}
            </span>

            <span className="rounded-full border border-white/10 bg-white/[0.05] px-5 py-2 text-sm text-slate-300 backdrop-blur-xl">
              📅 {movie.Released}
            </span>

            <span className="rounded-full border border-white/10 bg-white/[0.05] px-5 py-2 text-sm text-slate-300 backdrop-blur-xl">
              ⭐{" "}
              {movie.Ratings?.length
                ? movie.Ratings[0].Value
                : "Not Available"}
            </span>

          </div>

          {/* Actors */}
          <div className="mt-12 rounded-3xl border border-white/10 bg-white/[0.04] p-8 backdrop-blur-xl">

            <h3 className="mb-3 text-xl font-semibold text-white">
              Cast
            </h3>

            <p className="leading-8 text-slate-300">
              {movie.Actors}
            </p>

          </div>

          {/* Plot */}
          <div className="mt-8 rounded-3xl border border-white/10 bg-white/[0.04] p-8 backdrop-blur-xl">

            <h3 className="mb-4 text-xl font-semibold text-white">
              Story
            </h3>

            <p className="leading-8 text-slate-300">
              {movie.Plot}
            </p>

          </div>

        </div>

      </section>

    </main>
  );
}

export default MovieDetails;



// import React from 'react'
// import { useParams } from 'react-router-dom'
// import { useEffect, useState } from 'react'


// function MovieDetails() {

//     const {movieID} = useParams()
//     const [movie,setMovie] = useState(null)

//     useEffect(()=> {
//         async function getMovie() {
//             const res= await fetch(`http://www.omdbapi.com/?apikey=22a99955&i=${movieID}`)
//             const data = await res.json();   
//             setMovie(data)
//         }
//         getMovie();
//     },[movieID])

//     if(!movie) return <p>Loading...</p>

//   return (
//     <div>
//         <h2>{movie.Title}</h2>
//         <img alt={movie.Title} src={movie.Poster}/>
//         <p><strong>Genre:</strong> {movie.Genre}</p>
//         <p><strong>Released:</strong> {movie.Released}</p>
//         <p><strong>Ratings:</strong> {movie.Ratings[0]}</p>
//         <p><strong>Actors:</strong> {movie.Actors}</p>
//         <p><strong>Plot:</strong> {movie.Plot}</p>

//     </div>
//   )
// }

// export default MovieDetails