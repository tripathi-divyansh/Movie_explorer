import React from "react";
import { Link } from "react-router-dom";

function MovieCard({ movie }) {
  return (
    <article
      className="
        group
        overflow-hidden
        rounded-3xl
        border
        border-white/10
        bg-white/[0.03]
        shadow-[0_20px_50px_rgba(0,0,0,.35)]
        backdrop-blur-xl
        transition-all
        duration-500
        hover:-translate-y-2
        hover:border-emerald-500/30
        hover:shadow-[0_30px_70px_rgba(0,0,0,.55)]
      "
    >
      {/* Poster */}
      <div className="relative overflow-hidden">
        <img
          src={movie.Poster}
          alt={movie.Title}
          className="
            aspect-[2/3]
            w-full
            object-cover
            transition-transform
            duration-700
            group-hover:scale-105
          "
        />

        {/* Cinematic Overlay */}
        <div
          className="
            pointer-events-none
            absolute
            inset-0
            bg-gradient-to-t
            from-black/70
            via-transparent
            to-transparent
            opacity-60
          "
        />

        {/* Hover Glow */}
        <div
          className="
            pointer-events-none
            absolute
            inset-0
            opacity-0
            transition-opacity
            duration-500
            group-hover:opacity-100
            bg-gradient-to-br
            from-emerald-400/10
            via-transparent
            to-cyan-400/10
          "
        />
      </div>

      {/* Content */}
      <div className="space-y-4 p-6">

        <div>
          <h3
            className="
              line-clamp-2
              text-xl
              font-semibold
              tracking-tight
              text-white
            "
          >
            {movie.Title}
          </h3>

          <p className="mt-2 text-sm font-medium text-slate-400">
            {movie.Year}
          </p>
        </div>

        <Link
          to={`/movie/${movie.imdbID}`}
          className="
            inline-flex
            w-full
            items-center
            justify-center
            rounded-xl
            border
            border-white/10
            bg-white/5
            px-5
            py-3
            font-medium
            text-slate-200
            transition-all
            duration-500
            hover:-translate-y-0.5
            hover:border-emerald-500/40
            hover:bg-emerald-500
            hover:text-black
            hover:shadow-[0_15px_35px_rgba(29,185,84,.30)]
          "
        >
          View Details
        </Link>

      </div>
    </article>
  );
}

export default MovieCard;



// import React from 'react'
// import { Link } from 'react-router-dom'

// function MovieCard({key,movie}) {
//   return (
//     <div>
//       <img alt={movie.Title}  src={movie.Poster}/>
//       <h3>{movie.Title}</h3>
//       <p>{movie.Year}</p>
//       <Link to = {`/movie/${movie.imdbID}`}>Details</Link>
//     </div>
//   )
// }

// export default MovieCard