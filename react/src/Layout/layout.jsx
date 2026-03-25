import React from 'react'
import { Link, Outlet,  } from 'react-router'

const Layout = () => {
  return (
    <div className="bg-[#0B1120] min-h-screen text-white">
      <nav className="flex justify-between items-center px-10 py-5">
        <h1 className="font-bold text-xl">SOFT CLUB</h1>
        <div className="flex gap-6 text-gray-300">
          <Link to="/">Courses</Link>
          <Link to="/about">About</Link>
        </div>
      </nav>
      <Outlet />
    </div>
  );
};


export default Layout
