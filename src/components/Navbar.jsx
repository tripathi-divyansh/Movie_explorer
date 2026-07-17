import React from "react";
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-black/35 backdrop-blur-2xl supports-[backdrop-filter]:bg-black/25">
      <nav className="mx-auto flex h-20 w-full max-w-7xl items-center justify-between px-6 sm:px-8 lg:px-10">
        
        {/* Brand */}
        <Link
          to="/"
          className="group flex items-center gap-3 select-none"
        >
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-white/10 bg-gradient-to-br from-emerald-500/20 via-cyan-400/10 to-purple-500/20 shadow-[0_10px_40px_rgba(29,185,84,0.15)] transition-all duration-500 group-hover:scale-105 group-hover:rotate-3">
            <div className="h-2.5 w-2.5 rounded-full bg-emerald-400 shadow-[0_0_16px_rgba(29,185,84,0.9)]"></div>
          </div>

          <div className="flex flex-col">
            <span className="text-lg font-semibold tracking-tight text-slate-100 transition-colors duration-300 group-hover:text-white">
              Movie Explorer
            </span>

            <span className="text-xs tracking-[0.25em] uppercase text-slate-500">
              Discover
            </span>
          </div>
        </Link>

        {/* Navigation */}
        <div className="flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-2 py-2 backdrop-blur-xl">

          <Link
            to="/"
            className="rounded-full px-5 py-2.5 text-sm font-medium text-slate-300 transition-all duration-500 hover:-translate-y-0.5 hover:bg-white/5 hover:text-white"
          >
            Home
          </Link>

        </div>
      </nav>
    </header>
  );
}

export default Navbar;

/*

import React from 'react'
import {Link} from 'react-router-dom'

function Navbar() {
  return (
    <div>

        <Link to="/">Movie Explorer</Link>
        <Link to="/">Home</Link>

    </div>
  )
}

export default Navbar
 */