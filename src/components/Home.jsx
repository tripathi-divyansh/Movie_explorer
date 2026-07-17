import React, { useState, useRef, useEffect } from "react";
import MovieList from "./MovieList";

function Home() {
  const [movies, setMovies] = useState([]);
  const inputRef = useRef();

  const handleSubmit = (e) => {
    e.preventDefault();
    const query = inputRef.current.value.trim();

    if (query) fetchMovies(query);
  };

  const fetchMovies = async (query) => {
    const res = await fetch(
      `http://www.omdbapi.com/?apikey=22a99955&s=${query}`
    );

    const data = await res.json();

    console.log(data);

    setMovies(data.Search || []);
  };

  useEffect(() => {
    fetchMovies("Avengers");
  }, []);

  return (
    <main className="mx-auto flex w-full max-w-7xl flex-col px-6 pb-20 pt-12 sm:px-8 lg:px-10">

      {/* Hero */}
      <section className="mx-auto flex w-full max-w-5xl flex-col items-center text-center">

        <div className="fade-up">

          <p className="mb-5 inline-flex rounded-full border border-white/10 bg-white/5 px-5 py-2 text-xs font-medium uppercase tracking-[0.35em] text-emerald-400 backdrop-blur-xl">
            Premium Movie Discovery
          </p>

          <h1 className="text-5xl font-bold leading-none tracking-tight text-white sm:text-6xl lg:text-7xl">
            Discover your
            <span className="bg-gradient-to-r from-emerald-400 via-cyan-300 to-purple-400 bg-clip-text text-transparent">
              {" "}
              next favorite movie
            </span>
          </h1>

          <p className="mx-auto mt-8 max-w-2xl text-lg leading-8 text-slate-400">
            Search thousands of movies instantly with a clean, cinematic
            experience inspired by the world's best streaming platforms.
          </p>
        </div>

        {/* Search */}
        <form
          onSubmit={handleSubmit}
          className="mt-14 flex w-full max-w-3xl flex-col gap-4 rounded-[28px] border border-white/10 bg-white/[0.04] p-3 shadow-[0_20px_60px_rgba(0,0,0,.45)] backdrop-blur-2xl sm:flex-row"
        >
          <input
            type="text"
            placeholder="Search movies, actors, franchises..."
            ref={inputRef}
            className="h-16 flex-1 rounded-2xl border border-transparent bg-black/30 px-6 text-lg text-white placeholder:text-slate-500 outline-none transition-all duration-500 focus:border-emerald-500/40 focus:bg-black/40 focus:shadow-[0_0_40px_rgba(29,185,84,.12)]"
          />

          <button
            type="submit"
            className="h-16 rounded-2xl bg-gradient-to-r from-emerald-500 to-emerald-400 px-10 text-base font-semibold text-black shadow-[0_15px_40px_rgba(29,185,84,.25)] transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_20px_50px_rgba(29,185,84,.35)] active:translate-y-0"
          >
            Search
          </button>
        </form>
      </section>

      {/* Movies */}
      <section className="mt-20">
        <MovieList movies={movies} />
      </section>

    </main>
  );
}

export default Home;

// import React from 'react'
// import {useState, useRef, useEffect} from 'react'
// import MovieList from './MovieList'

// function Home() {


//     const [movies, setMovies] = useState([])
//     const inputRef = useRef();

//     const handleSubmit = (e) => {
//         e.preventDefault();
//         const query = inputRef.current.value.trim();
//         if(query) fetchMovies(query)
//     }

//     const fetchMovies = async (query) => {
//         const res= await fetch(`http://www.omdbapi.com/?apikey=22a99955&s=${query}`)
//         const data = await res.json();
//         console.log(data)
//         setMovies(data.Search || [])
//     }

//     useEffect(()=>{
//         fetchMovies("Avengers")
//     },[])

//   return (
//     <div>
//         <form onSubmit={handleSubmit}>
//             <input
//             type="text"
//             placeholder='Search Movies'
//             ref = {inputRef}
//             />
            
//             <button type="submit" >Search</button>
//         </form>
//         <MovieList movies={movies} />
//     </div>
//   )
// }

// export default Home