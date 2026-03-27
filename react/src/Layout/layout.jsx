import React from 'react'
import { Link, Outlet } from "react-router";


const Layout = () => {
  return (
    <div>
      <nav className='mt-5 flex gap-10 ml-5'>
        <Link to={"/"}>Home</Link>
        <Link to={"/About"}>About</Link>
      </nav>
      <div>
        <Outlet/>
      </div>
    </div>
  )
}

export default Layout
